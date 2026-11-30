'use strict';
const StaticDictionary=(function core(){
 function ref(o){return o.id+"@"+o.version}
 function key(o){return JSON.stringify(o.polynomial)}
 function registry(entries){
  const records=new Map();
  for(const o of entries){
   if(o.schema!=="fieldwork.operator.v1"||!/^SD-\d{3,}$/.test(o.id)||!Number.isInteger(o.version)||o.version<1||!Array.isArray(o.dependencies)||!Array.isArray(o.inputs)||o.inputs.join(",")!=="x,y,z,q"||!Array.isArray(o.polynomial)||o.polynomial.some(t=>!Array.isArray(t)||t.length!==2||typeof t[0]!=="string"||!/^\d+,\d+,\d+,\d+$/.test(t[0])||!Number.isSafeInteger(t[1])||t[1]===0)||new Set(o.polynomial.map(t=>t[0])).size!==o.polynomial.length||!Number.isSafeInteger(o.primitiveNodes)||o.primitiveNodes<1||o.state!=="HELD")throw Error("Invalid held passport");
   if(records.has(ref(o)))throw Error("Duplicate version");
   records.set(ref(o),JSON.parse(JSON.stringify(o)));
  }
  for(const o of records.values())for(const d of o.dependencies)if(!records.has(d))throw Error("Missing pinned dependency "+d);
  const done=new Set(),visiting=new Set();
  function walk(k){if(visiting.has(k))throw Error("Dependency cycle");if(done.has(k))return;visiting.add(k);for(const d of records.get(k).dependencies)walk(d);visiting.delete(k);done.add(k)}
  for(const k of records.keys())walk(k);
  return records;
 }
 function view(entries,events){
  const r=registry(entries),states=new Map([...r.keys()].map(k=>[k,"HELD"])),ids=new Set();
  for(const e of events){if(!e||typeof e.id!=="string"||!e.id||ids.has(e.id)||!r.has(e.ref)||!["SELECT_FOR_EXPERIMENT","RETIRE_FROM_SELECTION"].includes(e.action)||typeof e.reason!=="string"||!e.reason.trim())throw Error("Invalid event");ids.add(e.id);states.set(e.ref,e.action==="SELECT_FOR_EXPERIMENT"?"EXPERIMENTAL":"RETIRED")}
  function available(k){return states.get(k)==="EXPERIMENTAL"&&r.get(k).dependencies.every(available)}
  return [...r].map(([k,o])=>({ref:k,passport:o,selection:states.get(k),available:available(k)}))
 }
 return {registry,view,ref,key}
})();
if(typeof module!=='undefined'&&module.exports)module.exports=StaticDictionary;
