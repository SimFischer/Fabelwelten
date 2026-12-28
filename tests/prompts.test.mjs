import test from 'node:test';
import assert from 'node:assert/strict';
import {makePrompt,promptState,selectedEmotions} from '../prompts.mjs';
const fresh=overrides=>({...promptState,emotions:[...promptState.emotions],...overrides});
test('figure request includes the chosen animal, feelings, identity and transparent separate assets',()=>{
 const s=fresh({subject:'Waschbär',details:'rotes Halstuch'}),p=makePrompt(s);
 for(const text of ['Waschbär','glücklich, traurig, wütend','rotes Halstuch','Alphakanal','pro Ausdruck eine separate PNG-Datei','gleiche Fell-','vollständiger Körper'])assert.ok(p.includes(text),text);
 assert.match(p,/keine gemeinsame Szene/);assert.match(p,/kein Rasterbogen/);
});
test('individual expression request retains identity and asks for only one output',()=>{
 const p=makePrompt(fresh({subject:'Waschbär',variant:'traurig'}));
 assert.match(p,/Gewünschter Ausdruck: traurig/);assert.match(p,/eine separate PNG-Datei für den Ausdruck „traurig“/);assert.doesNotMatch(p,/Gewünschte Ausdrücke:/);
});
test('background request keeps the playing area free and excludes cast and transparency',()=>{
 const p=makePrompt(fresh({mode:'background',location:'Stadttor',time:'Abendlicht',backgroundDetails:'Tor rechts'}));
 for(const text of ['Stadttor','Abendlicht','Tor rechts','16:9','freie, begehbare Spielfläche','KEINE Menschen, Tiere, Figuren','KEIN transparenter Hintergrund'])assert.ok(p.includes(text),text);
 assert.doesNotMatch(p,/Gewünschte Ausdrücke:/);
});
test('empty motifs, missing feelings and unfilled custom style do not produce incomplete prompts',()=>{
 assert.equal(makePrompt(fresh({subject:''})), '');assert.equal(makePrompt(fresh({subject:'Esel',emotions:[],customEmotions:''})), '');
 assert.equal(makePrompt(fresh({subject:'Esel',style:'custom',customStyle:''})), '');
 assert.equal(makePrompt(fresh({mode:'background',location:''})), '');
 assert.match(makePrompt(fresh({subject:'Esel',category:'Mensch',style:'custom',customStyle:'Kohlezeichnung'})),/Kohlezeichnung/);
});
test('custom feelings are deduplicated and bounded',()=>{
 assert.deepEqual(selectedEmotions(fresh({emotions:['ruhig'],customEmotions:'ruhig, stolz; misstrauisch'})),['ruhig','stolz','misstrauisch']);
});
