'use strict';
const result=(function run(){
 const paths=[[0,1],[2,3],[0,4,3],[2,4,1]],base=[1,1,1,1,1],features=["cross-edge gain","cross-edge transfer","repeat history","threshold wear","switch history"];
 const models=[{id:"BASE",c:[0,0,0,0,0]}];
 for(let i=0;i<5;i++)for(let a=1;a<=2;a++){let c=Array(5).fill(0);c[i]=a;models.push({id:`F${i+1}x${a}`,c});for(let j=i+1;j<5;j++)for(let b=1;b<=2;b++){let d=c.slice();d[j]=b;models.push({id:`F${i+1}x${a}+F${j+1}x${b}`,c:d})}}
 function specimen(seq,probe){const w=base.map(()=>0);let repeats=0,switches=0;seq.forEach((r,i)=>{for(const e of paths[r])w[e]++;if(i){if(r===seq[i-1])repeats++;else switches++}});const p=paths[probe],has=e=>Number(p.includes(e));return {seq,probe,base:p.reduce((s,e)=>s+base[e]+w[e],0),f:[w[4]*has(4),w[0]*has(3),repeats*has(0),Math.max(0,w[1]-1)*has(1),switches*has(2)]}}
 const predict=(m,s)=>s.base+s.f.reduce((n,v,i)=>n+v*m.c[i],0);
 function pool(lengths){let all=[];for(const l of lengths)for(let n=0;n<4**l;n++){let x=n,seq=Array.from({length:l},()=>{let q=x%4;x=Math.floor(x/4);return q});for(let p=0;p<4;p++)all.push(specimen(seq,p))}return all}
 const pairs=[];for(let i=0;i<models.length;i++)for(let j=i+1;j<models.length;j++)pairs.push([i,j]);
 function design(pool){const rows=pool.map(s=>({s,v:models.map(m=>predict(m,s))})),need=pairs.map(()=>3),selected=[];while(need.some(x=>x>0)){let best=-1,score=-1;for(let k=0;k<rows.length;k++){if(!rows[k])continue;const v=rows[k].v;let sc=0;for(let p=0;p<pairs.length;p++)if(need[p]>0&&v[pairs[p][0]]!==v[pairs[p][1]])sc++;if(sc>score){score=sc;best=k}}if(score<=0)throw Error("Unseparated model family");let row=rows[best];selected.push(row);rows[best]=null;for(let p=0;p<pairs.length;p++)if(need[p]>0&&row.v[pairs[p][0]]!==row.v[pairs[p][1]])need[p]--}const min=Math.min(...pairs.map(([i,j])=>selected.reduce((n,r)=>n+Number(r.v[i]!==r.v[j]),0)));return {rows:selected,min}}
 const discovery=design(pool([1,2,3,4])),validation=design(pool([5]));
 const D=discovery.rows,V=validation.rows;
 const dist=(a,b)=>a.reduce((n,x,i)=>n+Number(x!==b[i]),0);
 const code=(m,rows)=>rows.map(r=>predict(m,r.s));
 const codesD=models.map(m=>code(m,D)),codesV=models.map(m=>code(m,V));
 function classify(d,v){const candidates=models.map((m,i)=>({id:m.id,index:i,discoveryMismatches:dist(codesD[i],d)})).filter(x=>x.discoveryMismatches<=1);const baselineD=dist(codesD[0],d),baselineV=dist(codesV[0],v);if(!candidates.length)return {state:"HOLD_MODEL_FAMILY",baselineD,baselineV,candidates:[]};if(candidates.length!==1)return {state:"HOLD_AMBIGUOUS",baselineD,baselineV,candidates};const c=candidates[0],validationMismatches=dist(codesV[c.index],v);return {state:validationMismatches<=1?(c.index===0?"BASE_COMPATIBLE":"REVISION_SUPPORTED_WITHIN_FAMILY"):"HOLD_VALIDATION",candidate:c.id,discoveryMismatches:c.discoveryMismatches,validationMismatches,baselineD,baselineV}}
 function faultVariants(v,codes){const out=[v];for(let i=0;i<v.length;i++){const vals=[...new Set(codes.map(c=>c[i]))];const outside=Math.max(...vals)+100;for(const x of [...vals,outside])if(x!==v[i]){const w=v.slice();w[i]=x;out.push(w)}}return out}
 let count=0,clean=0,oneD=0,oneV=0,both=0;for(let i=0;i<models.length;i++){const dv=faultVariants(codesD[i],codesD),vv=faultVariants(codesV[i],codesV);for(let a=0;a<dv.length;a++)for(let b=0;b<vv.length;b++){const r=classify(dv[a],vv[b]);if(r.candidate!==models[i].id||r.state!==(i===0?"BASE_COMPATIBLE":"REVISION_SUPPORTED_WITHIN_FAMILY"))throw Error("In-family recovery failed");count++;if(!a&&!b)clean++;else if(a&&!b)oneD++;else if(!a&&b)oneV++;else both++}}
 const unknowns=[
 {id:"three simultaneous terms",fn:s=>s.base+s.f[0]+s.f[1]+s.f[2]},
 {id:"unmodeled negative coupling",fn:s=>s.base-2*s.f[1]},
 {id:"late-onset mechanism",fn:s=>s.base+(s.seq.length>=5?7:0)},
 {id:"beyond experimental horizon",fn:s=>s.base+(s.seq.length>=6?7:0)},
 {id:"alias of an extension until later",fn:s=>s.base+s.f[0]+(s.seq.length>=6?7:0)}
 ];
 const outsider=unknowns.map(u=>{const d=D.map(r=>u.fn(r.s)),v=V.map(r=>u.fn(r.s));const r=classify(d,v);const challenge=specimen([0,1,2,3,0,1],2);const chosen=models.find(m=>m.id===r.candidate);return {id:u.id,...r,discovery:d,validation:v,laterChallenge:{specimen:challenge,actual:u.fn(challenge),predicted:chosen?predict(chosen,challenge):null}}});
 return {schema:"fieldwork.convergence-005.v1",status:"FINITE_SYNTHETIC_MODEL_REVISION",assumptions:"Controlled resettable route-prefix interventions, exact scalar outputs, independent budget at most one arbitrary replacement per phase, known baseline and declared finite feature grammar. Discovery and validation schedules designed from candidate predictions only before outcomes; disjoint prefix lengths. No unknown-world guarantees.",features,models,discovery:{probes:D.map(r=>r.s),minimumDistance:discovery.min},validation:{probes:V.map(r=>r.s),minimumDistance:validation.min},inFamily:{total:count,clean,oneDiscoveryOnly:oneD,oneValidationOnly:oneV,bothPhases:both,allRecovered:true},outsideFamily:outsider};
})();
console.log(JSON.stringify(result,null,2));
