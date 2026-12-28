import {applyExample} from './examples.mjs?v=12';
import {fromFable} from './model.mjs?v=12';
import {dataSvg} from './assets.mjs?v=12';
import {art} from './art/manifest.mjs?v=12';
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
  const [sprites,backgrounds,olympus,pasture,forest]=await Promise.all([spriteLibrary(),imageData('backgrounds'),imageData('olympus-v2'),imageData('pasture-v3'),imageData('forest-v3')]);
  p.characters.forEach(c=>{c.sprites={...sprites[c.id.split('-')[0]]};});
  p.characters.push({id:'treiber-0',name:'Treiber',color:'#785643',sprites:{...sprites.treiber},description:'Menschlicher Treiber der Lasttiere'});
  p.backgrounds.forEach((b,i)=>{b.imageDataUrl=b.id==='olymp'?olympus:b.id==='wiese'?pasture:b.id==='wald'?forest:crop(backgrounds,'backgrounds',i%6);});
  return p;
}
export async function illustratedProject(fable){
 const p=await illustratedDefaults(fromFable(fable));
 for(const [id,name,key] of [['stadtrand','Zwischen Stadt und Wald','town-edge-v9'],['fuerstenhof','Am Fürstenhof','court-v9'],['stallhof','Auf dem Stallhof','stable-yard-v9'],['stallinnen','Im Pferdestall','stable-inside-v9']])p.backgrounds.push({id,name,imageDataUrl:await imageData(key)});
 p.backgrounds.push({id:'landstrasse',name:'Landstraße',imageDataUrl:await imageData('road-v2')});
 return applyExample(p,fable,await spriteLibrary());
}

let libraryPromise;
async function spriteLibrary(){
  return libraryPromise??=Promise.all(['sprites-main','sprites-support','sprites-driver','sprites-horse','sprites-oldbear','sprites-zeus-v2','sprites-driver-v2'].map(async id=>{
    const src=await imageData(id),image=new Image();image.src=src;await image.decode();
    const meta=art[id],result=[];
    for(let i=0;i<meta.cols*meta.rows;i++){
      const w=image.width/meta.cols,h=image.height/meta.rows,canvas=document.createElement('canvas');canvas.width=Math.round(w);canvas.height=Math.round(h);
      canvas.getContext('2d').drawImage(image,(i%meta.cols)*w,Math.floor(i/meta.cols)*h,w,h,0,0,canvas.width,canvas.height);
      clearEdgeFragments(canvas);
      result.push(frameSprite(canvas).toDataURL('image/webp',.92));
    }
    return result;
  })).then(async ([main,support,driver,horse,oldbear,zeusV2,driverV2])=>{
    const library={};
    ['esel','zeus','pferd','baer','fuchs','wolf','eule','loewe','treiber'].forEach((name,i)=>{
      const set=i<4?main:i<8?support:driver,row=i<8?i%4:0;
      library[name]=Object.fromEntries(['neutral','sad','happy','angry'].map((key,j)=>[key,set[row*4+(name==='treiber'?[0,2,3,1][j]:j)]]));
      if(name==='esel'||name==='pferd')library[name].hurt=library[name].sad;
    });
    library.pferd=Object.fromEntries(['neutral','sad','happy','angry'].flatMap((key,j)=>[[key,horse[j]],['tacked_'+key,horse[4+j]]]));library.pferd.hurt=library.pferd.sad;
    library.oldbear=Object.fromEntries(['neutral','skeptisch','zustimmend','streng'].map((key,j)=>[key,oldbear[j]]));
    library.zeus=Object.fromEntries(['neutral','sad','happy','angry'].map((key,j)=>[key,zeusV2[j]]));
    library.treiber=Object.fromEntries(['neutral','angry','sad','happy'].map((key,j)=>[key,driverV2[j]]));
    const bears=await Promise.all(['bear-neutral-v3','bear-sad-v3','bear-dance-v3','bear-proud-v3'].map(singleSprite));
    library.baer=Object.fromEntries(['neutral','sad','happy','angry'].map((key,i)=>[key,bears[i]]));library.mounted={neutral:await singleSprite('mounted-horse-v3')};
    const [courtier,bow,prince]=await Promise.all(['courtier-upright-v11','courtier-bow-v11','prince-v11'].map(singleSprite));
    library.hofmann={neutral:courtier,verbeugt:bow};library.fuerst={neutral:prince};
    return library;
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

// Keep the full cutout inside a stable frame, with transparent headroom and a common foot baseline.
function frameSprite(source,large=false){const ctx=source.getContext('2d'),im=ctx.getImageData(0,0,source.width,source.height);let left=source.width,top=source.height,right=-1,bottom=-1;for(let y=0;y<source.height;y++)for(let x=0;x<source.width;x++)if(im.data[(y*source.width+x)*4+3]>16){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}const out=document.createElement('canvas');out.width=large?1000:600;out.height=large?1200:720;if(right<0)return out;const w=right-left+1,h=bottom-top+1,scale=Math.min(out.width*.92/w,out.height*.9333/h);out.getContext('2d').drawImage(source,left,top,w,h,(out.width-w*scale)/2,out.height*.9667-h*scale,w*scale,h*scale);return out;}
async function singleSprite(id){const image=new Image();image.src=await imageData(id);await image.decode();const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;canvas.getContext('2d').drawImage(image,0,0);return frameSprite(canvas,true).toDataURL('image/webp',.98);}
