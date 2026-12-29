import {repairArtwork} from './repair-artwork.mjs?v=19';
import {applyExample} from './examples.mjs?v=19';
import {fromFable} from './model.mjs?v=19';
import {dataSvg} from './assets.mjs?v=19';
import {art as legacyArt} from './art/manifest.mjs?v=19';
import {builtinImages,builtinSprites,builtinBackgrounds} from './builtin-art.mjs?v=19';
const art={...legacyArt,...builtinImages};
const cache=new Map();
async function imageData(id){
  if(!cache.has(id))cache.set(id,fetch(new URL(art[id].file,import.meta.url)).then(r=>{if(!r.ok)throw new Error('Das Szenenbild konnte nicht geladen werden. Bitte erneut versuchen.');return r.blob();}).then(blob=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);})).catch(error=>{cache.delete(id);throw error;}));
  return cache.get(id);
}
function crop(uri,id,index){
  const a=art[id],width=1000,height=1000/((a.width/a.cols)/(a.height/a.rows));
  return dataSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><image href="${uri}" x="${-(index%a.cols)*width}" y="${-Math.floor(index/a.cols)*height}" width="${width*a.cols}" height="${height*a.rows}"/></svg>`);
}
export function coverArt(id,index=0){const a=art[id];return `<span class="atlas-frame" style="--atlas-x:${-(index%a.cols)*100}%;--atlas-y:${-Math.floor(index/a.cols)*100}%;--cell-ratio:${(a.width/a.cols)/(a.height/a.rows)}"><span class="atlas-cell"><img alt="" src="./${a.file}" loading="lazy"></span></span>`;}
export function heroArt(){return coverArt('tanzbaer',1);}
export async function illustratedDefaults(p){
 const sprites=await spriteLibrary();p.characters.forEach(c=>{c.sprites={...sprites[c.id.split('-')[0]]};});
 p.characters.push({id:'treiber-0',name:'Treiber',color:'#785643',sprites:{...sprites.treiber},description:'Menschlicher Treiber der Lasttiere'});
 await Promise.all(p.backgrounds.map(async b=>{b.imageDataUrl=await imageData(b.id==='olymp'?'olympus-v2':b.id==='wiese'?'pasture-v3':b.id==='wald'?'forest-v3':builtinBackgrounds[b.id]);}));return p;
}
export async function illustratedProject(fable){
 const p=await illustratedDefaults(fromFable(fable));
 for(const [id,name,key] of [['stadtrand','Zwischen Stadt und Wald','town-edge-v9'],['fuerstenhof','Am Fürstenhof','court-v9'],['stallhof','Auf dem Stallhof','stable-yard-v9'],['stallinnen','Im Pferdestall','stable-inside-v9']])p.backgrounds.push({id,name,imageDataUrl:await imageData(key)});
 p.backgrounds.push({id:'landstrasse',name:'Landstraße',imageDataUrl:await imageData('road-v2')});
 return applyExample(p,fable,await spriteLibrary());
}

let libraryPromise;
async function spriteLibrary(){return libraryPromise??=Promise.all(Object.entries(builtinSprites).map(async([kind,set])=>[kind,Object.fromEntries(await Promise.all(Object.entries(set).map(async([emotion,id])=>[emotion,await imageData(id)])))])).then(Object.fromEntries).catch(error=>{libraryPromise=null;throw error;});}

export async function repairBuiltinArtwork(project){return repairArtwork(project,imageData);}
