'use strict';
{
/* ---------- progressi ---------- */
const CH='scavo-1',VUOTO={fatte:{},carte:{},giorni:[],punti:0};
let P;
const leggi=()=>{try{return Object.assign({},VUOTO,JSON.parse(localStorage.getItem(CH)||'{}'))}catch{return {...VUOTO}}};
const salva=()=>{try{localStorage.setItem(CH,JSON.stringify(P))}catch{}};
P=structuredClone(leggi());
const giorno=(d=0)=>{const t=new Date();t.setDate(t.getDate()+d);return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`};
const serie=()=>{let n=0,d=P.giorni.includes(giorno())?0:-1;while(P.giorni.includes(giorno(d))){n++;d--}return n};
/* Ripasso a distanza: ogni risposta giusta allontana la domanda, un errore la riporta a domani */
const PAUSE=[1,3,7,16,35,90];
const segna=(id,ok)=>{const c=P.carte[id]||{b:-1};c.b=ok?Math.min(c.b+1,PAUSE.length-1):0;c.q=giorno(PAUSE[c.b]);P.carte[id]=c};
/* ---------- dati ---------- */
const TAPPE=[],DOMANDE={};
const impronta=x=>{let h=5381;for(const c of x)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
for(const l in LEZIONI){LEZIONI[l].sort((a,b)=>(a.liv||1)-(b.liv||1));for(const t of LEZIONI[l]){t.l=+l;t.nd=t.s.filter(s=>s.k!=='video').length;TAPPE.push(t);t.s.forEach(s=>{s.id0=t.l+'.'+impronta(s.k+(s.q||s.t)+(s.q==='Chi è?'?s.img:'')+(s.u||''));if(s.k!=='video')DOMANDE[s.id0]=s})}}
/* -1 = solo teoria letta */
const fatta=t=>P.fatte[t.id]!==undefined&&(P.fatte[t.id]>=0||!t.nd);
const daRipassare=()=>Object.keys(P.carte).filter(i=>DOMANDE[i]&&P.carte[i].q<=giorno()).sort((a,b)=>P.carte[a].b-P.carte[b].b);
const STRATI=['#b5532f','#8a6a1f','#3f7a4f','#1f7078','#4a5f9c','#7a4a86','#a0413f','#3b4a55'];
/* ---------- aiuti ---------- */
const $=s=>document.querySelector(s),app=$('#app'),sopra=$('#sopra');
const mischia=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ICO={
x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 7"/></svg>',
sole:'<svg viewBox="0 0 24 24" fill="#e39a1c" aria-hidden="true"><circle cx="12" cy="12" r="6"/><g stroke="#e39a1c" stroke-width="2.4" stroke-linecap="round"><path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6L6 6M18 18l1.4 1.4M19.4 4.6L18 6M6 18l-1.4 1.4"/></g></svg>',
osso:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 9a3 3 0 1 1 4-4 3 3 0 0 1-.4 3l7.4 7.4a3 3 0 1 1 3 3.6 3 3 0 1 1-3.6-3L8 8.600A3 3 0 0 1 5 9z"/></svg>',
libro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/></svg>',
sx:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg>',
dx:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg>',
giro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500"/></svg>',
lente:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></svg>',
uomo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg>',
segno:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z"/></svg>',
righe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
film:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',
giu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 20h16"/></svg>',
play:'<svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="34" fill="#c4532f"/><path d="M29 22l22 14-22 14z" fill="#fff"/></svg>'};
/* Il piccione guida */
const PICCIONE=(giu='')=>`<svg viewBox="0 0 200 210" role="img" aria-label="Il piccione che fa da guida">
<path d="M34 128 L4 158 L20 170 L64 158z" fill="#51646e"/><path d="M8 155l16 13" stroke="#25343b" stroke-width="7"/>
<path d="M88 176v26M112 176v26" stroke="#d8553d" stroke-width="7" stroke-linecap="round"/><path d="M76 205h26M100 205h26" stroke="#d8553d" stroke-width="7" stroke-linecap="round"/>
<path d="M36 132c2-34 34-44 56-56 8-5 10-14 10-24 0-20 15-34 34-34s32 14 32 33c0 22-8 34-10 54-3 42-26 74-64 74-34 0-60-16-58-47z" fill="#8fa5b1"/>
<path d="M104 62c16 14 42 14 63-2 0 14-5 25-7 38-20 13-46 10-62-10 5-7 7-15 6-26z" fill="#4d8f7d"/><path d="M99 86c17 18 42 20 61 10l-1 9c-20 10-48 8-66-13z" fill="#8a5a96"/>
<path d="M44 124c22-24 56-22 74 2-8 26-34 40-66 32-12-6-14-22-8-34z" fill="#b9c8d0"/><path d="M60 130l12 30M84 122l8 34" stroke="#3b4c55" stroke-width="7" stroke-linecap="round"/>
<circle cx="142" cy="44" r="10" fill="#fff"/><circle cx="142" cy="44" r="7.500" fill="#e2772c"/><circle cx="143" cy="44" r="4" fill="#17302f"/>
<path d="M165 42l24 9-25 8z" fill="#3b4148"/><path d="M160 38c6-3 12 0 12 5l-10 4z" fill="#fff"/>
<path d="M108 30c4-20 20-28 36-26 16 2 26 12 26 24l12 5c-24 6-52 5-74-3z" fill="#d9a53a"/><path d="M110 28c18 6 42 7 62 3" stroke="#8a5f16" stroke-width="5" fill="none"/>${giu}</svg>`;
const FOSSILI=[
'<svg class="fossile" viewBox="0 0 200 200" fill="none" stroke="#fff" stroke-width="9" aria-hidden="true"><path d="M100 100c0-8 12-8 12 2 0 16-26 16-28-4-2-26 42-30 46 2 4 38-64 42-68-2-4-54 86-60 92 2 4 60-108 72-118 0"/><path d="M60 40l14 18M106 24l-2 22M152 46l-16 14M176 92l-22 4M166 140l-20-12M120 172l-6-22M70 164l12-18M34 122l22-8"/></svg>',
'<svg class="fossile" viewBox="0 0 200 160" fill="#fff" aria-hidden="true"><path d="M30 60c-20-6-24-34-4-40 10-3 20 4 22 14 16-4 26 10 20 24l70 44c10-10 28-6 30 8 14 0 22 14 16 26-8 14-28 12-34 0-14 6-28-6-24-20L56 74c-8 6-20 2-26-14z"/></svg>',
'<svg class="fossile" viewBox="0 0 200 200" fill="#fff" aria-hidden="true"><path d="M92 190c-26-4-30-30-14-46L44 78c-6-14 10-22 18-8l28 50 2-94c0-16 20-16 20 0l4 94 26-52c8-14 26-6 18 10l-34 68c14 18 6 44-34 44z"/></svg>'];
/* ---------- figure: file normali, oppure cifrati se c'è la serratura ---------- */
const urlFig={};
const figura=n=>urlFig[n]??=(window.APRI_FIGURA?window.APRI_FIGURA(n):Promise.resolve(`img/${n}.webp`)).catch(e=>{delete urlFig[n];throw e});
const mettiFig=i=>figura(i.dataset.f).then(u=>{i.src=u}).catch(()=>{i.alt='Figura non disponibile senza connessione'});
const riempi=()=>document.querySelectorAll('img[data-f]:not([src])').forEach(i=>i.closest('#libro')||mettiFig(i));
new MutationObserver(riempi).observe(document.body,{childList:true,subtree:true});
/* ---------- glossario nei testi ---------- */
const RADICI=GLOSSARIO.filter(g=>g[0].length>4&&!/,/.test(g[0])&&!['Specie','Genere','Matrice','Popolazione','Seno','Nodo','Pista','Placca','Orbita','Smalto','Formazione','Dorsale','Canoro','Falcata','Sterno','Newton','Cinetica','Cinematica','Pneumatico'].includes(g[0])).map(([t,d],i)=>({t,d,r:new RegExp('(^|[^\\p{L}])('+t.replace(/[aeio]$/,'')+(/[aeio]$/.test(t)?'[aeio]':'')+')(?![\\p{L}])','iu')})).sort((a,b)=>b.t.length-a.t.length);
const conParole=h=>{const presi=[];let pezzi=h.split(/(<[^>]+>)/);
for(const g of RADICI){for(let i=0;i<pezzi.length;i++){const p=pezzi[i];if(p[0]==='<'||p[0]==='\u0001')continue;const m=p.match(g.r);if(m&&presi.length<4){const a=m.index+m[1].length;const n=presi.push(`<span class="g" role="button" tabindex="0" data-g="${g.t}">${m[2]}</span>`)-1;pezzi.splice(i,1,p.slice(0,a),'\u0001'+n,p.slice(a+m[2].length));break}}}
return pezzi.map(p=>p[0]==='\u0001'?presi[+p.slice(1)]:p).join('')};
/* ---------- finestre ---------- */
let tornaA=null;
const pila=[];
const apri=h=>{if(sopra.firstChild){const v=sopra.firstChild;pila.push([v,v.scrollTop]);v.remove()}else tornaA=document.activeElement;sopra.innerHTML=h;const b=sopra.querySelector('input,button');b&&b.focus({preventScroll:true})};
const chiudi=()=>{sopra.innerHTML='';if(pila.length){const [v,y]=pila.pop();sopra.append(v);v.scrollTop=y}else tornaA&&tornaA.isConnected&&tornaA.focus({preventScroll:true})};
const nota=n=>NOTE[n]&&apri(`<div class="foglio" role="dialog" aria-label="Nota"><div class="dentro"><h2>Nota</h2><p>${NOTE[n]}</p><button class="bott" data-a="chiudi">Chiudi</button></div></div>`);
const parola=t=>{const g=GLOSSARIO.find(x=>x[0]===t);if(g)apri(`<div class="foglio" role="dialog" aria-label="${g[0]}"><div class="dentro"><h2>${g[0]}</h2><p class="txt">${g[1]}</p><button class="bott" data-a="chiudi">Ho capito</button></div></div>`)};
/* ---------- atlante ---------- */
const liscia=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
let G=null;
/* ---------- viste, barra in basso, tasto indietro del telefono ---------- */
const IN_APP=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const nav=document.createElement('nav');nav.id='nav';nav.setAttribute('aria-label','Sezioni');
nav.innerHTML=[['percorso','Percorso',ICO.osso],['manuale','Manuale',ICO.libro],['ripasso','Ripasso',ICO.giro],['cerca','Cerca',ICO.lente],['tu','Tu',ICO.uomo]].map(([v,t,i])=>`<button data-vai="${v}">${i}<span>${t}</span></button>`).join('');
app.after(nav);
let ricordo=null;
const vista=v=>{document.body.dataset.v=v;nav.querySelectorAll('button').forEach(b=>b.dataset.vai===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 const r=daRipassare().length,b=nav.querySelector('[data-vai=ripasso]');r?b.dataset.num=r>99?'99+':r:delete b.dataset.num};
const vai=v=>{if(document.body.dataset.v==='percorso')ricorda();G=null;fermaLettura();VISTE[v]();vista(v);if(v==='percorso'&&ricordo)scrollTo(0,ricordo.y);else scrollTo(0,0)};
const ricorda=()=>{ricordo={y:scrollY,a:[...document.querySelectorAll('.lez[open]')].map(d=>d.dataset.l)}};
/* Una sola voce di cronologia fa da cuscinetto: «indietro» chiude quello che è aperto, non l'app */
let guardia=false,ignora=false;history.scrollRestoration='manual';
const profondo=()=>sopra.firstChild||document.body.dataset.v!=='percorso';
const sorveglia=()=>{if(profondo()&&!guardia){history.pushState({g:1},'');guardia=true}else if(!profondo()&&guardia){guardia=false;ignora=true;history.back()}};
addEventListener('popstate',()=>{if(ignora){ignora=false;return}guardia=false;if(sopra.firstChild)chiudi();else if(document.body.dataset.v==='leggi')vai('manuale');else vai('percorso');sorveglia()});
/* ---------- aspetto ---------- */
const AS=Object.assign({tema:'auto',zoom:1,grazie:0},(()=>{try{return JSON.parse(localStorage.getItem('scavo-aspetto')||'{}')}catch{return {}}})());
const vesti=()=>{const r=document.documentElement;AS.tema==='auto'?delete r.dataset.theme:r.dataset.theme={chiaro:'light',scuro:'dark',seppia:'seppia'}[AS.tema];
 const a=$('#libro');if(a){a.style.zoom=AS.zoom;a.classList.toggle('grazie',!!AS.grazie)}
 document.querySelectorAll('[data-tema]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tema===AS.tema));
 document.querySelectorAll('[data-car]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.car===+!!AS.grazie));
 const z=$('#zoomv');if(z)z.textContent=Math.round(AS.zoom*100)+'%';
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(document.body).getPropertyValue(document.body.dataset.v==='percorso'?'--barra':'--barra2').trim()||'#bfe0ea';
 try{localStorage.setItem('scavo-aspetto',JSON.stringify(AS))}catch{}};
const temi=()=>`<div class="scelte" role="group" aria-label="Tema">${[['auto','Automatico'],['chiaro','Chiaro'],['seppia','Seppia'],['scuro','Scuro']].map(([k,t])=>`<button data-tema="${k}">${t}</button>`).join('')}</div>`;
/* ---------- figure a tutto schermo: pizzica, trascina, doppio tocco ---------- */
const visore=(n,lista)=>{
 const i=lista.findIndex(x=>x.n===n),v=lista[i]||{n,t:''};
 apri(`<div class="visore" role="dialog" aria-label="Figura ingrandita"><div class="tela"><img data-f="${n}" alt="" draggable="false"></div><button class="x chiudi" data-a="chiudi" aria-label="Chiudi la figura">${ICO.x}</button>
 <div class="vpiede"><p>${v.t}</p><div class="vbar"><button data-m="prec" aria-label="Figura precedente" ${i>0?'':'disabled'}>${ICO.sx}</button><button data-m="meno" aria-label="Rimpicciolisci">−</button><button data-m="piu" aria-label="Ingrandisci">+</button><button data-m="succ" aria-label="Figura successiva" ${i>=0&&i<lista.length-1?'':'disabled'}>${ICO.dx}</button></div></div></div>`);
 const el=$('.visore'),t=el.querySelector('.tela'),im=t.querySelector('img');let s=1,x=0,y=0,P2=new Map(),d0=0,tocco=null,ult=0;
 const lim=()=>{const mx=Math.max(0,(im.offsetWidth*s-t.clientWidth)/2),my=Math.max(0,(im.offsetHeight*s-t.clientHeight)/2);x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y))};
 const metti=()=>{im.style.transform=`translate(${x}px,${y}px) scale(${s})`;el.classList.toggle('grande',s>1.02)};
 const zoom=(k,cx,cy)=>{const r=t.getBoundingClientRect(),a=cx-r.left-r.width/2,b=cy-r.top-r.height/2,n=Math.max(1,Math.min(8,s*k));x=a-(a-x)*n/s;y=b-(b-y)*n/s;s=n;lim();metti()};
 const mezzo=k=>{const r=t.getBoundingClientRect();im.classList.add('dolce');zoom(k,r.left+r.width/2,r.top+r.height/2);setTimeout(()=>im.classList.remove('dolce'),220)};
 const passa=k=>{const a=lista[i+k];if(a&&i>=0){sopra.firstChild.remove();visore(a.n,lista)}};
 el.querySelector('.vbar').onclick=e=>{const m=e.target.closest('[data-m]')?.dataset.m;if(m==='piu')mezzo(1.6);if(m==='meno')mezzo(1/1.6);if(m==='prec')passa(-1);if(m==='succ')passa(1)};
 t.onpointerdown=e=>{t.setPointerCapture(e.pointerId);P2.set(e.pointerId,[e.clientX,e.clientY]);if(P2.size===1)tocco={x:e.clientX,y:e.clientY,t:Date.now()};else tocco=null;d0=0};
 t.onpointermove=e=>{if(!P2.has(e.pointerId))return;const [px,py]=P2.get(e.pointerId);P2.set(e.pointerId,[e.clientX,e.clientY]);
  if(P2.size===2){const [a,b]=[...P2.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d0)zoom(d/d0,(a[0]+b[0])/2,(a[1]+b[1])/2);d0=d}
  else if(s>1){x+=e.clientX-px;y+=e.clientY-py;lim();metti()}};
 const su=e=>{if(!P2.delete(e.pointerId))return;d0=0;if(!tocco||P2.size||e.type==='pointercancel')return;const dx=e.clientX-tocco.x,dy=e.clientY-tocco.y,q=Date.now();
  if(Math.hypot(dx,dy)<12){if(q-ult<320){ult=0;im.classList.add('dolce');s>1.02?(s=1,x=y=0,metti()):zoom(2.6,e.clientX,e.clientY);setTimeout(()=>im.classList.remove('dolce'),220)}else ult=q}
  else if(s<=1.02){if(Math.abs(dx)>60&&Math.abs(dx)>1.5*Math.abs(dy))passa(dx<0?1:-1);else if(dy>90&&dy>1.5*Math.abs(dx)){chiudi();sorveglia()}}};
 t.onpointerup=su;t.onpointercancel=su;t.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.15:1/1.15,e.clientX,e.clientY)};
 el.muovi=passa};
const figureVicine=b=>[...(b.closest('#libro,#passo,.foglio')||document).querySelectorAll('.foto[data-z]')].map(f=>({n:f.dataset.z,t:(f.closest('figure')?.querySelector('figcaption')?.innerHTML||'').replace('Tocca per ingrandire · ','')}));
/* ---------- lettore del manuale ---------- */
const LB=Object.assign({ult:null,pos:{},mass:{},segni:[]},(()=>{try{return JSON.parse(localStorage.getItem('scavo-libro')||'{}')}catch{return {}}})());
const salvaLB=()=>{try{localStorage.setItem('scavo-libro',JSON.stringify(LB))}catch{}};
const CAP={},cap=n=>CAP[n]??=(window.APRI_CAPITOLO?window.APRI_CAPITOLO(n):fetch(`cap/${String(n).padStart(2,'0')}.html`).then(r=>{if(!r.ok)throw 0;return r.text()})).catch(e=>{delete CAP[n];throw e});
const BLK='h1,h2,h3,p,li,tr,figure,dt';
const blocchi=r=>[...r.querySelectorAll(BLK)].filter(e=>!e.closest('.fonti,thead')&&!(e.tagName==='P'&&e.closest('li,td')));
let L=null; /* capitolo aperto */
const PAR=INDICE.reduce((a,c)=>a+c.p,0),quota=n=>LB.mass[n]||0,totale=()=>INDICE.reduce((a,c)=>a+c.p*quota(c.n),0)/PAR;
const minuti=p=>{const m=Math.max(1,Math.round(p/200));return m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?` ${m%60} min`:''}`};
const fermaLettura=()=>{if(L){misura(true);removeEventListener('scroll',L.f);L=null}};
const ALTO=64;
const misura=ora=>{if(!L||!L.b)return;const b=L.b;let a=0,z=b.length-1;while(a<z){const m=(a+z)>>1;b[m].getBoundingClientRect().bottom>ALTO+6?z=m:a=m+1}
 L.i=a;const H=document.documentElement.scrollHeight-innerHeight,fr=H>0?Math.min(1,scrollY/H):1;LB.pos[L.n]=a;LB.ult=[L.n,a];LB.mass[L.n]=Math.max(quota(L.n),fr>.985?1:Math.round(fr*1000)/1000);
 let h=null;for(const q of L.h){if(L.ord.get(q)<=a)h=q;else break}
 const c=INDICE[L.n-1],v=h&&c.v.find(x=>x[0]===h.id);L.sez=v;const tt=$('#ltit');if(tt)tt.textContent=v?`${v[1]?v[1]+' ':''}${v[2]}`:c.t;
 const p=$('#lpr');if(p){p.style.width=fr*100+'%';$('#lres').textContent=fr>.985?'Fine del capitolo':`${Math.round(fr*100)}% · ancora ${minuti(c.p*(1-fr))}`}
 const s=$('[data-a=segna]');if(s)s.setAttribute('aria-pressed',!!segnoQui());
 if(ora)salvaLB();else{clearTimeout(L.t);L.t=setTimeout(salvaLB,350)}};
const segnoQui=()=>L&&LB.segni.find(s=>s.c===L.n&&s.h===(L.sez?L.sez[0]:''));
const portaA=(e,lampo)=>{const m=()=>scrollTo(0,Math.max(0,e.getBoundingClientRect().top+scrollY-ALTO-4));m();requestAnimationFrame(m);if(lampo){e.classList.add('lampo');setTimeout(()=>e.classList.remove('lampo'),2600)}};
const leggi_=async(n,{id,i,da}={})=>{
 if(document.body.dataset.v==='percorso')ricorda();
 if(document.body.dataset.v!=='leggi')vista('leggi');fermaLettura();G=null;const c=INDICE[n-1];
 app.innerHTML=`<div class="ltesta"><div><button class="x" data-vai="manuale" aria-label="Torna ai capitoli">${ICO.sx}</button><button class="ltit" data-a="indice"><small>${n===43?'Consultazione':`Capitolo ${n}`}</small><b id="ltit">${c.t}</b></button><button class="x" data-a="segna" aria-label="Segnalibro" aria-pressed="false">${ICO.segno}</button><button class="x" data-a="aspetto" aria-label="Aspetto del testo"><b class="aa">Aa</b></button><button class="x" data-a="indice" aria-label="Indice">${ICO.righe}</button></div></div>
 <article id="libro" class="teo libro"><p class="attesa">Apro il capitolo…</p></article>
 <div class="lpiede"><i id="lpr"></i><div><button data-c="${n-1}" ${n>1?'':'disabled'} aria-label="Capitolo precedente">${ICO.sx}</button><span id="lres" role="status"></span><button data-c="${n+1}" ${n<43?'':'disabled'} aria-label="Capitolo successivo">${ICO.dx}</button></div></div>`;
 vesti();scrollTo(0,0);const mio=L={n};
 let h;try{h=await cap(n)}catch{if(L===mio)$('#libro').innerHTML='<p class="attesa">Non riesco ad aprire il capitolo. Controlla la connessione e riprova.</p>';return}
 if(L!==mio)return;const a=$('#libro'),pr=LEZIONI[n]&&LEZIONI[n].find(t=>!fatta(t));
 const vv=(LEZIONI[n]||[]).flatMap(t=>t.s.filter(s=>s.k==='video'));
 a.innerHTML=h+(vv.length?`<div class="lvideo"><h2>Video per questo capitolo</h2><ul class="capi vid">${vv.map(s=>`<li><button data-y="${s.id}">${ICO.play}<span><b>${s.t}</b><small>${s.chi}${s.it?' · in italiano':''}</small></span></button></li>`).join('')}</ul></div>`:'')+`<div class="lfine">${LEZIONI[n]?`<button class="bott" ${pr?`data-t="${pr.id}"`:'data-vai="percorso"'}>${pr?'Fai le domande della lezione':'Lezione già completata: torna al percorso'}</button>`:''}${n<43?`<button class="bott piano" data-c="${n+1}">Capitolo ${n+1}: ${INDICE[n].t}</button>`:''}</div>`;
 L.b=blocchi(a);L.h=[...a.querySelectorAll('h2[id],h3[id]')];L.ord=new Map(L.b.map((e,j)=>[e,j]));L.h=L.h.filter(e=>L.ord.has(e));
 const dest=id&&a.querySelector('#'+CSS.escape(id)),b=L.b[i??(id?0:LB.pos[n]||0)];
 if(dest)portaA(dest);else if(b&&b!==L.b[0])portaA(b,i!=null&&da==='cerca');
 L.da=scrollY;let pre=scrollY,at=false;
 L.f=()=>{if(at)return;at=true;requestAnimationFrame(()=>{at=false;if(!L)return;const y=scrollY,fine=y+innerHeight>document.documentElement.scrollHeight-40;if(Math.abs(y-pre)>8){document.body.classList.toggle('intero',y>pre&&y>120&&!fine);pre=y}misura()})};
 document.body.classList.remove('intero');addEventListener('scroll',L.f,{passive:true});misura();carica_()};
/* le figure del capitolo si aprono quando stanno per entrare nello schermo */
let OSS=null;
const carica_=()=>{OSS&&OSS.disconnect();OSS=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){OSS.unobserve(e.target);mettiFig(e.target)}}),{rootMargin:'1200px 0px'});document.querySelectorAll('#libro img[data-f]:not([src])').forEach(i=>OSS.observe(i))};
let salto=null;
const rimando=v=>{const m=v.match(/^l(\d+)/);if(!m)return;const n=+m[1];if(L)misura(true),salto=[...(salto||[]),[L.n,L.i]].slice(-9);while(sopra.firstChild)chiudi();
 (L&&L.n===n?Promise.resolve(portaA(document.getElementById(v)||$('#libro h1'),true)):leggi_(n,{id:v})).then(()=>{if(!salto?.length)return;$('#torna')?.remove();document.body.insertAdjacentHTML('beforeend',`<button id="torna" data-a="torna">${ICO.sx}Torna al capitolo ${salto.at(-1)[0]}</button>`)})};
