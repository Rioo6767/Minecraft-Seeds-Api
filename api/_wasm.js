const PATH="/wasm/cubiomes.wasm";
const V={ "1.18":118,"1.19":119,"1.20":120,"1.21":121,"1.21.1":1211,"1.21.2":1212,"1.21.3":1213 };
const S={village:1,stronghold:2,ancient_city:3,trial_chamber:4,woodland_mansion:5,ocean_monument:6,pillager_outpost:7,desert_pyramid:8,jungle_temple:9,swamp_hut:10,shipwreck:11,ocean_ruin:12,nether_fortress:13,bastion:14,end_city:15};
let cached;
export async function runCubiomes({seed,version,type,radius,requestUrl}){
  if(!cached){const u=new URL(PATH,requestUrl);const r=await fetch(u);if(!r.ok)throw new Error("CUBIOMES_WASM_MISSING");cached=(await WebAssembly.instantiate(await r.arrayBuffer(),{})).instance;}
  const e=cached.exports;if(!e.memory||!e.alloc||!e.dealloc||!e.find_structures_json)throw new Error("Cubiomes WASM ABI mismatch. See public/wasm/README.md.");
  const ptr=e.alloc(1048576);try{const n=e.find_structures_json(seed,V[version],S[type],radius,ptr,1048576);if(n<0||n>1048576)throw new Error("Invalid WASM output length");return JSON.parse(new TextDecoder().decode(new Uint8Array(e.memory.buffer,ptr,n)));}finally{e.dealloc(ptr,1048576);}
}