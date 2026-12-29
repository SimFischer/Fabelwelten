import {spriteRepairs} from './sprite-repairs.mjs?v=19';
const sizes=new Set(Object.values(spriteRepairs).map(r=>r.bytes));
export async function repairArtwork(project,loadImage){
 const replacements=new Map();let changed=0;
 async function replacement(uri){
  if(typeof uri!=='string'||!uri.startsWith('data:image/webp;base64,'))return null;
  if(replacements.has(uri))return replacements.get(uri);
  const task=(async()=>{const encoded=uri.slice(uri.indexOf(',')+1),length=encoded.length*3/4-(encoded.endsWith('==')?2:encoded.endsWith('=')?1:0);if(!sizes.has(length))return null;
   try{const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)),digest=await crypto.subtle.digest('SHA-256',bytes),hash=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join(''),repair=spriteRepairs[hash];return repair?await loadImage(repair.imageId):null;}catch{return null;}
  })();replacements.set(uri,task);return task;
 }
 for(const character of project.characters)for(const [expression,uri] of Object.entries(character.sprites)){const fresh=await replacement(uri);if(fresh&&fresh!==uri){character.sprites[expression]=fresh;changed++;}}
 return changed;
}
