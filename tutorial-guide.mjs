import {tutorialReady} from './tutorial.mjs?v=19';
import {directionsForLine} from './staging.mjs?v=19';
export function guideTarget(p,root){const step=p.fabelwelten.tutorial?.step,line=p.slides[0]?.dialogueLines[0],ready=tutorialReady(p);const rows=[
 ['[data-scene="backgroundId"]','Tippe hier und wähle „Offene Weide“.'],
 ['[data-cast="pferd-2"]','Tippe auf das Kästchen: Das Füllen erscheint auf der Bühne.'],
 ['[data-actor="xPct"][data-character="pferd-2"]','Ziehe diesen Regler oder verschiebe das Füllen direkt auf der Bühne.'],
 ['[data-actor="flipX"][data-character="pferd-2"]','Tippe hier, um die Figur zu spiegeln.'],
 ['[data-line="0"]','Hier erzählt der Erzähler, was geschieht. Trage den Anfang aus der Anleitung in dieses Feld ein.'],
 ['.line-direction summary','Tippe hier: Die Regie öffnet sich.'],
 ['[data-action="preview-scene"]','Tippe hier, um genau diese Szene auszuprobieren.'],
 ['[data-action="tutorial-conflict"]','Tippe hier, um die nächste Szene anzulegen.'],
 ['[data-actor="expression"][data-character="pferd-2"]','Wähle „Mit Zaum · ruhig“.'],
 ['.tutorial-panel [data-action="tutorial-next"]','Deine Übung ist fertig. Schließe das Tutorial ab.']];
 let [selector,message]=rows[step]||rows[0];if(step===5){const direction=directionsForLine(line).find(d=>d.characterId==='pferd-2'),extra=line?.stageDirections?.findIndex(d=>d.characterId==='pferd-2')??-1,slot=line?.stageDirection===direction?0:extra>=0?extra+1:0,details=root.querySelectorAll('.line-direction')[slot];if(details?.open&&!direction){selector='[data-direction-character="0"]';message='Wähle hier „Das Füllen“. Danach erscheinen seine Regiemöglichkeiten.';}else if(details?.open&&direction&&!ready){selector='[data-direction-field="expression"][data-regie-slot="'+slot+'"]';message='Wähle einen anderen Ausdruck oder ändere die Position.';}else if(details?.open&&ready){selector='[data-action="direction-confirm"][data-regie-slot="'+slot+'"]';message='Tippe auf „Übernehmen & schließen“. Damit bestätigst du deine Regie.';}else if(ready){message='Die Regie ist eingestellt. Weiter zum Ausprobieren.';}}
 if(step===7&&p.slides.length>=2){selector='[data-scene="backgroundId"]';message=ready?'Der neue Schauplatz ist eingestellt. Weiter zum Zustand der Figur.':'Wähle jetzt selbst „Auf dem Stallhof“. Der Hintergrund wurde noch nicht geändert.';}return {selector,message,ready,step};}
export function mountTutorialGuide(root,p,{revealOnStart=false,onNext=()=>{}}={}){
 const t=p.fabelwelten.tutorial,panel=root.querySelector('.tutorial-panel');if(!panel||!t||t.paused||t.completed)return {dispose(){},refresh(){},reveal(){}};
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let mark=null,coach=null,current='',disposed=false,scheduled=null,frame=null;
 function clear(){mark?.classList.remove('tutorial-target','tutorial-target-done');coach?.remove();mark=null;coach=null;}
 function refresh(){if(disposed||!root.isConnected)return;const info=guideTarget(p,root),target=root.querySelector(info.selector);if(!target)return;const key=info.selector+':'+info.ready;if(current===key&&mark?.isConnected)return;current=key;clear();mark=target.matches('summary')?target.closest('details'):target.closest('.mirror-control,.field,.cast-check')||target;mark.classList.add('tutorial-target');if(info.ready)mark.classList.add('tutorial-target-done');coach=document.createElement('div');coach.className='tutorial-coach'+(info.ready?' done':'');coach.setAttribute('role','status');const badge=document.createElement('span');badge.className='tutorial-coach-badge';badge.textContent=info.ready?'✓':String(info.step+1);const text=document.createElement('span');text.textContent=info.ready&&info.step!==5?'Geschafft. Du kannst zum nächsten Schritt gehen.':info.message;coach.append(badge,text);if(info.ready&&!(info.step===5&&target.matches('[data-action="direction-confirm"]'))){const next=document.createElement('button');next.type='button';next.className='button small';next.textContent=info.step===9?'Abschließen':'Weiter';next.dataset.guideNext='true';next.addEventListener('click',onNext);coach.append(next);}mark.before(coach);}
 function reveal(){refresh();if(!mark)return;mark.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'});}
 function schedule(){if(scheduled)clearTimeout(scheduled);scheduled=setTimeout(refresh,0);}
 refresh();root.addEventListener('input',schedule);root.addEventListener('change',schedule);root.addEventListener('click',schedule);root.addEventListener('toggle',schedule,true);if(revealOnStart)frame=requestAnimationFrame(reveal);
 return {refresh,reveal,dispose(){disposed=true;if(scheduled)clearTimeout(scheduled);if(frame)cancelAnimationFrame(frame);clear();root.removeEventListener('input',schedule);root.removeEventListener('change',schedule);root.removeEventListener('click',schedule);root.removeEventListener('toggle',schedule,true);}};
}
