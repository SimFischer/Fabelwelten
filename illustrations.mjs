import {fromFable} from './model.mjs?v=4';
import {dataSvg} from './assets.mjs?v=4';
import {art} from './art/manifest.mjs?v=4';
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
  const [sprites,backgrounds]=await Promise.all([spriteLibrary(),imageData('backgrounds')]);
  p.characters.forEach(c=>{c.sprites={...sprites[c.id.split('-')[0]]};});
  p.characters.push({id:'treiber-0',name:'Treiber',color:'#785643',sprites:{...sprites.treiber},description:'Menschlicher Treiber der Lasttiere'});
  p.backgrounds.forEach((b,i)=>{b.imageDataUrl=crop(backgrounds,'backgrounds',i%6);});
  return p;
}
export async function illustratedProject(fable){
  const p=await illustratedDefaults(fromFable(fable));
  const esel=p.characters.find(c=>c.id.startsWith('esel-')),zeus=p.characters.find(c=>c.id.startsWith('zeus-'));
  if(fable.id==='esel'){
    const second={...esel,id:'esel-gruppe',name:'Zweiter Esel'};p.characters.push(second);
    const actor=(id,x,size,expression='neutral',layer=0)=>({characterId:id,expression,position:{xPct:x,yPct:93},sizePct:size,layer});
    p.backgrounds.push({id:'landstrasse',name:'Landstraße',imageDataUrl:crop(await imageData('backgrounds'),'backgrounds',5)});
    p.slides[0].backgroundId='landstrasse';
    p.slides[0].charactersOnStage=[actor(esel.id,25,33,'hurt',1),actor(second.id,48,30,'hurt',0),actor('treiber-0',77,29,'angry',2)];
    p.slides.slice(1).forEach(s=>{s.backgroundId='olymp';s.charactersOnStage=[actor(esel.id,25,33,'sad',1),actor(second.id,45,29,'sad',0),actor(zeus.id,76,31,'neutral',2)];});
    p.slides[1].dialogueLines[0].stageDirection={characterId:esel.id,expression:'sad',xPct:28,sizePct:36};
    p.slides[2].dialogueLines[0].stageDirection={characterId:zeus.id,expression:'neutral',sizePct:35};
    p.slides[3].dialogueLines[0].stageDirection={characterId:zeus.id,expression:'happy',sizePct:35};
    p.slides[4].charactersOnStage.forEach(a=>{if(a.characterId!==zeus.id)a.expression='happy';});
  }
  if(fable.id==='tanzbaer'){
    const bear=p.characters.find(c=>c.id.startsWith('baer-')),old=p.characters.find(c=>c.id==='baer-101');
    bear.name='Tanzbär';old.name='Alter Bär';
    p.slides.forEach((s,i)=>s.charactersOnStage.forEach(a=>{
      a.expression=a.characterId===bear.id?([0,3].includes(i)?'sad':i===4?'neutral':'happy'):(i===3?'angry':'neutral');
      a.sizePct=a.characterId===bear.id?35:32;
      a.layer=a.characterId===bear.id?1:0;
    }));
  }
  return p;
}
let libraryPromise;
async function spriteLibrary(){
  return libraryPromise??=Promise.all(['sprites-main','sprites-support','sprites-driver'].map(async id=>{
    const src=await imageData(id),image=new Image();image.src=src;await image.decode();
    const meta=art[id],result=[];
    for(let i=0;i<meta.cols*meta.rows;i++){
      const w=image.width/meta.cols,h=image.height/meta.rows,canvas=document.createElement('canvas');canvas.width=Math.round(w);canvas.height=Math.round(h);
      canvas.getContext('2d').drawImage(image,(i%meta.cols)*w,Math.floor(i/meta.cols)*h,w,h,0,0,canvas.width,canvas.height);
      clearEdgeFragments(canvas);
      result.push(canvas.toDataURL('image/webp',.9));
    }
    return result;
  })).then(([main,support,driver])=>{
    const library={};
    ['esel','zeus','pferd','baer','fuchs','wolf','eule','loewe','treiber'].forEach((name,i)=>{
      const set=i<4?main:i<8?support:driver,row=i<8?i%4:0;
      library[name]=Object.fromEntries(['neutral','sad','happy','angry'].map((key,j)=>[key,set[row*4+(name==='treiber'?[0,2,3,1][j]:j)]]));
      if(name==='esel'||name==='pferd')library[name].hurt=library[name].sad;
    });return library;
  }).catch(error=>{libraryPromise=null;throw error;});
}
// Atlas cells may include tiny disconnected tips from a neighboring cell.
// Keep the full principal cutout and remove only small disconnected edge fragments.
function clearEdgeFragments(canvas){
  const ctx=canvas.getContext('2d'),im=ctx.getImageData(0,0,canvas.width,canvas.height),w=canvas.width,h=canvas.height,n=w*h,seen=new Uint8Array(n),groups=[];
  for(let start=0;start<n;start++){
    if(seen[start]||im.data[start*4+3]<25)continue;
    const stack=[start],pixels=[];seen[start]=1;let edge=false;
    while(stack.length){const p=stack.pop(),x=p%w,y=Math.floor(p/w);pixels.push(p);if(x<2||x>w-3||y<2||y>h-3)edge=true;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx<0||xx>=w||yy<0||yy>=h)continue;const q=yy*w+xx;if(!seen[q]&&im.data[q*4+3]>=25){seen[q]=1;stack.push(q);}}
    }groups.push({pixels,edge});
  }
  const largest=Math.max(0,...groups.map(g=>g.pixels.length));
  for(const g of groups)if(g.edge&&g.pixels.length<largest*.18)for(const p of g.pixels){const x=p%w,y=Math.floor(p/w);for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&xx<w&&yy>=0&&yy<h)im.data[(yy*w+xx)*4+3]=0;}}
  ctx.putImageData(im,0,0);
}
