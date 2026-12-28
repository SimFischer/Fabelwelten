import {animals,expressions,animalSvg,backgroundSvg,dataSvg,settings} from './assets.mjs?v=10';
import {criteria} from './data.mjs?v=10';
export const uid = () => globalThis.crypto?.randomUUID?.() || `fw-${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const clone = obj => JSON.parse(JSON.stringify(obj));
export const escapeHtml = str => String(str??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function makeCharacter(kind,index=0) {
  const a=animals.find(a=>a.id===kind)||animals[0];
  return {id:`${a.id}-${index}`,name:a.name,color:a.color,description:a.note,sprites:Object.fromEntries(Object.keys(expressions).map(e=>[e,dataSvg(animalSvg(a.id,e))]))};
}
export function newSlide(name='Neue Szene',backgroundId='wald') {
  return {id:uid(),name,backgroundId,charactersOnStage:[],dialogueLines:[{speakerCharacterId:null,text:''}]};
}
export function emptyProject() {
  const chars=animals.map((a,i)=>makeCharacter(a.id,i));
  const slides=['Ausgangssituation','Konflikt','Rede und Gegenrede','Wendung','Pointe'].map(n=>newSlide(n));
  slides.at(-1).isEnding=true;
  return {characters:chars,backgrounds:Object.entries(settings).map(([id,name])=>({id,name,imageDataUrl:dataSvg(backgroundSvg(id))})),slides,dialogueFontSizePx:24,fabelwelten:{version:1,title:'Meine Fabel',topic:'',roles:'',moral:'',point:'',text:'',reflection:'',checks:{}}};
}
export function fromFable(fable) {
  const p=emptyProject();
  p.fabelwelten={...p.fabelwelten,title:fable.title,sourceId:fable.id,text:fable.text.join('\n\n'),topic:fable.tag};
  p.slides=fable.scenes.map((s,i)=>{
    const chars=s.cast.map((kind,j)=>{
      let c=p.characters.find(c=>c.id.startsWith(kind+'-'));
      if(s.cast.indexOf(kind)!==j) {
        c=p.characters.find(c=>c.id===`${kind}-${100+j}`);
        if(!c){c=makeCharacter(kind,100+j); c.name='Die anderen Bären';p.characters.push(c);}
      }
      return c;
    });
    const speaker=s.speaker ? (s.speakerIndex!=null?chars[s.speakerIndex]?.id:chars.find(c=>c.id.startsWith(s.speaker+'-'))?.id) : null;
    return {id:uid(),name:s.name,backgroundId:s.setting,charactersOnStage:chars.map((c,j)=>({characterId:c.id,expression:s.expression||'neutral',position:{xPct:chars.length===1?50:30+j*42,yPct:86},sizePct:27})),dialogueLines:[{speakerCharacterId:speaker||null,text:s.text},...(s.after?[{speakerCharacterId:null,text:s.after}]:[])],isEnding:i===fable.scenes.length-1};
  });
  return p;
}
export function safeImage(value) {
  if(typeof value!=='string')return false;
  if(/^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(value))return true;
  if(value.startsWith('data:image/svg+xml')) {
    try {
      const [head,...rest]=value.split(',');
      const xml=head.includes(';base64')?atob(rest.join(',')):decodeURIComponent(rest.join(','));
      const noLocalUrls=xml.replace(/url\(\s*#[\w-]+\s*\)/g,'');
      return xml.length<2_000_000 && /<svg[\s>]/i.test(xml) && !/<(?:script|foreignObject|iframe|object|embed|style|animate|set)\b|\bon[a-z]+\s*=|javascript:|<!ENTITY|<!DOCTYPE|url\s*\(/i.test(noLocalUrls) && !/\b(?:href|src)\s*=\s*["']\s*(?!#|data:image\/)/i.test(xml);
    }catch{return false;}
  }
  return false;
}
const text=(v,max=100000)=>typeof v==='string'?v.slice(0,max):'';
const number=(v,fallback,min,max)=>typeof v==='number'&&Number.isFinite(v)?Math.max(min,Math.min(max,v)):fallback;
export function validateProject(raw) {
  if(!raw||typeof raw!=='object'||!Array.isArray(raw.slides)||!Array.isArray(raw.characters)||!Array.isArray(raw.backgrounds))throw new Error('Das ist keine Visual-Novel-Projektdatei. Bitte eine .vnproj.json-Datei auswählen.');
  if(raw.slides.length<1||raw.slides.length>150||raw.characters.length>60||raw.backgrounds.length>60)throw new Error('Erlaubt sind 1–150 Szenen sowie höchstens 60 Figuren und 60 Hintergründe.');
  const ids=new Set();
  const checkedId=v=>{if(typeof v!=='string'||!v||v.length>200||ids.has(v))throw new Error('Die Datei enthält fehlende oder doppelte Kennungen.');ids.add(v);return v;};
  const chars=raw.characters.map(c=>{
    if(!c||typeof c!=='object')throw new Error('Eine Figur ist beschädigt.');
    const sprites=Object.create(null);
    for(const [key,value] of Object.entries(c.sprites||{})) {if(Object.keys(sprites).length>=20)throw new Error('Zu viele Ausdrücke für eine Figur.');if(!safeImage(value))throw new Error('Bilder müssen als sichere Bilddaten in der Projektdatei enthalten sein.');sprites[text(key,100)]=value;}
    return {id:checkedId(c.id),name:text(c.name,100),color:/^#[a-f0-9]{6}$/i.test(c.color)?c.color:'#6e7f6a',description:text(c.description,3000),traits:text(c.traits,6000),humanMeaning:text(c.humanMeaning,6000),choiceReason:text(c.choiceReason,6000),sprites};
  });
  ids.clear();
  const backgrounds=raw.backgrounds.map(b=>{if(!b||!safeImage(b.imageDataUrl))throw new Error('Ein Hintergrund enthält ungültige oder externe Bilddaten.');return {id:checkedId(b.id),name:text(b.name,100),imageDataUrl:b.imageDataUrl,description:text(b.description,3000)};});
  ids.clear();
  const slideIds=new Set(raw.slides.map(s=>s?.id));
  const charIds=new Set(chars.map(c=>c.id)),bgIds=new Set(backgrounds.map(b=>b.id));
  const slides=raw.slides.map(s=>{
    if(!s||!Array.isArray(s.dialogueLines)||!Array.isArray(s.charactersOnStage)||s.dialogueLines.length>200||s.charactersOnStage.length>20)throw new Error('Eine Szene ist beschädigt oder zu umfangreich.');
    if(s.backgroundId!=null&&!bgIds.has(s.backgroundId))throw new Error('Ein Hintergrund-Verweis fehlt.');
    const result={id:checkedId(s.id),name:text(s.name,200),backgroundId:s.backgroundId||null,charactersOnStage:s.charactersOnStage.map(c=>{
      if(!c||!charIds.has(c.characterId))throw new Error('Eine Bühnenfigur fehlt in der Figurenliste.');
      return {characterId:c.characterId,expression:text(c.expression,100)||'neutral',position:{xPct:number(c.position?.xPct,50,0,100),yPct:number(c.position?.yPct,85,0,100)},sizePct:number(c.sizePct,28,8,80),layer:number(c.layer,0,-10,10),flipX:!!c.flipX};
    }),dialogueLines:s.dialogueLines.map(l=>{
      if(!l||l.speakerCharacterId!=null&&!charIds.has(l.speakerCharacterId))throw new Error('Eine sprechende Figur fehlt.');
      const line={speakerCharacterId:l.speakerCharacterId||null,text:text(l.text)};
      if(l.stageDirection&&charIds.has(l.stageDirection.characterId)){
        const d=l.stageDirection;line.stageDirection={characterId:d.characterId};
        if(d.expression)line.stageDirection.expression=text(d.expression,100);
        if(typeof d.flipX==='boolean')line.stageDirection.flipX=d.flipX;
        for(const [key,min,max] of [['xPct',0,100],['yPct',0,100],['sizePct',8,80],['layer',-10,10]])if(typeof d[key]==='number'&&Number.isFinite(d[key]))line.stageDirection[key]=number(d[key],0,min,max);
      }
      return line;
    }),isEnding:!!s.isEnding,backgroundFitMode:s.backgroundFitMode==='stretch'?'stretch':'cover',backgroundPosition:{xPct:number(s.backgroundPosition?.xPct,50,0,100),yPct:number(s.backgroundPosition?.yPct,50,0,100)},sectionTitle:text(s.sectionTitle,200),settingReason:text(s.settingReason,6000),directionReason:text(s.directionReason,6000),colorTag:/^#[a-f0-9]{6}$/i.test(s.colorTag)?s.colorTag:undefined};
    if(s.nextSlideId){if(!slideIds.has(s.nextSlideId))throw new Error('Ein Szenenziel fehlt.');result.nextSlideId=s.nextSlideId;}
    if(Array.isArray(s.choices)&&s.choices.length){if(s.choices.length>20)throw new Error('Zu viele Antworten in einer Szene.');result.choices=s.choices.map(c=>{if(!c||!slideIds.has(c.targetSlideId))throw new Error('Ein Antwortziel fehlt.');return {text:text(c.text,2000),targetSlideId:c.targetSlideId};});}
    return result;
  });
  const f=raw.fabelwelten||{};
  return {characters:chars,backgrounds,slides,dialogueFontSizePx:number(raw.dialogueFontSizePx,24,14,48),fabelwelten:{version:1,title:text(f.title,200)||'Importierte Fabel',creators:text(f.creators,200),sourceId:text(f.sourceId,100),topic:text(f.topic,3000),roles:text(f.roles,5000),moral:text(f.moral,3000),point:text(f.point,3000),text:text(f.text),reflection:text(f.reflection,10000),checks:Object.fromEntries(criteria.map(([key])=>[key,!!f.checks?.[key]]))}};
}
export function removeSlide(project,id) {
  if(project.slides.length<=1)throw new Error('Mindestens eine Szene bleibt erhalten.');
  project.slides=project.slides.filter(s=>s.id!==id);
  for(const s of project.slides){if(s.nextSlideId===id)delete s.nextSlideId;if(s.choices){s.choices=s.choices.filter(c=>c.targetSlideId!==id);if(!s.choices.length)delete s.choices;}}
}
export function filename(title) {return (title||'meine-fabel').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9_-]+/g,'-').replace(/^-|-$/g,'').slice(0,70).toLowerCase()||'meine-fabel';}
