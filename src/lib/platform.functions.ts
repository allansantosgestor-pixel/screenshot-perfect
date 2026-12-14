import { createServerFn } from '@tanstack/react-start';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { tables, saveSchema, fields, type Entity, type PlatformData, type Table } from './platform';

async function rows(client:SupabaseClient,table:string) { const result: unknown[]=[]; let offset=0; for (;;) { const {data,error}=await client.from(table).select('*').order(table==='member_contacts'?'member_id':'id').range(offset,offset+499); if(error) { console.error('platform_read',table,error.message); throw new Error('Não foi possível carregar as informações. Tente novamente.'); } if(!data?.length) break; result.push(...data); offset+=data.length; } return result; }
async function load(client:SupabaseClient,year:number):Promise<PlatformData> {
 const records=Object.fromEntries(await Promise.all(tables.map(async table=>[table,await rows(client,table)]))) as Record<Table,Entity[]>;
 for(const table of tables) { records[table].sort((a,b)=>(a.position??0)-(b.position??0)||a.id.localeCompare(b.id)); }
 for(const indicator of records.indicators){if(indicator.source==='manual')continue;const monthly:Record<string,number>={};for(let m=0;m<12;m++){const events=records.events.filter(e=>e.status==='Concluído'&&Number(e.date?.slice(0,4))===indicator.year&&Number(e.date?.slice(5,7))===m+1&&(!indicator.group_id||e.group_id===indicator.group_id));monthly[String(m)]=indicator.source==='events'?events.length:events.reduce((sum,e)=>{const results=e.details['results'];return sum+(indicator.source==='people'?Number(e.details['people']??0):typeof results==='object'&&!Array.isArray(results)?Number(results[indicator.id]??0):0);},0);}indicator.details['monthly']=monthly;}
 const media=Object.values(records).flat().filter(r=>typeof r.details['image']==='string');
 await Promise.all(media.map(async r=>{const {data}=await client.storage.from('platform-media').createSignedUrl(String(r.details['image']),3600); if(data) r.details['image_url']=data.signedUrl; }));
 const {data:totals,error}=await client.rpc('platform_totals',{reference_year:year}); if(error) throw new Error('Não foi possível calcular os indicadores.');
 const contacts=await rows(client,'member_contacts');
 return {records,totals,contacts:contacts as PlatformData['contacts']};
}
export const getPlatform = createServerFn({method:'GET'}).inputValidator(z.object({year:z.number().int()})).handler(async({data})=>{
 const key=process.env['SUPABASE_PUBLISHABLE_KEY']!;
 const client=createClient(process.env['SUPABASE_URL']!,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const headers=new Headers(init?.headers);if(headers.get('Authorization')===`Bearer ${key}`)headers.delete('Authorization');headers.set('apikey',key);return fetch(input,{...init,headers});}}});
 return load(client,data.year);
});
export const getAdminState=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{ const {data,error}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'}); if(error) throw new Error('Não foi possível verificar sua permissão.'); return Boolean(data); });
export const getPrivateContacts=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{ const {data}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'}); if(!data) throw new Error('Acesso não autorizado.'); return await rows(context.supabase,'member_contacts') as PlatformData['contacts']; });
export const saveRecord=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(saveSchema).handler(async({context,data})=>{
 const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'}); if(!allowed) throw new Error('Você não possui permissão administrativa.');
 const {table,record}=data;
 if(table==='events'&&!record.date)throw new Error('Informe a data da ação.');
 if(table==='goals'&&(record.target_value??0)<=(record.initial_value??0))throw new Error('O valor esperado deve ser maior que o valor inicial.');
 if(table==='events'&&!['Em planejamento','Confirmado','Em andamento','Concluído','Cancelado'].includes(record.status??''))throw new Error('Selecione um status válido.');
 if(table==='goals'&&record.indicator_id){const {data:indicator}=await context.supabase.from('indicators').select('year').eq('id',record.indicator_id).single();if(indicator?.year!==record.year)throw new Error('A meta e o indicador devem ter o mesmo ano de referência.');}
 if(table==='members'&&['email','phone','linkedin'].some(key=>key in record.details))throw new Error('Dados de contato devem ser salvos no cadastro privado.');
 const details={...record.details};delete details['image_url'];
 const output:Record<string,unknown>={name:record.name,description:record.description,details};
 if(table!=='platform_settings')output['position']=record.position??0;
 for(const key of fields[table])if(key in record)output[key]=record[key as keyof typeof record];
 for(const key of ['group_ids']) { const ids=output[key];if(Array.isArray(ids)&&ids.length){const {data:groups}=await context.supabase.from('work_groups').select('id').in('id',ids);if(groups?.length!==new Set(ids).size)throw new Error('Um grupo vinculado não está disponível.');} }
 const client:SupabaseClient=context.supabase;
 const response=record.id?await client.from(table).update(output).eq('id',record.id).select('id').single():await client.from(table).insert(output).select('id').single();
 if(response.error) throw new Error('Não foi possível salvar. Confira os campos e tente novamente.');
 if(table==='members'&&data.contact){const {error}=await context.supabase.from('member_contacts').upsert({member_id:String(response.data['id']),...data.contact});if(error)throw new Error('Cadastro salvo, mas os contatos não foram salvos. Tente novamente.');}
 return true;
});
export const deleteRecord=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({table:z.enum(tables),id:z.string().uuid()})).handler(async({context,data})=>{
 const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});if(!allowed)throw new Error('Acesso não autorizado.');
 if(data.table==='platform_settings')throw new Error('As configurações não podem ser excluídas.');
 if(data.table==='institutions'){const events=await rows(context.supabase,'events') as Entity[];if(events.some(e=>Array.isArray(e.details['partners'])&&e.details['partners'].includes(data.id)))throw new Error('Esta instituição é parceira de uma ação. Remova o vínculo antes de excluir.');}
 const {error}=await context.supabase.from(data.table).delete().eq('id',data.id); if(error)throw new Error('Este registro possui vínculos. Remova os vínculos antes de excluir.');return true;
});
export const reorderRecords=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({table:z.enum(tables),ids:z.array(z.string().uuid())})).handler(async({context,data})=>{
 const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});if(!allowed)throw new Error('Acesso não autorizado.');
 const client:SupabaseClient=context.supabase;
 for(const [position,id]of data.ids.entries()){const {error}=await client.from(data.table).update({position}).eq('id',id);if(error)throw new Error('Não foi possível reorganizar.');} return true;
});
