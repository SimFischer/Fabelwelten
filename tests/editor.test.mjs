import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyProject,clone,validateProject} from '../model.mjs';
import {addCharacter,duplicateCharacter,removeCharacter,addExpression,renameExpression,removeExpression,missingSprite} from '../characters.mjs';
import {actorsAtLine,scenePreviewProject} from '../staging.mjs';
import {applyExample} from '../examples.mjs';
import {fromFable} from '../model.mjs';
import {fables} from '../data.mjs';
test('character and expression management preserves stage and dialogue references',()=>{
 const p=emptyProject(),id=addCharacter(p),c=p.characters.find(c=>c.id===id),s=p.slides[0];
 c.name='Waschbär';addExpression(c,'skeptisch');assert.throws(()=>addExpression(c,'skeptisch'),/bereits/);
 s.charactersOnStage=[{characterId:id,expression:'skeptisch',position:{xPct:25,yPct:90},sizePct:30}];s.dialogueLines=[{speakerCharacterId:id,text:'Ich zweifle.',stageDirection:{characterId:id,expression:'skeptisch',xPct:60}}];
 renameExpression(p,id,'skeptisch','nachdenklich');assert.equal(s.charactersOnStage[0].expression,'nachdenklich');assert.equal(s.dialogueLines[0].stageDirection.expression,'nachdenklich');
 const copyId=duplicateCharacter(p,id),copy=p.characters.find(c=>c.id===copyId);assert.notEqual(copyId,id);copy.sprites.neutral='different';assert.equal(c.sprites.neutral,missingSprite);
 removeExpression(p,id,'nachdenklich');assert.equal(s.dialogueLines[0].stageDirection.expression,'neutral');assert.equal(s.charactersOnStage[0].expression,'neutral');assert.throws(()=>removeExpression(p,id,'neutral'),/Mindestens/);
 removeCharacter(p,id);assert.equal(s.charactersOnStage.length,0);assert.equal(s.dialogueLines[0].speakerCharacterId,null);assert.equal(s.dialogueLines[0].text,'Ich zweifle.');assert.equal(s.dialogueLines[0].stageDirection,undefined);
});
test('custom expression names survive the project roundtrip',()=>{
 const p=emptyProject(),id=addCharacter(p),c=p.characters.find(c=>c.id===id);addExpression(c,'__proto__');const q=validateProject(JSON.parse(JSON.stringify(p)));assert.equal(q.characters.find(c=>c.id===id).sprites.__proto__,missingSprite);
});
test('editor preview applies cumulative direction without changing the base positions',()=>{
 const p=emptyProject(),s=p.slides[0],id=p.characters[0].id;s.charactersOnStage=[{characterId:id,expression:'neutral',position:{xPct:20,yPct:90},sizePct:30,layer:0}];s.dialogueLines=[{text:'A',stageDirection:{characterId:id,expression:'angry'}},{text:'B',stageDirection:{characterId:id,xPct:60,sizePct:45,layer:4}},{text:'C'}];const before=clone(s);
 assert.equal(actorsAtLine(s,-1)[0].expression,'neutral');assert.equal(actorsAtLine(s,0)[0].expression,'angry');assert.deepEqual(actorsAtLine(s,2)[0],{characterId:id,expression:'angry',position:{xPct:60,yPct:90},sizePct:45,layer:4});assert.deepEqual(s,before);
});
test('isolated scene playback retains direction, clamps its starting line and cannot leave the scene',()=>{
 const p=emptyProject(),s=p.slides[1];s.dialogueLines=[{text:'A'},{text:'B',stageDirection:{characterId:p.characters[0].id,xPct:60}}];s.choices=[{text:'Weiter',targetSlideId:p.slides[0].id}];s.nextSlideId=p.slides[0].id;const before=clone(p),r=scenePreviewProject(p,1,100);
 assert.equal(r.startLine,1);assert.equal(r.project.slides.length,1);assert.equal(r.project.slides[0].id,s.id);assert.equal(r.project.slides[0].isEnding,true);assert.equal(r.project.slides[0].choices,undefined);assert.equal(r.project.slides[0].nextSlideId,undefined);assert.equal(r.project.slides[0].dialogueLines[1].stageDirection.xPct,60);assert.deepEqual(p,before);assert.equal(scenePreviewProject(p,1,-1).startLine,0);
});
test('example stagings preserve the texts and correctly distinguish the foal, horse and old bear',()=>{
 const library={pferd:{neutral:'bare',sad:'bare-sad',happy:'bare-happy',angry:'bare-angry',tacked_neutral:'tack',tacked_happy:'tack-happy',tacked_sad:'tack-sad',tacked_angry:'tack-angry'},oldbear:{neutral:'old',sad:'old-sad',happy:'old-happy',angry:'old-angry'}};
 for(const f of fables){const p=fromFable(f);p.characters.push({id:'treiber-0',name:'Treiber',sprites:{neutral:'human'}});applyExample(p,f,library);assert.equal(p.fabelwelten.text,f.text.join('\n\n'));assert.ok(p.slides.every(s=>s.dialogueLines.length));
 if(f.id==='fuellen'){assert.equal(p.slides[0].charactersOnStage[0].expression,'neutral');assert.equal(p.slides[1].dialogueLines[1].stageDirection.expression,'tacked_neutral');assert.ok(p.slides[2].charactersOnStage.some(a=>a.characterId==='gaul-0'));assert.ok(p.slides.every(s=>!s.charactersOnStage.some(a=>a.characterId.startsWith('esel-'))));}
 if(f.id==='tanzbaer'){assert.equal(p.characters.find(c=>c.id==='baer-101').sprites.neutral,'old');assert.equal(p.slides[4].dialogueLines.map(l=>l.text).join('\n'),f.text[1]);}
 }
});
test('mirroring persists through import, cumulative direction, backtracking and scene export',()=>{
 const p=emptyProject(),id=p.characters[0].id,s=p.slides[0];s.charactersOnStage=[{characterId:id,expression:'neutral',position:{xPct:25,yPct:89},sizePct:28,flipX:true}];s.dialogueLines=[{speakerCharacterId:id,text:'A'},{speakerCharacterId:id,text:'B',stageDirection:{characterId:id,flipX:false,xPct:60}},{speakerCharacterId:id,text:'C',stageDirection:{characterId:id,flipX:true}}];const q=validateProject(JSON.parse(JSON.stringify(p))),scene=q.slides[0];
 assert.equal(scene.charactersOnStage[0].flipX,true);assert.equal(scene.dialogueLines[1].stageDirection.flipX,false);assert.equal(actorsAtLine(scene,0)[0].flipX,true);assert.equal(actorsAtLine(scene,1)[0].flipX,false);assert.equal(actorsAtLine(scene,2)[0].flipX,true);assert.equal(actorsAtLine(scene,0)[0].position.xPct,25);assert.equal(actorsAtLine(scene,2)[0].position.xPct,60);assert.equal(scenePreviewProject(q,0,1).project.slides[0].dialogueLines[1].stageDirection.flipX,false);
});
test('the three complete stagings display every original word in its original order',()=>{
 const library={pferd:{neutral:'bare',tacked_neutral:'tack'},oldbear:{neutral:'old'}},norm=t=>t.replace(/\s+/g,' ').trim();
 for(const f of fables){const p=fromFable(f);p.characters.push({id:'treiber-0',sprites:{neutral:'driver'}});applyExample(p,f,library);assert.equal(norm(p.slides.flatMap(s=>s.dialogueLines.map(l=>l.text)).join(' ')),norm(f.text.join(' ')),f.id);}
});
test('location changes follow the fables and the foal visibly walks back and forth',()=>{
 const library={pferd:{neutral:'a',tacked_neutral:'b'},oldbear:{neutral:'old'}};
 for(const f of fables){const p=fromFable(f);p.characters.push({id:'treiber-0',sprites:{neutral:'human'}});applyExample(p,f,library);
 if(f.id==='tanzbaer'){assert.deepEqual(p.slides.map(s=>s.backgroundId),['stadtrand','wald','wald','wald','fuerstenhof']);assert.equal(p.slides[0].charactersOnStage.length,1);assert.deepEqual(p.slides[4].charactersOnStage.map(a=>a.characterId),['hofmann-0','fuerst-0']);assert.ok(p.slides[4].dialogueLines.every(l=>l.speakerCharacterId===null));const before=actorsAtLine(p.slides[4],0)[0],after=actorsAtLine(p.slides[4],1)[0];assert.equal(before.expression,'neutral');assert.equal(after.expression,'verbeugt');assert.ok(after.position.xPct>before.position.xPct);assert.ok(p.slides[4].directionReason.includes('bildliche Deutung'));assert.ok(p.slides[0].dialogueLines[1].stageDirection.xPct>p.slides[0].dialogueLines[0].stageDirection.xPct);}
 if(f.id==='fuellen'){assert.deepEqual(p.slides.map(s=>s.backgroundId),['wiese','stallhof','stallinnen','stallinnen','stallhof']);const moves=p.slides[1].dialogueLines.map(l=>l.stageDirection?.xPct).filter(x=>x!=null);assert.ok(moves.at(-2)>moves.at(-3)&&moves.at(-1)<moves.at(-2));}
 if(f.id==='esel')assert.deepEqual(p.slides.map(s=>s.backgroundId),['landstrasse','olymp','olymp','olymp','olymp']);
 }
});
