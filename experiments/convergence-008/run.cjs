'use strict';
const registry=require('../../dictionary/registry.json');
console.log(JSON.stringify((function run(reg){
 const entries=reg.operators;
 const tidy=p=>[...p].filter(([,v])=>v!==0).sort((a,b)=>a[0].localeCompare(b[0]));
 function sum(a,b,k=1){const p=new Map(a);for(const [m,v] of b)p.set(m,(p.get(m)||0)+k*v);return tidy(p)}
 const scale=(p,k)=>tidy(p.map(([m,v])=>[m,k*v]));
 const identity={a:1,b:[]};
 function lift(o){let a=1,b=[];for(const [m,c] of o.polynomial){const [x,y,z,q]=m.split(",").map(Number);if(z===1&&x===0&&y===0&&q===0)a+=c;else if(z===0)b.push([[x,y,q].join(","),c]);else throw Error("Lift outside affine-z contract")}return {a,b:tidy(b)}}
 const ops=entries.map(o=>({id:o.id+"@"+o.version,name:o.name,expression:o.expression,...lift(o)}));
 const key=m=>JSON.stringify([m.a,m.b]);
 // first f, then g.
 const compose=(f,g)=>({a:g.a*f.a,b:sum(scale(f.b,g.a),g.b)});
 function value(b,x,y,q){return b.reduce((s,[m,c])=>{const e=m.split(",").map(Number);return s+c*x**e[0]*y**e[1]*q**e[2]},0)}
 const evalAt=(f,s)=>f.a*s.z+value(f.b,s.x,s.y,s.q);
 const states=[];for(const x of [-2,-1,0,1,2])for(const y of [-2,-1,0,1,2])for(const z of [-2,-1,0,1,2])for(const q of [0,1])states.push({x,y,z,q});
 const relationships=[];let pairChecks=0;
 for(let i=0;i<ops.length;i++)for(let j=i;j<ops.length;j++){
  const f=ops[i],g=ops[j],fg=compose(f,g),gf=compose(g,f),commutes=key(fg)===key(gf);
  const witness=states.find(s=>evalAt(fg,s)!==evalAt(gf,s))||null;
  if(commutes===!!witness)throw Error("Symbolic/sampled commutation disagreement");
  for(const s of states){if(evalAt(fg,s)!==evalAt(g,{...s,z:evalAt(f,s)}))throw Error("Composition disagreement");if(evalAt(gf,s)!==evalAt(f,{...s,z:evalAt(g,s)}))throw Error("Reverse composition disagreement");pairChecks+=2}
  relationships.push({first:f.id,second:g.id,commutes,firstThenSecond:fg,secondThenFirst:gf,delta:sum(fg.b,gf.b,-1),witness:witness?{input:witness,firstThenSecond:evalAt(fg,witness),secondThenFirst:evalAt(gf,witness)}:null,mutualInverse:key(fg)===key(identity)&&key(gf)===key(identity)});
 }
 const information=ops.map(o=>{
  let classification=o.a===0?"ERASES_Z":Math.abs(o.a)===1?"INTEGER_BIJECTION":"INJECTIVE_NOT_SURJECTIVE_ON_Z";
  let roundTrips=0;for(const s of states){const out=evalAt(o,s);if(o.a){const n=out-value(o.b,s.x,s.y,s.q);if(n%o.a!==0||n/o.a!==s.z)throw Error("Inverse failure");roundTrips++}}
  const s={x:2,y:3,z:1,q:1},second={...s,z:2};
  return {id:o.id,classification,inverse:o.a?"z=(output-b(x,y,q))/"+o.a:null,imageCondition:o.a?"(output-b) divisible by "+Math.abs(o.a):"output=b",roundTrips,collision:o.a===0?{first:s,second,output:evalAt(o,s)}:null,unreachableExample:Math.abs(o.a)>1?{context:s,output:value(o.b,s.x,s.y,s.q)+1}:null}
 });
 function enumerate(dedup){let layer=[{map:identity,word:[]}],seen=new Map([[key(identity),{map:identity,word:[],at:0}]]),attempts=0,depths=[];
 for(let depth=1;depth<=5;depth++){let next=[];for(const row of layer)for(const o of ops){const m=compose(row.map,o),k=key(m),word=[...row.word,o.id];attempts++;const fresh=!seen.has(k);if(fresh)seen.set(k,{map:m,word,at:attempts});if(!dedup||fresh)next.push({map:m,word})}depths.push({depth,attempts,frontier:next.length,unique:seen.size});layer=next}
 return {seen,attempts,depths}}
 const raw=enumerate(false),smart=enumerate(true);
 if(raw.seen.size!==smart.seen.size||[...raw.seen].some(([k,v])=>!smart.seen.has(k)||smart.seen.get(k).word.length!==v.word.length))throw Error("Reachability or shortest length changed");
 const targets=[[0,3,0,3],[2,0,3,1],[4,5,0,4,3],[3,3,3,3,3],[1,1,1,1,1],[5,2,4,0,1],[0,1,4,5,0],[3,0,3,2,3],[2,3,2,3,2],[5,5,4,4,1],[1,3,4,0,5],[4,4,4,4,4]];
 const budget=1000;
 const challenges=targets.map(word=>{const m=word.reduce((s,i)=>compose(s,ops[i]),identity),k=key(m),a=raw.seen.get(k),b=smart.seen.get(k);return {targetWord:word.map(i=>ops[i].id),canonical:m,shortest:b.word,rawFirstAttempt:a.at,dedupFirstAttempt:b.at,rawWithinBudget:a.at<=budget,dedupWithinBudget:b.at<=budget}});
 return {schema:"fieldwork.convergence-008.v1",status:"SYNTHETIC_EXACT_RELATION_GRAMMAR_HELD",contract:"Explicit experimental lift T_p(x,y,z,q)=(x,y,z+p(x,y,z,q),q). x,y,q fixed across composition; x,y,z integers, q binary. Source scalar polynomial is not itself a state transition. Lifts are proposed, not inferred dynamics. All six are affine in z with integer constant slope. Canonical map a*z+b(x,y,q); b has degree <=1 in q.",source:{path:"dictionary/registry.json",blob:"3c47b416445edc4409c55b52fe6843847089f337"},ops,relationships,information,checks:{sampleStates:states.length,compositionChecks:pairChecks,inverseRoundTrips:information.reduce((s,r)=>s+r.roundTrips,0)},benchmark:{maxWordLength:5,budget,raw:{attempts:raw.attempts,distinct:raw.seen.size,depths:raw.depths},dedup:{attempts:smart.attempts,distinct:smart.seen.size,depths:smart.depths},sameReachabilityAndShortestLengths:true,challenge:{rawWithinBudget:challenges.filter(x=>x.rawWithinBudget).length,dedupWithinBudget:challenges.filter(x=>x.dedupWithinBudget).length,targets:challenges}},limits:"Exact finite-word reachability under declared lift, not physical simulation or proof about the source scalar operators' intrinsic commutation. Integer inverse conditional on image. Synthetic investigator-selected targets and deterministic enumeration order; composition attempts not runtime, storage or total compute. No independent review or native donor execution."}
})(registry),null,2));
