'use strict';
const prior=require('./result.json');
console.log(JSON.stringify((function inherit(prior){
 const vars=prior.grammar.vars,zero="0,0,0,0",source=prior.results.find(r=>r.id==="bilinear coupling"&&!r.corrupt&&r.decision==="SUPPORTED_WITHIN_GRAMMAR");
 if(!source||source.validationMismatches||source.laterMismatches||source.transferMismatches)throw Error("Missing qualified exploratory donor");
 const macro=new Map(source.candidate.polynomial),macroCost=source.candidate.size;
 function generate(useMacro){const levels=Array.from({length:6},()=>[]),catalog=new Map();let attempts=0;const key=p=>JSON.stringify([...p].filter(([,v])=>v).sort((a,b)=>a[0].localeCompare(b[0])));
 function add(p,expr,size,expanded){attempts++;const k=key(p);if(catalog.has(k))return;const m={p,expr,size,expanded};catalog.set(k,m);levels[size].push(m)}
 function op(a,b,o){let out=new Map(),put=(k,v)=>out.set(k,(out.get(k)||0)+v);if(o==="*"){for(const [k,v] of a)for(const [l,w] of b)put(k.split(",").map((x,i)=>+x+ +l.split(",")[i]).join(","),v*w)}else{for(const [k,v] of a)put(k,v);for(const [k,v] of b)put(k,o==="+"?v:-v)}return new Map([...out].filter(([,v])=>v))}
 for(let i=0;i<4;i++)add(new Map([[vars.map((_,j)=>Number(j===i)).join(","),1]]),vars[i],1,1);
 for(const c of [0,1,2])add(new Map(c?[[zero,c]]:[]),String(c),1,1);
 if(useMacro)add(macro,"H001(x,y)",1,macroCost);
 for(let s=3;s<=5;s+=2)for(let i=1;i<s-1;i+=2)for(const a of levels[i])for(const b of levels[s-1-i])for(const o of ["+","-","*"])add(op(a.p,b.p,o),`(${a.expr}${o}${b.expr})`,s,1+a.expanded+b.expanded);
 return {models:[...catalog.values()],attempts};
 }
 const base=generate(false),aug=generate(true);const evaluate=(p,s)=>[...p].reduce((a,[k,c])=>a+c*k.split(",").reduce((v,e,i)=>v*s.v[i]**Number(e),1),0);
 const fixtures=[{id:"previously-held degree-four feedback",f:([x,y])=>(x*y)**2},{id:"new accumulated feedback",f:([x,y,z])=>(x*y)**2+z},{id:"new modulation",f:([x,y,z])=>x*y*(z+1)},{id:"outside both grammars",f:([x,y])=>Math.max(0,x-y-1)}];
 const tr=prior.samples.train,va=prior.samples.valid,te=prior.samples.challenge,tx=prior.samples.transfer;
 function fit(g,f){const ys=tr.map(s=>f(s.v));ys[7]+=101;const vv=va.map(s=>f(s.v));vv[13]-=103;let min=Infinity,c=[];const mismatch=(samples,obs,m)=>samples.reduce((a,s,i)=>a+Number(evaluate(m.p,s)!==obs[i]),0);for(const m of g.models){if(m.size>min||mismatch(tr,ys,m)>1)continue;if(m.size<min){min=m.size;c=[]}c.push(m)}if(c.length!==1)return {state:c.length?"HOLD_AMBIGUOUS":"HOLD_GRAMMAR",candidates:c.map(m=>m.expr)};const m=c[0],v=mismatch(va,vv,m);return {state:v<=1?"SUPPORTED_WITHIN_GRAMMAR":"HOLD_VALIDATION",expr:m.expr,macroNodes:m.size,expandedPrimitiveNodes:m.expanded,validationMismatches:v,challengeMismatches:mismatch(te,te.map(s=>f(s.v)),m),transferMismatches:mismatch(tx,tx.map(s=>f(s.v)),m)}}
 return {schema:"fieldwork.convergence-006.inheritance.v1",status:"EXPLORATORY_HELD_DONOR",donor:{expr:source.candidate.expr,polynomial:source.candidate.polynomial,primitiveNodes:macroCost},baseline:{distinct:base.models.length,attempts:base.attempts},augmented:{distinct:aug.models.length,attempts:aug.attempts},results:fixtures.map(f=>({id:f.id,baseline:fit(base,f.f),inherited:fit(aug,f.f)})),limits:"Same investigator and reused probe sets; target functions chosen to challenge composition. Held donor used only as experimental macro, not admitted capability. Macro count differs from expanded primitive count; no fixed-compute efficiency or global minimality claim. One fixed corruption per phase."};
})(prior),null,2));
