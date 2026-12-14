import { type PlatformData, type Entity, type Table, type Contact, progress } from './platform';
export function demoSave(data:PlatformData, table:Table, record:Entity, contact?:Omit<Contact,'member_id'>):PlatformData {
 const next=structuredClone(data); const index=next.records[table].findIndex(r=>r.id===record.id);
 if(index>=0)next.records[table][index]=structuredClone(record);else next.records[table].push(structuredClone(record));
 if(table==='members'&&contact)next.contacts=[...next.contacts.filter(c=>c.member_id!==record.id),{member_id:record.id,...contact}];
 return next;
}
export function demoDelete(data:PlatformData,table:Table,id:string):PlatformData {
 if(table==='platform_settings')throw new Error('As configurações não podem ser excluídas.');
 const linked=Object.values(data.records).flat().some(r=>r.group_id===id||r.institution_id===id||r.indicator_id===id||r.group_ids?.includes(id)||(Array.isArray(r.details['partners'])&&r.details['partners'].includes(id)));
 if(linked)throw new Error('Este registro possui vínculos. Remova os vínculos antes de excluir.');
 const next=structuredClone(data);next.records[table]=next.records[table].filter(r=>r.id!==id);next.contacts=next.contacts.filter(c=>c.member_id!==id);return next;
}
export function demoReorder(data:PlatformData,table:Table,ids:string[]):PlatformData {const next=structuredClone(data);next.records[table].sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id));next.records[table].forEach((r,i)=>r.position=i);return next;}
export function demoTotals(data:PlatformData,year:number):PlatformData {
 const next=structuredClone(data);const events=next.records.events.filter(e=>e.status==='Concluído'&&Number(e.date?.slice(0,4))===year);
 const values:Record<string,number>={};
 for(const i of next.records.indicators.filter(i=>i.year===year)){const matching=events.filter(e=>!i.group_id||e.group_id===i.group_id);const value=(e:Entity)=>i.source==='events'?1:i.source==='people'?Number(e.details['people']??0):typeof e.details['results']==='object'&&!Array.isArray(e.details['results'])?Number(e.details['results'][i.id]??0):0;values[i.id]=i.source==='manual'?Number(i.value??0):matching.reduce((s,e)=>s+value(e),0);if(i.source!=='manual')i.details['monthly']=Object.fromEntries(Array.from({length:12},(_,m)=>[String(m),matching.filter(e=>Number(e.date?.slice(5,7))===m+1).reduce((s,e)=>s+value(e),0)]));}
 next.totals={events:events.length,people:events.reduce((s,e)=>s+Number(e.details['people']??0),0),institutions:next.records.institutions.filter(i=>i.status==='Ativo').length,members:next.records.members.filter(i=>i.status==='Ativo').length,groups:next.records.work_groups.length,goals:next.records.goals.filter(g=>g.year===year&&progress(g.initial_value??0,g.target_value??0,g.indicator_id?values[g.indicator_id]??0:g.value??0)===100).length,indicator_values:values};return next;
}
