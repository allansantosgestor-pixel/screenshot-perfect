import {describe,it,expect} from 'vitest';
import {progress,resultTotal,blank} from '@/lib/platform';
describe('Regras da Jornada ATIVA',()=>{
 it('calcula progresso com valor inicial e limita em cem por cento',()=>{expect(progress(20,120,70)).toBe(50);expect(progress(20,120,200)).toBe(100);expect(progress(20,120,10)).toBe(0);});
 it('soma somente resultados concluídos do ano e grupo sem acumular edições',()=>{const event={...blank('events',2027),id:'one',date:'2027-01-10',status:'Concluído',group_id:'education',details:{results:{students:30}}};expect(resultTotal([event,{...event,id:'two',status:'Cancelado'},{...event,id:'three',date:'2028-01-10'}],2027,'students','education')).toBe(30);expect(resultTotal([{...event,details:{results:{students:45}}}],2027,'students')).toBe(45);});
 it('não conta resultado de outro grupo',()=>{expect(resultTotal([{...blank('events',2027),date:'2027-01-10',status:'Concluído',group_id:'agro',details:{results:{students:30}}}],2027,'students','education')).toBe(0);});
});
