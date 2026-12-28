import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyProject,fromFable,validateProject,safeImage,removeSlide,clone,filename} from '../model.mjs';
import {fables} from '../data.mjs';
import {advance,initialState} from '../engine.mjs';
import {exportHtml} from '../player.mjs';
test('all supplied fables round-trip through the shared Visual Novel project schema',()=>{
  for(const f of fables){const p=fromFable(f);assert.deepEqual(validateProject(JSON.parse(JSON.stringify(validateProject(p)))),validateProject(p));assert.equal(p.slides.length,5);assert.ok(p.slides.every(s=>s.charactersOnStage.length));assert.equal(p.fabelwelten.text,f.text.join('\n\n'));}
  const project=fromFable(fables[0]);delete project.fabelwelten;const imported=validateProject(project);assert.equal(imported.fabelwelten.title,'Importierte Fabel');assert.equal(imported.slides.length,5);
});
test('rejects malformed, oversized and dangling projects without discarding existing work',()=>{
  for(const bad of [{},null,{slides:[]}, {...emptyProject(),slides:[]}])assert.throws(()=>validateProject(bad));
  const p=emptyProject();p.slides[1].id=p.slides[0].id;assert.throws(()=>validateProject(p),/doppelte/);
  const q=emptyProject();q.slides[0].choices=[{text:'Fehlt',targetSlideId:'missing'}];assert.throws(()=>validateProject(q),/Antwortziel/);
  const r=emptyProject();r.slides[0].charactersOnStage=[{characterId:'missing'}];assert.throws(()=>validateProject(r),/Bühnenfigur/);
});
test('embedded artwork is accepted while executable or remote images are rejected',()=>{
  const p=emptyProject();assert.ok(p.backgrounds.every(b=>safeImage(b.imageDataUrl)));assert.ok(p.characters.every(c=>Object.values(c.sprites).every(safeImage)));
  for(const value of ['https://example.com/image.png','javascript:alert(1)','data:image/svg+xml,'+encodeURIComponent('<svg onload="alert(1)"></svg>'),'data:image/svg+xml,'+encodeURIComponent('<svg><image href="https://example.com/a.png"/></svg>'),'data:image/svg+xml,'+encodeURIComponent('<svg><rect fill="url(https://example.com/x)"/></svg>')])assert.equal(safeImage(value),false);
});
test('player follows line order, waits for choices, respects explicit jumps and endings',()=>{
  const p=emptyProject(),[a,b,c]=p.slides;p.slides=p.slides.slice(0,3);a.dialogueLines=[{speakerCharacterId:null,text:'Eins'},{speakerCharacterId:null,text:'Zwei'}];a.choices=[{text:'Zu C',targetSlideId:c.id}];c.isEnding=true;
  let s=initialState(p);s=advance(p,s);assert.equal(s.line,1);s=advance(p,s);assert.equal(s.choice,true);assert.equal(advance(p,s),s);s=advance(p,s,0);assert.equal(s.slideId,c.id);s=advance(p,s);assert.equal(s.ended,true);
  delete a.choices;a.dialogueLines=[];a.nextSlideId=c.id;s=advance(p,initialState(p));assert.equal(s.slideId,c.id);
  a.choices=[{text:'Zu B',targetSlideId:b.id}];s=advance(p,initialState(p),0);assert.equal(s.slideId,b.id);
});
test('removing a scene cleans jumps and choices targeting it',()=>{
  const p=emptyProject();const id=p.slides[1].id;p.slides[0].nextSlideId=id;p.slides[2].choices=[{text:'weg',targetSlideId:id}];removeSlide(p,id);assert.equal(p.slides.length,4);assert.equal(p.slides[0].nextSlideId,undefined);assert.equal(p.slides[1].choices,undefined);assert.doesNotThrow(()=>validateProject(p));
});
test('standalone export escapes user content without running it and embeds the runtime',()=>{
  const p=emptyProject();p.fabelwelten.title='</title><script>alert(1)</script>';p.slides[0].dialogueLines[0].text='</script><script>window.pwned=1</script>';const html=exportHtml(p);assert.ok(html.includes('\\u003c/script>'));assert.equal((html.match(/<script>/g)||[]).length,1);assert.ok(html.includes('function playerRuntime'));assert.ok(html.includes('function advance'));assert.ok(html.includes('data:image/svg+xml'));assert.equal(filename('../../Meine Fabel!'),'meine-fabel');
});
test('per-line stage direction and front/back layer survive a project round-trip',()=>{
  const p=emptyProject(),id=p.characters[0].id;
  p.slides[0].charactersOnStage=[{characterId:id,expression:'neutral',position:{xPct:20,yPct:90},sizePct:25,layer:-3}];
  p.slides[0].dialogueLines=[{speakerCharacterId:id,text:'Ich widerspreche.',stageDirection:{characterId:id,expression:'angry',xPct:65,yPct:92,sizePct:45,layer:4}}];
  const imported=validateProject(JSON.parse(JSON.stringify(p)));
  assert.deepEqual(imported.slides[0].dialogueLines[0].stageDirection,p.slides[0].dialogueLines[0].stageDirection);
  assert.equal(imported.slides[0].charactersOnStage[0].layer,-3);
});
test('Tanzbär uses the supplied Lessing text and the Wald/Welt interpretation',()=>{
  const f=fables.find(f=>f.id==='tanzbaer');assert.equal(f.author,'Gotthold Ephraim Lessing');assert.equal(f.year,'1753');
  assert.equal(f.text.join('\n').split('\n').length,17);assert.match(f.text.join(' '),/Schmeichelei und List/);assert.match(f.bridge,/Wald und Welt/);
});
