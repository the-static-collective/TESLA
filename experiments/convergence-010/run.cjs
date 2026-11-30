'use strict';
const prior=require('../convergence-009/result.json');
console.log(JSON.stringify((function run(prior){
 const P=521,mod=x=>((x%P)+P)%P,inv=Array(P).fill(0);for(let x=1;x<P;x++)for(let y=1;y<P;y++)if(mod(x*y)===1){inv[x]=y;break}
 const rows=[[1,0],[0,1],[1,1],[1,2],[1,3]],pairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){const [a,b]=rows[i],[c,d]=rows[j],det=mod(a*d-b*c);if(!det)throw Error("Non-MDS rows");pairs.push({i,j,a,b,c,d,k:inv[det]})}
 const enc=(a,b)=>rows.map(([x,y])=>mod(x*a+y*b));
 function dec(shards){if(shards.filter(v=>v!==null).length<4)return {state:"HOLD_INSUFFICIENT_SHARDS"};const found=new Map();for(const {i,j,a,b,c,d,k} of pairs){const u=shards[i],v=shards[j];if(u===null||v===null)continue;const x=mod(k*(d*u-b*v)),y=mod(k*(a*v-c*u)),word=enc(x,y);if(word.reduce((n,w,k)=>n+Number(shards[k]!==null&&w!==shards[k]),0)<=1)found.set(x+","+y,[x,y])}return found.size===1?{state:"DECODED",payload:[...found.values()][0]}:{state:found.size?"HOLD_AMBIGUOUS":"HOLD_INCONSISTENT"}}
 const width=n=>n<=1?0:Math.ceil(Math.log2(n));
 function solve(f){
  const ops=f.ops,Z=f.initialStates,T=f.horizon,C=2,apply=(i,z)=>ops[i].a*z+ops[i].b;
  function words(n){let a=[[]];for(let k=0;k<n;k++)a=a.flatMap(w=>ops.map((_,i)=>[...w,i]));return a}
  const prefixWords=words(C),suffixWords=words(T-C),fullWords=words(T);
  const prefixes=[];for(const z of Z)for(const w of prefixWords)prefixes.push({initial:z,word:w,mid:w.reduce((s,i)=>apply(i,s),z)});
  const suffixes=new Map();for(const mid of new Set(prefixes.map(p=>p.mid))){const by=new Map();for(const w of suffixWords){const end=w.reduce((s,i)=>apply(i,s),mid);if(!by.has(end))by.set(end,[]);by.get(end).push(w)}suffixes.set(mid,by)}
  // Prefix global rank is independently available at time 2, suffix rank uses trusted final state.
  const histByEnd=new Map();for(const z of Z)for(const w of fullWords){const end=w.reduce((s,i)=>apply(i,s),z);if(!histByEnd.has(end))histByEnd.set(end,[]);histByEnd.get(end).push({initial:z,word:w})}
  const same=(a,b)=>a.initial===b.initial&&a.word.join()===b.word.join();
  function backup(payload,end){const [a,b]=payload,p=prefixes[a],w=p&&suffixes.get(p.mid).get(end)?.[b];return w?{initial:p.initial,word:[...p.word,...w]}:null}
  function resolve(shards,end,primary){const r=dec(shards),b=r.state==="DECODED"?backup(r.payload,end):null;if(!b)return {state:r.state==="DECODED"?"HOLD_INVALID_PAYLOAD":r.state,primaryPresent:!!primary};if(primary&&!same(primary,b))return {state:"HOLD_CONFLICT"};return {state:"RECOVERED_WITHIN_FAULT_MODEL",history:b}}
  let histories=0,clean=0,representative=0,primaryMissing=0,primaryChecks=0,conflict=0,primarySum=0,suffixSum=0,checkpointPayloadBits=0;let sample=null,lossCases=0,outside=null;
  for(let a=0;a<prefixes.length;a++){const p=prefixes[a];for(const [end,ws] of suffixes.get(p.mid))for(let b=0;b<ws.length;b++){const h={initial:p.initial,word:[...p.word,...ws[b]]},code=enc(a,b),expected=histByEnd.get(end),rank=expected.findIndex(k=>same(k,h));if(rank<0)throw Error("primary rank");const primary=expected[rank];histories++;primarySum+=width(expected.length);suffixSum+=width(ws.length);checkpointPayloadBits+=width(prefixes.length)+width(ws.length);
   const q=resolve(code,end,primary);if(q.state!=="RECOVERED_WITHIN_FAULT_MODEL"||!same(q.history,h))throw Error("clean");clean++;primaryChecks++;
   // For all histories test every ordered lost and corrupted custodian with a deterministic nonzero delta.
   for(let lost=0;lost<5;lost++)for(let bad=0;bad<5;bad++){if(lost===bad)continue;const damaged=code.slice();damaged[lost]=null;damaged[bad]=mod(damaged[bad]+1+(a+b+lost+bad)%520);const r=resolve(damaged,end,null);if(r.state!=="RECOVERED_WITHIN_FAULT_MODEL"||!same(r.history,h))throw Error("fault replay");representative++;primaryMissing++}
   if(!sample&&expected.length>1&&b>0){sample={endpoint:end,prefixIndex:a,suffixIndex:b,primaryRank:rank,primaryBits:width(expected.length),history:h,shards:code};const alternate=expected.find(x=>!same(x,h));if(resolve(code,end,alternate).state!=="HOLD_CONFLICT")throw Error("conflict");conflict++;
    for(let l=0;l<5;l++)for(let bad=0;bad<5;bad++)if(l!==bad)for(let delta=1;delta<P;delta++){const d=code.slice();d[l]=null;d[bad]=mod(d[bad]+delta);const r=resolve(d,end,null);if(r.state!=="RECOVERED_WITHIN_FAULT_MODEL"||!same(r.history,h))throw Error("all values");lossCases++}
    const d=code.slice();d[0]=d[1]=null;if(resolve(d,end,primary).state!=="HOLD_INSUFFICIENT_SHARDS")throw Error("abstention");
   }
  }}
  // Find a same-endpoint alternative sharing prefix, then corrupt three of its four differing shards.
  for(let a=0;a<prefixes.length&&!outside;a++){const p=prefixes[a];for(const [end,ws] of suffixes.get(p.mid)){if(ws.length<2)continue;const trueH={initial:p.initial,word:[...p.word,...ws[0]]},altH={initial:p.initial,word:[...p.word,...ws[1]]},u=enc(a,0),v=enc(a,1),d=u.slice(),diff=u.map((x,i)=>x===v[i]?-1:i).filter(i=>i>=0);for(const i of diff.slice(0,3))d[i]=v[i];const wrong=resolve(d,end,null),guard=resolve(d,end,trueH);if(wrong.state!=="RECOVERED_WITHIN_FAULT_MODEL"||!same(wrong.history,altH)||guard.state!=="HOLD_CONFLICT")throw Error("out-of-budget witness");outside={endpoint:end,truth:trueH,alternative:altH,original:u,received:d,changed:diff.slice(0,3),withoutPrimary:wrong,withIntactPrimary:guard};break}}
  return {context:f.context,histories,checkpoints:prefixes.length,midStates:suffixes.size,primaryMeanBits:primarySum/histories,suffixMeanBits:suffixSum/histories,checkpointAndSuffixMeanBits:checkpointPayloadBits/histories,protectedBackupBits:5*width(P),clean,representativeMixedFaultCases:representative,allNonzeroFaultValuesSampleCases:lossCases,primaryMissingRecovered:primaryMissing,primaryAgreementChecks:primaryChecks,conflictChecks:conflict,sample,outside};
 }
 return {schema:"fieldwork.convergence-010.v1",status:"FINITE_SYNTHETIC_HYBRID_WITNESS_HELD",contract:"Known trusted model/context/endpoint/horizon; time-2 prefix checkpoint globally indexed over 288 prefixes; endpoint-conditioned suffix word rank from time 2 to 5; independent simulated custody of systematic code [a,b,a+b,a+2b,a+3b] modulo prime 521. Full-history endpoint-conditioned primary rank retained separately. One known erasure and one arbitrary field-symbol replacement in backup, trusted record identity and framing. Conflict with valid primary -> HOLD; fewer than four shards -> HOLD under this fault contract. No cryptographic authentication or actual distribution.",field:P,rows,fixtures:prior.fixtures.map(solve)};
})(prior),null,2));
