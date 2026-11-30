'use strict';
const old=require('./result.json');
console.log(JSON.stringify((function extend(old){
 const paths=[[0,1],[2,3],[0,4,3],[2,4,1]],base=[1,1,1,1,1];
 function specimen(seq,probe){const w=base.map(()=>0);let repeats=0,switches=0;seq.forEach((r,i)=>{for(const e of paths[r])w[e]++;if(i){if(r===seq[i-1])repeats++;else switches++}});const p=paths[probe],has=e=>Number(p.includes(e));return {seq,probe,base:p.reduce((s,e)=>s+base[e]+w[e],0),f:[w[4]*has(4),w[0]*has(3),repeats*has(0),Math.max(0,w[1]-1)*has(1),switches*has(2)]}}
 const models=old.models.map(m=>({...m,onset:null}));for(let i=0;i<5;i++)for(const a of [-1,-2]){const c=Array(5).fill(0);c[i]=a;models.push({id:`negative-${i}-${a}`,c,onset:null})}
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)for(const a of [1,2])for(const b of [1,2])for(const d of [1,2]){const c=Array(5).fill(0);c[i]=a;c[j]=b;c[k]=d;models.push({id:`triple-${i}:${a}-${j}:${b}-${k}:${d}`,c,onset:null})}
 for(const m of old.models)for(const t of [5,6,7,8])models.push({id:m.id+"+onset-"+t,c:m.c,onset:t});
 const pred=(m,s)=>s.base+s.f.reduce((a,x,i)=>a+x*m.c[i],0)+(m.onset!==null&&s.seq.length>=m.onset?7:0);
 const truths=[
 s=>s.base+s.f[0]+s.f[1]+s.f[2],
 s=>s.base-2*s.f[1],
 s=>s.base+(s.seq.length>=5?7:0),
 s=>s.base+(s.seq.length>=6?7:0),
 s=>s.base+s.f[0]+(s.seq.length>=6?7:0)
 ];
 // Freeze a challenge schedule before evaluating length-seven truth values.
 const seqs=[[0,0,0,0,0,0,0],[1,1,1,1,1,1,1],[2,2,2,2,2,2,2],[3,3,3,3,3,3,3],[0,1,2,3,0,1,2],[3,2,1,0,3,2,1]];
 const challenge=seqs.flatMap(s=>[0,1,2,3].map(p=>specimen(s,p)));
 const result=old.outsideFamily.map((u,i)=>{
  const train=[...old.discovery.probes,...old.validation.probes,u.laterChallenge.specimen],observed=[...u.discovery,...u.validation,u.laterChallenge.actual];
  const compatible=models.filter(m=>train.every((s,j)=>pred(m,s)===observed[j]));
  const frozen=compatible.map(m=>({id:m.id,predictions:challenge.map(s=>pred(m,s))}));
  const actual=challenge.map(s=>truths[i](s));
  const passing=frozen.filter(m=>m.predictions.every((x,j)=>x===actual[j])).map(m=>m.id);
  return {world:u.id,priorDecision:u.state,trainingCompatible:compatible.map(m=>m.id),frozenPredictions:frozen,freshActual:actual,passing,decision:passing.length===1?"UNIQUE_EXTENSION_ON_TESTS":passing.length?"HOLD_AMBIGUOUS":"HOLD_NO_EXTENSION"};
 });
 return {schema:"fieldwork.convergence-005.extension.v1",status:"EXPLORATORY_SAME_INVESTIGATOR",models:models.length,challenge,results:result,limits:"Expanded grammar deliberately designed after inspecting first outsider results; uses all prior observations including length-six challenge for exact training. No fault injection in this exploratory follow-up. Length-seven probe outcomes evaluated only after candidate predictions frozen in code; synthetic, not external blind validation or unrestricted model induction."};
})(old),null,2));
