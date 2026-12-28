import {fromFable} from './model.mjs?v=2';
import {dataSvg} from './assets.mjs?v=2';
import {art} from './art/manifest.mjs?v=2';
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
  const [characters,backgrounds]=await Promise.all([imageData('characters'),imageData('backgrounds')]);
  const species={esel:0,zeus:1,pferd:2,baer:3,fuchs:4,wolf:5,eule:6,loewe:7};
  p.characters.forEach((c,i)=>{c.sprites={neutral:crop(characters,'characters',species[c.id.split('-')[0]]??i%8)};});
  p.backgrounds.forEach((b,i)=>{b.imageDataUrl=crop(backgrounds,'backgrounds',i%6);});
  return p;
}
export async function illustratedProject(fable){
  const p=await illustratedDefaults(fromFable(fable)),uri=await imageData(fable.id);
  const indices=fable.id==='fuellen'?[0,2,3,4,5]:[0,1,2,3,4];
  // These are complete narrative illustrations, so no unrelated cutout actors are overlaid.
  p.backgrounds=p.slides.map((s,i)=>({id:`illustration-${i}`,name:s.name,imageDataUrl:crop(uri,fable.id,indices[i])}));
  p.slides.forEach((s,i)=>{s.backgroundId=p.backgrounds[i].id;s.charactersOnStage=[];});
  // Give learners empty illustrated settings as alternatives when adapting the example.
  const empty=await imageData('backgrounds');
  ['Waldlichtung','Offene Thronterrasse','Weide','Wald am Abend','Theaterbühne','Landstraße'].forEach((name,i)=>p.backgrounds.push({id:`setting-${i}`,name,imageDataUrl:crop(empty,'backgrounds',i)}));
  return p;
}
