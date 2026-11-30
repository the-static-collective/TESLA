'use strict';
const result=(function run(){
 const vars=["x","y","z","q"], zero="0,0,0,0";
 const canon=p=>JSON.stringify([...p.entries()].filter(([,c])=>c).sort((a,b)=>a[0].localeCompare(b[0])));
 function combine(a,b,op){let out=new Map();const put=(k,v)=>out.set(k,(out.get(k)||0)+v);if(op==="*"){for(const [k,v] of a)for(const [l,w] of b){const ex=k.split(",").map((x,i)=>+x+ +l.split(",")[i]).join(",");put(ex,v*w)}}else{for(const [k,v] of a)put(k,v);for(const [k,v] of b)put(k,op==="+"?v:-v)}return new Map([...out].filter(([,v])=>v))}
 const levels=Array.from({length:6},()=>[]),all=new Map();let attempted=0;
 function add(p,expr,size){attempted++;const key=canon(p);if(all.has(key))return;const m={p,expr,size,key,degree:Math.max(0,...[...p.keys()].map(k=>k.split(",").reduce((s,x)=>s+ +x,0)))};all.set(key,m);levels[size].push(m)}
 for(let i=0;i<4;i++){const k=vars.map((_,j)=>Number(i===j)).join(",");add(new Map([[k,1]]),vars[i],1)}
 for(const c of [0,1,2])add(new Map(c?[[zero,c]]:[]),String(c),1);
 for(let size=3;size<=5;size+=2)for(let i=1;i<size-1;i+=2)for(const a of levels[i])for(const b of levels[size-1-i])for(const op of ["+","-","*"])add(combine(a.p,b.p,op),`(${a.expr}${op}${b.expr})`,size);
 const catalog=[...all.values()];
 const networks={diamond:{paths:[[0,1],[2,3],[0,4,3],[2,4,1]],base:[1,1,1,1,1]},bypass:{paths:[[0],[1,2],[3,4],[1,5,4],[3,5,2]],base:[2,1,1,1,1,1]}};
 function specimen(net,seq,probe){const {paths,base}=net,w=base.map(()=>0);let repeats=0;seq.forEach((r,i)=>{for(const e of paths[r])w[e]++;if(i&&r===seq[i-1])repeats++});return {seq,probe,v:[w[0],w[4],repeats,Number(paths[probe].includes(3))],baseline:paths[probe].reduce((s,e)=>s+base[e]+w[e],0)}}
 function pool(net,length){const n=net.paths.length,out=[];for(let j=0;j<n**length;j++){let m=j,seq=Array.from({length},()=>{const a=m%n;m=Math.floor(m/n);return a});for(let p=0;p<n;p++)out.push(specimen(net,seq,p))}return out}
 function sample(pool,count,seed){let s=seed>>>0;const out=[],seen=new Set();while(out.length<count){s=(Math.imul(1664525,s)+1013904223)>>>0;const i=s%pool.length;if(!seen.has(i)){seen.add(i);out.push(pool[i])}}return out}
 // Deterministic disjoint observation sets frozen before outcomes, not selected for truth functions.
 const train=[...sample(pool(networks.diamond,2),24,11),...sample(pool(networks.diamond,3),32,27),...sample(pool(networks.diamond,4),40,91)];
 const valid=sample(pool(networks.diamond,5),64,117),challenge=sample(pool(networks.diamond,6),64,333),transfer=sample(pool(networks.bypass,5),64,444);
 const evaluate=(m,s)=>[...m.p].reduce((sum,[k,c])=>sum+c*k.split(",").reduce((v,e,i)=>v*s.v[i]**Number(e),1),0);
 const codes=catalog.map(m=>train.map(s=>evaluate(m,s)));
 const mismatch=(a,b)=>a.reduce((n,v,i)=>n+Number(v!==b[i]),0);
 const fixtures=[
 {id:"bilinear coupling",f:([x,y])=>x*y},
 {id:"compound gain",f:([x,y])=>x*(y+1)},
 {id:"signed residual",f:([x,y,z])=>x*y-z},
 {id:"quadratic feedback",f:([x,y,z])=>x*x+z},
 {id:"conditional route coupling",f:([x,y,z,q])=>x*y*q},
 {id:"absolute threshold outside grammar",f:([x,y])=>Math.max(0,x-y-1)},
 {id:"late alias",f:([x,y],s)=>x*y+(s.seq.length>=6?7:0)},
 {id:"unmodeled sensor offset or physical offset",f:([x,y])=>x*y+1},
 {id:"higher degree outside budget",f:([x,y,z])=>x*x*y*y}
 ];
 function fit(y,affine=false){let best=Infinity,selected=[],examined=0;for(let i=0;i<catalog.length;i++){const m=catalog[i];if(affine&&m.degree>1)continue;examined++;if(m.size>best)continue;const e=mismatch(codes[i],y);if(e<=1){if(m.size<best){best=m.size;selected=[]}selected.push({index:i,expr:m.expr,size:m.size,degree:m.degree,mismatches:e,polynomial:JSON.parse(m.key)})}}return {selected,examined}}
 function solve(f,corrupt){
 const obs=s=>f.f(s.v,s),d=train.map(obs),v=valid.map(obs);if(corrupt){d[7]+=101;v[13]-=103}
 const affine=fit(d,true),fitAll=fit(d);const c=fitAll.selected;
 if(c.length!==1)return {id:f.id,corrupt,decision:c.length?"HOLD_AMBIGUOUS":"HOLD_GRAMMAR",affineCandidates:affine.selected.length,candidates:c};
 const chosen=c[0],m=catalog[chosen.index],val=mismatch(valid.map(s=>evaluate(m,s)),v),later=mismatch(challenge.map(s=>evaluate(m,s)),challenge.map(obs)),other=mismatch(transfer.map(s=>evaluate(m,s)),transfer.map(obs));
 return {id:f.id,corrupt,decision:val<=1?"SUPPORTED_WITHIN_GRAMMAR":"HOLD_VALIDATION",affineCandidates:affine.selected.length,candidate:chosen,validationMismatches:val,laterMismatches:later,transferMismatches:other,trainObserved:d,validationObserved:v};
 }
 const results=fixtures.flatMap(f=>[solve(f,false),solve(f,true)]);
 return {schema:"fieldwork.convergence-006.v1",status:"FINITE_SYNTHETIC_SYMBOLIC_SEARCH",assumptions:"Original additive wear baseline known; residual given as exact integer output minus baseline. Route prefixes imposed/resettable. Variables x=edge0 wear, y=edge4 wear, z=consecutive route repeats, q=probe includes edge3. Integer polynomial grammar with leaves x,y,z,q,0,1,2 and binary +,-,*; <=5 AST nodes. Canonical polynomial deduplication independent of any observations. Select unique smallest tree within one discovery mismatch, then freeze and validate on disjoint longer inputs. No physical mechanism identification; one predetermined corruption per phase tested, not exhaustive faults.",grammar:{vars,primitives:["0","1","2","+","-","*"],nodeLimit:5,attempted,distinct:catalog.length,bySize:[1,3,5].map(size=>({size,count:levels[size].length})),affine:catalog.filter(m=>m.degree<=1).length},samples:{train,valid,challenge,transfer},results};
})();
console.log(JSON.stringify(result,null,2));
