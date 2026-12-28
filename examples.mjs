import {explainExample} from './example-notes.mjs?v=13';
// Every displayed word comes from the supplied classroom text, in its original order.
export function applyExample(p,f,library){
 const actor=(id,x,size,expression='neutral',layer=0,flipX=false)=>({characterId:id,expression,position:{xPct:x,yPct:89},sizePct:size,layer,flipX});
 const line=(speaker,text,stageDirection)=>({speakerCharacterId:speaker,text,...(stageDirection?{stageDirection}:{})});
 const get=kind=>p.characters.find(c=>c.id.startsWith(kind+'-'));
 const direction=(c,expression,xPct,sizePct,flipX)=>({characterId:c.id,...(expression?{expression}:{}),...(xPct!=null?{xPct}:{}),...(sizePct!=null?{sizePct}:{}),...(typeof flipX==='boolean'?{flipX}:{})});
 const sentences=text=>text.trim().split(/(?<=[.!?])\s+/);
 if(f.id==='esel'){
  const donkey=get('esel'),second={...donkey,id:'esel-gruppe',name:'Zweiter Esel'},zeus=get('zeus');p.characters.push(second);
  p.slides[0].backgroundId='landstrasse';p.slides[0].charactersOnStage=[actor(donkey.id,22,25,'hurt',1),actor(second.id,44,25,'hurt'),actor('treiber-0',65,34,'angry',2)];
  p.slides[0].dialogueLines=[line(null,f.text[0])];
  p.slides.slice(1).forEach(s=>{s.backgroundId='olymp';s.charactersOnStage=[actor(donkey.id,24,25,'sad',1),actor(second.id,44,25,'sad'),actor(zeus.id,76,29,'neutral',2)];});
  p.slides[1].dialogueLines=sentences(f.text[1]).map((t,i)=>line(donkey.id,t,direction(donkey,['sad','hurt','angry','sad'][i]||'sad',24+Math.min(i,2)*2,26)));
  const cut=f.text[2].indexOf('– Doch');
  p.slides[2].dialogueLines=sentences(f.text[2].slice(0,cut)).map((t,i)=>line(zeus.id,t,direction(zeus,i?'sad':'neutral',75,30)));
  p.slides[3].dialogueLines=sentences(f.text[2].slice(cut)).map((t,i)=>line(zeus.id,t,direction(zeus,i?'happy':'neutral',74,30)));
  const end=f.text[3].indexOf(' – ');p.slides[4].charactersOnStage.forEach(a=>{if(a.characterId!==zeus.id)a.expression='happy';});
  p.slides[4].dialogueLines=[line(donkey.id,f.text[3].slice(0,end),direction(donkey,'happy',27,26)),line(null,f.text[3].slice(end).trim(),direction(donkey,'happy',18,25))];
 }
 if(f.id==='fuellen'){
  const foal=get('pferd');foal.name='Das Füllen';
  const horse={id:'gaul-0',name:'Das andere Pferd',color:'#785643',sprites:{...library.pferd},description:'Der im Original genannte Gaul; dem Füllen zugewandt.'};
  const mounted={id:'ross-0',name:'Pferd mit Reiter',color:'#785643',sprites:{...(library.mounted||{neutral:library.pferd.tacked_neutral})},description:'Ein zugerittenes Pferd mit einem tatsächlich im Sattel sitzenden Reiter.'};
  const rider={...get('treiber'),id:'reiter-0',name:'Reiter'};p.characters.push(horse,mounted,rider);
  p.slides.forEach(s=>{s.backgroundId='wiese';s.charactersOnStage=[actor(foal.id,27,25,'neutral',1,true)];});
  p.slides[0].charactersOnStage.push(actor(mounted.id,70,37,'neutral'));
  const v=f.text.map(t=>t.split('\n'));
  p.slides[0].name='Der Wunsch';p.slides[0].dialogueLines=[line(null,v[0].slice(0,4).join('\n')),line(null,v[0].slice(4).join('\n'),direction(foal,'happy',29,25,true))];
  p.slides[1].backgroundId='stallhof';p.slides[1].name='Der Zaum wird angelegt';p.slides[1].charactersOnStage.push(actor(rider.id,64,33));
  p.slides[1].dialogueLines=[line(null,v[1].slice(0,2).join('\n')),line(null,v[1].slice(2,4).join('\n'),direction(foal,'tacked_neutral',29,26,true)),line(null,v[1].slice(4,6).join('\n'),direction(foal,'tacked_neutral',39,26,true)),line(null,v[1].slice(6,7).join('\n'),direction(foal,'tacked_happy',48,26,true)),line(null,v[1].slice(7).join('\n'),direction(foal,'tacked_happy',29,26,false))];
  p.slides[2].backgroundId='stallinnen';p.slides[2].name='Zurück bei den anderen Pferden';p.slides[2].charactersOnStage=[actor(foal.id,29,26,'tacked_happy',1,true),actor(horse.id,72,29,'neutral')];
  p.slides[2].dialogueLines=[line(null,v[2].slice(0,4).join('\n')),line(null,v[2][4]),line(foal.id,v[2].slice(5,8).join('\n'),direction(foal,'tacked_happy',34,27,true))];
  p.slides[3].backgroundId='stallinnen';p.slides[3].name='Am nächsten Tag im Stall';p.slides[3].charactersOnStage=[actor(foal.id,29,26,'tacked_sad',1,true),actor(horse.id,72,29)];
  p.slides[3].dialogueLines=[line(null,v[2].slice(8,10).join('\n')),line(foal.id,v[2].slice(10,12).join('\n'),direction(foal,'tacked_sad',31,26,true)),line(foal.id,v[2].slice(12).join('\n'),direction(foal,'tacked_sad',33,26,true))];
  p.slides[4].backgroundId='stallhof';p.slides[4].name='Vom Fall zur Lehre';p.slides[4].charactersOnStage=[actor(foal.id,48,26,'tacked_sad',1,true)];p.slides[4].dialogueLines=[line(null,v[3].slice(0,4).join('\n')),line(null,v[3].slice(4).join('\n'))];
 }
 if(f.id==='tanzbaer'){
  const bear=get('baer'),old=p.characters.find(c=>c.id==='baer-101');bear.name='Tanzbär';old.name='Alter Bär';old.sprites={...library.oldbear};
  p.slides.forEach(s=>{s.backgroundId='wald';s.charactersOnStage=[actor(bear.id,29,29,'neutral',1),actor(old.id,73,30,'neutral',0,true)];});
  const v=f.text[0].split('\n'),m=f.text[1].split('\n'),turn=v[6].indexOf('„Geh“');
  p.slides[0].backgroundId='stadtrand';p.slides[0].charactersOnStage=[actor(bear.id,26,29,'sad',1)];p.slides[0].dialogueLines=[line(null,v[0],direction(bear,'sad',26,29,false)),line(null,v[1],direction(bear,'neutral',55,29,false))];
  p.slides[1].dialogueLines=[line(null,v.slice(2,4).join('\n'),direction(bear,'happy',34,30,false))];
  p.slides[2].charactersOnStage[0].expression='happy';p.slides[2].dialogueLines=[line(bear.id,v[4],direction(bear,'happy',34,30,false)),line(bear.id,v[5]+'\n'+v[6].slice(0,turn).trim(),direction(bear,'angry',38,30,false))];
  p.slides[3].charactersOnStage[0].expression='neutral';p.slides[3].dialogueLines=[line(old.id,v[6].slice(turn),direction(old,'skeptisch',69,31,true)),line(old.id,v.slice(7,9).join('\n'),direction(old,'streng',67,31,true)),line(old.id,v[9],direction(old,'streng',65,31,true))];
  const courtier={id:'hofmann-0',name:'Hofmann',color:'#853e40',sprites:{...library.hofmann},description:'Der im Schluss genannte Hofmann: vornehm auftretend und um die Gunst des Fürsten bemüht.',traits:'Schmeichlerisch und berechnend: Er steigt durch List und Kabalen auf.',humanMeaning:'Der Hofmann ist die ausdrücklich genannte menschliche Entsprechung zum Tanzbären.',choiceReason:'Seine Verbeugung macht die Abhängigkeit hinter dem scheinbar glänzenden Auftreten sichtbar.'};
  const prince={id:'fuerst-0',name:'Fürst',color:'#394d68',sprites:{...library.fuerst},description:'Der Fürst, dessen Gunst der Hofmann sucht.',traits:'Mächtig: Seine Gunst ermöglicht den Aufstieg des Hofmanns.',humanMeaning:'Verkörpert die höfische Macht, von deren Anerkennung der Hofmann abhängig ist.',choiceReason:'Als Gegenüber macht er sichtbar, wem die Schmeichelei gilt.'};p.characters.push(courtier,prince);
  const court=p.slides[4];court.backgroundId='fuerstenhof';court.charactersOnStage=[actor(courtier.id,32,31,'neutral',1),actor(prince.id,73,32,'neutral')];
  court.settingReason='Der Wechsel vom Wald zum Fürstenhof zeigt den Übergang von der Tierhandlung zur ausdrücklich formulierten Kritik an der höfischen Menschenwelt.';
  court.directionReason='Der Hofmann tritt zunächst selbstgefällig auf. Bei den Versen über Kabalen und Gunst nähert er sich dem Fürsten und verbeugt sich. Die Schlussfrage bleibt Erzählertext: Das glänzende Auftreten wird als Abhängigkeit erkennbar. Die Verbeugung ist eine bildliche Deutung, keine zusätzlich erzählte Handlung.';
  court.dialogueLines=[line(null,m.slice(0,3).join('\n')),line(null,m.slice(3,5).join('\n'),direction(courtier,'verbeugt',43,29,false)),line(null,m.slice(5).join('\n'))];
 }
 return explainExample(p,f);
}
