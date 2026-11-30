'use strict';
const result=(function run(){
 const fixtures=[{name:"diamond",base:[1,1,1,1,1],paths:[[0,1],[2,3],[0,4,3],[2,4,1]],horizon:6,prior:10},{name:"diamond+bypass",base:[2,1,1,1,1,1],paths:[[0],[1,2],[3,4],[1,5,4],[3,5,2]],horizon:6,prior:15},{name:"diamond+bypass longer horizon (transfer)",base:[2,1,1,1,1,1],paths:[[0],[1,2],[3,4],[1,5,4],[3,5,2]],horizon:7,prior:null}];
 function solve(f){
  const E=f.base.length,T=f.horizon,slack=1;
  let hs=[{route:[],states:[f.base.map(()=>0)]}];
  for(let t=0;t<T;t++){const next=[];for(const h of hs){const w=h.states.at(-1),cost=f.paths.map(p=>p.reduce((s,e)=>s+f.base[e]+w[e],0)),min=Math.min(...cost);for(let j=0;j<f.paths.length;j++)if(cost[j]<=min+slack)next.push({route:[...h.route,j],states:[...h.states,w.map((v,e)=>v+Number(f.paths[j].includes(e)))]})}hs=next}
  const N=hs.length,ends=hs.map(h=>h.states[T].join(",")),bits=m=>Array.from({length:E},(_,i)=>i).filter(i=>(m>>i)&1),masks=Array.from({length:2**E},(_,m)=>m).sort((a,b)=>bits(a).length-bits(b).length||a-b);
  const groups=new Map();for(let i=0;i<N;i++){if(!groups.has(ends[i]))groups.set(ends[i],[]);groups.get(ends[i]).push(i)}
  const critical=Array.from({length:T},()=>[]),pairMasks=[];let pairs=0;
  for(const ids of groups.values())for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++){const i=ids[a],j=ids[b],ds=[];let last=0;for(let t=1;t<T;t++){let d=0;for(let e=0;e<E;e++)if(hs[i].states[t][e]!==hs[j].states[t][e])d|=1<<e;ds.push(d);if(d)last=t}if(!last)throw Error("Unobservable route collision");critical[last].push([i,j,ds[last-1]]);pairMasks.push(ds);pairs++}
  const signature=(i,t,mask)=>bits(mask).map(e=>hs[i].states[t][e]).join(",");
  function partition(ids,t,mask){const out=new Map();for(const i of ids){const s=signature(i,t,mask);if(!out.has(s))out.set(s,[]);out.get(s).push(i)}return out}
  const fixed=[];const lower=[];
  for(let t=1;t<T;t++){const oneCut=pairMasks.filter(ds=>ds[t-1]&&ds.filter(Boolean).length===1).map(ds=>ds[t-1]);const unique=[...new Set(oneCut)];const choices=masks.filter(m=>unique.every(d=>m&d));lower.push(bits(choices[0]).length);const required=[...new Set(critical[t].map(x=>x[2]))];fixed.push(masks.find(m=>required.every(d=>m&d)))}
  const fixedCost=fixed.reduce((s,m)=>s+bits(m).length,0),fixedLower=lower.reduce((s,x)=>s+x,0);
  if(pairMasks.some(ds=>!ds.some((d,k)=>d&fixed[k])))throw Error("Fixed schedule ambiguous");
  const all=Array.from({length:N},(_,i)=>i),policy=new Map(),leafCosts=[],trace=[];
  let states=0,zero=0;
  function visit(ids,t,cost,route){
   if(t===T){const seen=new Set(ids.map(i=>ends[i]));if(seen.size!==ids.length)throw Error("Ambiguous terminal histories");for(const i of ids)leafCosts.push({id:i,cost,trace:route});return}
   const set=new Set(ids),req=[...new Set(critical[t].filter(([a,b])=>set.has(a)&&set.has(b)).map(x=>x[2]))];
   let size=Infinity,best=null,bestScore=Infinity;
   for(const mask of masks){const k=bits(mask).length;if(k>size)break;if(!req.every(d=>d&mask))continue;const groups=partition(ids,t,mask);const score=[...groups.values()].reduce((s,g)=>s+g.length*g.length,0);if(k<size||score<bestScore){size=k;best={mask,groups};bestScore=score}}
   if(!best)throw Error("No feasible observation");states++;if(size===0)zero++;const lookup=t+":"+ids.join(",");policy.set(lookup,best.mask);
   for(const [value,g] of best.groups)visit(g,t+1,cost+size,[...route,{t,channels:bits(best.mask),value,candidatesBefore:ids.length,candidatesAfter:g.length,criticalPatterns:req.length}]);
  }
  visit(all,1,0,[]);if(leafCosts.length!==N)throw Error("Incomplete policy");
  // Replay each trajectory using only prior measurements and then the endpoint.
  for(const h of leafCosts){let ids=all;let reads=0;for(let t=1;t<T;t++){const mask=policy.get(t+":"+ids.join(","));if(mask===undefined)throw Error("Unknown policy state");const value=signature(h.id,t,mask);ids=ids.filter(i=>signature(i,t,mask)===value);reads+=bits(mask).length}ids=ids.filter(i=>ends[i]===ends[h.id]);if(ids.length!==1||ids[0]!==h.id||reads!==h.cost)throw Error("Replay failure")}
  const hist={};for(const h of leafCosts)hist[h.cost]=(hist[h.cost]||0)+1;const sorted=leafCosts.slice().sort((a,b)=>a.cost-b.cost);const avg=leafCosts.reduce((s,h)=>s+h.cost,0)/N;
  return {name:f.name,base:f.base,paths:f.paths,horizon:T,histories:N,endpoints:groups.size,sameEndpointPairs:pairs,allCounters:(T-1)*E,priorFixedChannelCost:f.prior,fixedDeadlineSchedule:{channels:fixed.map(bits),cost:fixedCost,provenLowerBound:fixedLower,optimal:fixedCost===fixedLower},adaptive:{policyStates:states,zeroReadStates:zero,recovered:N,meanScalarReads:avg,min:sorted[0].cost,max:sorted.at(-1).cost,histogram:hist,cheapestExample:{route:hs[sorted[0].id].route,trace:sorted[0].trace},costliestExample:{route:hs[sorted.at(-1).id].route,trace:sorted.at(-1).trace}}};
 }
 return {schema:"fieldwork.kairos-003.v1",status:"FINITE_SYNTHETIC_NOISELESS",assumptions:"Known legal-history ensemble; exact noiseless reads; trusted endpoint revealed only after interior observations. At each cut choose mask before observing current values using only prior receipt-derived candidate set. All legal histories weighted equally for mean costs; channel reads counted, not bits or computation. No future actual route or actual endpoint supplied to policy. Full ensemble known prospectively. Fixed deadline schedule and lower bound compare arbitrary fixed time/channel selections; adaptive heuristic not proven globally optimal.",fixtures:fixtures.map(solve)};
})();
console.log(JSON.stringify(result,null,2));
