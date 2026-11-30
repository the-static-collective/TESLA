'use strict';
const prior=require('./result.json');
console.log(JSON.stringify((function streaming(prior){
 const width=n=>n<=1n?0:(n-1n).toString(2).length;
 return {schema:"fieldwork.convergence-009.streaming.v1",status:"EXACT_FINITE_STREAMING_RANK_HELD",method:"Count prefix histories per endpoint, rank predecessor blocks in deterministic order, carry rank within actual endpoint class; append event by offset+old rank. Decode backward by locating predecessor block. Trusted exact endpoint, known model/context/horizon, bit length and rank framing. This is a mutable accumulator, not append-only witness chain.",fixtures:prior.fixtures.map(f=>{
 const Z=f.initialStates,T=f.horizon,ops=f.ops,apply=(i,z)=>ops[i].a*z+ops[i].b;
 const counts=[new Map(Z.map(z=>[z,1n]))],blocks=[null];for(let t=1;t<=T;t++){const c=new Map(),b=new Map();for(const [z,n] of [...counts[t-1]].sort((a,b)=>a[0]-b[0]))for(let i=0;i<ops.length;i++){const out=apply(i,z),offset=c.get(out)||0n;if(!b.has(out))b.set(out,[]);b.get(out).push({z,i,offset,n});c.set(out,offset+n)}counts.push(c);blocks.push(b)}
 let checked=0,sum=0,min=Infinity,max=0,peak=0,seen=new Map(),trace=null;
 function decode(z,rank){const word=[];for(let t=T;t>=1;t--){const p=blocks[t].get(z).find(p=>rank>=p.offset&&rank<p.offset+p.n);if(!p)throw Error("invalid rank");rank-=p.offset;z=p.z;word.unshift(p.i)}if(rank!==0n)throw Error("initial rank");return {z,word}}
 function walk(initial,z,rank,word,history){const t=word.length;if(t===T){const d=decode(z,rank);if(d.z!==initial||d.word.join()!=word.join())throw Error("decode");if(!seen.has(z))seen.set(z,new Set());if(seen.get(z).has(rank))throw Error("rank collision");seen.get(z).add(rank);const b=width(counts[T].get(z));checked++;sum+=b;min=Math.min(min,b);max=Math.max(max,b);if(!trace&&b>=10)trace={initial,word:word.map(i=>ops[i].id),history,endpoint:z,rank:rank.toString(),bits:b};return}
 for(let i=0;i<ops.length;i++){const out=apply(i,z),p=blocks[t+1].get(out).find(p=>p.z===z&&p.i===i);const r=p.offset+rank;if(r>=counts[t+1].get(out))throw Error("rank");const b=width(counts[t+1].get(out));peak=Math.max(peak,b);walk(initial,out,r,[...word,i],[...history,{t:t+1,z:out,rank:r.toString(),bits:b}])}}
 for(const z of Z)walk(z,z,0n,[],[{t:0,z,rank:"0",bits:0}]);
 if(checked!==f.histories||[...counts[T]].some(([z,n])=>BigInt(seen.get(z).size)!==n)||max!==f.fullHistory.offlineEndpointRankLowerBound.fixedWidthWorstCase||Math.abs(sum/checked-f.fullHistory.offlineEndpointRankLowerBound.meanEndpointConditionalWidth)>1e-12)throw Error("bound disagreement");
 return {context:f.context,checked,mean:sum/checked,min,max,peak,conditionalWidthBoundMatched:true,trace};
 }),limits:"Exact counts may grow exponentially in bits and reachable states. Precompute tables from known finite model, not future actual transitions. The rank is optimal fixed-width per known endpoint, not globally optimal for all coding/framing schemes. Mutable compressed rank is not an independently attributable receipt; intermediate replay/verification, fault protection, privacy, model uncertainty and table cost require separate analysis."};
})(prior),null,2));