const segnalibri=()=>LB.segni.length?`<h3>Segnalibri</h3><ul class="ind">${LB.segni.map((s,j)=>`<li><button data-s="${j}"><span>${s.c}</span>${s.t}</button><button class="x" data-ds="${j}" aria-label="Togli il segnalibro ${s.t}">${ICO.x}</button></li>`).join('')}</ul>`:'';
const indice=()=>{const ap=L?L.n:0,q=L&&L.sez?L.sez[0]:'';
 apri(`<div class="foglio alto" role="dialog" aria-label="Indice"><div class="dentro"><div class="barra stic"><h2 style="margin-right:auto">Indice</h2><button class="gett" data-a="cercaLibro">${ICO.lente}Cerca</button><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div>${segnalibri()}${segnalibri()?'<h3>Capitoli</h3>':''}
 ${INDICE.map(c=>`<details class="cap" ${c.n===ap?'open':''}><summary><span>${c.n}</span><b>${c.t}</b><em>${pct(c.n)}</em></summary><ul class="ind"><li><button data-c="${c.n}">Dall’inizio</button></li>${c.v.map(v=>`<li class="l${v[3]}"><button data-v="${v[0]}" ${v[0]===q&&c.n===ap?'aria-current="true"':''}>${v[1]?`<span>${v[1]}</span>`:''}${v[2]}</button></li>`).join('')}</ul></details>`).join('')}</div></div>`);
 const o=sopra.querySelector('[aria-current]')||sopra.querySelector('details[open]');o&&o.scrollIntoView({block:'center'})};
