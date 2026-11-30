'use strict';
const prior=require('../convergence-006/result.json');
console.log(JSON.stringify((function run(prior){
 const vars=prior.grammar.vars, zero="0,0,0,0";
 const canon=p=>JSON.stringify([...p].filter(([,v])=>v).sort((a,b)=>a[0].localeCompare(b[0])));
 function op(a,b,o){const out=new Map(),put=(k,v)=>out.set(k,(out.get(k)||0)+v);if(o==="*"){for(const [k,v] of a)for(const [l,w] of b)put(k.split(",").map((x,i)=>+x+ +l.split(",")[i]).join(","),v*w)}else{for(const [k,v] of a)put(k,v);for(const [k,v] of b)put(k,o==="+"?v:-v)}return new Map([...out].filter(([,v])=>v))}
 const letters=vars.map((_,i)=>new Map([[vars.map((_,j)=>Number(i===j)).join(","),1]])),[x,y,z,q]=letters,one=new Map([[zero,1]]),two=new Map([[zero,2]]);
 const eligible=prior.results.filter(r=>!r.corrupt&&r.decision==="SUPPORTED_WITHIN_GRAMMAR"&&r.validationMismatches===0&&r.laterMismatches===0&&r.transferMismatches===0);
 const dictionary=eligible.map((r,i)=>({schema:"fieldwork.operator.v1",id:"SD-"+String(i+1).padStart(3,"0"),version:1,name:r.id,expression:r.candidate.expr,polynomial:r.candidate.polynomial,primitiveNodes:r.candidate.size,inputs:vars.slice(),domain:"integer synthetic residual features; mathematical polynomial, not physical causal identification",source:{path:"experiments/convergence-006/result.json",blob:"1b5934f1e6b83f94ca3b8ccce7b22ab4f20c25cf",case:r.id},dependencies:[],state:"HELD",limits:"Same-investigator synthetic evidence; not independently admitted. Offset origin not identifiable from residual alone."}));
 const P=(a,b)=>op(a,b,"+"),M=(a,b)=>op(a,b,"*"),S=(a,b)=>op(a,b,"-");
 const h=dictionary.map(d=>new Map(d.polynomial));
 const dev=[["square product",M(h[0],h[0])],["gain times product",M(h[0],h[1])],["product modulated",M(h[0],P(z,one))],["square quadratic",M(h[3],h[3])],["quadratic modulated",M(h[3],P(y,one))],["signed squared",M(h[2],h[2])],["simple sum",P(x,y)],["cube x",M(M(x,x),x)]];
 const test=[["product square plus repeats",P(M(h[0],h[0]),z)],["product scaled",M(h[0],P(q,two))],["quadratic times product",M(h[3],h[0])],["quadratic squared plus y",P(M(h[3],h[3]),y)],["quadratic doubled",M(h[3],two)],["signed product",M(h[2],h[0])],["conditional squared",M(h[4],h[4])],["offset squared",M(h[5],h[5])],["simple difference",S(x,y)],["repeat cube",M(M(z,z),z)],["new fifth-degree target",M(M(M(h[0],h[0]),x),one)]];
 const budget=4000;
 function build(indices){const levels=Array.from({length:6},()=>[]),catalog=new Map();let attempts=0;function add(p,expr,size,expanded){attempts++;let k=canon(p);if(catalog.has(k))return;const m={p,expr,size,expanded,firstAttempt:attempts};catalog.set(k,m);levels[size].push(m)}
 letters.forEach((p,i)=>add(p,vars[i],1,1));for(const c of [0,1,2])add(new Map(c?[[zero,c]]:[]),String(c),1,1);
 for(const i of indices)add(h[i],dictionary[i].id,1,dictionary[i].primitiveNodes);
 for(let s=3;s<=5;s+=2)for(let i=1;i<s-1;i+=2)for(const a of levels[i])for(const b of levels[s-1-i])for(const o of ["+","-","*"])add(op(a.p,b.p,o),`(${a.expr}${o}${b.expr})`,s,1+a.expanded+b.expanded);
 return {catalog,attempts}
 }
 function score(g,targets){const rows=targets.map(([name,p])=>{const m=g.catalog.get(canon(p));return {name,reachable:!!m,withinAttemptBudget:!!m&&m.firstAttempt<=budget,expression:m?.expr??null,nodes:m?.size??null,expandedNodes:m?.expanded??null,firstAttempt:m?.firstAttempt??null}});return {reachable:rows.filter(r=>r.reachable).length,withinBudget:rows.filter(r=>r.withinAttemptBudget).length,rows}}
 const candidates=[[]];for(let i=0;i<h.length;i++){candidates.push([i]);for(let j=i+1;j<h.length;j++)candidates.push([i,j])}
 const evaluated=candidates.map(indices=>{const g=build(indices),s=score(g,dev);return {indices,dev:s.withinBudget,reachable:s.reachable,attempts:g.attempts}}).sort((a,b)=>b.dev-a.dev||b.reachable-a.reachable||a.indices.length-b.indices.length||a.attempts-b.attempts||a.indices.join().localeCompare(b.indices.join()));
 const selected=evaluated[0].indices;
 const regimes=[{name:"primitives only",indices:[]},{name:"all held operators",indices:h.map((_,i)=>i)},{name:"development-selected vocabulary",indices:selected}].map(r=>{const g=build(r.indices);return {name:r.name,active:r.indices.map(i=>dictionary[i].id),distinct:g.catalog.size,attempts:g.attempts,development:score(g,dev),challenge:score(g,test)}});
 // Exact polynomial equivalence is scoped to this grammar, not domain causality.
 const equivalence=dictionary.map((d,i)=>({id:d.id,canonical:canon(h[i]),unique:dictionary.filter(a=>canon(new Map(a.polynomial))===canon(h[i])).length===1}));
 if(equivalence.some(e=>!e.unique))throw Error("Duplicate donor");
 return {schema:"fieldwork.convergence-007.v1",status:"EXPLORATORY_HELD_DICTIONARY",budget:{representationNodes:5,generationAttempts:budget,selection:"choose <=2 macros using development coverage at 4000 attempts, then full coverage, fewer macros, fewer total attempts, deterministic index order"},dictionary,equivalence,developmentSelection:evaluated,regimes,limits:"Exact target polynomial reachability, not observation fitting. Workloads investigator-designed; challenge targets not used in subset ranking, but same-author and not blind. Count generation attempts (including duplicates), not runtime; all catalogs generated to completion and prefix budget scored by first attempt. Macro vs primitive budgets unequal. Fixed enumeration order matters. No admission or live donor invocation."};
})(prior),null,2));
