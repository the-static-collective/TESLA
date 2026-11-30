'use strict';
const relations=require('../../dictionary/relations.json');
console.log(JSON.stringify((function run(rel){
 const configs=[{name:"nondegenerate",x:2,y:3,q:1},{name:"degenerate",x:0,y:2,q:0},{name:"signed context transfer",x:1,y:-2,q:0}],Z=[-4,-3,-2,-1,0,1,2,3],T=5;
 const width=n=>n<=1?0:Math.ceil(Math.log2(n)),bits=(n,w)=>w?n.toString(2).padStart(w,"0"):"";
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function solve(c){
 const ops=rel.ops.map(o=>({id:o.id,a:o.a,b:o.b.reduce((s,[k,v])=>{const e=k.split(",").map(Number);return s+v*c.x**e[0]*c.y**e[1]*c.q**e[2]},0)}));
 const apply=(i,z)=>ops[i].a*z+ops[i].b;
 const layers=[new Set(Z)],fibers=[null];for(let t=1;t<=T;t++){const f=new Map();for(const z of [...layers[t-1]].sort((a,b)=>a-b))for(let i=0;i<ops.length;i++){const out=apply(i,z);if(!f.has(out))f.set(out,[]);f.get(out).push({z,i})}fibers.push(f);layers.push(new Set(f.keys()))}
 function rankReceipt(t,z,i){const out=apply(i,z),f=fibers[t].get(out),r=f.findIndex(p=>p.z===z&&p.i===i);if(r<0)throw Error("Missing predecessor");return bits(r,width(f.length))}
 function decode(out,receipt){let word=[],z=out,s=receipt;for(let t=T;t>=1;t--){const f=fibers[t].get(z);if(!f)return null;const w=width(f.length);if(s.length<w)return null;const r=w?parseInt(s.slice(-w),2):0;if(r>=f.length)return null;if(w)s=s.slice(0,-w);const p=f[r];word.unshift(p.i);z=p.z}return s.length?null:{initial:z,word}}
 const words=[];function walk(w){if(w.length===T){words.push(w);return}for(let i=0;i<ops.length;i++)walk([...w,i])}walk([]);
 const finals=new Map(),knownWord={cases:0,zeroBits:0,threeBits:0,checks:0},local={checks:0,sum:0,min:Infinity,max:0,histogram:{},parityChecks:0},baseline={sum:0,min:Infinity,max:0},examples=[];
 // Fixed word: capture rank of pre-state at first zero-slope transition, among reachable prefix states for that word.
 for(const w of words){const first=w.findIndex(i=>ops[i].a===0);const before=first>=0?Z.map(z=>w.slice(0,first).reduce((s,i)=>apply(i,s),z)):null;
 if(before&&new Set(before).size!==Z.length)throw Error("Prefix not injective");
 for(const initial of Z){let z=initial,receipt="",stateReceipt="",states=[z];for(let t=1;t<=T;t++){const i=w[t-1];if(t-1===first)stateReceipt=bits(before.indexOf(z),width(before.length));receipt+=rankReceipt(t,z,i);z=apply(i,z);states.push(z)}
 let recovered=z;if(first<0){for(let t=T-1;t>=0;t--){const o=ops[w[t]];recovered=(recovered-o.b)/o.a}}else{recovered=before[parseInt(stateReceipt,2)];for(let t=first-1;t>=0;t--){const o=ops[w[t]];recovered=(recovered-o.b)/o.a}}
 if(recovered!==initial)throw Error("Known word recovery");knownWord.cases++;knownWord.checks++;if(stateReceipt.length===0)knownWord.zeroBits++;else if(stateReceipt.length===3)knownWord.threeBits++;else throw Error("Receipt length");
 const decoded=decode(z,receipt);if(!decoded||decoded.initial!==initial||!eq(decoded.word,w))throw Error("History decode failed");
 const n=receipt.length;local.checks++;local.sum+=n;local.min=Math.min(local.min,n);local.max=Math.max(local.max,n);local.histogram[n]=(local.histogram[n]||0)+1;
 // parity over the entire framed receipt: detects any one bit flip, not correction.
 const parity=s=>[...s].reduce((a,b)=>a^Number(b),0);const framed=receipt+String(parity(receipt));for(let k=0;k<framed.length;k++){const damaged=framed.slice(0,k)+(framed[k]==="0"?"1":"0")+framed.slice(k+1);if(parity(damaged)!==1)throw Error("Parity detection");local.parityChecks++}
 const logCost=T*width(ops.length)+stateReceipt.length;baseline.sum+=logCost;baseline.min=Math.min(baseline.min,logCost);baseline.max=Math.max(baseline.max,logCost);
 if(!finals.has(z))finals.set(z,{count:0,witnesses:[]});const f=finals.get(z);f.count++;if(f.witnesses.length<2)f.witnesses.push({initial,word:w.map(i=>ops[i].id),states,receipt,stateReceipt});
 }}
 const count=knownWord.cases;let weighted=0,entropy=0,maxFiber=0,worst=null;for(const [end,f] of finals){weighted+=f.count*width(f.count);entropy+=f.count*Math.log2(f.count);if(f.count>maxFiber){maxFiber=f.count;worst={end,count:f.count,witnesses:f.witnesses}}}
 const lower={maxEndpointFiber:maxFiber,fixedWidthWorstCase:width(maxFiber),meanEndpointConditionalWidth:weighted/count,conditionalEntropyUniform:entropy/count,collision:worst};
 if(local.sum/count+1e-12<entropy/count)throw Error("Impossible coding cost");
 // Demonstrate dropped bit cannot be guaranteed recoverable: find two valid transcripts equal after removal of their final bit (same endpoint and length).
 const drop=new Map();let dropWitness=null;
 for(const w of words){if(dropWitness)break;for(const initial of Z){let z=initial,s="";for(let t=1;t<=T;t++){s+=rankReceipt(t,z,w[t-1]);z=apply(w[t-1],z)}if(!s.length)continue;const k=JSON.stringify([z,s.slice(0,-1)]);const a=drop.get(k);if(a&&a.receipt!==s){dropWitness={endpoint:z,remaining:s.slice(0,-1),first:a,second:{initial,word:w.map(i=>ops[i].id),receipt:s}};break}drop.set(k,{initial,word:w.map(i=>ops[i].id),receipt:s})}}
 return {context:c,horizon:T,initialStates:Z,ops,words:words.length,histories:count,endpointCount:finals.size,layerStateCounts:layers.map(s=>s.size),knownWord,fullHistory:{localReceipt:{...local,mean:local.sum/count},opcodeAndFirstOverwrite:{...baseline,mean:baseline.sum/count},offlineEndpointRankLowerBound:lower},dropWitness};
 }
 return {schema:"fieldwork.convergence-009.v1",status:"FINITE_SYNTHETIC_WITNESS_ALGEBRA_HELD",contract:"Six affine state updates from 008; context x,y,q fixed and trusted, initial z one of 8 integers -4..3, exactly 5 operators, all sequences allowed, endpoint exact and trusted. Local receipt index is chosen at transition time from known time-layer predecessor fiber, without future actual states. Decode backwards from endpoint using time, context, deterministic fiber ordering and receipt bit length. Uniform histories for averages. Rank of known-word first overwrite uses full known prefix, not unknown-word decoding. No authentication or physical validation.",source:{path:"dictionary/relations.json",blob:"c4cb9c988feba418f3a7fcf8c3007a302d593600"},fixtures:configs.map(solve)}
})(relations),null,2));