const video=id=>{const s=TAPPE.flatMap(t=>t.s).find(x=>x.k==='video'&&x.id===id);if(!s)return;apri(`<div class="foglio" role="dialog" aria-label="Video"><div class="dentro"><div class="barra"><span style="margin-right:auto"></span><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div><div id="svid"></div></div></div>`);TIPI.video($('#svid'),s,true)};
const pct=n=>{const q=quota(n);return q>=1?ICO.ok:q>.01?Math.round(q*100)+'%':''};
const aspetto=()=>{apri(`<div class="foglio" role="dialog" aria-label="Aspetto del testo"><div class="dentro"><h2>Aspetto</h2><p class="eti">Grandezza del testo</p><div class="scelte tre"><button data-z1="-1" aria-label="Testo più piccolo">A−</button><output id="zoomv"></output><button data-z1="1" aria-label="Testo più grande" style="font-size:22px">A+</button></div><p class="eti">Carattere</p><div class="scelte" role="group" aria-label="Carattere"><button data-car="0">Lineare</button><button data-car="1" style="font-family:Georgia,serif">Con grazie</button></div><p class="eti">Tema</p>${temi()}<button class="bott" data-a="chiudi">Fatto</button></div></div>`);vesti()};
/* ricerca in tutto il testo: i capitoli si aprono una volta sola */
let TESTO=null;
const testo=avv=>TESTO??=(async()=>{const o=[];let k=0;for(const c of INDICE){if(c.n===43)continue;const d=document.createElement('template');d.innerHTML=await cap(c.n);let s=c.t;blocchi(d.content).forEach((e,i)=>{const v=e.id&&c.v.find(x=>x[0]===e.id),t=(e.tagName==='TR'?[...e.cells].map(x=>x.textContent).filter(x=>x!=='→').join(' · '):v?v[2]:e.textContent).replace(/\s+/g,' ').trim();if(v||/^H[23]$/.test(e.tagName))s=(v&&v[1]?v[1]+' ':'')+t;if(t)o.push([c.n,i,s,t,liscia(t)])});avv&&avv(++k)}return o})().catch(e=>{TESTO=null;throw e});
/* ---------- pagine della barra ---------- */
const testata=(t,d='')=>`<header class="pagt"><div class="dentro"><h1>${t}</h1>${d}</div></header>`;
const VISTE={
 percorso(){casa()},
 manuale(){const u=LB.ult,c=u&&INDICE[u[0]-1];let k=0;
  app.innerHTML=testata('Il manuale',`<p>${INDICE.length} capitoli, 808 figure. Letto finora: ${Math.round(totale()*100)}%</p>`)+`<div class="dentro pag">${c?`<button class="riprendi" data-riprendi="1"><small>Riprendi da qui</small><b>${c.n}. ${c.t}</b><i><u style="width:${quota(c.n)*100}%"></u></i></button>`:`<button class="bott" data-c="1">Comincia dal capitolo 1</button>`}
  <div class="scelte due2"><button data-a="cercaLibro">${ICO.lente}Cerca nel testo</button><button data-a="indice">${ICO.righe}Indice e segnalibri</button><button data-a="tuttiVideo">${ICO.film}Tutti i video</button></div>
  ${[...PERCORSO.map(([n,l])=>[n,l.map(x=>x[0])]),['Consultazione',[43]]].map(([nome,ll])=>`<h2>${nome}</h2><ul class="capi">${ll.map(n=>{const c=INDICE[n-1];return `<li><button data-c="${n}"><span>${n}</span><span><b>${c.t}</b><small>${minuti(c.p)}${quota(n)>=1?' · letto':quota(n)>.01?` · ${Math.round(quota(n)*100)}%`:''}</small></span><i><u style="width:${quota(n)*100}%"></u></i></button></li>`}).join('')}</ul>`).join('')}</div>`},
 ripasso(){const r=daRipassare().length,n=Object.keys(P.carte).filter(i=>DOMANDE[i]).length,s=Object.values(P.carte).filter(c=>c.b>=3).length,dom=Object.keys(P.carte).filter(i=>DOMANDE[i]&&P.carte[i].q>giorno()).map(i=>P.carte[i].q).sort()[0];
  app.innerHTML=testata('Ripasso','<p>Ogni domanda torna dopo 1, 3, 7, 16, 35 e 90 giorni. Se la sbagli, riparte da domani.</p>')+`<div class="dentro pag">${r?`<button class="ripasso" data-a="ripasso"><span>Da ripassare oggi</span><b>${r}</b></button><button class="bott" data-a="ripasso">Comincia il ripasso</button>`:`<p class="txt">${n?`Per oggi hai finito.${dom?` Il prossimo ripasso è il ${dom.slice(8)}/${dom.slice(5,7)}.`:''}`:'Qui torneranno le domande delle tappe che fai. Comincia dal percorso.'}</p>`}
  <div class="conti"><div><b>${n}</b>domande viste</div><div><b>${s}</b>ben ricordate</div><div><b>${Object.keys(DOMANDE).length}</b>in tutto</div></div>
  ${n>9?'<button class="bott piano" data-a="mieCaso">Dieci a caso tra quelle viste</button>':''}<button class="bott piano" style="margin-top:10px" data-a="libero">Dieci a caso da tutto il corso</button></div>`},
 cerca(){app.innerHTML=testata('Cerca',`<input class="cerca" id="cerca" type="search" enterkeyhint="search" autocomplete="off" aria-label="Cerca"><div class="scelte" role="group" aria-label="Dove cercare">${[['atlante','Atlante'],['parole','Parole'],['testo','Manuale']].map(([k,t])=>`<button data-dove="${k}">${t}</button>`).join('')}</div>`)+'<div class="dentro pag" id="voci"></div>';cercaIn(DOVE);$('#cerca').oninput=e=>{Q=e.target.value;trova()}},
 tu(){const n=TAPPE.filter(fatta).length;
  app.innerHTML=testata('Tu')+`<div class="dentro pag"><div class="conti"><div><b>${serie()}</b>${serie()===1?'giorno':'giorni di fila'}</div><div><b>${n}/${TAPPE.length}</b>tappe</div><div><b>${P.punti}</b>punti</div></div>
  ${IN_APP()?'':`<h2>Sul telefono</h2>${bloccoInstalla()}`}
  <h2>Senza connessione</h2><div id="scar">${window.FIGURE?'<p>Scarica manuale e figure su questo dispositivo: circa 65 MB. I video restano online.</p><button class="bott piano" data-a="scarica">Scarica tutto</button>':'<p>Disponibile sul sito.</p>'}</div>
  <h2>Tema</h2>${temi()}
  <h2>I tuoi progressi</h2><p>Restano su questo dispositivo. Per portarli altrove copia il codice e incollalo là.</p><div class="scelte due2" style="margin-top:12px"><button data-a="esporta">Copia il codice</button><button data-a="importa">Incolla un codice</button></div><div id="cod"></div>
  <p class="nota" style="margin-top:30px">Per uso privato. La teoria è il testo del tuo manuale; le fonti sono sotto ogni figura e in fondo ai capitoletti.</p></div>`;vesti();statoScarico()}};
