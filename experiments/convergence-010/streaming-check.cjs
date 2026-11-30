'use strict';
const prior=require('../convergence-009/result.json'),hybrid=require('./result.json');
console.log(JSON.stringify((function verify(prior,hybrid){
 const P=521,mod=x=>((x%P)+P)%P,rows=hybrid.rows;
 const pairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){const [a,b]=rows[i],[c,d]=rows[j],det=mod(a*d-b*c);let k=1;while(mod(det*k)!==1)k++;pairs.push({i,j,a,b,c,d,k})}
 const enc=(a,b)=>rows.map(([x,y])=>mod(x*a+y*b));
 function dec(shards){if(shards.filter(v=>v!==null).length<4)return null;const out=new Map();for(const {i,j,a,b,c,d,k} of pairs){const u=shards[i],v=shards[j];if(u===null||v===null)continue;const x=mod(k*(d*u-b*v)),y=mod(k*(a*v-c*u));if(enc(x,y).reduce((n,v,i)=>n+Number(shards[i]!==null&&shards[i]!==v),0)<=1)out.set(x+","+y,[x,y])}return out.size===1?[...out.values()][0]:null}
 return {schema:"fieldwork.convergence-010.streaming-crosscheck.v1",status:"EXECUTED_SYNTHETIC_HELD",fixtures:prior.fixtures.map((f,fi)=>{
 const Z=f.initialStates,ops=f.ops,T=f.horizon,C=2,apply=(i,z)=>ops[i].a*z+ops[i].b,counts=[new Map(Z.map(z=>[z,1n]))],blocks=[null];
 for(let t=1;t<=T;t++){const c=new Map(),b=new Map();for(const [z,n] of [...counts[t-1]].sort((a,b)=>a[0]-b[0]))for(let i=0;i<ops.length;i++){const end=apply(i,z),offset=c.get(end)||0n;if(!b.has(end))b.set(end,[]);b.get(end).push({z,i,offset,n});c.set(end,offset+n)}counts.push(c);blocks.push(b)}
 function decode(z,rank){const word=[];for(let t=T;t>0;t--){const p=blocks[t].get(z)?.find(p=>rank>=p.offset&&rank<p.offset+p.n);if(!p)return null;rank-=p.offset;z=p.z;word.unshift(p.i)}return rank===0n?{initial:z,word}:null}
 function words(n){let a=[[]];for(let k=0;k<n;k++)a=a.flatMap(w=>ops.map((_,i)=>[...w,i]));return a}
 const prefixes=Z.flatMap(initial=>words(C).map(word=>({initial,word,mid:word.reduce((s,i)=>apply(i,s),initial)})));
 const suffixes=new Map();for(const mid of new Set(prefixes.map(p=>p.mid))){const by=new Map();for(const w of words(T-C)){const end=w.reduce((s,i)=>apply(i,s),mid);if(!by.has(end))by.set(end,[]);by.get(end).push(w)}suffixes.set(mid,by)}
 const same=(a,b)=>a&&b&&a.initial===b.initial&&a.word.join()===b.word.join();
 let checks=0,mixed=0,conflicts=0,uniqueEndpoints=0;let receipt=null;
 function walk(initial,z,rank,w){const t=w.length;if(t===T){
  const a=Z.indexOf(initial)*36+w[0]*6+w[1],p=prefixes[a],b=suffixes.get(p.mid).get(z).findIndex(v=>v.join()===w.slice(C).join()),code=enc(a,b),truth={initial,word:w};if(b<0||!same(decode(z,rank),truth))throw Error("Primary rank replay");checks++;
  const damaged=code.slice();damaged[(a+b)%5]=null;const bad=(a+b+1)%5;damaged[bad]=mod(damaged[bad]+13);const payload=dec(damaged),pp=payload&&prefixes[payload[0]],ww=pp&&suffixes.get(pp.mid).get(z)?.[payload[1]],recovered=ww?{initial:pp.initial,word:[...pp.word,...ww]}:null;
  if(!same(recovered,truth))throw Error("Backup mismatch");mixed++;
  const n=counts[T].get(z);if(n>1n){const alt=decode(z,(rank+1n)%n);if(!alt||same(alt,recovered))throw Error("Failed conflict distinction");conflicts++}else uniqueEndpoints++;
  if(!receipt&&n>1n&&b>0)receipt={schema:"fieldwork.hybrid-witness-example.v1",status:"SIMULATED_UNAUTHENTICATED",context:f.context,endpoint:z,horizon:T,checkpointTime:C,primaryRank:rank.toString(),primaryRankScheme:"convergence-009 streaming predecessor-block ordering",custody:code.map((value,i)=>({slot:i,claimedCustodian:"synthetic-holder-"+(i+1),value,field:P,role:i===0?"prefix-index":i===1?"suffix-index":"parity",availableAt:i===0?C:T})),modelRef:"experiments/convergence-009/result.json",truth};return}
 for(let i=0;i<ops.length;i++){const out=apply(i,z),p=blocks[t+1].get(out).find(p=>p.z===z&&p.i===i);walk(initial,out,p.offset+rank,[...w,i])}}
 for(const initial of Z)walk(initial,initial,0n,[]);
 if(checks!==hybrid.fixtures[fi].histories)throw Error("Count mismatch");
 return {context:f.context,primaryStreamingRankChecks:checks,backupMixedFaultChecks:mixed,validAlternatePrimaryConflicts:conflicts,singletonHistoryCases:uniqueEndpoints,example:receipt};
 }),limits:"Exact streaming rank ordering from 009, distinct from first benchmark's endpoint-index ordering. Each history tested with one representative mixed fault and alternate valid primary rank where one exists. Conflict comparison is mathematical, not authentication. Holder labels are simulated and no actual signatures, network custody or durable append-only chain exists."};
})(prior,hybrid),null,2));
