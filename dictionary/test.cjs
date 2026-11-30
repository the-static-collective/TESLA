'use strict';
const assert=require('node:assert/strict'), k=require('./core.js'),d=require('./registry.json');
let n=0;function ok(v){assert.ok(v);n++}function reject(f){assert.throws(f);n++}
ok(k.view(d.operators,[]).every(x=>!x.available));
ok(k.view(d.operators,d.events).filter(x=>x.available).length===2);
const donor=d.operators[0],child={...d.operators[1],id:"SD-099",dependencies:[donor.id+"@1"]};
const es=[...d.events,{id:"child-test",ref:"SD-099@1",action:"SELECT_FOR_EXPERIMENT",reason:"Synthetic dependency fixture"}];
ok(k.view([...d.operators,child],es).find(x=>x.ref==="SD-099@1").available);
const retired=[...es,{id:"retire-test",ref:donor.id+"@1",action:"RETIRE_FROM_SELECTION",reason:"Synthetic withdrawal"}];
const v=k.view([...d.operators,child],retired);
ok(!v.find(x=>x.ref==="SD-099@1").available);ok(v.length===7);
ok(k.view([...d.operators,child],es).find(x=>x.ref==="SD-099@1").available);
reject(()=>k.registry([...d.operators,donor]));
reject(()=>k.registry([...d.operators,{...child,dependencies:["SD-777@1"]}]));
reject(()=>k.registry([...d.operators,{...child,dependencies:["SD-099@1"]}]));
reject(()=>k.view(d.operators,[{id:"bad",ref:"SD-001@1",action:"ADMIT",reason:"no"}]));
reject(()=>k.view(d.operators,[...d.events,d.events[0]]));
console.log(n+" dictionary checks passed");