let DOVE='atlante',Q='',IND_A=null;
const cercaIn=d=>{DOVE=d;document.querySelectorAll('[data-dove]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dove===d));const c=$('#cerca');c.value=Q;c.placeholder={atlante:'Nome, gruppo, paese, epoca',parole:`Una delle ${GLOSSARIO.length} parole`,testo:'Una o più parole del manuale'}[d];trova()};
const vicino=(t,w)=>{const l=liscia(t);let a=l.indexOf(w[0]);a=Math.max(0,a-50);if(a)a=t.indexOf(' ',a)+1;let p=(a?'…':'')+t.slice(a,a+170)+(t.length>a+170?'…':'');p=p.replace(/&/g,'&amp;').replace(/</g,'&lt;');const lp=liscia(p);if(lp.length!==p.length)return p;const S=w.flatMap(x=>{const o=[];let i=-1;while((i=lp.indexOf(x,i+1))>=0)o.push([i,i+x.length]);return o}).sort((a,b)=>b[0]-a[0]);let u=1e9;for(const [i,j] of S)if(j<=u){p=p.slice(0,i)+'<mark>'+p.slice(i,j)+'</mark>'+p.slice(j);u=i}return p};
let giroQ=0;
const trova=async()=>{const v=$('#voci'),w=liscia(Q).split(/\s+/).filter(Boolean),io=++giroQ;if(!v)return;
 if(DOVE==='parole'){const q=liscia(Q.trim());v.innerHTML='<dl>'+(GLOSSARIO.filter(g=>liscia(g[0]+' '+g[1]).includes(q)).sort((a,b)=>liscia(b[0]).startsWith(q)-liscia(a[0]).startsWith(q)).map(g=>`<dt>${g[0]}</dt><dd>${g[1]}</dd>`).join('')||'<p>Nessuna parola trovata.</p>')+'</dl>'}
 else if(DOVE==='atlante'){IND_A??=ATLANTE.map(a=>liscia(a.join(' ')));const T=ATLANTE.filter((_,i)=>w.every(x=>IND_A[i].includes(x)));if(w[0])T.sort((a,b)=>liscia(b[0]).startsWith(w[0])-liscia(a[0]).startsWith(w[0]));
  v.innerHTML=`<p class="eti">${T.length} ${T.length===1?'scheda':'schede'}${T.length>60?', ecco le prime 60':''}</p><dl>`+T.slice(0,60).map(a=>`<dt><i>${a[0]}</i></dt><dd>${a[1]}<br><b>${a[2]} ${a[3]}</b> · ${a[4]}<br>${a[5]} · ${a[6]}<br><span class="cr">${a[7]}</span></dd>`).join('')+'</dl>'}
 else{if(Q.trim().length<3){v.innerHTML='<p>Scrivi almeno tre lettere: cerco in tutti i 42 capitoli.</p>';return}
  let T;try{if(!TESTO)v.innerHTML='<p id="avv">Preparo la ricerca…</p>';T=await testo(k=>{const a=$('#avv');if(a)a.textContent=`Preparo la ricerca: ${k} capitoli su 42`})}catch{if(io===giroQ)v.innerHTML='<p>Per la prima ricerca serve la connessione.</p>';return}
  if(io!==giroQ||!$('#voci'))return;const R=T.filter(r=>w.every(x=>r[4].includes(x)));
  $('#voci').innerHTML=`<p class="eti">${R.length} ${R.length===1?'risultato':'risultati'}${R.length>80?', ecco i primi 80':''}</p><ul class="ris">`+R.slice(0,80).map(r=>`<li><button data-r="${r[0]},${r[1]}"><small>${r[0]} · ${r[2]}</small>${vicino(r[3],w)}</button></li>`).join('')+'</ul>'}};
/* ---------- installazione e uso senza rete ---------- */
const UA=navigator.userAgent,MOBILE=/Android|iPhone|iPad|Mobile/i.test(UA);
const bloccoInstalla=()=>MOBILE?`<p>Dinosauria diventa un’app con la sua icona, a tutto schermo.</p><button class="bott" data-a="installa">${ICO.giu}Scarica l’app</button>`:`<p>Inquadra il codice con il telefono: si apre Dinosauria, già sbloccato. Là troverai il pulsante «Scarica l’app».</p>${window.QR?`<div class="qr">${window.QR}</div><p class="nota">Il codice contiene la tua chiave: non mostrarlo ad altri.</p>`:''}<button class="bott piano" data-a="installa" style="margin-top:12px">${ICO.giu}Installa su questo computer</button>`;
const come=()=>{const v=/SamsungBrowser/.test(UA)?['Tocca il menu ≡ in basso a destra.','Scegli «Aggiungi pagina a».','Tocca «Schermata Home» e conferma.']:/iPhone|iPad/.test(UA)?['Tocca il pulsante Condividi.','Scegli «Aggiungi alla schermata Home».','Tocca «Aggiungi».']:/Android/.test(UA)?['Tocca il menu ⋮ in alto a destra.','Scegli «Installa app» o «Aggiungi a schermata Home».','Conferma con «Installa».']:['Guarda a destra nella barra degli indirizzi di Chrome o Edge.','Clicca l’icona con lo schermo e la freccia.','Conferma con «Installa».'];
 apri(`<div class="foglio" role="dialog" aria-label="Come installare"><div class="dentro"><h2>Bastano tre tocchi</h2><p>Questo browser non mi lascia aprire l’installazione da solo.</p><ol class="come">${v.map(x=>`<li>${x}</li>`).join('')}</ol><p class="nota">Se Dinosauria è già installata, lo trovi tra le tue app.</p><button class="bott" data-a="chiudi">Ho capito</button></div></div>`)};
const FILE=()=>window.FIGURE?[...new Set([window.DATI,...Object.values(window.FIGURE),...Object.values(window.CAPITOLI)])].map(x=>new URL('f/'+x,location.href.split(/[?#]/)[0]).href):[];
const mancanti=async()=>{const c=await caches.open('scavo'),k=new Set((await c.keys()).map(r=>r.url));return FILE().filter(u=>!k.has(u))};
const statoScarico=async()=>{if(!window.FIGURE||!window.caches)return;const m=await mancanti(),s=$('#scar');if(s&&!m.length)s.innerHTML='<p><b>Tutto scaricato.</b> Puoi leggere e fare le domande anche senza rete.</p>'};
/* via le copie vecchie; e la pagina di partenza sempre pronta */
const pulizia=async()=>{if(!window.FIGURE||!window.caches)return;const c=await caches.open('scavo'),vivi=new Set(FILE());for(const r of await c.keys()){const u=new URL(r.url);if(/\/f\/[0-9a-f]+\.bin$/.test(u.pathname)?!vivi.has(r.url):/^\?v=/.test(u.search)&&u.search!=='?v='+window.VERSIONE)c.delete(r)}c.add('./index.html').catch(()=>{})};
/* ---------- percorso ---------- */
const casa=()=>{
 G=null;const pros=TAPPE.find(t=>!fatta(t)),rip=daRipassare().length,n=TAPPE.filter(fatta).length;
 const X=['0px','56px','20px','72px'];
 app.innerHTML=`<div class="cielo"><div class="dentro"><div class="barra"><span class="tit">Dinosauria</span>
 <span class="gett" title="Giorni di fila">${ICO.sole}<span>${serie()} ${serie()===1?'giorno':'giorni'}</span></span>
</div>
 <div class="scena"><div><h1>${n?(pros?'Si continua a scavare':'Tutto scavato, per ora'):'Un piccione è un dinosauro'}</h1><p>${n?`${n} tappe su ${TAPPE.length} · ${P.punti} punti`:'E ti farà da guida. Scendi uno strato alla volta, una tappa al giorno.'}</p>
 ${pros?`<button class="bott" data-t="${pros.id}">${n?'Continua':'Comincia'}: ${pros.t}</button>`:`<button class="bott" data-a="libero">Domande a caso</button>`}</div>${PICCIONE()}</div>
 ${rip?`<button class="ripasso" data-a="ripasso"><span>Da ripassare oggi</span><b>${rip}</b></button>`:''}${IN_APP()||AS.noinst?'':`<div class="inst"><button data-a="${MOBILE?'installa':'mostraTu'}">${ICO.giu}<span><b>${MOBILE?'Scarica l’app sul telefono':'Mettila sul telefono'}</b><small>${MOBILE?'Icona, schermo intero, uso senza rete':'Inquadra un codice e continua da lì'}</small></span></button><button class="x" data-a="noinst" aria-label="Nascondi">${ICO.x}</button></div>`}</div></div>`+
 PERCORSO.map(([nome,lez],k)=>`<section class="strato" style="--s:${STRATI[k]};--p:${k?STRATI[k-1]:'#5d8a4a'}">${FOSSILI[k%3]}<div class="dentro"><h2>${nome}</h2>`+
 lez.map(([num,tit])=>{const L=LEZIONI[num];if(!L)return `<div class="futura"><span>${num}</span>${tit}</div>`;
  const fatte=L.filter(fatta).length;let liv=0;
  return `<details class="lez" ${(ricordo?ricordo.a.includes(String(num)):pros&&pros.l===num)?'open':''} data-l="${num}"><summary><span>${num}</span><b>${tit}</b><em>${fatte}/${L.length}</em></summary><button class="leggilo" data-c="${num}">${ICO.libro}Leggi il capitolo nel manuale</button><ol class="tappe">`+L.map((t,i)=>{const f=fatta(t),v=t.liv||1,cap=v!==liv?`<li class="liv">${['Essenziale','Approfondimenti','Nel dettaglio'][v-1]}</li>`:'';liv=v;return `${cap}<li><button class="tappa ${f?'fatta':''} ${t===pros?'ora':''}" style="--x:${X[i%4]}" data-t="${t.id}"><span class="nodo">${f?ICO.ok:i+1}</span><span><b>${t.t}</b><small>${f?(t.nd?`Fatta: ${P.fatte[t.id]}% al primo colpo`:'Teoria letta'):`${t.c.length} ${t.c.length===1?'scheda':'schede'}${t.nd?` e ${t.nd} domande`:', domande in arrivo'}${P.fatte[t.id]===-1?' · teoria letta':''}${t.s.some(s=>s.k==='video')?' · video':''}`}</small></span></button></li>`}).join('')+'</ol></details>'}).join('')+'</div></section>').join('')+
 '';
};
/* ---------- gioco ---------- */
const avvia=(tit,passi,tappa)=>{if(document.body.dataset.v==='percorso')ricorda();fermaLettura();document.body.classList.remove('intero');vista('gioco');G={tit,coda:[...passi],i:0,tot:passi.length,tappa,primi:0,dom:0,visti:new Set()};[...passi.map(s=>s.img),...(tappa?[...schedeDi(tappa).map(c=>c.h).join('').matchAll(/data-f="([^"]+)"/g)].map(m=>m[1]):[])].slice(0,14).forEach(n=>n&&figura(n).catch(()=>{}));mostra()};
const schedeDi=id=>TAPPE.find(t=>t.id===id).c;
/* Una tappa: prima le schede di teoria, poi le domande */
const passiDi=t=>[...t.c.map((c,i)=>({k:'teoria',c,i,n:t.c.length})),...t.s.filter(s=>s.k==='video'),...(t.nd?[{k:'soglia',n:t.nd}]:[]),...t.s.filter(s=>s.k!=='video')];
const foto=(s,tap)=>s.img?`<figure><${tap?'div':'button'} class="foto" ${tap?'id="tocca"':`data-z="${s.img}" aria-label="Ingrandisci la figura"`}><img data-f="${s.img}" alt="${tap?'Figura da toccare':(s.t||'Figura della domanda')}"></${tap?'div':'button'}>${s.cr?`<figcaption>${tap?'':'Tocca per ingrandire · '}${s.cr}</figcaption>`:''}</figure>`:'';
const mostra=()=>{
 const s=G.coda[G.i];if(!s)return finale();
 G.fatto=false;G.ris=null;
 app.innerHTML=`<div class="gioco"><div class="testa"><div class="dentro"><button class="x" data-a="casa" aria-label="Esci dalla tappa">${ICO.x}</button><div class="prog" role="progressbar" aria-label="Avanzamento" aria-valuenow="${G.i}" aria-valuemax="${G.coda.length}"><i style="width:${100*G.i/G.coda.length}%"></i></div>${s.k==='teoria'&&G.coda.some(x=>x.k==='soglia')?'<button class="salta" data-a="salta">Alle domande</button>':G.tappa&&!['teoria','video','soglia'].includes(s.k)?`<button class="x" data-a="rivedi" aria-label="Rivedi la teoria">${ICO.libro}</button>`:''}</div></div>
 <div class="dentro passo" id="passo"></div><div class="esito" id="esito"><div class="dentro"></div></div></div>`;
 scrollTo(0,0);TIPI[s.k]($('#passo'),s);
 const h=$('#passo h2');if(h){h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})}
};
const sotto=h=>$('#esito .dentro').innerHTML=h;
const AVANTI='<button class="bott" data-a="avanti">Avanti</button>';
const CONTR='<button class="bott" id="contr" disabled>Controlla</button>';
const pronto=f=>{const b=$('#contr');b.disabled=!f;b.onclick=f?()=>f():null};
const dopo=(s,ok,agg='')=>{
 if(G.fatto)return;G.fatto=true;
 if(!G.visti.has(s.id0)){G.visti.add(s.id0);G.dom++;if(ok)G.primi++;segna(s.id0,ok);salva()}
 if(!ok)G.coda.push(s);
 const e=$('#esito');e.classList.add(ok?'ok':'ko');
 sotto(`<h3 role="status">${ok?['Giusto','Proprio così','Esatto'][G.i%3]:'Non ancora'}</h3><p>${agg}${conParole(s.p||'')}${ok?'':' <b>Te la richiedo alla fine.</b>'}</p>${AVANTI}`);
 document.querySelectorAll('#passo .o').forEach(b=>b.disabled=true);
 $('#esito [data-a]').focus({preventScroll:true});
 if(!ok&&navigator.vibrate)try{navigator.vibrate(40)}catch{}
};
const scelte=(el,s,opz,giusta)=>{const d=document.createElement('div');d.className='opz';d.innerHTML=opz.map((o,i)=>`<button class="o" data-i="${i}">${o}</button>`).join('');el.append(d);sotto(CONTR);let sc=null;
 d.onclick=e=>{const b=e.target.closest('.o');if(!b||G.fatto)return;sc=b;d.querySelectorAll('.o').forEach(x=>x.classList.toggle('sel',x===b));
 const v=el.querySelector('.vuoto');if(v)v.textContent=b.textContent;
 pronto(()=>{const ok=sc.textContent===giusta;d.querySelectorAll('.o').forEach(x=>{x.classList.remove('sel');if(x.textContent===giusta)x.classList.add('ok')});if(!ok)sc.classList.add('ko');dopo(s,ok)})}};
const TIPI={
 teoria(el,{c,i,n}){el.innerHTML=`<p class="eti">${c.n?`${c.n} · `:''}Teoria, ${i+1} di ${n}</p><div class="teo${c.intro?' intro':''}"><h2>${c.t}</h2>${c.intro?PICCIONE():''}${c.h}</div>`;
  sotto(`<div class="nav">${G.i?'<button class="bott piano" data-a="indietro">Indietro</button>':''}${AVANTI}</div>`)},
 soglia(el,{n}){el.innerHTML=`<div class="fine">${PICCIONE()}<h2>Ora tocca a te</h2><p>${n} domande su quello che hai letto. Se ti serve, il libro in alto riapre la teoria.</p></div>`;
  sotto('<div class="nav"><button class="bott piano" data-a="indietro">Indietro</button><button class="bott" data-a="avanti">Comincia</button></div>')},
 aperta(el,s){el.innerHTML=`<p class="eti">Rispondi a mente</p><h2>${s.q}</h2><div id="risp" class="teo"></div>`;sotto('<button class="bott" id="contr">Mostra la risposta</button>');
  $('#contr').onclick=()=>{$('#risp').innerHTML=`<div class="chiave"><p>${s.r}</p></div>`;sotto('<p style="font-weight:600">La sapevi?</p><div class="nav"><button class="bott piano" data-j="0">No</button><button class="bott" data-j="1">Sì</button></div>');
   $('#esito .nav').onclick=e=>{const b=e.target.closest('[data-j]');if(b)dopo(s,b.dataset.j==='1')}}},
 video(el,s,solo){const u=`https://www.youtube.com/watch?v=${s.id}`;
  const dentro=VIDEO_INTERNO&&/^http/.test(location.protocol);
  const chi=`<span>${ICO.play}${dentro?'Guarda qui':'Guarda su YouTube'}</span>`;
  el.innerHTML=`<p class="eti">${s.extra?'Video facoltativo':'Video'} · ${s.chi}</p><h2>${s.t}</h2><div id="tv">${dentro?`<button class="video">${chi}</button>`:`<a class="video" href="${u}" target="_blank" rel="noopener">${chi}</a>`}</div><p class="txt" style="margin-top:16px">${s.x}</p><p class="nota">${s.it?'In italiano.':s.muto?'':'In inglese. Per i sottotitoli in italiano: ingranaggio, Sottotitoli, Traduzione automatica.'}${dentro?` Se non parte, <a href="${u}" target="_blank" rel="noopener">aprilo su YouTube</a>.`:''}</p>`;
  if(dentro)el.querySelector('#tv button').onclick=()=>{el.querySelector('#tv').innerHTML=`<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1&rel=0&playsinline=1&hl=it&cc_load_policy=1&cc_lang_pref=it" title="${s.t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`};
  if(!solo)sotto(`<div class="nav"><button class="bott piano" data-a="indietro">Indietro</button>${AVANTI}</div>`)},
 scelta(el,s){el.innerHTML=`<h2>${s.q}</h2>${foto(s)}`;scelte(el,s,mischia(s.o),s.o[0])},
 vf(el,s){el.innerHTML=`<p class="eti">Vero o falso?</p><h2>${s.q}</h2>`;scelte(el,s,['Vero','Falso'],s.ok?'Vero':'Falso')},
 buco(el,s){el.innerHTML=`<p class="eti">Completa la frase</p><h2 style="line-height:1.35">${s.q.replace('___','<span class="vuoto">&nbsp;</span>')}</h2>`;scelte(el,s,mischia(s.o),s.o[0])},
 coppie(el,s){el.innerHTML=`<h2>${s.q}</h2><p class="nota" style="margin:0">Tocca una voce a sinistra e la sua a destra.</p><div class="opz due"></div>`;const d=el.querySelector('.due');
  const a=mischia(s.c.map((c,i)=>[c[0],i])),b=mischia(s.c.map((c,i)=>[c[1],i]));
  d.innerHTML=a.map((x,i)=>`<button class="o" data-l="0" data-i="${x[1]}">${x[0]}</button><button class="o" data-l="1" data-i="${b[i][1]}">${b[i][0]}</button>`).join('');
  const sel=[null,null];let err=0,n=0;sotto('<button class="bott" disabled>Abbina tutte le coppie</button>');
  d.onclick=e=>{const o=e.target.closest('.o');if(!o||o.disabled||G.fatto)return;const l=+o.dataset.l;d.querySelectorAll('.ko').forEach(x=>x.classList.remove('ko'));
   if(sel[l])sel[l].classList.remove('sel');sel[l]=sel[l]===o?null:o;if(sel[l])o.classList.add('sel');
   if(sel[0]&&sel[1]){const [x,y]=sel;sel[0]=sel[1]=null;x.classList.remove('sel');y.classList.remove('sel');
    if(x.dataset.i===y.dataset.i){[x,y].forEach(z=>{z.classList.add('ok');z.disabled=true});if(++n===s.c.length){s.c.forEach((_,k)=>[0,1].forEach(q=>d.append(d.querySelector(`[data-l="${q}"][data-i="${k}"]`))));dopo(s,err<2,err?`Con ${err} ${err===1?'tentativo sbagliato':'tentativi sbagliati'}. `:'')}}
    else{err++;x.classList.add('ko');y.classList.add('ko')}}}},
 ordina(el,s){let ord=mischia(s.o);if(ord.join()===s.o.join())ord=[...ord.slice(1),ord[0]];
  el.innerHTML=`<h2>${s.q}</h2><p class="nota" style="margin:0">Tocca le voci nell’ordine giusto. Ritocca per togliere.</p><div class="opz ord">${ord.map(o=>`<button class="o"><span class="n"></span><span class="v">${o}</span></button>`).join('')}</div>`;sotto(CONTR);
  const d=el.querySelector('.ord');let sc=[];
  d.onclick=e=>{const o=e.target.closest('.o');if(!o||G.fatto)return;sc=sc.includes(o)?sc.filter(x=>x!==o):[...sc,o];
   d.querySelectorAll('.o').forEach(x=>{const i=sc.indexOf(x);x.classList.toggle('sel',i>=0);x.querySelector('.n').textContent=i>=0?i+1:''});
   pronto(sc.length===s.o.length?()=>{const v=sc.map(x=>x.querySelector('.v').textContent),ok=v.every((x,i)=>x===s.o[i]);
    sc.forEach((x,i)=>{x.classList.remove('sel');x.classList.add(v[i]===s.o[i]?'ok':'ko')});dopo(s,ok,ok?'':`L’ordine è: ${s.o.join(', ')}. `)}:null)}},
 smista(el,s){const v=mischia(s.v);let i=0,err=[];sotto(`<div class="opz due" style="margin:0">${s.g.map((g,j)=>`<button class="o" data-j="${j}" style="text-align:center;font-weight:700">${g}</button>`).join('')}</div>`);
  const giro=()=>el.innerHTML=`<p class="eti">${i+1} di ${v.length}</p><h2>${s.q}</h2><div class="voce">${v[i][0]}</div>`;giro();
  $('#esito').onclick=e=>{const b=e.target.closest('[data-j]');if(!b||b.disabled)return;const ok=+b.dataset.j===v[i][1];if(!ok)err.push(v[i]);b.classList.add(ok?'ok':'ko');
   const tutti=$('#esito').querySelectorAll('[data-j]');tutti.forEach(x=>x.disabled=true);
   setTimeout(()=>{if(!G||G.coda[G.i]!==s||!b.isConnected)return;tutti.forEach(x=>{x.disabled=false;x.classList.remove('ok','ko')});
    if(++i<v.length)giro();else{$('#esito').onclick=null;el.innerHTML=`<h2>${s.q}</h2><div class="opz">${s.g.map((g,j)=>`<div class="o"><b>${g}</b><br>${s.v.filter(x=>x[1]===j).map(x=>x[0]).join(', ')}</div>`).join('')}</div>`;dopo(s,!err.length,err.length?`Da rivedere: ${err.map(x=>x[0]).join(', ')}. `:'')}},ok?350:900)}},
 tocca(el,s){el.innerHTML=`<p class="eti">Tocca la figura</p><h2>${s.q}</h2>${foto(s,true)}`;sotto('<button class="bott" disabled>Tocca un punto della figura</button>');
  const t=$('#tocca');t.style.cursor='crosshair';t.tabIndex=0;t.onclick=e=>{if(G.fatto)return;const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,[a,b,w,h]=s.z,ok=x>=a&&x<=a+w&&y>=b&&y<=b+h;
   t.insertAdjacentHTML('beforeend',`<i class="zona" style="left:${a*100}%;top:${b*100}%;width:${w*100}%;height:${h*100}%"></i><i class="punto" style="left:${x*100}%;top:${y*100}%"></i>`);dopo(s,ok)}}
};
const finale=()=>{
 const perc=G.dom?Math.round(100*G.primi/G.dom):-1,pun=G.primi*10+(G.dom-G.primi)*4;
 P.punti+=pun;if(!P.giorni.includes(giorno()))P.giorni.push(giorno());if(G.tappa)P.fatte[G.tappa]=Math.max(P.fatte[G.tappa]??-1,perc);salva();
 const pros=TAPPE.find(t=>!fatta(t));
 app.innerHTML=`<div class="dentro fine">${PICCIONE()}<h2>${G.tappa?'Tappa finita':'Ripasso finito'}</h2><p>${perc<0?'Teoria letta. Le domande di questa tappa arriveranno.':perc===100?'Tutto giusto al primo colpo.':'Le domande sbagliate tornano domani nel ripasso.'}</p>
 <div class="conti">${G.dom?`<div><b>${G.primi}/${G.dom}</b>al primo colpo</div><div><b>+${pun}</b>punti</div>`:''}<div><b>${serie()}</b>${serie()===1?'giorno':'giorni di fila'}</div></div>
 ${pros?`<button class="bott" data-t="${pros.id}">Prossima: ${pros.t}</button>`:''}<button class="bott piano" style="margin-top:10px" data-a="casa">Torna al percorso</button></div>`;scrollTo(0,0);G=null};
/* ---------- comandi ---------- */
const AZ={
 chiudi,indice,aspetto,
 installa(){const e=window.INSTALLA;if(!e)return come();e.prompt();e.userChoice.then(c=>{window.INSTALLA=null;if(c.outcome==='accepted'){AS.noinst=1;vesti();if(document.body.dataset.v!=='gioco'&&!L)vai(document.body.dataset.v)}})},
 mostraTu(){vai('tu')},noinst(b){AS.noinst=1;vesti();b.closest('.inst').remove()},
 segna(b){const c=INDICE[L.n-1],q=segnoQui();if(q)LB.segni=LB.segni.filter(x=>x!==q);else LB.segni.push({c:L.n,h:L.sez?L.sez[0]:'',i:L.i,t:L.sez?L.sez[2]:c.t});salvaLB();misura()},
 torna(b){const [n,i]=salto.pop();if(!salto.length)b.remove();else b.lastChild.textContent='Torna al capitolo '+salto.at(-1)[0];if(L&&L.n===n)portaA(L.b[i]);else leggi_(n,{i})},
 tuttiVideo(){apri(`<div class="foglio alto" role="dialog" aria-label="Tutti i video"><div class="dentro"><div class="barra stic"><h2 style="margin-right:auto">Tutti i video</h2><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div><ul class="capi vid">${TAPPE.flatMap(t=>t.s.filter(s=>s.k==='video').map(s=>`<li><button data-y="${s.id}">${ICO.play}<span><b>${s.t}</b><small>Lezione ${t.l} · ${s.chi}${s.it?' · in italiano':''}</small></span></button></li>`)).join('')}</ul></div></div>`)},
 cercaLibro(){while(sopra.firstChild)chiudi();DOVE='testo';vai('cerca');$('#cerca').focus()},
 async scarica(b){b.disabled=true;try{navigator.storage?.persist&&await navigator.storage.persist();const c=await caches.open('scavo'),m=await mancanti(),t=m.length;let f=0,ko=0;await Promise.all([1,2,3,4,5,6].map(async()=>{while(m.length){const u=m.pop();try{const r=await fetch(u);if(!r.ok)throw 0;await c.put(u,r)}catch{ko++}f++;b.textContent=`Scarico: ${Math.round(100*f/t)}%`}}));if(ko)throw ko}catch{b.disabled=false;b.textContent='Interrotto. Riprendi';return}statoScarico()},
 mieCaso(){avvia('Domande a caso',mischia(Object.keys(P.carte).filter(i=>DOMANDE[i])).slice(0,10).map(i=>DOMANDE[i]))},
 indietro(){if(G.i){G.i--;mostra()}},salta(){G.i=G.coda.findIndex(x=>x.k==='soglia')+1;mostra()},
 rivedi(){apri(`<div class="foglio alto" role="dialog" aria-label="Teoria"><div class="dentro"><div class="barra stic"><h2 style="margin-right:auto">Teoria</h2><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div>${schedeDi(G.tappa).map(c=>`<div class="teo"><h2>${c.t}</h2>${c.h}</div>`).join('')}</div></div>`)},
 casa(){vai('percorso')},avanti(){G.i++;mostra()},
 ripasso(){avvia('Ripasso',daRipassare().slice(0,12).map(i=>DOMANDE[i]))},
 libero(){avvia('Domande a caso',mischia(Object.values(DOMANDE)).slice(0,10))},
 async esporta(b){const c=btoa(unescape(encodeURIComponent(JSON.stringify({...P,libro:LB}))));try{await navigator.clipboard.writeText(c);b.textContent='Copiato'}catch{$('#cod').innerHTML='<textarea readonly aria-label="Codice dei progressi"></textarea>';const t=$('#cod textarea');t.value=c;t.select()}},
 importa(){$('#cod').innerHTML='<textarea id="incolla" placeholder="Incolla qui il codice" aria-label="Codice da incollare"></textarea><button class="bott" style="margin-top:10px" data-a="carica">Carica i progressi</button><p id="imp" role="status" style="margin-top:8px"></p>'},
 carica(){try{const d=JSON.parse(decodeURIComponent(escape(atob($('#incolla').value.trim()))));
  if(typeof d.fatte!=='object'||!Array.isArray(d.giorni)||typeof d.carte!=='object')throw 0;
  const pul={fatte:{},carte:{},giorni:d.giorni.filter(g=>/^\d{4}-\d\d-\d\d$/.test(g)),punti:+d.punti||0};
  for(const t of TAPPE)if(+d.fatte[t.id]>=-1)pul.fatte[t.id]=+d.fatte[t.id];
  for(const i in DOMANDE){const c=d.carte[i];if(c&&/^\d{4}-\d\d-\d\d$/.test(c.q))pul.carte[i]={b:Math.max(0,Math.min(5,+c.b||0)),q:c.q}}
  P=pul;salva();const l=d.libro;if(l&&typeof l==='object'){for(const c of INDICE){const n=c.n;if(l.pos?.[n]>=0)LB.pos[n]=+l.pos[n]||0;if(l.mass?.[n]>=0)LB.mass[n]=Math.max(quota(n),Math.min(1,+l.mass[n]||0))}
  if(Array.isArray(l.ult)&&INDICE[l.ult[0]-1])LB.ult=[+l.ult[0],+l.ult[1]||0];if(Array.isArray(l.segni))for(const x of l.segni){const c=INDICE[x.c-1],v=c&&c.v.find(y=>y[0]===x.h);if(c&&!LB.segni.some(y=>y.c===x.c&&y.h===(v?v[0]:'')))LB.segni.push({c:+x.c,h:v?v[0]:'',i:+x.i||0,t:v?v[2]:c.t})}salvaLB()}
  ricordo=null;vai('percorso')}catch{$('#imp').textContent='Questo codice non è valido. Copialo di nuovo dall’altro dispositivo.'}}
};
document.addEventListener('click',e=>{
 if(e.target===sopra){chiudi();return}
 const b=e.target.closest('[data-a],[data-t],[data-g],[data-z],[data-n],[data-vai],[data-c],[data-v],[data-r],[data-s],[data-ds],[data-tema],[data-car],[data-z1],[data-dove],[data-riprendi],[data-y]');if(!b||b.tagName==='BODY'||b.disabled)return;const d=b.dataset;
 if(d.a!=='torna'&&!d.v&&(d.vai||d.c||d.t||d.r)){salto=null;$('#torna')?.remove()}
 if(d.a)AZ[d.a](b);else if(d.g)parola(d.g);else if(d.n)nota(d.n);else if(d.z)visore(d.z,figureVicine(b));
 else if(d.y)video(d.y);
 else if(d.vai)vai(d.vai);
 else if(d.riprendi)leggi_(LB.ult[0]);
 else if(d.c){const dentro=sopra.firstChild;while(sopra.firstChild)chiudi();leggi_(+d.c,dentro||b.closest('.libro,.lpiede')?{i:0}:{})}
 else if(d.v){e.preventDefault();rimando(d.v)}
 else if(d.r){const [n,i]=d.r.split(',').map(Number);leggi_(n,{i,da:'cerca'})}
 else if(d.s){const x=LB.segni[d.s];while(sopra.firstChild)chiudi();leggi_(x.c,x.h?{id:x.h}:{i:0})}
 else if(d.ds){LB.segni.splice(d.ds,1);salvaLB();chiudi();indice();misura()}
 else if(d.tema){AS.tema=d.tema;vesti()}
 else if(d.car){AS.grazie=+d.car;ferma(vesti)}
 else if(d.z1){AS.zoom=Math.max(.8,Math.min(1.7,Math.round((AS.zoom+.1*d.z1)*10)/10));ferma(vesti)}
 else if(d.dove)cercaIn(d.dove);
 else if(d.t){const t=TAPPE.find(x=>x.id===d.t);avvia(t.t,passiDi(t),t.id)}
});
document.addEventListener('click',()=>{if(sopra.firstChild||document.body.dataset.v)sorveglia()});
/* cambiare carattere non fa perdere il punto */
const ferma=f=>{const e=L&&L.b&&L.b[L.i];f();if(e)portaA(e)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sopra.firstChild){chiudi();return sorveglia()}
 const vv=$('.visore');if(vv&&/^Arrow(Left|Right)$/.test(e.key))return vv.muovi(e.key==='ArrowRight'?1:-1);
 if((e.key==='Enter'||e.key===' ')&&(e.target.dataset?.g||e.target.dataset?.n)){e.preventDefault();return e.target.click()}
 if(!G||sopra.innerHTML||/INPUT|TEXTAREA/.test(e.target.tagName))return;
 if(/^[1-9]$/.test(e.key)){const b=[...document.querySelectorAll('#passo .o,#esito [data-j]')][e.key-1];b&&!b.disabled&&b.click()}
 else if(e.key==='Enter'&&!e.target.closest('button,a,summary')){const b=document.querySelector('#esito .bott:not(:disabled)');if(b){e.preventDefault();b.click()}}});
casa();vista('percorso');vesti();
{const q=new URLSearchParams(location.search).get('apri');if(q){history.replaceState(null,'',location.pathname);if(q==='leggi')LB.ult?leggi_(LB.ult[0]):vai('manuale');else if(VISTE[q])vai(q);sorveglia()}}
addEventListener('pagehide',()=>misura(true));document.addEventListener('visibilitychange',()=>{if(document.hidden)misura(true)});
setTimeout(()=>pulizia().catch(()=>{}),4000);
if('serviceWorker'in navigator&&VIDEO_INTERNO&&/^http/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
