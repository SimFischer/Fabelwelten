// Literary text stays in data.mjs. These are editable stage directions and speaker assignments.
export function applyExample(p,f,library){
 const actor=(id,x,size,expression='neutral',layer=0)=>({characterId:id,expression,position:{xPct:x,yPct:93},sizePct:size,layer});
 const line=(speaker,text,stageDirection)=>({speakerCharacterId:speaker,text,...(stageDirection?{stageDirection}: {})});
 const get=kind=>p.characters.find(c=>c.id.startsWith(kind+'-'));
 const direction=(c,expression,xPct,sizePct)=>({characterId:c.id,expression,...(xPct!=null?{xPct}:{}),...(sizePct!=null?{sizePct}: {})});
 if(f.id==='esel'){
  const donkey=get('esel'),second={...donkey,id:'esel-gruppe',name:'Zweiter Esel'},zeus=get('zeus');p.characters.push(second);
  p.slides[0].backgroundId='landstrasse';p.slides[0].charactersOnStage=[actor(donkey.id,22,25,'hurt',1),actor(second.id,44,25,'hurt'),actor('treiber-0',64,34,'angry',2)];
  p.slides[0].charactersOnStage.forEach(a=>a.position.yPct=88);p.slides[0].dialogueLines=[line(null,f.text[0])];
  p.slides.slice(1).forEach(s=>{s.backgroundId='olymp';s.charactersOnStage=[actor(donkey.id,24,25,'sad',1),actor(second.id,44,25,'sad'),actor(zeus.id,76,29,'neutral',2)];});
  p.slides[1].dialogueLines=[
   line(donkey.id,'Unser starker Rücken trägt ihre Lasten, unter welchen sie und jedes schwächere Tier erliegen müssten.',direction(donkey,'sad',24,26)),
   line(donkey.id,'Und doch wollen sie uns, durch unbarmherzige Schläge, zu einer Geschwindigkeit nötigen, die uns durch die Last unmöglich gemacht würde, wenn sie uns auch die Natur nicht versagt hätte.',direction(donkey,'hurt',27,27)),
   line(donkey.id,'Verbiete ihnen, Zeus, so unbillig zu sein, wenn sich die Menschen anders etwas Böses verbieten lassen.',direction(donkey,'angry',29,27)),
   line(donkey.id,'Wir wollen ihnen dienen, weil es scheinet, dass du uns dazu erschaffen hast; allein geschlagen wollen wir ohne Ursache nicht sein.',direction(donkey,'sad',27,26))];
  p.slides[2].dialogueLines=[line(zeus.id,'Mein Geschöpf, die Bitte ist nicht ungerecht;',direction(zeus,'neutral',74,30)),line(zeus.id,'aber ich sehe keine Möglichkeit, die Menschen zu überzeugen, dass eure natürliche Langsamkeit keine Faulheit sei.',direction(zeus,'sad')),line(zeus.id,'Und solange sie dieses glauben, werdet ihr geschlagen werden.',direction(zeus,'neutral'))];
  p.slides[3].dialogueLines=[line(zeus.id,'Doch ich sinne, euer Schicksal zu erleichtern.',direction(zeus,'neutral',74,30)),line(zeus.id,'Die Unempfindlichkeit soll von nun an euer Teil sein; eure Haut soll sich gegen die Schläge verhärten und den Arm des Treibers ermüden.',direction(zeus,'happy',74,30))];
  p.slides[4].charactersOnStage.forEach(a=>{if(a.characterId!==zeus.id)a.expression='happy';});
  p.slides[4].dialogueLines=[line(donkey.id,'Zeus, du bist allezeit weise und gnädig!',direction(donkey,'happy',27,27)),line(null,'Sie gingen erfreut von seinem Throne als dem Throne der allgemeinen Liebe.',direction(donkey,'happy',16,25))];
 }
 if(f.id==='fuellen'){
  const foal=get('pferd');foal.name='Das Füllen';
  const horse={id:'gaul-0',name:'Das andere Pferd',color:'#785643',sprites:{...library.pferd},description:'Ein anderes Pferd, der im Original genannte Gaul.'};
  const ridden={id:'ross-0',name:'Zugerittenes Pferd',color:'#785643',sprites:{neutral:library.pferd.tacked_neutral,happy:library.pferd.tacked_happy,sad:library.pferd.tacked_sad,angry:library.pferd.tacked_angry}};
  const rider={...get('treiber'),id:'reiter-0',name:'Reiter'};p.characters.push(horse,ridden,rider);
  p.slides.forEach(s=>{s.backgroundId='wiese';s.charactersOnStage=[actor(foal.id,28,32,'neutral',1)];});
  p.slides[0].charactersOnStage.push(actor(ridden.id,65,38,'neutral',0),actor(rider.id,85,27,'neutral',2));
  const verse=f.text.map(v=>v.split('\n'));
  p.slides[0].name='Der Wunsch';p.slides[0].dialogueLines=[line(null,verse[0].slice(0,4).join('\n')),line(null,verse[0].slice(4).join('\n'),direction(foal,'happy',34,34))];
  p.slides[1].name='Der Zaum wird angelegt';p.slides[1].charactersOnStage.push(actor(rider.id,65,30));
  p.slides[1].dialogueLines=[line(null,verse[1].slice(0,2).join('\n')),line(null,verse[1].slice(2,4).join('\n'),direction(foal,'tacked_neutral')),line(null,verse[1].slice(4).join('\n'),direction(foal,'tacked_happy',34,36))];
  p.slides[2].name='Das vermeintliche Glück';p.slides[2].charactersOnStage=[actor(foal.id,32,35,'tacked_happy',1),actor(horse.id,70,37)];
  p.slides[2].dialogueLines=[line(null,verse[2].slice(0,4).join('\n')),line(foal.id,'Ach! Mich lobten alle, die mich sahn;\nEin roter Zaum lief aus dem Maule\nDie schwarzen Mähnen stolz hinan.',direction(foal,'tacked_happy',39,38))];
  p.slides[3].name='Die Erkenntnis';p.slides[3].backgroundId='nacht';p.slides[3].charactersOnStage=[actor(foal.id,32,35,'tacked_sad',1),actor(horse.id,70,37)];
  p.slides[3].dialogueLines=[line(null,verse[2].slice(8,10).join('\n')),line(foal.id,'Welche Plage\nIst nicht mein eingebildet Glück!',direction(foal,'tacked_sad',29,35)),line(foal.id,verse[2].slice(12).join('\n'),direction(foal,'tacked_sad',30,38))];
  p.slides[4].name='Vom Fall zur Lehre';p.slides[4].charactersOnStage=[actor(foal.id,46,33,'tacked_sad')];p.slides[4].dialogueLines=[line(null,verse[3].slice(0,4).join('\n')),line(null,verse[3].slice(4).join('\n'),direction(foal,'tacked_sad',44,30))];
 }
 if(f.id==='tanzbaer'){
  const bear=get('baer'),old=p.characters.find(c=>c.id==='baer-101');bear.name='Tanzbär';old.name='Alter Bär';old.sprites={...library.oldbear};
  p.slides.forEach(s=>{s.backgroundId='wald';s.charactersOnStage=[actor(bear.id,30,37,'neutral',1),actor(old.id,73,39,'neutral')];});
  const verses=f.text[0].split('\n'),moral=f.text[1].split('\n');
  p.slides[0].dialogueLines=[line(null,verses.slice(0,2).join('\n'),direction(bear,'sad',25,34))];
  p.slides[1].dialogueLines=[line(null,verses.slice(2,4).join('\n'),direction(bear,'happy',38,40))];
  p.slides[2].charactersOnStage[0].expression='happy';p.slides[2].dialogueLines=[line(bear.id,'Seht, das ist Kunst; das lernt man in der Welt.',direction(bear,'happy',38,40)),line(bear.id,'Tut mir es nach, wenn’s euch gefällt,\nUnd wenn ihr könnt!',direction(bear,'angry',43,42))];
  p.slides[3].dialogueLines=[line(old.id,'Geh!',direction(old,'skeptisch',67,41)),line(old.id,'Dergleichen Kunst, sie sei so schwer,\nSie sei so rar sie sei!',direction(old,'streng',64,42)),line(old.id,'Zeigt deinen niedern Geist und deine Sklaverei.',direction(old,'streng',62,43))];
  p.slides[4].charactersOnStage[0].expression='sad';p.slides[4].dialogueLines=[line(null,moral.slice(0,3).join('\n')),line(null,moral.slice(3,5).join('\n')),line(null,moral.slice(5).join('\n'),direction(bear,'sad',28,34))];
 }
 return p;
}
