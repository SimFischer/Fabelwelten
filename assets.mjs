// Original vector artwork for Fabelwelten. All exported projects embed these images.
export const animals = [
  {id:'esel',name:'Esel',note:'Belastbarkeit, Geduld, zugeschriebene Sturheit',color:'#7a8584'},
  {id:'zeus',name:'Zeus',note:'Autorität und Macht',color:'#b79451'},
  {id:'pferd',name:'Füllen',note:'Ehrgeiz und Unerfahrenheit',color:'#ad7656'},
  {id:'baer',name:'Bär',note:'Kraft, Können oder Gruppendruck',color:'#785643'},
  {id:'fuchs',name:'Fuchs',note:'Klugheit oder Berechnung',color:'#b4472c'},
  {id:'wolf',name:'Wolf',note:'Macht und Durchsetzungswille',color:'#687780'},
  {id:'eule',name:'Eule',note:'Urteilskraft oder Selbstgewissheit',color:'#887a51'},
  {id:'loewe',name:'Löwe',note:'Herrschaft und Selbstbewusstsein',color:'#a47d35'},
];
export const expressions = {neutral:'Ruhig',happy:'Erfreut',sad:'Bedrückt',angry:'Verärgert'};
export const dataSvg = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
export function animalSvg(kind,expression='neutral') {
  const c=animals.find(a=>a.id===kind)?.color || '#785643';
  let shape='';
  if(kind==='esel'||kind==='pferd'||kind==='wolf'||kind==='fuchs') {
    const fox=kind==='fuchs', wolf=kind==='wolf', horse=kind==='pferd';
    shape=`<path d="M102 203 Q45 178 53 130 Q4 170 63 239" fill="${fox?'#b4472c':c}"/><path d="M102 203 Q55 182 54 148 Q45 178 60 196" fill="#f4efe7"/><path d="M88 191 Q119 165 159 175 L184 126 222 138 218 231 Q197 247 171 229 L105 234Z" fill="${c}"/><path d="M107 220 102 305 84 305 86 225M177 224 195 305 175 305 152 232" fill="${c}"/><path d="M176 145 171 64 Q169 41 181 35 Q195 31 200 65 L202 127" fill="${c}"/><path d="M201 132 207 59 Q216 37 225 48 L227 118" fill="${c}"/><path d="M180 96 179 56 Q185 41 190 64 L192 106" fill="#d5b9ab"/><path d="M191 117 Q219 103 240 127 L257 155 Q255 176 227 181 L202 173 182 191Z" fill="${c}"/><path d="M239 149 258 152 Q258 174 237 176 L223 165Z" fill="#cfc5b2"/><ellipse cx="252" cy="154" rx="6" ry="4" fill="#283b3c"/>${horse?'<path d="M179 117 Q146 149 160 185 L180 171 191 131" fill="#513d36"/>':''}${fox||wolf?'<path d="M185 165 222 180 201 200 182 186" fill="#f2e7d0"/>':''}<circle cx="222" cy="136" r="4" fill="#22303a"/>`;
  } else if(kind==='baer'||kind==='loewe') {
    shape=`${kind==='loewe'?'<circle cx="153" cy="104" r="74" fill="#705038"/>':''}<circle cx="105" cy="67" r="24" fill="${c}"/><circle cx="190" cy="67" r="24" fill="${c}"/><path d="M93 151 Q72 194 82 269 L100 307 130 307 133 244 156 244 165 307 194 307 207 250 Q214 187 189 150Z" fill="${c}"/><ellipse cx="146" cy="114" rx="62" ry="67" fill="${c}"/><path d="M95 168 Q62 180 47 227 L65 238 110 192M183 170 Q219 178 235 220 L218 235 171 192" fill="${c}"/><ellipse cx="146" cy="143" rx="35" ry="27" fill="#c2a581"/><ellipse cx="146" cy="132" rx="13" ry="8" fill="#22303a"/><circle cx="121" cy="111" r="4" fill="#22303a"/><circle cx="173" cy="111" r="4" fill="#22303a"/>`;
  } else if(kind==='eule') {
    shape=`<path d="M84 115 79 53 124 78 Q152 64 180 79 L222 53 217 121 Q242 210 187 279 L150 297 106 278 Q52 222 84 115Z" fill="${c}"/><path d="M82 153 Q59 191 84 246 L116 214M216 153 Q245 191 217 246 L181 214" fill="#675e42"/><ellipse cx="121" cy="133" rx="30" ry="36" fill="#eadfc6"/><ellipse cx="180" cy="133" rx="30" ry="36" fill="#eadfc6"/><circle cx="122" cy="131" r="9" fill="#22303a"/><circle cx="178" cy="131" r="9" fill="#22303a"/><path d="M141 153 160 153 151 174" fill="#c99a45"/><path d="M132 202 149 216 168 202M132 231 149 245 168 231M115 288 110 307M180 288 187 307" fill="none" stroke="#eadfc6" stroke-width="6"/>`;
  } else {
    shape=`<path d="M105 164 72 303 228 303 196 160" fill="#e6dfc9"/><path d="M109 175 96 300M143 177 138 303M179 177 195 303" fill="none" stroke="#bdb997" stroke-width="3"/><path d="M105 172 64 224 44 204M194 170 232 207 256 176" fill="none" stroke="#c6a37c" stroke-width="18" stroke-linecap="round"/><path d="M99 100 Q86 42 150 42 Q216 37 205 106" fill="#d9d4c3"/><ellipse cx="152" cy="112" rx="43" ry="52" fill="#c6a37c"/><path d="M105 112 Q103 164 150 189 Q201 164 200 113 L175 144 153 123 133 144Z" fill="#e6dfc9"/><circle cx="135" cy="104" r="4" fill="#22303a"/><circle cx="172" cy="104" r="4" fill="#22303a"/><path d="M243 113 225 161 245 158 224 205 272 143 249 148 265 113Z" fill="#c9a227"/>`;
  }
  let face='';
  if(kind==='fuchs'||kind==='wolf')shape=shape.replace(/<path d="M176 145[^"]*" fill="[^"]*"\/><path d="M201 132[^"]*" fill="[^"]*"\/><path d="M180 96[^"]*" fill="[^"]*"\/>/,`<path d="M183 137 181 87 209 116 218 88 235 123Z" fill="${c}"/><path d="M190 117 188 101 201 118M216 119 219 103 226 122" fill="#d5b9ab"/>`);
  if(expression==='angry')face='<path d="M110 97 128 104M163 104 181 97" stroke="#22303a" stroke-width="4" stroke-linecap="round"/>';
  if(expression==='sad')face='<path d="M133 158 Q146 148 159 158" stroke="#22303a" stroke-width="3" fill="none"/>';
  if(expression==='happy')face='<path d="M133 151 Q146 165 159 151" stroke="#22303a" stroke-width="3" fill="none"/>';
  if(['esel','pferd','fuchs','wolf'].includes(kind))face=expression==='angry'?'<path d="M213 125 227 131" stroke="#22303a" stroke-width="4" stroke-linecap="round"/>':expression==='sad'?'<path d="M231 169 Q240 161 248 168" stroke="#22303a" stroke-width="2" fill="none"/>':expression==='happy'?'<path d="M231 165 Q239 174 247 165" stroke="#22303a" stroke-width="2" fill="none"/>':'';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 330"><ellipse cx="151" cy="311" rx="94" ry="9" fill="#22303a" opacity=".1"/>${shape}${face}<g opacity=".16" fill="none" stroke="#f4efe7" stroke-width="2"><path d="M100 199 116 188M110 208 126 195M169 192 179 207M99 256 114 242"/></g></svg>`;
}
export const settings = {wald:'Waldlichtung',olymp:'Vor dem Thron',wiese:'Offene Weide',nacht:'Abend im Wald',buehne:'Papierbühne'};
export function backgroundSvg(kind='wald') {
  const night=kind==='nacht', olymp=kind==='olymp', stage=kind==='buehne';
  const sky=night?'#263f45':stage?'#e7d8c1':olymp?'#dce2dc':'#dce1cc';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 700"><defs><pattern id="h" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8 8 0" stroke="#22303a" opacity=".035"/></pattern></defs><rect width="1200" height="700" fill="${sky}"/><circle cx="880" cy="160" r="90" fill="${night?'#e8dec2':'#eee5bd'}"/><path d="M0 400 Q240 190 510 359 T1200 322 L1200 700H0" fill="${night?'#3e5b54':'#b5c3a3'}"/><path d="M0 500 Q340 320 635 454 T1200 421 L1200 700H0" fill="${night?'#304d45':'#8fa688'}"/><path d="M0 612 Q410 410 1200 575 L1200 700H0" fill="${night?'#213d35':'#6e896f'}"/>${olymp?'<path d="M315 510V184H365V510M835 510V184H885V510" stroke="#eee9d9" stroke-width="45"/><path d="M240 169 600 58 960 169ZM285 508H915V540H285Z" fill="#eee9d9"/><path d="M521 483V284H679V483" fill="#a59465"/><path d="M510 286 600 220 690 286" fill="#b9aa7b"/>':stage?'<path d="M0 0H1200V65H0" fill="#a34a34"/><path d="M0 0H190Q140 300 0 445ZM1200 0H1010Q1060 300 1200 445Z" fill="#a34a34"/>':kind==='wiese'?'':`<g fill="${night?'#182e2d':'#3e5b4b'}"><path d="M0 0H90L125 700H54L36 350 0 280Z"/><path d="M100 0 174 0 92 250 64 218Z"/><path d="M1200 0H1110L1075 700H1146L1164 350 1200 280Z"/><path d="M1100 0 1026 0 1108 250 1136 218Z"/></g><g fill="${night?'#1e3731':'#577452'}"><ellipse cx="155" cy="5" rx="330" ry="100"/><ellipse cx="1150" cy="12" rx="340" ry="102"/></g>`}<path d="M440 700 Q650 460 784 530 Q620 618 650 700" fill="${night?'#667062':'#c5c6a5'}" opacity=".6"/><rect width="1200" height="700" fill="url(#h)"/></svg>`;
}
export function heroSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 610" role="img" aria-label="Eine Papierbühne im Wald mit Esel, Bär und Fuchs"><defs><clipPath id="arch"><path d="M18 604V285A312 280 0 0 1 642 285V604Z"/></clipPath></defs><g clip-path="url(#arch)"><image href="${dataSvg(backgroundSvg('wald'))}" x="-200" y="0" width="1060" height="620" preserveAspectRatio="xMidYMid slice"/><circle cx="455" cy="142" r="65" fill="#ebdbb3"/><path d="M0 515Q300 455 660 495V610H0Z" fill="#b8bb91"/><image href="${dataSvg(animalSvg('baer'))}" x="304" y="219" width="231" height="295"/><image href="${dataSvg(animalSvg('esel'))}" x="86" y="299" width="224" height="253"/><image href="${dataSvg(animalSvg('fuchs'))}" x="397" y="373" width="194" height="218"/></g><path d="M18 604V285A312 280 0 0 1 642 285V604" fill="none" stroke="#7c8e72" stroke-width="1"/><path d="M12 604H648" stroke="#22303a"/><g fill="#f4efe7"><circle cx="330" cy="30" r="5"/><path d="M325 30h10M330 25v10" stroke="#22303a"/></g></svg>`;
}
