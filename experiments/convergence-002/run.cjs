'use strict';
const result=(function run(){
 const fixtures=[{name:"wear-feedback diamond",base:[1,1,1,1,1],paths:[[0,1],[2,3],[0,4,3],[2,4,1]]},{name:"wear-feedback diamond plus bypass",base:[2,1,1,1,1,1],paths:[[0],[1,2],[3,4],[1,5,4],[3,5,2]]}];const T=6,slack=1;
 const subsets=n=>Array.from({length:2**n},(_,m)=>Array.from({length:n},(_,i)=>i).filter(i=>(m>>i)&1));
 const key=x=>JSON.stringify(x);
 function solve(f){
  const E=f.base.length;let histories=[{route:[],states:[f.base.map(()=>0)]}];const counts=[1];
  for(let t=0;t<T;t++){const next=[];for(const h of histories){const w=h.states.at(-1),cost=f.paths.map(p=>p.reduce((s,e)=>s+f.base[e]+w[e],0)),low=Math.min(...cost);for(let j=0;j<f.paths.length;j++)if(cost[j]<=low+slack)next.push({route:[...h.route,j],states:[...h.states,w.map((v,i)=>v+Number(f.paths[j].includes(i)))]})}histories=next;counts.push(next.length)}
  const groups=new Map();for(const h of histories){const k=key(h.states[T]);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(h)}
  const pairs=[];for(const g of groups.values())for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){const a=g[i],b=g[j];pairs.push({a,b,byEdge:f.base.map((_,e)=>Array.from({length:T-1},(_,t)=>Number(a.states[t+1][e]!==b.states[t+1][e])).reduce((s,x)=>s+x,0))})}
  if(!pairs.length)throw Error("No collisions to discriminate");
  const schedule=subsets(T-1).map(s=>s.map(t=>t+1)).map(s=>({cuts:s,distinct:new Set(histories.map(h=>key([h.states[T],...s.map(t=>h.states[t])]))).size}));
  const schedules=Array.from({length:T},(_,k)=>({internalCuts:k,bestDistinct:Math.max(...schedule.filter(s=>s.cuts.length===k).map(s=>s.distinct)),fullyRecovering:schedule.filter(s=>s.cuts.length===k&&s.distinct===histories.length).length}));
  const selections=subsets(E).map(channels=>({channels,distance:pairs.reduce((min,p)=>Math.min(min,channels.reduce((s,e)=>s+p.byEdge[e],0)),Infinity)}));
  const designs=[1,2,3].map(d=>{const good=selections.filter(s=>s.distance>=d);if(!good.length)throw Error("No feasible channels");const min=Math.min(...good.map(x=>x.channels.length)),optimal=good.filter(x=>x.channels.length===min);return {requiredDistance:d,channels:optimal[0].channels,achievedDistance:optimal[0].distance,optimalCount:optimal.length,scalarReceipts:min*(T-1)}});
  const receipt=(h,channels)=>Array.from({length:T-1},(_,t)=>channels.map(e=>h.states[t+1][e])).flat();
  const robust=designs[2].channels;const group=[...groups.values()].sort((a,b)=>b.length-a.length)[0],target=group[0],clean=receipt(target,robust);
  function decode(observation,maxErrors){return group.filter(h=>receipt(h,robust).reduce((s,x,i)=>s+Number(observation[i]!==null&&x!==observation[i]),0)<=maxErrors)}
  let corrections=0,erasures=0;for(let i=0;i<clean.length;i++){const damaged=clean.slice();damaged[i]+=7;const corrected=decode(damaged,1);if(corrected.length!==1||key(corrected[0].route)!==key(target.route))throw Error("correction failed");corrections++;const erased=clean.slice();erased[i]=null;const found=decode(erased,0);if(found.length!==1||key(found[0].route)!==key(target.route))throw Error("erasure failed");erasures++}
  const all=f.base.map((_,i)=>i),witness=pairs.find(p=>Array.from({length:T-1},(_,t)=>key(p.a.states[t+1])!==key(p.b.states[t+1])).filter(Boolean).length===1);if(!witness)throw Error("Expected single-cut ambiguity");
  return {...f,horizon:T,slack,counts,histories:histories.length,finalStates:groups.size,largestCollision:Math.max(...[...groups.values()].map(g=>g.length)),sameFinalPairs:pairs.length,schedules,designs,allChannelsDistance:selections.find(s=>s.channels.length===E).distance,oneCutWitness:{routeA:witness.a.route,routeB:witness.b.route,statesA:witness.a.states,statesB:witness.b.states,changedCuts:Array.from({length:T-1},(_,t)=>t+1).filter(t=>key(witness.a.states[t])!==key(witness.b.states[t]))},decodeChecks:{targetRoute:target.route,exactFinal:target.states[T],corrections,erasures,channels:robust},allSelections:selections};
 }
 return {schema:"fieldwork.convergence-002.v1",status:"FINITE_SYNTHETIC_MODEL",assumptions:"Known initial zero wear, exact final wear, known event count and graph, known cost/update rule; every admissible route choice enumerated. Wear increments on every traversed edge, route admissible within 1 of minimum base+wear cost. Selected edge counters sampled at each interior cut. Fault model is one missing or changed scalar receipt, not a whole sensor or time slice. No stochastic or physical validation.",fixtures:fixtures.map(solve)};
})();
console.log(JSON.stringify(result,null,2));
