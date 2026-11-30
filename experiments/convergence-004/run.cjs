'use strict';
const result=(function run(){
const fixtures=[{name:"diamond",base:[1,1,1,1,1],paths:[[0,1],[2,3],[0,4,3],[2,4,1]],T:6},{name:"diamond+bypass",base:[2,1,1,1,1,1],paths:[[0],[1,2],[3,4],[1,5,4],[3,5,2]],T:6},{name:"bypass longer horizon",base:[2,1,1,1,1,1],paths:[[0],[1,2],[3,4],[1,5,4],[3,5,2]],T:7}];
function solve(f){
const E=f.base.length,T=f.T,full=(1<<E)-1,bs=m=>Array.from({length:E},(_,i)=>i).filter(i=>m>>i&1),pc=Array.from({length:full+1},(_,m)=>bs(m).length),masks=Array.from({length:full+1},(_,i)=>i).sort((a,b)=>pc[a]-pc[b]||a-b);
let hs=[{route:[],states:[f.base.map(()=>0)]}];for(let t=0;t<T;t++){let next=[];for(const h of hs){const w=h.states.at(-1),cost=f.paths.map(p=>p.reduce((s,e)=>s+f.base[e]+w[e],0)),low=Math.min(...cost);for(let j=0;j<f.paths.length;j++)if(cost[j]<=low+1)next.push({route:[...h.route,j],states:[...h.states,w.map((x,e)=>x+Number(f.paths[j].includes(e)))]})}hs=next}
const ends=hs.map(h=>h.states[T].join(",")),groups=new Map();for(let i=0;i<hs.length;i++){if(!groups.has(ends[i]))groups.set(ends[i],[]);groups.get(ends[i]).push(i)}
const pairs=[],byId=Array.from({length:hs.length},()=>[]);let mind=Infinity;for(const ids of groups.values())for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++){const i=ids[a],j=ids[b],d=Array(T).fill(0),s=Array(T+1).fill(0);for(let t=T-1;t>=1;t--){for(let e=0;e<E;e++)if(hs[i].states[t][e]!==hs[j].states[t][e])d[t]|=1<<e;s[t]=s[t+1]+pc[d[t]]}mind=Math.min(mind,s[1]);const p={i,j,d,s};pairs.push(p);byId[i].push(p)}
if(mind<3)throw Error("Full observation cannot correct one error");
const fixed=masks.find(m=>pairs.every(p=>p.d.reduce((n,d)=>n+pc[d&m],0)>=3));if(fixed===undefined)throw Error("no fixed baseline");
const fixedCost=pc[fixed]*(T-1),lower=Array.from({length:T-1},(_,k)=>{const t=k+1,req=[...new Set(pairs.filter(p=>p.s[1]===pc[p.d[t]]).map(p=>p.d[t]))];return pc[masks.find(m=>req.every(d=>pc[m&d]>=3))]}).reduce((a,b)=>a+b,0);
let nodes=0,zero=0,terminals=0,cleanCount=0,cleanSum=0,cleanMin=Infinity,cleanMax=0,badCount=0,badSum=0,badMin=Infinity,badMax=0,maxCost=0,checks=0,policyHolds=0,sample=null;
const seenClean=new Set(),errorClasses=new Array(hs.length).fill(0);
function visit(ids,errors,t,cost,trace){
 if(t===T){terminals++;const unique=new Set();for(let k=0;k<ids.length;k++){const id=ids[k],e=errors[k];if(unique.has(ends[id]))throw Error("Ambiguous terminal transcript");unique.add(ends[id]);if(!e){if(seenClean.has(id))throw Error("Duplicate clean path");seenClean.add(id);cleanCount++;cleanSum+=cost;cleanMin=Math.min(cleanMin,cost);cleanMax=Math.max(cleanMax,cost)}else{errorClasses[id]++;badCount++;badSum+=cost;badMin=Math.min(badMin,cost);badMax=Math.max(badMax,cost);if(!sample&&trace.some(x=>x.clean>0&&x.doubt>0)){sample={trueRoute:hs[id].route,endpoint:hs[id].states[T],trace,terminalCandidatesBeforeEndpoint:ids.length,remainingForEndpoint:1}}}}maxCost=Math.max(maxCost,cost);return}
 nodes++;
 const active=new Map(ids.map((id,k)=>[id,errors[k]])),req=new Map();
 for(let k=0;k<ids.length;k++){const i=ids[k];for(const p of byId[i])if(active.has(p.j)){const b=2-errors[k]-active.get(p.j),need=b+1-p.s[t+1];if(need>pc[p.d[t]])throw Error("viability invariant violated");if(need>0)req.set(p.d[t],Math.max(need,req.get(p.d[t])||0));checks++}}
 // Pick minimum current channels that preserve the ability to distinguish every surviving same-endpoint pair.
 const mask=masks.find(m=>[...req].every(([d,k])=>pc[d&m]>=k));if(mask===undefined)throw Error("No viable mask");
 const ch=bs(mask);if(!ch.length)zero++;
 const vals=ch.map(e=>[...new Set(ids.map(i=>hs[i].states[t][e]))].sort((a,b)=>a-b).concat([-1]));
 const branches=new Map();
 function add(value,id,err){const key=value.join(",");if(!branches.has(key))branches.set(key,{value,ids:[],errors:[]});const b=branches.get(key);b.ids.push(id);b.errors.push(err)}
 for(let k=0;k<ids.length;k++){const id=ids[k],err=errors[k],v=ch.map(e=>hs[id].states[t][e]);add(v,id,err);if(err===0)for(let j=0;j<ch.length;j++)for(const x of vals[j])if(x!==v[j]){const changed=v.slice();changed[j]=x;add(changed,id,1)}}
 for(const b of branches.values()){const n=b.errors.filter(e=>e===0).length;visit(b.ids,b.errors,t+1,cost+ch.length,sample?[]:[...trace,{t,channels:ch,receipt:b.value,possible:b.ids.length,clean:n,doubt:b.ids.length-n,criticalPatterns:req.size}])}
}
visit(hs.map((_,i)=>i),hs.map(()=>0),1,0,[]);if(cleanCount!==hs.length||errorClasses.some(x=>x===0))throw Error("Coverage failure");
return {name:f.name,base:f.base,paths:f.paths,horizon:T,histories:hs.length,endpoints:groups.size,pairs:pairs.length,fullMinDistance:mind,fullReads:E*(T-1),fixedUniform:{channels:bs(fixed),reads:fixedCost},fixedAnyScheduleLowerBound:lower,policy:{nodes,zeroReadNodes:zero,terminalTranscriptClasses:terminals,viabilityChecks:checks,clean:{cases:cleanCount,mean:cleanSum/cleanCount,min:cleanMin,max:cleanMax},oneError:{historyTranscriptClasses:badCount,mean:badSum/badCount,min:badMin,max:badMax},maxCost,allLegalTerminalClassesUnique:true,sample}};
}
return {schema:"fieldwork.kairos-004.v1",status:"FINITE_SYNTHETIC_SINGLE_SCALAR_FAULT",assumptions:"Known finite wear-transition model, trusted exact final state at horizon, at most one arbitrary replacement of a selected scalar receipt, no repeated reads. Choose mask before observing current values. Counts include all legal histories and all feasible transcript branches, representing a value outside all current candidates' predicted values by -1; these values induce identical candidate updates. Mean clean reads uniform across histories, mean corrupted transcript classes is not a probability model. No claim for whole sensor failure, untrusted endpoint, multiple errors, model misspecification or real-world deployment.",fixtures:fixtures.map(solve)};
})();
console.log(JSON.stringify(result,null,2));
