'use strict';
{
/* ---------- progressi ---------- */
const CH='scavo-1',VUOTO={fatte:{},carte:{},giorni:[],punti:0,prove:{},salt:{}};
let P;
const leggi=()=>{try{return Object.assign({},VUOTO,JSON.parse(localStorage.getItem(CH)||'{}'))}catch{return {...VUOTO}}};
const salva=()=>{try{localStorage.setItem(CH,JSON.stringify(P))}catch{}};
P=structuredClone(leggi());
const giorno=(d=0)=>{const t=new Date();t.setDate(t.getDate()+d);return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`};
const serie=()=>{let n=0,d=P.giorni.includes(giorno())?0:-1;while(P.giorni.includes(giorno(d))){n++;d--}return n};
/* Ripasso a distanza: ogni risposta giusta allontana la domanda, un errore la riporta a domani */
const PAUSE=[1,3,7,16,35,90];
const segna=(id,ok)=>{const c=P.carte[id]||{b:-1};c.b=ok?Math.min(c.b+1,PAUSE.length-1):0;c.q=giorno(PAUSE[c.b]);c.d=giorno();c.k=+ok;c.v=(c.v||0)+1;if(!ok)c.e=(c.e||0)+1;P.carte[id]=c};
/* ---------- dati ---------- */
const TAPPE=[],DOMANDE={};
const impronta=x=>{let h=5381;for(const c of x)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
for(const l in LEZIONI){LEZIONI[l].sort((a,b)=>(a.liv||1)-(b.liv||1));for(const t of LEZIONI[l]){t.l=+l;t.nd=t.s.filter(s=>s.k!=='video').length;TAPPE.push(t);t.s.forEach(s=>{s.l=t.l;s.tp=t;s.id0=t.l+'.'+impronta(s.k+(s.q||s.t)+(s.q==='Chi è?'?s.img:'')+(s.k==='galleria'?s.o[0]:'')+(s.u||''));if(s.k!=='video')DOMANDE[s.id0]=s})}}
/* -1 = solo teoria letta */
const fatta=t=>P.fatte[t.id]!==undefined&&(P.fatte[t.id]>=0||!t.nd);
const daRipassare=()=>Object.keys(P.carte).filter(i=>DOMANDE[i]&&P.carte[i].q<=giorno()).sort((a,b)=>P.carte[a].b-P.carte[b].b);
const STRATI=['#24383a','#36401f','#22351c','#33452c','#213c44','#40402f','#17393c','#33291a'];
/* ---------- aiuti ---------- */
const $=s=>document.querySelector(s),app=$('#app'),sopra=$('#sopra');
const mischia=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ICO={
x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 7"/></svg>',
sole:'<svg viewBox="0 0 24 24" fill="#e39a1c" aria-hidden="true"><circle cx="12" cy="12" r="6"/><g stroke="#e39a1c" stroke-width="2.4" stroke-linecap="round"><path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6L6 6M18 18l1.4 1.4M19.4 4.6L18 6M6 18l-1.4 1.4"/></g></svg>',
osso:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21.500V14C8.500 11 5.500 9.500 2.500 9.200C3 5.500 6.500 3 11 2.700L12 7L13 2.700C17.500 3 21 5.500 21.500 9.200C18.500 9.500 15.500 11 12 14"/></svg>',
libro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/></svg>',
sx:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg>',
dx:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg>',
giro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500"/></svg>',
lente:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></svg>',
uomo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg>',
voce:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/></svg>',
pausa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="4"/></svg>',
vai:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
nota:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v12h-9l-5 4v-4H4zM8 8.500h8M8 12h5"/></svg>',
penna:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"/></svg>',
segno:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z"/></svg>',
righe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
film:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',
giu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 20h16"/></svg>',
occhio:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
ore:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 3v18M5 6h12M5 12h7M5 18h15"/></svg>',
ramo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21v-7M12 14L4 4M12 14l8-10M8 9l3-5"/></svg>',
carte:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="12" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/></svg>',
play:'<svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="34" fill="#e3b341"/><path d="M29 22l22 14-22 14z" fill="#12302c"/></svg>'};
/* ---------- figure: file normali, oppure cifrati se c'è la serratura ---------- */
const urlFig={};
const figura=n=>urlFig[n]??=(window.APRI_FIGURA?window.APRI_FIGURA(n):Promise.resolve(`img/${n}.webp`)).catch(e=>{delete urlFig[n];throw e});
const mettiFig=i=>figura(i.dataset.f).then(u=>{i.src=u}).catch(()=>{i.alt='Figura non disponibile senza connessione'});
const riempi=()=>document.querySelectorAll('img[data-f]:not([src])').forEach(i=>i.closest('#libro')||i.classList.contains('pigra')||mettiFig(i));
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
nav.innerHTML=[['percorso','Percorso',ICO.osso],['manuale','Manuale',ICO.libro],['ripasso','Ripasso',ICO.giro],['cerca','Esplora',ICO.lente],['tu','Tu',ICO.uomo]].map(([v,t,i])=>`<button data-vai="${v}">${i}<span>${t}</span></button>`).join('');
app.after(nav);
let ricordo=null;
const vista=v=>{document.body.dataset.v=v;nav.querySelectorAll('button').forEach(b=>b.dataset.vai===(v==='raccolta'?'tu':['tempo','enc'].includes(v)?'cerca':v)?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 const r=daRipassare().length,b=nav.querySelector('[data-vai=ripasso]');r?b.dataset.num=r>99?'99+':r:delete b.dataset.num};
const vai=v=>{RE=null;if(document.body.dataset.v==='percorso')ricorda();G=null;fermaLettura();VISTE[v]();vista(v);if(v==='percorso'&&ricordo)scrollTo(0,ricordo.y);else scrollTo(0,0)};
const ricorda=()=>{ricordo={y:scrollY,a:[...document.querySelectorAll('.lez[open]')].map(d=>d.dataset.l)}};
/* Una sola voce di cronologia fa da cuscinetto: «indietro» chiude quello che è aperto, non l'app */
let guardia=false,ignora=false;history.scrollRestoration='manual';
const profondo=()=>sopra.firstChild||document.body.dataset.v!=='percorso';
const sorveglia=()=>{if(profondo()&&!guardia){history.pushState({g:1},'');guardia=true}else if(!profondo()&&guardia){guardia=false;ignora=true;history.back()}};
addEventListener('popstate',()=>{if(ignora){ignora=false;return}guardia=false;if(sopra.firstChild)chiudi();else if(document.body.dataset.v==='leggi')RE?tornaE():vai('manuale');else if(document.body.dataset.v==='enc')indietroE();else if(document.body.dataset.v==='tempo')vai('cerca');else if(document.body.dataset.v==='raccolta')vai('tu');else vai('percorso');sorveglia()});
/* ---------- aspetto ---------- */
const AS=Object.assign({tema:'auto',zoom:1,grazie:0},(()=>{try{return JSON.parse(localStorage.getItem('scavo-aspetto')||'{}')}catch{return {}}})());
const vesti=()=>{const r=document.documentElement;AS.tema==='auto'?delete r.dataset.theme:r.dataset.theme={chiaro:'light',scuro:'dark',seppia:'seppia'}[AS.tema];
 const a=$('#libro');if(a){a.style.zoom=AS.zoom;a.classList.toggle('grazie',!!AS.grazie)}
 document.querySelectorAll('[data-tema]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tema===AS.tema));
 document.querySelectorAll('[data-car]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.car===+!!AS.grazie));
 const z=$('#zoomv');if(z)z.textContent=Math.round(AS.zoom*100)+'%';
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=(document.body.dataset.v==='percorso'?'#2b3b4c':getComputedStyle(document.body).getPropertyValue('--barra2').trim())||'#e8eee2';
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
const LB=Object.assign({ult:null,pos:{},mass:{},segni:[],note:[]},(()=>{try{return JSON.parse(localStorage.getItem('scavo-libro')||'{}')}catch{return {}}})());
const salvaLB=()=>{try{localStorage.setItem('scavo-libro',JSON.stringify(LB))}catch{}};
const CAP={},cap=n=>CAP[n]??=(window.APRI_CAPITOLO?window.APRI_CAPITOLO(n):fetch(`cap/${String(n).padStart(2,'0')}.html`).then(r=>{if(!r.ok)throw 0;return r.text()})).catch(e=>{delete CAP[n];throw e});
const BLK='h1,h2,h3,p,li,tr,figure,dt';
const blocchi=r=>[...r.querySelectorAll(BLK)].filter(e=>!e.closest('.fonti,thead')&&!(e.tagName==='P'&&e.closest('li,td')));
let L=null; /* capitolo aperto */
const PAR=INDICE.reduce((a,c)=>a+c.p,0),quota=n=>LB.mass[n]||0,totale=()=>INDICE.reduce((a,c)=>a+c.p*quota(c.n),0)/PAR;
const minuti=p=>{const m=Math.max(1,Math.round(p/200));return m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?` ${m%60} min`:''}`};
const fermaLettura=()=>{zitto();$('#evid')?.remove();if(L){misura(true);removeEventListener('scroll',L.f);L=null}};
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
 if(document.body.dataset.v==='enc'){lasciaE();RE={y:scrollY}}else if(document.body.dataset.v!=='leggi')RE=null;
 if(document.body.dataset.v==='percorso')ricorda();
 if(document.body.dataset.v!=='leggi')vista('leggi');fermaLettura();G=null;const c=INDICE[n-1];
 app.innerHTML=`<div class="ltesta"><div><button class="x" ${RE?'data-a="tornaE" aria-label="Torna all’enciclopedia"':'data-vai="manuale" aria-label="Torna ai capitoli"'}>${ICO.sx}</button><button class="ltit" data-a="indice"><small>${n===43?'Consultazione':`Capitolo ${n}`}</small><b id="ltit">${c.t}</b></button><button class="x" data-a="segna" aria-label="Segnalibro" aria-pressed="false">${ICO.segno}</button><button class="x" data-a="aspetto" aria-label="Aspetto del testo"><b class="aa">Aa</b></button><button class="x" data-a="indice" aria-label="Indice">${ICO.righe}</button></div></div>
 <article id="libro" class="teo libro"><p class="attesa">Apro il capitolo…</p></article>
 <div class="lpiede"><i id="lpr"></i><div><button data-c="${n-1}" ${n>1?'':'disabled'} aria-label="Capitolo precedente">${ICO.sx}</button><span id="lres" role="status"></span><button data-a="ascolta" aria-label="Ascolta">${ICO.voce}</button><button data-c="${n+1}" ${n<43?'':'disabled'} aria-label="Capitolo successivo">${ICO.dx}</button></div></div>`;
 zitto();vesti();scrollTo(0,0);const mio=L={n};
 let h;try{h=await cap(n)}catch{if(L===mio)$('#libro').innerHTML='<p class="attesa">Non riesco ad aprire il capitolo. Controlla la connessione e riprova.</p>';return}
 if(L!==mio)return;const a=$('#libro'),pr=LEZIONI[n]&&LEZIONI[n].find(t=>!fatta(t));
 const vv=(LEZIONI[n]||[]).flatMap(t=>t.s.filter(s=>s.k==='video'));
 a.innerHTML=h+(vv.length?`<div class="lvideo"><h2>Video per questo capitolo</h2><ul class="capi vid">${vv.map(s=>`<li><button data-y="${s.id}">${ICO.play}<span><b>${s.t}</b><small>${s.chi}${s.it?' · in italiano':''}</small></span></button></li>`).join('')}</ul></div>`:'')+`<div class="lfine">${LEZIONI[n]?`<button class="bott" ${pr?`data-t="${pr.id}"`:'data-vai="percorso"'}>${pr?'Fai le domande della lezione':'Lezione già completata: torna al percorso'}</button>`:''}${n<43?`<button class="bott piano" data-c="${n+1}">Capitolo ${n+1}: ${INDICE[n].t}</button>`:''}</div>`;
 L.b=blocchi(a);L.h=[...a.querySelectorAll('h2[id],h3[id]')];L.ord=new Map(L.b.map((e,j)=>[e,j]));L.h=L.h.filter(e=>L.ord.has(e));metteNote();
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
 apri(`<div class="foglio alto" role="dialog" aria-label="Indice"><div class="dentro"><div class="barra stic"><h2 style="margin-right:auto">Indice</h2><button class="gett" data-a="cercaLibro">${ICO.lente}Cerca</button><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div>${segnalibri()}${NOT().length?`<button class="bott piano" data-a="leNote" style="margin:8px 0 14px">${ICO.nota}Le tue note: ${NOT().length}</button>`:''}${segnalibri()?'<h3>Capitoli</h3>':''}
 ${INDICE.map(c=>`<details class="cap" ${c.n===ap?'open':''}><summary><span>${c.n}</span><b>${c.t}</b><em>${pct(c.n)}</em></summary><ul class="ind"><li><button data-c="${c.n}">Dall’inizio</button></li>${c.v.map(v=>`<li class="l${v[3]}"><button data-v="${v[0]}" ${v[0]===q&&c.n===ap?'aria-current="true"':''}>${v[1]?`<span>${v[1]}</span>`:''}${v[2]}</button></li>`).join('')}</ul></details>`).join('')}</div></div>`);
 const o=sopra.querySelector('[aria-current]')||sopra.querySelector('details[open]');o&&o.scrollIntoView({block:'center'})};
const video=id=>{const s=TAPPE.flatMap(t=>t.s).find(x=>x.k==='video'&&x.id===id);if(!s)return;apri(`<div class="foglio" role="dialog" aria-label="Video"><div class="dentro"><div class="barra"><span style="margin-right:auto"></span><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div><div id="svid"></div></div></div>`);TIPI.video($('#svid'),s,true)};
const pct=n=>{const q=quota(n);return q>=1?ICO.ok:q>.01?Math.round(q*100)+'%':''};
const aspetto=()=>{apri(`<div class="foglio" role="dialog" aria-label="Aspetto del testo"><div class="dentro"><h2>Aspetto</h2><p class="eti">Grandezza del testo</p><div class="scelte tre"><button data-z1="-1" aria-label="Testo più piccolo">A−</button><output id="zoomv"></output><button data-z1="1" aria-label="Testo più grande" style="font-size:22px">A+</button></div><p class="eti">Carattere</p><div class="scelte" role="group" aria-label="Carattere"><button data-car="0">Lineare</button><button data-car="1" style="font-family:Georgia,serif">Con grazie</button></div><p class="eti">Tema</p>${temi()}<button class="bott piano" data-vo="voce">${ICO.voce}Voce per l’ascolto</button><button class="bott" data-a="chiudi">Fatto</button></div></div>`);vesti()};
/* ricerca in tutto il testo: i capitoli si aprono una volta sola */
let TESTO=null;
const testo=avv=>TESTO??=(async()=>{const o=[];let k=0;for(const c of INDICE){if(c.n===43)continue;const d=document.createElement('template');d.innerHTML=await cap(c.n);let s=c.t;blocchi(d.content).forEach((e,i)=>{const v=e.id&&c.v.find(x=>x[0]===e.id),t=(e.tagName==='TR'?[...e.cells].map(x=>x.textContent).filter(x=>x!=='→').join(' · '):v?v[2]:e.textContent).replace(/\s+/g,' ').trim();if(v||/^H[23]$/.test(e.tagName))s=(v&&v[1]?v[1]+' ':'')+t;if(t)o.push([c.n,i,s,t,liscia(t)])});avv&&avv(++k)}return o})().catch(e=>{TESTO=null;throw e});
/* ---------- ascolto: la voce è quella del dispositivo ---------- */
const TTS=window.speechSynthesis,V={on:false,q:[],k:0,giro:0,libro:false,fine:null};
const pulito=e=>{const c=e.cloneNode(true);c.querySelectorAll('.n,.nn,.cr,.num,svg,details').forEach(x=>x.remove());return ([...(e.tagName==='TR'?c.cells:[])].map(x=>x.textContent.trim()).filter(x=>x&&x!=='→').join(', ')||c.textContent).replace(/[▲●■◆†]/g,'').replace(/→/g,', ').replace(/(\d) ?Ma\b/g,'$1 milioni di anni').replace(/(\d)[–-](\d)/g,'$1 a $2').replace(/\s+/g,' ').trim()};
/* pezzi corti: alcuni telefoni tagliano le frasi lunghe */
const spezza=t=>{const o=[];for(const f of t.match(/[^.!?;:]+[.!?;:»]*\s*/g)||[t]){let r=f.trim();while(r.length>190){let k=r.lastIndexOf(',',190);if(k<60)k=r.lastIndexOf(' ',190);if(k<1)k=190;o.push(r.slice(0,k+1).trim());r=r.slice(k+1).trim()}if(!r)continue;if(o.length&&(o[o.length-1]+' '+r).length<90)o[o.length-1]+=' '+r;else o.push(r)}return o.filter(x=>/[\p{L}\d]/u.test(x))};
const voceIt=()=>{const v=TTS.getVoices().filter(x=>/^it/i.test(x.lang));return v.find(x=>x.name===AS.voce)||v.find(x=>/natural|neural|google|premium|enhanced/i.test(x.name))||v.find(x=>x.localService)||v[0]};
const via=()=>{V.giro++;if(TTS)TTS.cancel();document.querySelectorAll('.legge').forEach(x=>x.classList.remove('legge'))};
const zitto=()=>{if(!V.q.length&&!V.on)return;V.on=false;V.q=[];via();$('#voce')?.remove();tastoVoce()};
const tastoVoce=()=>{document.querySelectorAll('[data-a=ascolta]').forEach(b=>{b.innerHTML=V.on?ICO.pausa:ICO.voce;b.setAttribute('aria-label',V.on?'Ferma la lettura':'Ascolta');b.setAttribute('aria-pressed',V.on)});const p=$('#voce [data-vo=pausa]');if(p){p.innerHTML=V.on?ICO.pausa:ICO.vai;p.setAttribute('aria-label',V.on?'Pausa':'Riprendi')}};
const parla=()=>{const io=++V.giro,x=V.q[V.k];document.querySelectorAll('.legge').forEach(z=>z.classList.remove('legge'));
 if(!x){const f=V.fine;zitto();f&&f();return}
 V.on=true;tastoVoce();x.e.classList.add('legge');const r=x.e.getBoundingClientRect();if(V.libro?(r.top<70||r.bottom>innerHeight-130):(r.top<70||r.top>innerHeight-220))scrollTo({top:scrollY+r.top-innerHeight*.28,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 const u=new SpeechSynthesisUtterance(x.t),v=voceIt();u.lang='it-IT';if(v)u.voice=v;u.rate=AS.vel||1;u.onend=()=>{if(io===V.giro){V.k++;parla()}};u.onerror=e=>{if(io!==V.giro||/cancel|interrupt/.test(e.error))return;zitto();senzaVoce()};V.u=u;TTS.speak(u)};
const senzaVoce=()=>apri(`<div class="foglio" role="dialog" aria-label="Voce non disponibile"><div class="dentro"><h2>Manca una voce italiana</h2><p>L’app usa la voce del tuo dispositivo e qui non ne trovo una italiana che funzioni.</p><p style="margin-top:10px">Su Android cerca «Sintesi vocale» nelle impostazioni del telefono e scarica i dati vocali dell’italiano. Poi riapri l’app.</p><button class="bott" data-a="chiudi">Ho capito</button></div></div>`);
const leggiVoce=(B,libro,fine)=>{if(!TTS)return senzaVoce();const vv=TTS.getVoices();if(vv.length&&!vv.some(x=>/^it/i.test(x.lang)))return senzaVoce();via();V.q=B.flatMap(e=>spezza(pulito(e)).map(t=>({e,t})));V.k=0;V.libro=libro;V.fine=fine;if(!V.q.length)return;if(libro&&!$('#voce'))document.body.insertAdjacentHTML('beforeend',`<div id="voce" role="group" aria-label="Lettura ad alta voce"><button data-vo="prec" aria-label="Paragrafo precedente">${ICO.sx}</button><button data-vo="pausa"></button><button data-vo="succ" aria-label="Paragrafo successivo">${ICO.dx}</button><button data-vo="vel" aria-label="Velocità">${vel()}</button><button data-vo="voce" aria-label="Scegli la voce">${ICO.uomo}</button><button data-vo="fine" aria-label="Chiudi la lettura">${ICO.x}</button></div>`);parla()};
const vociIt=()=>TTS?TTS.getVoices().filter(x=>/^it/i.test(x.lang)):[];
const scegliVoce=()=>{const v=vociIt(),o=voceIt();if(V.on){V.on=false;V.giro++;TTS.cancel();tastoVoce()}
 apri(`<div class="foglio" role="dialog" aria-label="Scegli la voce"><div class="dentro"><h2>Voce</h2>${v.length?`<p>Tocca una voce per ascoltarla e usarla.</p><div class="opz">${v.map(x=>`<button class="o${o===x?' sel':''}" data-voz="${v.indexOf(x)}">${esc(x.name)}</button>`).join('')}</div>`:'<p>Non trovo voci italiane su questo dispositivo.</p>'}<h3>Suona male?</h3><p>L’app usa la voce del telefono. Sui Samsung: Impostazioni, Gestione generale, Da testo a voce. Come motore preferito scegli quello di Google, poi con la rotellina installa i dati vocali dell’italiano e prova le voci. Alla fine chiudi e riapri l’app.</p><button class="bott" data-a="chiudi">Fatto</button></div></div>`)};
const provaVoce=(i,b)=>{const x=vociIt()[i];if(!x)return;AS.voce=x.name;vesti();b.parentNode.querySelectorAll('.o').forEach(y=>y.classList.toggle('sel',y===b));V.giro++;TTS.cancel();const u=new SpeechSynthesisUtterance('Tutti i grandi carnivori sono teropodi, ma non tutti i teropodi sono carnivori.');u.lang='it-IT';u.voice=x;u.rate=AS.vel||1;V.u=u;TTS.speak(u)};
const vel=()=>String(AS.vel||1).replace('.',',')+'×';
const comandaVoce=c=>{const passa=d=>{const e=V.q[V.k]?.e;let k=V.k;if(d>0){while(k<V.q.length&&V.q[k].e===e)k++}else{while(k>0&&V.q[k-1].e===e)k--;if(k===V.k||V.k-k<1){if(k>0){const p=V.q[k-1].e;k--;while(k>0&&V.q[k-1].e===p)k--}}}V.k=Math.max(0,k);via();parla()};
 if(c==='fine')zitto();else if(c==='voce')scegliVoce();else if(c==='pausa'){if(V.on){V.on=false;V.giro++;TTS.cancel();tastoVoce()}else parla()}else if(c==='prec')passa(-1);else if(c==='succ')passa(1);
 else if(c==='vel'){const S=[.8,1,1.2,1.4,1.7];AS.vel=S[(S.indexOf(AS.vel||1)+1)%S.length];vesti();$('[data-vo=vel]').textContent=vel();if(V.on){via();parla()}}};
const foglie=r=>blocchi(r).filter(e=>e.tagName!=='FIGURE'&&!e.querySelector(BLK));
const ascoltaCarta=()=>{const t=$('#passo .teo');if(!t)return;leggiVoce(foglie(t),false,()=>{if(G&&G.coda[G.i]?.k==='teoria'&&G.coda[G.i+1]?.k==='teoria'){V.segue=true;G.i++;mostra()}})};
/* ---------- note ed evidenziazioni ---------- */
const NOT=()=>LB.note??=[];
const mie=n=>NOT().filter(x=>x.c===n);
const dentroBlocco=(e,a,z,id,nota)=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),N=[];let p=0;while(w.nextNode()){const n=w.currentNode,l=n.length,s=Math.max(a,p),f=Math.min(z,p+l);if(f>s)N.push([n,s-p,f-p]);p+=l}
 for(const [n,s,f] of N){const r=document.createRange();r.setStart(n,s);r.setEnd(n,f);const m=document.createElement('mark');m.className='seg'+(nota?' con':'');m.dataset.ev=id;r.surroundContents(m)}};
const togliSegni=()=>document.querySelectorAll('#libro mark.seg').forEach(m=>{const p=m.parentNode;m.replaceWith(...m.childNodes);p.normalize()});
/* se il testo del capitolo è cambiato, la nota si ritrova dalle sue parole */
const metteNote=()=>{togliSegni();if(!L||!L.b)return;for(const x of mie(L.n)){let e=L.b[x.i],a=e?e.textContent.indexOf(x.q):-1;if(a<0){e=foglie($('#libro')).find(b=>b.textContent.includes(x.q));a=e?e.textContent.indexOf(x.q):-1}if(a<0)continue;if(e.textContent.slice(x.a,x.a+x.q.length)===x.q)a=x.a;dentroBlocco(e,a,a+x.q.length,x.id,x.t)}};
let SCELTA=null;
const sceltaOra=()=>{const s=getSelection(),l=$('#libro');if(!L||!L.b||!l||!s.rangeCount||s.isCollapsed||!l.contains(s.anchorNode)||!l.contains(s.focusNode))return null;const r=s.getRangeAt(0),o=[];for(const e of foglie(l)){const i=L.b.indexOf(e);if(i<0||!r.intersectsNode(e))continue;const p=document.createRange();p.selectNodeContents(e);const t=e.textContent;let a=0,z=t.length;if(e.contains(r.startContainer)){p.setEnd(r.startContainer,r.startOffset);a=p.toString().length}p.selectNodeContents(e);if(e.contains(r.endContainer)){p.setEnd(r.endContainer,r.endOffset);z=p.toString().length}while(a<z&&/\s/.test(t[a]))a++;while(z>a&&/\s/.test(t[z-1]))z--;if(z-a>1)o.push({i,a,q:t.slice(a,z)})}return o.length&&o.length<41?o:null};
let attesaS=0;document.addEventListener('selectionchange',()=>{clearTimeout(attesaS);attesaS=setTimeout(()=>{const o=sceltaOra(),b=$('#evid');if(o){SCELTA=o;if(!b)document.body.insertAdjacentHTML('beforeend',`<div id="evid" role="group" aria-label="Testo selezionato"><button data-evi="1">${ICO.penna}Evidenzia</button><button data-evi="2">${ICO.nota}Aggiungi una nota</button></div>`)}else if(b)b.remove()},180)});
const evidenzia=conNota=>{const o=SCELTA;if(!o||!L)return;const id0=Date.now().toString(36),c=INDICE[L.n-1];const N=o.map((x,j)=>({id:id0+(j||''),c:L.n,i:x.i,a:x.a,q:x.q,t:'',d:Date.now(),s:L.sez?(L.sez[1]?L.sez[1]+' ':'')+L.sez[2]:c.t}));NOT().push(...N);salvaLB();getSelection().removeAllRanges();$('#evid')?.remove();SCELTA=null;metteNote();if(conNota)apriNota(N[0].id)};
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const apriNota=id=>{const x=NOT().find(x=>x.id===id);if(!x)return;apri(`<div class="foglio" role="dialog" aria-label="Nota"><div class="dentro"><p class="eti">Capitolo ${x.c} · ${x.s}</p><blockquote>${esc(x.q.length>320?x.q.slice(0,320)+'…':x.q)}</blockquote><textarea id="teston" aria-label="La tua nota" placeholder="Scrivi la tua nota">${esc(x.t)}</textarea><button class="bott" data-sn="${id}">Salva</button><div class="scelte due2" style="margin-top:10px">${L?'':`<button data-vn="${id}">${ICO.libro}Apri nel manuale</button>`}<button data-tn="${id}">Togli</button></div></div></div>`);$('#teston').focus({preventScroll:true})};
const elencoNote=()=>{const N=[...NOT()].sort((a,b)=>a.c-b.c||a.i-b.i||a.a-b.a);return N.length?`<ul class="ris">${N.map(x=>`<li><button data-vn="${x.id}"><small>${x.c} · ${x.s}</small><mark class="seg">${esc(x.q.length>170?x.q.slice(0,170)+'…':x.q)}</mark>${x.t?`<p class="tuan">${esc(x.t)}</p>`:''}</button></li>`).join('')}</ul>`:'<p>Non hai ancora note. Apri un capitolo, tieni premuto su una parola e allarga la selezione: compaiono «Evidenzia» e «Aggiungi una nota».</p>'};
const leNote=()=>apri(`<div class="foglio alto" role="dialog" aria-label="Le tue note"><div class="dentro"><div class="barra stic"><h2 style="margin-right:auto">Le tue note</h2><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div>${NOT().length?'<button class="bott piano" data-a="copiaNote" style="margin:0 0 14px">Copia tutto il testo</button>':''}${elencoNote()}</div></div>`);
const vaiNota=id=>{const x=NOT().find(x=>x.id===id);if(!x)return;while(sopra.firstChild)chiudi();const dopo=()=>{const m=document.querySelector(`[data-ev="${id}"]`);if(m)portaA(m,true)};L&&L.n===x.c?dopo():leggi_(x.c,{i:x.i}).then(dopo)};
/* ---------- sessioni di ripasso ---------- */
const viste=()=>Object.keys(P.carte).filter(i=>DOMANDE[i]);
const sbagliata=i=>P.carte[i].k===0;
const conFigura=i=>!!(DOMANDE[i].img||DOMANDE[i].k==='galleria');
const LUNGO=()=>AS.dur||10;
const debole=(a,b)=>(P.carte[a].k??1)-(P.carte[b].k??1)||P.carte[a].b-P.carte[b].b||(P.carte[a].q<P.carte[b].q?-1:1);
const alterna=v=>{v=[...v];const o=[],f=s=>s.k+!!s.img+(s.q||'').slice(0,12);while(v.length){let i=o.length?v.findIndex(s=>f(s)!==f(o[o.length-1])&&s.tp!==o[o.length-1].tp):0;if(i<0)i=v.findIndex(s=>f(s)!==f(o[o.length-1]));o.push(v.splice(Math.max(0,i),1)[0])}return o};
const sessione=(tit,ids,ordine=debole)=>{const v=(ordine?[...ids].sort(ordine):mischia(ids)).slice(0,LUNGO());v.length&&avvia(tit,alterna(mischia(v).map(i=>DOMANDE[i])))};
/* per lezione: domande viste, risposte date, errori */
const bilancio=()=>{const B={};for(const i of viste()){const c=P.carte[i],l=DOMANDE[i].l,b=B[l]??={l,ids:[],v:0,e:0,s:0};b.ids.push(i);b.v+=c.v||0;b.e+=c.e||0;if(c.k===0)b.s++}return B};
const nomeL=l=>INDICE[l-1].t;
const lineaL=(b,t)=>{const g=b.v?Math.round(100*(1-b.e/b.v)):null;return `<li><button data-rl="${b.l}"><span>${b.l}</span><span><b>${nomeL(b.l)}</b><small>${t||`${b.ids.length} ${b.ids.length===1?'domanda vista':'domande viste'}`}${g===null?'':` · ${g}% giuste`}</small></span><i><u style="width:${g??0}%"></u></i></button></li>`};
/* ---------- prove ---------- */
const VALE=(l,k)=>LEZIONI[l].flatMap(t=>t.s.filter(s=>!['video','aperta'].includes(s.k)&&(k>1||(t.liv||1)<3)));
const pesca=(lez,n)=>{const M=lez.map(l=>mischia(VALE(l,1))).map((a,i)=>a.length>5?a:mischia(VALE(lez[i],2)));const o=[];let lenti=0,fig=0;
 for(let g=0;o.length<n&&g<60;g++)for(const m of mischia(M)){if(o.length>=n)break;const vuoleFig=fig<n/4,lento=s=>['coppie','smista','ordina'].includes(s.k);let i=vuoleFig?m.findIndex(s=>s.img||s.k==='galleria'):-1;if(i<0)i=m.findIndex(s=>!lento(s)||lenti<n/5);if(i<0)continue;const [s]=m.splice(i,1);if(lento(s))lenti++;if(s.img||s.k==='galleria')fig++;o.push(s)}
 return alterna(mischia(o))};
const PROVE=k=>k[0]==='s'?{nome:PERCORSO[+k.slice(1)][0],lez:PERCORSO[+k.slice(1)][1].map(x=>x[0]).filter(l=>LEZIONI[l]),n:20,basta:27}:{nome:nomeL(+k.slice(1)),lez:[+k.slice(1)],n:15,basta:24};
const dettoVoto=v=>v>30?'30 e lode':v+'/30';
const apriProva=k=>{const p=PROVE(k),v=P.prove[k];apri(`<div class="foglio" role="dialog" aria-label="Prova"><div class="dentro"><p class="eti">${k[0]==='s'?'Prova della sezione':'Prova della lezione'}</p><h2>${p.nome}</h2><ul class="regole"><li>${p.n} domande miste, anche sulle figure.</li><li>Voto in trentesimi: si passa con 18.</li><li>Alla fine trovi i paragrafi da rileggere.</li><li>Da ${p.basta} in su puoi segnare come fatte le tappe che mancano.</li></ul>${v?`<p>Il tuo voto migliore: <b>${dettoVoto(v.v)}</b>, il ${v.g.slice(8)}/${v.g.slice(5,7)}.</p>`:''}<button class="bott" data-via="${k}">Comincia la prova</button><button class="bott piano" style="margin-top:10px" data-a="chiudi">Non ora</button></div></div>`)};
const fineProva=()=>{const {k,p}=G.prova,ok=G.primi,n=G.dom,v=ok===n?31:Math.round(30*ok/n),pre=P.prove[k];
 if(!pre||v>=pre.v)P.prove[k]={v,g:giorno()};P.punti+=ok*10;if(!P.giorni.includes(giorno()))P.giorni.push(giorno());salva();
 const T=new Map();for(const s of G.err)T.set(s.tp,(T.get(s.tp)||0)+1);const man=p.lez.flatMap(l=>LEZIONI[l]).filter(t=>!fatta(t)).length;
 app.innerHTML=`<div class="dentro fine">${DEINO(v>=18?'festa':'dubbio')}<p class="eti" style="margin-top:14px">${p.nome}</p><h2 class="voto">${dettoVoto(v)}</h2><p>${v>=30?'Meglio di così non si può, e Altan lo sa.':v>=p.basta?'La padroneggi.':v>=18?'Prova superata. Qualcosa si può ancora sistemare.':'Non ancora. Rileggi i paragrafi qui sotto e riprova.'}</p>
 <div class="conti"><div><b>${ok}/${n}</b>giuste</div><div><b>+${ok*10}</b>punti</div><div><b>${P.prove[k].v>30?'30L':P.prove[k].v}</b>il migliore</div></div></div>
 <div class="dentro pag" style="padding-top:0">${T.size?`<h2>Da rileggere</h2><ul class="capi rile">${[...T].sort((a,b)=>b[1]-a[1]).map(([t,e])=>{const pg=[...new Set(t.c.map(c=>c.n).filter(Boolean))],vv=pg.map(x=>INDICE[t.l-1].v.find(y=>y[1]===x)).filter(Boolean)[0];return `<li><button ${vv?`data-v="${vv[0]}"`:`data-c="${t.l}"`}><span>${t.l}</span><span><b>${t.t}</b><small>${pg.length?'Paragrafo '+pg.slice(0,3).join(', '):'Capitolo '+t.l} · ${e} ${e===1?'errore':'errori'}</small></span><i></i></button></li>`}).join('')}</ul><p class="nota">Le domande sbagliate tornano domani nel ripasso.</p>`:''}
 ${v>=p.basta&&man?`<button class="bott" data-salta="${k}">Segna come fatte le ${man} tappe che mancano</button>`:''}<button class="bott ${v>=p.basta&&man?'piano':''}" style="margin-top:10px" data-a="casa">Torna al percorso</button><button class="bott piano" style="margin-top:10px" data-pr="${k}">Rifai la prova</button></div>`;scrollTo(0,0);G=null};
/* ---------- raccolta ---------- */
let OSP=null;const pigre=()=>{OSP&&OSP.disconnect();OSP=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){OSP.unobserve(e.target);mettiFig(e.target)}}),{rootMargin:'400px 0px'});document.querySelectorAll('.pigra').forEach(i=>OSP.observe(i))};
const RIT=RACCOLTA.map(([n,img,tp,h,cr,lib])=>({n,img,tp,h,cr,lib,r:new RegExp(n==='Tyrannosaurus'?'Tyrannosaurus|T\\. rex':`\\b${n}\\b`)}));
let TXT=null;const suDi=r=>{TXT??=Object.entries(DOMANDE).map(([i,s])=>[i,JSON.stringify([s.q,s.o,s.c,s.v,s.p])]);return r.ids??=TXT.filter(x=>r.r.test(x[1])||DOMANDE[x[0]].img===r.img).map(x=>x[0])};
const sapute=r=>suDi(r).filter(i=>P.carte[i]&&(P.carte[i].k??+(P.carte[i].b>0))).length;
const livello=r=>!r.tp.some(id=>P.fatte[id]!==undefined)?0:suDi(r).length&&sapute(r)>=Math.min(3,suDi(r).length)?2:1;
const inBreve=n=>{const a=ATLANTE.find(a=>a[0].split(' ')[0]===n);return a?`<p>${a[1].split(' · ')[0]}</p><p><b>${a[2]} ${a[3]}</b> · ${a[4]} · ${a[5]}<br>${a[7]}</p>`:''};
const scheda=n=>{const r=RIT.find(x=>x.n===n);if(livello(r))return apriE('s',n);const t=TAPPE.find(t=>r.tp.includes(t.id));
 apri(`<div class="foglio" role="dialog" aria-label="Animale da trovare"><div class="dentro"><h2>Ancora da trovare</h2><p>Questo animale è sepolto nella lezione ${t.l}, nella tappa «${t.t}».</p><button class="bott" data-t="${t.id}">Vai alla tappa</button><button class="bott piano" style="margin-top:10px" data-a="chiudi">Chiudi</button></div></div>`)};
/* ---------- tempo ---------- */
const PER={tri:'Triassico',giu:'Giurassico',cre:'Cretaceo'};
const nPiano=x=>PIANI.findIndex(p=>p[0]===x);
const DATE=ATLANTE.map(a=>{const m=a[3].split(' · ')[0].split(/[–-]/).map(x=>nPiano(x.trim()));return m.some(x=>x<0)?null:[m[0],m[m.length-1]]});
let GRT='';
const nelPiano=(k,g=GRT)=>ATLANTE.map((a,i)=>i).filter(i=>DATE[i]&&DATE[i][0]<=k&&DATE[i][1]>=k&&(!g||ATLANTE[i][7]===g));
const ma=x=>String(x).replace('.',',');
const tempo=()=>{const N=PIANI.map((_,k)=>nelPiano(k).length),mx=Math.max(1,...N),gr=[...new Set(ATLANTE.map(a=>a[7]))];
 const ev=EVENTI.map(e=>[...e]);let h='',per='';
 const evento=e=>`<button class="ev" data-par="${e[2]}"><b>${e[0]}</b><span>${e[1]}</span></button>`;
 PIANI.forEach((p,k)=>{while(ev.length&&ev[0][0]>=p[2])h+=evento(ev.shift());
  if(p[1]!==per){per=p[1];const v=PIANI.filter(x=>x[1]===per);h+=`<h2 class="per ${per}">${PER[per]}<small>${ma(v[0][2])}–${ma(v.at(-1)[3])} milioni di anni fa</small></h2>`}
  const dentro=[];while(ev.length&&ev[0][0]>p[3])dentro.push(ev.shift());
  h+=`<details class="piano ${p[1]}" data-pi="${k}" style="--h:${Math.round(Math.max(52,(p[2]-p[3])*5))}px"><summary ${N[k]?'':'aria-disabled="true"'}><span><b>${p[0]}</b><small>${ma(p[2])}–${ma(p[3])}</small></span><i><u style="width:${100*N[k]/mx}%"></u></i><em>${N[k]||'–'}</em></summary><div class="chi"></div></details>`+dentro.map(evento).join('')});
 h+=ev.map(evento).join('');
 app.innerHTML=testata('Linea del tempo',`<p>Più un piano è alto, più è durato. La barra conta i generi dell’atlante.</p><label class="sel"><span>Mostra</span><select id="gruppo"><option value="">Tutti i gruppi</option>${gr.map(g=>`<option ${g===GRT?'selected':''}>${g}</option>`).join('')}</select></label>`).replace('<h1>',INDIETRO)+`<div class="dentro pag tempo">${h}<p class="nota">I generi con un’età generica, come «Cretaceo superiore», non compaiono: ${DATE.filter((d,i)=>!d&&(!GRT||ATLANTE[i][7]===GRT)).length}. Le date sono quelle della tavola 43.2; i conti dipendono anche da quante rocce di quell’età sono state scavate.</p></div>`;
 $('#gruppo').onchange=e=>{GRT=e.target.value;const y=scrollY;tempo();scrollTo(0,y)};
 document.querySelectorAll('.piano[data-pi]').forEach(d=>d.ontoggle=()=>{const c=d.querySelector('.chi');if(!d.open||c.innerHTML)return;const G2={};nelPiano(+d.dataset.pi).forEach(i=>(G2[ATLANTE[i][7]]??=[]).push(i));c.innerHTML=Object.entries(G2).map(([g,l])=>`<p><b>${g}</b>${generi(l)}</p>`).join('')||'<p>Nessun genere dell’atlante.</p>'})};
const generi=l=>`<span class="gen2">${l.map(i=>`<button data-ge="${i}"><i>${ATLANTE[i][0].split(' ')[0]}</i></button>`).join('')}</span>`;
const genere=i=>{const a=ATLANTE[i],n=a[0].split(' ')[0];apri(`<div class="foglio" role="dialog" aria-label="${n}"><div class="dentro"><h2><i>${a[0]}</i></h2><p>${a[1]}</p><dl><dt>Quando</dt><dd>${a[2]} ${a[3]}</dd><dt>Dove</dt><dd>${a[4]}</dd><dt>Taglia</dt><dd>${a[5]}</dd><dt>Resti</dt><dd>${a[6]}</dd><dt>Gruppo</dt><dd>${a[7]}</dd></dl><button class="bott" data-es="${n}">Tutto su ${n}</button></div></div>`)};
/* ---------- albero ---------- */
const INDIETRO=`<button class="x torna" data-vai="cerca" aria-label="Torna a Esplora">${ICO.sx}</button><h1>`;
const conta=n=>ATLANTE.reduce((s,a)=>s+n[2].includes(a[7]),0)+n[3].reduce((s,x)=>s+conta(x),0);
const arco=n=>{const g=[];(function f(x){g.push(...x[2]);x[3].forEach(f)})(n);let a=99,z=-1;ATLANTE.forEach((x,i)=>{if(DATE[i]&&g.includes(x[7])){a=Math.min(a,DATE[i][0]);z=Math.max(z,DATE[i][1])}});return z<0?'':a===z?PIANI[a][0]:`${PIANI[a][0]}–${PIANI[z][0]}`};
const paragrafo=x=>{const n=+x.split('.')[0],v=INDICE[n-1].v.find(y=>y[1]===x);while(sopra.firstChild)chiudi();leggi_(n,v?{id:v[0]}:{i:0})};
/* ---------- salvataggio ---------- */
const CUSTODIA=()=>JSON.stringify({app:'dinosauria',data:giorno(),...P,libro:LB});
const giorniDa=g=>g?Math.round((new Date(giorno())-new Date(g))/864e5):null;
const serveSalvare=()=>Object.keys(P.fatte).length>2&&(giorniDa(AS.salvato)??99)>=7;
const statoSalva=()=>{const d=giorniDa(AS.salvato);return d===null?'Non hai ancora salvato una copia.':d===0?'Ultima copia salvata oggi.':`Ultima copia salvata ${d===1?'ieri':d+' giorni fa'}.`};
const dataC=c=>c.d||(()=>{const t=new Date(c.q+'T12:00');t.setDate(t.getDate()-PAUSE[c.b]);return t.toISOString().slice(0,10)})();
/* unisce, non sostituisce: per ogni domanda vale la risposta più recente */
const unisci=d=>{const D=/^\d{4}-\d\d-\d\d$/;if(!d||typeof d.fatte!=='object'||!Array.isArray(d.giorni)||typeof d.carte!=='object')throw 0;
 for(const t of TAPPE)if(+d.fatte[t.id]>=-1)P.fatte[t.id]=Math.max(P.fatte[t.id]??-1,Math.min(100,+d.fatte[t.id]));
 for(const t of TAPPE)if(d.salt?.[t.id])P.salt[t.id]=1;
 for(const i in DOMANDE){const c=d.carte[i];if(!c||!D.test(c.q))continue;const n={b:Math.max(0,Math.min(5,+c.b||0)),q:c.q};for(const k of 've')if(+c[k]>=0)n[k]=+c[k];if(c.k===0||c.k===1)n.k=c.k;if(D.test(c.d))n.d=c.d;const m=P.carte[i];if(!m||dataC(n)>dataC(m))P.carte[i]=n}
 for(const k in d.prove||{}){const v=d.prove[k];if(/^[sl]\d+$/.test(k)&&+v?.v>=0&&D.test(v.g)&&(!P.prove[k]||+v.v>P.prove[k].v))P.prove[k]={v:Math.min(31,+v.v),g:v.g}}
 P.giorni=[...new Set([...P.giorni,...d.giorni.filter(g=>D.test(g))])].sort();P.punti=Math.max(P.punti,+d.punti||0);salva();
 const l=d.libro;if(l&&typeof l==='object'){for(const c of INDICE){const n=c.n;if(l.pos?.[n]>=0&&!(quota(n)>(+l.mass?.[n]||0)))LB.pos[n]=+l.pos[n]||0;if(l.mass?.[n]>=0)LB.mass[n]=Math.max(quota(n),Math.min(1,+l.mass[n]||0))}
 if(!LB.ult&&Array.isArray(l.ult)&&INDICE[l.ult[0]-1])LB.ult=[+l.ult[0],+l.ult[1]||0];if(Array.isArray(l.segni))for(const x of l.segni){const c=INDICE[x.c-1],v=c&&c.v.find(y=>y[0]===x.h);if(c&&!LB.segni.some(y=>y.c===x.c&&y.h===(v?v[0]:'')))LB.segni.push({c:+x.c,h:v?v[0]:'',i:+x.i||0,t:v?v[2]:c.t})}
 if(Array.isArray(l.note))for(const x of l.note){if(!/^[a-z0-9]+$/.test(x.id)||!INDICE[x.c-1]||typeof x.q!=='string'||!x.q)continue;const n={id:x.id,c:+x.c,i:+x.i||0,a:+x.a||0,q:x.q.slice(0,4000),t:String(x.t||'').slice(0,8000),d:+x.d||0,s:esc(String(x.s||'')).slice(0,200)},m=NOT().findIndex(y=>y.id===n.id);if(m<0)NOT().push(n);else if(n.d>NOT()[m].d)NOT()[m]=n}
 salvaLB()}};
const accolto=()=>{ricordo=null;apri(`<div class="foglio" role="dialog" aria-label="Progressi caricati"><div class="dentro"><h2>Progressi uniti</h2><p>Ora hai ${TAPPE.filter(fatta).length} tappe fatte e ${viste().length} domande viste.</p><button class="bott" data-vai="percorso">Vai al percorso</button></div></div>`)};
/* ---------- enciclopedia: gruppi e generi con i passaggi del manuale ---------- */
let LE=new Set(),ENC=null,EN=[],EQ='',RE=null;
const enc=()=>ENC??=Promise.all([cap(44),cap(46)]).then(l=>Object.assign(...l.map(t=>JSON.parse(t)))).catch(e=>{ENC=null;throw e});
const CERTOS={f:'Documentato',p:'Probabile',i:'Supposizione',v:'Da verificare'};
const CERTO={f:'Ben documentato',p:'Probabile',i:'Incerto'};
const apriE=(t,n)=>{while(sopra.firstChild)chiudi();const v=document.body.dataset.v;if(v==='enc')lasciaE();if(v==='raccolta')RAC=new Set([...document.querySelectorAll('.cap[open] summary b')].map(b=>b.textContent));EN.push({t,n,da:v==='leggi'?'cerca':VISTE[v]?v:'percorso',y:scrollY});vai('enc')};
const indietroE=()=>{const e=EN.pop();if(!e)return vai('cerca');if(e.da==='enc')POI=e.y;vai(e.da);if(e.da==='raccolta'&&RAC)document.querySelectorAll('.cap').forEach(d=>d.open=RAC.has(d.querySelector('summary b').textContent));if(e.da!=='enc')scrollTo(0,e.y)};
let POI=0,RAC=null;
const passo_=(D,j,g)=>{const [c,i,s,t,,f]=D.p[j];return `<li><button data-r="${c},${i}">${f?`<img data-f="${f}" class="pigra" alt="">`:''}<span><small>${s?`${s} ${INDICE[c-1].v.find(v=>v[1]===s)?.[2]||''}`:`${c} ${INDICE[c-1].t}`}</small>${esc(t)}</span></button></li>`};
const perArg=(D,l,id)=>{const o=D.arg.map(()=>[]);l.forEach(j=>o[D.p[j][4]].push(j));return o.map((q,k)=>q.length?`<details class="cap arg" data-arg="${id}:${k}"><summary><b>${D.arg[k]}</b><em>${q.length}</em></summary><ul class="ris pas"></ul></details>`:'').join('')};
let ELL={};
const riempiE=(D,d,tutti)=>{const [id,k]=d.dataset.arg.split(':'),q=ELL[id].filter(j=>D.p[j][4]===+k),u=d.querySelector('.pas'),n=tutti||q.length<9?q.length:6;u.innerHTML=q.slice(0,n).map(j=>passo_(D,j)).join('');d.querySelector('.bott')?.remove();if(n<q.length)u.insertAdjacentHTML('afterend',`<button class="bott piano" data-tutti="1">Mostra tutti: ${q.length}</button>`);pigre()};
const attivaArg=D=>document.querySelectorAll('[data-arg]').forEach(d=>{d.ontoggle=()=>{if(d.open&&!d.querySelector('.pas').innerHTML)riempiE(D,d)}});
const chipE=l=>`<span class="gen2">${l.map(g=>`<button data-es="${g}"><i>${g}</i></button>`).join('')}</span>`;
const chipG=l=>`<span class="gen2 gru">${l.map(g=>`<button data-eg="${g}">${g}</button>`).join('')}</span>`;
const nomeA=i=>ATLANTE[i][0].split(' ')[0];
const facce=l=>{const q=l.map(g=>RIT.find(r=>r.n===g)).filter(Boolean);q.sort((a,b)=>!!a.lib-!!b.lib);return q.length?`<div class="facce">${q.slice(0,12).map(r=>`<button data-es="${r.n}"><img data-f="${r.img}" class="pigra" alt=""><i>${r.n}</i></button>`).join('')}</div>`:''};
const viaA=n=>{const f=(x,v)=>{if(x[0]===n)return [...v,x[0]];for(const y of x[3]){const r=f(y,[...v,x[0]]);if(r)return r}};return f(ALBERO,[])||[]};
const tinta=v=>v.includes('Teropodi')?'ter':v.includes('Sauropodomorfi')?'sau':v.includes('Ornitischi')?'orn':'';
const strada=(n,anche)=>{const v=viaA(n),l=anche?v:v.slice(0,-1);return l.length?`<nav class="strada ${tinta(v)}" aria-label="Posizione nell’albero">${l.map(x=>`<button data-eg="${x}">${x}</button>`).join('')}</nav>`:''};
/* rami aperti nel menù: all'inizio si vedono i grandi gruppi */
let AP=new Set(['Dinosauri','Saurischi','Teropodi','Sauropodomorfi','Ornitischi']);
const conFigli=()=>{const o=[];(function f(x){if(x[3].length){o.push(x[0]);x[3].forEach(f)}})(ALBERO);return o};
const nodoE=(n,v=[])=>{const q=[...v,n[0]],f=n[3].length,a=AP.has(n[0]);return `<li class="${tinta(q)}"><div class="rigaE">${f?`<button class="apre" data-apre="${n[0]}" aria-expanded="${a}" aria-label="${a?'Chiudi':'Apri'} i rami di ${n[0]}"></button>`:'<i class="foglia"></i>'}<button class="nomeE" data-eg="${n[0]}"><b>${n[0]}</b><small>${n[0]==='Uccelli'?'vivi ancora oggi':`${conta(n)} generi${f&&!a?` · ${f} ${f===1?'ramo':'rami'}`:''}`}</small></button></div>${f&&a?`<ul>${n[3].map(x=>nodoE(x,q)).join('')}</ul>`:''}</li>`};
const alberoE=()=>{$('#alberoE').innerHTML=nodoE(ALBERO);const t=conFigli().every(x=>AP.has(x));$('[data-tuttie]').textContent=t?'Chiudi i livelli':'Apri tutti i livelli'};
/* ---------- mappe, musei, studi ---------- */
let EXT=null,ORDI='parentela';
const ext=()=>EXT??=cap(45).then(t=>JSON.parse(t)).catch(e=>{EXT=null;throw e});
const gradi=(v,a,b)=>v==null?'':`${Math.abs(Math.round(v))}° ${v>=0?a:b}`;
const media=l=>l.reduce((a,b)=>a+b,0)/l.length;
const quadro=(p,vicino)=>{if(!vicino)return [0,4,360,172];const x=p.map(q=>q[1]+180),y=p.map(q=>90-q[0]),w=Math.min(360,Math.max(80,(Math.max(...x)-Math.min(...x))*1.6)),h=w*172/360,cx=(Math.max(...x)+Math.min(...x))/2,cy=(Math.max(...y)+Math.min(...y))/2;return [Math.max(0,Math.min(360-w,cx-w/2)),Math.max(0,Math.min(180-h,cy-h/2)),w,h].map(v=>+v.toFixed(1))};
const disegna=(E,p,t,vicino,nome)=>{const q=quadro(p,vicino),r=q[2]/(p.length>30?110:70);return `<svg class="mappa" viewBox="${q.join(' ')}" role="img" aria-label="${nome}">${t==null?`<path class="terra" d="${E.oggi}"/><path class="confini" d="${E.conf}" style="stroke-width:${q[2]/900}"/>`:`<path class="terra" d="${E.c[t][0]}"/><path class="monti" d="${E.c[t][1]}"/>`}${p.map(x=>`<circle cx="${(x[1]+180).toFixed(1)}" cy="${(90-x[0]).toFixed(1)}" r="${r.toFixed(2)}" style="stroke-width:${(r/3.2).toFixed(2)}"/>`).join('')}</svg>`};
const EPOCA=t=>t>201?'Triassico':t>143?'Giurassico':'Cretaceo';
const mappe=(E,v,vicino)=>{const [t,e,p,luogo]=v,a=p.filter(x=>x[2]!=null).map(x=>[x[2],x[3]]),o=p.map(x=>[x[0],x[1]]),la=a.length&&media(a.map(x=>x[0])),lo=media(o.map(x=>x[0]));
 return `${a.length?`<figure><h3>Allora: ${t} milioni di anni fa</h3>${disegna(E,a,t,vicino,'Terre e mari di allora')}<figcaption>${EPOCA(t)}. Latitudine di allora: circa ${gradi(la,'nord','sud')}.</figcaption></figure>`:''}<figure><h3>Oggi</h3>${disegna(E,o,null,vicino,'Dove si trova oggi il luogo dei ritrovamenti')}<figcaption>${esc(luogo).replace(/\.$/,'')}. Latitudine: circa ${gradi(lo,'nord','sud')}.</figcaption></figure>`};
const TIPO_E={o:'Fossile originale',c:'Calco',e:'Esposto',m:'Modello in vita'};
const perCont=(E,l,f)=>{const G={};l.forEach(x=>(G[E.mus[x[0]][3]]??=[]).push(x));return Object.entries(G).map(([c,q])=>`<h4>${c}</h4><ul class="mus">${q.map(f).join('')}</ul>`).join('')};
const luogoM=m=>`<b>${m[0]}</b><small>${m[1]}, ${m[2]}</small>`;
const completa=async(D,n)=>{const z=$('#mappeZ'),mz=$('#museiZ'),az=$('#altroZ');if(!z)return;let E;try{E=await ext()}catch{z.innerHTML='<p class="nota">Mappe e musei non si aprono senza connessione. Usa «Scarica tutto» in «Tu».</p>';return}if($('#mappeZ')!==z)return;
 const g=E.g[n],sp=(D.e[n]?.[1]||[]).map(k=>[D.sp[k][1].split(' · ')[0],E.s[D.sp[k][0]]]).filter(x=>x[1]);
 const voci=[...(g?[['Tutto il genere',g]]:[]),...(g&&sp.length<2?[]:sp)];
 const ved=E.ved[n],rep=E.rep[n],col=E.col[n],st=E.st[n],cl=E.cla[n];
 z.innerHTML=voci.length&&n!=='Senza nome'?`${voci.length>1?`<label class="sel"><span>Specie</span><select id="qualeS">${voci.map((v,i)=>`<option value="${i}">${esc(v[0])}</option>`).join('')}</select></label>`:''}<div class="scelte" role="group" aria-label="Ingrandimento"><button data-vic="0">Mondo</button><button data-vic="1">Da vicino</button></div><div id="carte"></div><p class="nota">Il punto è il centro approssimato della formazione che ha dato i fossili, non il confine di dove viveva. Terre di allora: Scotese e Wright, 2018; in marrone i rilievi.</p>`:'';
 mz.innerHTML=ved||rep?`<h2 id="s-mus">Dove vederlo</h2>${ved?`${perCont(E,ved,([m,t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${luogoM(E.mus[m])}<em>${TIPO_E[t]}${u.includes('wikipedia.org')?' · fonte: Wikipedia, da confermare':''}</em></a></li>`)}<p class="nota">Da siti dei musei, blog specializzati, giornali e fonti turistiche, letti a dicembre 2026: tocca il museo per aprire la fonte. L’elenco non è completo e le sale cambiano: verifica prima di partire.</p>`:'<p>Per ora nessuna fonte letta conferma un reperto esposto. Può esserci lo stesso: l’elenco non è completo.</p>'}
 ${rep?`<details class="cap" ${ved?'':'open'}><summary><b>Chi conserva i fossili</b><em>${rep.length}</em></summary><ul class="mus">${rep.map(([m,c,k])=>`<li><div>${m>=0?luogoM(E.mus[m]):'<b>Museo non identificato con certezza</b>'}<small>${c.map(esc).join('; ')}${k>c.length?` e altri ${k-c.length}`:''}</small></div></li>`).join('')}</ul><p class="nota">Reperti principali, dai codici delle tavole di Jones. Conservato non vuol dire esposto.</p></details>`:''}`:'';
 az.innerHTML=`${st?`<details class="cap"><summary><b>Studi scientifici</b><em>${st.length}</em></summary><ul class="studi">${st.map(([y,au,t,j,doi,k])=>`<li><a href="https://doi.org/${esc(doi)}" target="_blank" rel="noopener"><small>${esc(au)}, ${y}${k===2?' · descrizione originale':''}</small>${esc(t)}<small>${esc(j)}</small></a></li>`).join('')}</ul><p class="nota">Una scelta degli articoli che hanno ${n} nel titolo, dal catalogo OpenAlex.</p></details>`:''}
 ${cl?`<details class="cap"><summary><b>Classificazione completa</b><em>${cl.length}</em></summary><p class="catena">${cl.map(c=>`<span>${c}</span>`).join(' › ')}</p><p class="nota">Secondo Jones, 2024–2026.</p></details>`:''}
 ${col?`<details class="cap"><summary><b>Altre collezioni con suoi reperti</b><em>${col.length}</em></summary>${perCont(E,col,([m,k,pi])=>`<li><div>${luogoM(E.mus[m])}<small>${pi?'almeno ':''}${k} ${k===1?'reperto':'reperti'} in catalogo</small></div></li>`)}<p class="nota">Cataloghi pubblicati dai musei su GBIF, compresi calchi e frammenti. Di solito sono nei depositi.</p></details>`:''}`;
 sommario();
 let vic=0,k=0;const agg=()=>{const c=$('#carte');if(!c)return;c.innerHTML=mappe(E,voci[k][1],vic);z.querySelectorAll('[data-vic]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.vic===vic))};
 if(voci.length){agg();z.querySelectorAll('[data-vic]').forEach(b=>b.onclick=()=>{vic=+b.dataset.vic;agg()});const s=$('#qualeS');if(s)s.onchange=()=>{k=+s.value;agg()}}
 if(n===EN.at(-1)?.n)riapri(EN.at(-1));if(n===EN.at(-1)?.n&&POY){scrollTo(0,POY);POY=0}};
/* ---------- elenchi ordinati ---------- */
let LISTE=[];
const gruppiSotto=nd=>[...new Set([...nd[2],...nd[3].flatMap(gruppiSotto)])];
const rigaG=(D,g)=>{const a=ATLANTE.find(x=>x[0].split(' ')[0]===g),o=D.o[g];return `<li><button data-es="${g}"><i>${g}</i><small>${o[3].length>1?`${o[3].length} specie: `:''}<i>${o[3].join(', ')}</i> · ${a[2]} ${a[3]} · ${a[4]}</small></button></li>`};
const nSpecie=(D,l)=>l.reduce((s,g)=>s+D.o[g][3].length,0);
const fascia=(D,t,l,sub='',ap)=>{const i=LISTE.push(l)-1,tot=l.length||0;return `<details class="cap fas" data-lis="${i}" ${ap?'open':''}><summary><b>${t}</b><em>${sub.n??tot}</em></summary><ul class="ele"></ul>${sub.h||''}</details>`};
const perParent=(D,nd,liv=0,gia=new Set())=>{let h='',n=0;const ok=g=>ATLANTE.filter(a=>a[7]===g).map(a=>a[0].split(' ')[0]);
 nd[2].forEach(q=>{const l=[...new Set(ok(q))].filter(g=>!gia.has(g)),S={};l.forEach(g=>gia.add(g));l.forEach(g=>(S[D.o[g][0]]??=[]).push(g));n+=l.length;const ks=Object.keys(S).sort((a,b)=>(a!=='')-(b!==''));const base=q===nd[0]?'Base del gruppo o posizione incerta':`${q}${ks.length>1?': base o posizione incerta':''}`;ks.forEach(k=>h+=fascia(D,k||(ks.length===1?q:base),S[k],'',liv===0&&ks.length===1&&!nd[3].length))});
 nd[3].forEach(x=>{const r=perParent(D,x,liv+1,gia);n+=r.n;if(r.n)h+=x[3].length||r.k>1?`<details class="cap fas ram"><summary><b>${x[0]}</b><em>${r.n}</em></summary><div class="dentroF">${r.h}</div></details>`:r.h.replace(/<b>[^<]*<\/b>/,`<b>${x[0]}</b>`)});
 return {h,n,k:(h.match(/<details/g)||[]).length}};
const elenco=(D,nd)=>{const gr=gruppiSotto(nd),T=[...new Set(ATLANTE.filter(a=>gr.includes(a[7])).map(a=>a[0].split(' ')[0]))];if(!T.length)return;LISTE=[];const z=$('#elenco');let h='';
 if(ORDI==='parentela')h=perParent(D,nd).h;
 else if(ORDI==='epoca')h=D.ep.map((e,i)=>[e,T.filter(g=>D.o[g][1]===i)]).filter(x=>x[1].length).map(([e,l])=>fascia(D,e,l)).join('');
 else if(ORDI==='continente')h=[...D.ct,'Altro'].map(c=>[c,T.filter(g=>c==='Altro'?!D.o[g][2].length:D.o[g][2].includes(c))]).filter(x=>x[1].length).map(([e,l])=>fascia(D,e,l)).join('');
 else{const A=[...T].sort((a,b)=>a.localeCompare(b));h=[...new Set(A.map(x=>x[0]))].map(c=>fascia(D,c,A.filter(x=>x[0]===c))).join('')}
 const X=gr.flatMap(q=>D.x[q]||[]);if(X.length)h+=`<details class="cap fas"><summary><b>Altre specie di Paul, fuori dall’atlante</b><em>${X.length}</em></summary><ul class="ele">${X.map(([t,g])=>`<li><button data-es="${g}"><i>${esc(t)}</i></button></li>`).join('')}</ul></details>`;
 z.innerHTML=h;$('#quanti').textContent=`${T.length} generi, ${nSpecie(D,T)+X.length} specie`;
 document.querySelectorAll('[data-ord]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ord===ORDI));
 const riempi=d=>{const u=d.querySelector(':scope>.ele');if(d.open&&u&&!u.innerHTML)u.innerHTML=LISTE[+d.dataset.lis].map(g=>rigaG(D,g)).join('')};
 z.querySelectorAll('[data-lis]').forEach(d=>{d.ontoggle=()=>riempi(d);riempi(d)})};
const mappaG=async(D,nd)=>{const z=$('#mappaG');if(!z)return;let E;try{E=await ext()}catch{z.remove();return}if($('#mappaG')!==z)return;const gr=gruppiSotto(nd),P=new Map();ATLANTE.filter(a=>gr.includes(a[7])).forEach(a=>{const g=E.g[a[0].split(' ')[0]];g&&g[2].forEach(p=>P.set(p[0]+','+p[1],[p[0],p[1]]))});if(!P.size)return;
 z.innerHTML=`<h2>Dove sono stati trovati</h2><figure>${disegna(E,[...P.values()],null,0,`Luoghi dei ritrovamenti: ${nd[0]}`)}<figcaption>${P.size} ${P.size===1?'area':'aree'} di ritrovamento, sulle terre di oggi. Apri un genere per vedere anche quelle del suo tempo.</figcaption></figure>`};
let POY=0,MAPG=null;
const TORNA_E=`<button class="x torna" data-a="indE" aria-label="Indietro">${ICO.sx}</button><h1>`;
const pagGruppo=(D,n)=>{const g=D.g[n],nd=(function f(x){return x[0]===n?x:x[3].map(f).find(Boolean)})(ALBERO),ix=ATLANTE.map((a,i)=>i).filter(i=>g.g.includes(ATLANTE[i][7])),miei=[...ix.map(nomeA),...(g.alt||[])];
 let ritr=miei;if(!RIT.some(r=>miei.includes(r.n))&&nd){const tt=[];(function f(x){tt.push(...x[2]);x[3].forEach(f)})(nd);ritr=ATLANTE.filter(a=>tt.includes(a[7])).map(a=>a[0].split(' ')[0])}
 ELL={a:g.a,b:g.b};const par=x=>`<button class="vaipar" data-par="${x}">${ICO.libro}${x}</button>`;
 app.innerHTML=testata(n,`<p>${g.d}</p>${nd?`<p class="quando">${n==='Uccelli'?'Vivi ancora oggi':`${conta(nd)} generi nell’atlante · ${arco(nd)}`}</p>`:''}`).replace('<h1>',TORNA_E)+`<div class="dentro pag enc">
 ${g.su?`<p class="eti2">Fa parte di</p>${strada(n)}`:''}${g.f.length?`<div class="rami"><p><b>Si divide in</b>${chipG(g.f)}</p></div>`:''}
 ${facce(ritr)}
 <h2>Come vivevano</h2><ul class="sint">${g.s.map(([t,c,x,pp,paul])=>`<li><div><b>${t}</b><em class="c${c}">${CERTO[c]}</em></div><p>${x}</p>${pp.length||paul?`<p class="fo">${pp.map(par).join('')}${paul?`<small>Paul 2024, p. ${paul}</small>`:''}</p>`:''}</li>`).join('')}</ul>
 ${nd&&gruppiSotto(nd).length?`<h2>Tutte le specie</h2><p id="quanti"></p><p class="eti">Ordina per</p><div class="scelte ordi" role="group" aria-label="Ordina per">${[['parentela','Parentela'],['epoca','Epoca'],['continente','Continente'],['az','A–Z']].map(([k,t])=>`<button data-ord="${k}">${t}</button>`).join('')}</div><div id="elenco"></div><p class="nota">Prima la specie tipo, poi le altre che Paul mette nello stesso genere. Un genere trovato in più continenti compare in ciascuno.</p>`:''}
 <div id="mappaG"></div>
 ${g.alt?.length?`<h2>I generi nominati</h2>${chipE(g.alt)}<p class="nota">Solo quelli che il manuale nomina: l’atlante non comprende questo gruppo.</p>`:''}
 <h2>Per approfondire</h2>${g.p.length?`<h3>Da leggere nel manuale</h3><ul class="ris">${g.p.map(x=>{const v=INDICE[x.split('.')[0]-1].v.find(y=>y[1]===x);return `<li><button data-par="${x}"><small>${x}</small>${v?v[2]:''}</button></li>`}).join('')}</ul>`:''}
 ${g.a.length?`<details class="cap"><summary><b>Tutti i passaggi sul gruppo</b><em>${g.a.length}</em></summary><div class="dentroF">${perArg(D,g.a,'a')}</div></details>`:n==='Dinosauri'?'<p>Dei dinosauri in generale parla tutto il manuale. Apri un gruppo per trovare i suoi passaggi.</p>':''}
 ${g.b.length?`<details class="cap"><summary><b>Passaggi sui singoli generi</b><em>${g.b.length}</em></summary><div class="dentroF">${perArg(D,g.b,'b')}</div></details>`:''}</div>`;attivaArg(D);pigre();if(nd&&gruppiSotto(nd).length){elenco(D,nd);MAPG=mappaG(D,nd);document.querySelectorAll('[data-ord]').forEach(b=>b.onclick=()=>{ORDI=b.dataset.ord;elenco(D,nd)})}};
const pagGenere=(D,n)=>{const [pp,sp,al]=D.e[n]||[[],[],''],a=ATLANTE.find(x=>x[0].split(' ')[0]===n),r=RIT.find(x=>x.n===n),q=r?suDi(r).length:0;
 const gr=a?Object.values(D.g).find(g=>g.g.includes(a[7]))?.n:al,c=r&&(r.h?{h:`<figure><button class="foto" data-z="${r.img}" aria-label="Ingrandisci"><img data-f="${r.img}" class="pigra" alt="${n}"></button><figcaption><span class="cr">${r.cr}</span></figcaption></figure>${r.h}`}:LEZIONI[41].flatMap(t=>t.c).find(c=>c.t.replace(/<[^>]+>/g,'')===n));
 const fo=a&&a[4].split(', '),vic=fo&&fo.length>1?[...new Set(ATLANTE.filter(x=>x!==a&&x[4].split(', ').length>1&&x[4].split(',')[0]===fo[0]&&x[4].split(', ').at(-1)===fo.at(-1)).map(x=>x[0].split(' ')[0]))].filter(x=>x!==n):[];
 ELL={a:pp};const tx=D.tx[n]||[],am=D.ag[n],si=gr?sintesiDi(D,gr):[],hf=c&&c.h,ha=a||tx.length;
 app.innerHTML=testata(n==='Senza nome'?n:`<i>${n}</i>`,a?`<p>${a[1]}</p>`:'').replace('<h1>',TORNA_E)+`<div class="dentro pag enc">
 ${gr?strada(gr,true)||chipG([gr]):''}
 ${a?`<dl class="dati2"><dt>Quando</dt><dd>${a[2]} ${a[3].replace(/ ?†/,'')}${/· \d/.test(a[3])?' milioni di anni fa':''}</dd><dt>Dove</dt><dd>${a[4]}</dd><dt>Taglia</dt><dd>${a[5]}</dd><dt>Resti</dt><dd>${a[6]}</dd><dt>Specie tipo</dt><dd><i>${a[0]}</i></dd></dl>`:'<p class="nota">Non ha una riga nell’atlante. Qui trovi dove il manuale ne parla.</p>'}
 <nav class="indS" id="indS" aria-label="In questa scheda"></nav>
 ${tx[0]||hf?`<h2 id="s-era">Com’era</h2>${hf?`<div class="teo">${tx[0]?(c.h.match(/<figure[\s\S]*?<\/figure>/g)||[]).join(''):c.h}</div>`:''}${tx[0]?`<p class="testo">${tx[0]}</p>`:''}`:''}
 ${tx[1]||tx[3]?.length||si.length?`<h2 id="s-vita">Come viveva</h2>${tx[3]?.length?`<details class="legS"><summary>Che cosa vogliono dire le etichette</summary><p><b class="cf">Documentato</b>: lo mostrano i fossili di questo animale. <b class="cp">Probabile</b>: gli indizi sono buoni, non c’è una prova diretta. <b class="ci">Supposizione</b>: è un’ipotesi. <b class="cv">Da verificare</b>: non ho ancora trovato la fonte precisa, quindi non darlo per certo.</p></details>`:''}${tx[1]?`<p class="testo">${tx[1]}</p>`:''}${tx[3]?.length?`<ul class="sint">${tx[3].map(([t,k,x,q])=>`<li><div><b>${t}</b><em class="c${k}">${CERTOS[k]}</em></div><p>${x}</p><p class="fo">${q.map(([w,v,u])=>w==='s'?`<a href="https://doi.org/${esc(u)}" target="_blank" rel="noopener">${esc(v)}</a>`:w==='m'?`<button class="vaipar" data-par="${v}">${ICO.libro}${v}</button>`:`<small>${v}</small>`).join('')}</p></li>`).join('')}</ul>`:!tx[1]&&si.length?`<p class="nota">La scheda di ${n} non è ancora scritta: queste voci valgono per il suo gruppo.</p><ul class="sint">${si.map(([t,k,x,,,q])=>`<li><div><b>${t}</b><em class="c${k}">${CERTO[k]}</em></div><p>${x}</p></li>`).join('')}</ul>`:''}`:''}
 ${a?`<h2 id="s-dove">Dove viveva</h2>${am?`<p class="testo"><b>Ambiente:</b> ${am[0]}.${am[1]?' È quello ricostruito per altri animali della stessa formazione.':''}</p>`:''}<div id="mappeZ"><p class="attesa">Apro le mappe…</p></div>${vic.length?`<h3>Nella stessa formazione</h3><p class="nota">Non è detto che siano vissuti nello stesso momento.</p>${chipE(vic)}`:''}`:'<div id="mappeZ"></div>'}
 ${tx[2]?`<h2 id="s-storia">Scoperta e studi</h2><p class="testo">${tx[2]}</p><p class="nota">I testi di questa scheda sono una sintesi da Jones (2024–2026), Paul (2024) e dagli studi sul genere.</p>`:''}
 ${sp.length?`<h2 id="s-specie">${sp.length===1?'La specie':`Le specie: ${sp.length}`}</h2><ul class="speS">${sp.map(k=>{const z=D.sp[k][1].split(' · ');return `<li><b><i>${esc(z[0])}</i></b><p>${esc(z.slice(1).join(' · ')).replace(/([^.])$/,'$1.')}${D.as[k]?` Ambiente: ${D.as[k]}.`:''}</p></li>`}).join('')}</ul><p class="nota">Secondo Paul, 2024. Quando lui unisce generi diversi, il nome può cambiare.</p>`:''}
 <div id="museiZ"></div>
 <h2 id="s-altro">Per approfondire</h2>
 ${pp.length?`<details class="cap" id="nelM"><summary><b>Dove ne parla il manuale</b><em>${pp.length}</em></summary><div class="dentroF">${perArg(D,pp,'a')}</div></details>`:''}
 <div id="altroZ"></div>
 ${r?`<details class="cap"><summary><b>Tappe che ne parlano</b><em>${r.tp.length}</em></summary><ul class="ind">${r.tp.map(id=>{const t=TAPPE.find(t=>t.id===id);return `<li><button data-t="${id}"><span>${t.l}</span>${t.t}</button></li>`}).join('')}</ul></details><div class="stato"><p><b>${['Ancora da trovare','Incontrato','Conosciuto'][livello(r)]}</b>${livello(r)===1&&q?` · ${sapute(r)} di ${Math.min(3,q)} risposte giuste per conoscerlo`:livello(r)?'':' · si sblocca con una delle tappe qui sopra'}</p>${q?`<button class="bott" data-su="${n}">${Math.min(LUNGO(),q)===1?'Una domanda':Math.min(LUNGO(),q)+' domande'} su di lui</button>`:''}</div>`:''}</div>`;
 sommario();attivaArg(D);if(pp.length<8)document.querySelectorAll('[data-arg]').forEach(d=>{d.open=true;riempiE(D,d)});pigre();completa(D,n)};
/* le voci del gruppo; se sono poche, si aggiungono quelle del gruppo più grande */
const sintesiDi=(D,g)=>{const o=[],t=new Set();for(let q=g,k=0;q&&D.g[q]&&k<4;q=D.g[q].su,k++){if(k&&o.length>=3&&t.has('Cibo'))break;D.g[q].s.forEach(x=>{if(!t.has(x[0])&&q!=='Dinosauri'){t.add(x[0]);o.push([...x,q])}})}return o};
const sommario=()=>{const z=$('#indS');if(z)z.innerHTML=[['s-era','Com’era'],['s-vita','Come viveva'],['s-dove','Dove viveva'],['s-storia','Scoperta'],['s-specie','Specie'],['s-mus','Musei'],['s-altro','Approfondire']].filter(x=>$('#'+x[0])).map(([i,t])=>`<button data-ancora="${i}">${t}</button>`).join('')};
const casaE=D=>{const V=Object.values(D.g).filter(g=>g.vic),T=Object.keys(D.e),lett=[...new Set(T.map(x=>x[0]))];
 app.innerHTML=testata('Enciclopedia',`<p>${Object.keys(D.g).length} gruppi, ${T.length-1} generi, ${D.p.length.toLocaleString('it-IT')} passaggi del manuale.</p><input class="cerca" id="cercaE" type="search" enterkeyhint="search" autocomplete="off" aria-label="Cerca un gruppo o un genere" placeholder="Un gruppo o un genere">`).replace('<h1>',TORNA_E)+`<div class="dentro pag enc"><div id="trovE"></div><div id="tuttoE"><h2>L’albero dei gruppi</h2><p class="nota">Tocca + per scendere di un livello, il nome per aprire la pagina.</p><button class="gett" data-tuttie="1"></button><ul class="alberoE" id="alberoE"></ul><p class="nota">È lo schema classico, semplificato. La posizione di alcuni gruppi è discussa: ne parla il <button class="vaipar" data-par="4.16">${ICO.libro}4.16</button></p><h2>Vicini, ma non dinosauri</h2><ul class="gruE">${V.map(g=>`<li style="--l:0"><button data-eg="${g.n}"><b>${g.n}</b></button></li>`).join('')}</ul><h2>I generi dalla A alla Z</h2>${lett.map(x=>{const l=T.filter(y=>y[0]===x);return `<details class="cap let" data-let="${x}"><summary><b>${x}</b><em>${l.length}</em></summary><div></div></details>`}).join('')}</div></div>`;alberoE();
 document.querySelectorAll('[data-let]').forEach(d=>{const k=d.dataset.let,u=d.lastElementChild,m=()=>{if(!u.innerHTML)u.innerHTML=chipE(T.filter(y=>y[0]===k))};if(LE.has(k)){d.open=true;m()}d.ontoggle=()=>{if(d.open){LE.add(k);m()}else LE.delete(k)}});
 const c=$('#cercaE'),f=()=>{const q=liscia(EQ.trim()),o=$('#trovE');$('#tuttoE').hidden=q.length>1;if(q.length<2){o.innerHTML='';return}
  const gg=Object.keys(D.g).filter(x=>liscia(x).includes(q)),ss=T.filter(x=>liscia(x).includes(q)).sort((a,b)=>liscia(b).startsWith(q)-liscia(a).startsWith(q)||a.localeCompare(b));
  o.innerHTML=`${gg.length?`<h2>Gruppi</h2>${chipG(gg)}`:''}${ss.length?`<h2>Generi: ${ss.length}</h2>${chipE(ss.slice(0,60))}`:''}${gg.length||ss.length?'':`<p>Nessun gruppo o genere con questo nome.</p>`}<button class="bott piano" data-cg="${esc(EQ.trim())}">Cerca «${esc(EQ.trim())}» in tutto il manuale</button>`};
 c.value=EQ;c.oninput=()=>{EQ=c.value;f()};f()};
const pagE=async()=>{const io=EN.at(-1),y=POI;POI=0;if(!ENC)app.innerHTML=testata('Enciclopedia').replace('<h1>',TORNA_E)+'<div class="dentro pag"><p class="attesa">Apro l’enciclopedia…</p></div>';
 let D;try{D=await enc()}catch{if(document.body.dataset.v==='enc')app.innerHTML=testata('Enciclopedia').replace('<h1>',TORNA_E)+'<div class="dentro pag"><p>Non riesco ad aprirla. Controlla la connessione e riprova.</p></div>';return}
 if(document.body.dataset.v!=='enc'||EN.at(-1)!==io)return;
 if(!io)casaE(D);else if(io.t==='g')pagGruppo(D,io.n);else{POY=y;pagGenere(D,io.n)}
 if(io?.ap)io.ap.forEach(k=>{const d=document.querySelector(`[data-arg="${k[0]}"]`);if(d){d.open=true;d.parentElement.closest('details')?.setAttribute('open','');riempiE(D,d,k[1])}});riapri(io);
 if(y&&io?.t==='g'){await MAPG;if(EN.at(-1)!==io)return}scrollTo(0,y)};
const riapri=io=>io?.fu?.forEach(t=>document.querySelectorAll('.enc summary').forEach(x=>{if(x.textContent===t)x.parentElement.open=true}));
const tornaE=()=>{POI=RE.y;vai('enc')};
const lasciaE=()=>{const e=EN.at(-1);if(e)e.ap=[...document.querySelectorAll('[data-arg][open]')].map(d=>[d.dataset.arg,!d.querySelector('[data-tutti]')]);if(e)e.fu=[...document.querySelectorAll('.enc details[open]:not([data-arg]):not([data-lis])>summary')].map(x=>x.textContent)};
/* ---------- pagine della barra ---------- */
const testata=(t,d='')=>`<header class="pagt"><div class="dentro"><h1>${t}</h1>${d}</div></header>`;
const VISTE={
 percorso(){casa()},
 manuale(){const u=LB.ult,c=u&&INDICE[u[0]-1];let k=0;
  app.innerHTML=testata('Il manuale',`<p>${INDICE.length} capitoli, 808 figure. Letto finora: ${Math.round(totale()*100)}%</p>`)+`<div class="dentro pag">${c?`<button class="riprendi" data-riprendi="1"><small>Riprendi da qui</small><b>${c.n}. ${c.t}</b><i><u style="width:${quota(c.n)*100}%"></u></i></button>`:`<button class="bott" data-c="1">Comincia dal capitolo 1</button>`}
  <div class="scelte due2"><button data-a="cercaLibro">${ICO.lente}Cerca nel testo</button><button data-a="indice">${ICO.righe}Indice e segnalibri</button><button data-a="tuttiVideo">${ICO.film}Tutti i video</button><button data-a="leNote">${ICO.nota}Le tue note${NOT().length?`: ${NOT().length}`:''}</button></div>
  ${[...PERCORSO.map(([n,l])=>[n,l.map(x=>x[0])]),['Consultazione',[43]]].map(([nome,ll])=>`<h2>${nome}</h2><ul class="capi">${ll.map(n=>{const c=INDICE[n-1];return `<li><button data-c="${n}"><span>${n}</span><span><b>${c.t}</b><small>${minuti(c.p)}${quota(n)>=1?' · letto':quota(n)>.01?` · ${Math.round(quota(n)*100)}%`:''}</small></span><i><u style="width:${quota(n)*100}%"></u></i></button></li>`}).join('')}</ul>`).join('')}</div>`},
 ripasso(){const V=viste(),r=daRipassare().length,n=V.length,ko=V.filter(sbagliata),im=V.filter(conFigura),B=bilancio(),dom=V.filter(i=>P.carte[i].q>giorno()).map(i=>P.carte[i].q).sort()[0];
  const deb=Object.values(B).filter(b=>b.v>4&&b.e/b.v>.15).sort((a,b)=>b.e/b.v-a.e/a.v).slice(0,4);
  app.innerHTML=testata('Ripasso','<p>Ogni domanda torna dopo 1, 3, 7, 16, 35 e 90 giorni. Se la sbagli, riparte da domani.</p>')+`<div class="dentro pag">${r?`<button class="ripasso" data-a="ripasso"><span>Da ripassare oggi</span><b>${r}</b></button><button class="bott" data-a="ripasso">Comincia il ripasso</button>`:`<p class="txt">${n?`Per oggi hai finito.${dom?` Il prossimo ripasso è il ${dom.slice(8)}/${dom.slice(5,7)}.`:''}`:'Qui torneranno le domande delle tappe che fai. Comincia dal percorso.'}</p>`}
  ${n?`<p class="eti" style="margin-top:22px">Quante domande per volta</p><div class="scelte" role="group" aria-label="Quante domande per volta">${[10,20,40].map(d=>`<button data-dur="${d}" aria-pressed="${LUNGO()===d}">${d}</button>`).join('')}</div>
  <h2>Ripasso mirato</h2><div class="scelte due2"><button data-a="soloErrori" ${ko.length?'':'disabled'}>${ICO.x}Solo gli errori: ${ko.length}</button><button data-a="soloFigure" ${im.length?'':'disabled'}>${ICO.occhio}Solo figure: ${im.length}</button></div>
  ${deb.length?`<h2>Dove sei più debole</h2><ul class="capi">${deb.map(b=>lineaL(b,`${b.e} ${b.e===1?'errore':'errori'} su ${b.v} risposte`)).join('')}</ul>`:''}
  <h2>Scegli l’argomento</h2>${PERCORSO.map(([nome,ll])=>{const q=ll.map(x=>B[x[0]]).filter(Boolean);return q.length?`<details class="cap"><summary><b>${nome}</b><em>${q.reduce((a,b)=>a+b.ids.length,0)}</em></summary><ul class="capi">${q.map(b=>lineaL(b)).join('')}</ul></details>`:''}).join('')}`:''}
  <div class="conti"><div><b>${n}</b>domande viste</div><div><b>${V.filter(i=>P.carte[i].b>=3).length}</b>ben ricordate</div><div><b>${Object.keys(DOMANDE).length}</b>in tutto</div></div>
  <button class="bott piano" data-a="libero">A caso da tutto il corso</button><button class="bott piano" style="margin-top:10px" data-a="figureTutte">A caso sulle figure</button></div>`},
 tempo(){tempo()},
 enc(){pagE()},
 raccolta(){const L2=RIT.map(livello),n1=L2.filter(x=>x>0).length,n2=L2.filter(x=>x>1).length,O=RIT.map((r,i)=>[r,L2[i]]);
  app.innerHTML=testata('La tua raccolta',`<p>${n1} incontrati, ${n2} conosciuti, su ${RIT.length} animali.</p>`).replace('<h1>',INDIETRO.replace('"cerca"','"tu"').replace('Esplora','Tu'))+`<div class="dentro pag"><p>Un animale si scopre quando fai una tappa che ne parla a lungo. Diventa conosciuto con tre risposte giuste su di lui.</p>${[['Celebri',r=>!r.lib],['Altri teropodi',r=>r.lib==='ter'],['Altri sauropodomorfi',r=>r.lib==='sau'],['Altri ornitischi',r=>r.lib==='orn']].map(([t,f])=>{const g=O.filter(([r])=>f(r)),v=g.filter(x=>x[1]).length;return `<details class="cap" ${t==='Celebri'?'open':''}><summary><b>${t}</b><em>${v}/${g.length}</em></summary><div class="racc">${g.map(([r,l])=>`<button class="l${l}" data-an="${r.n}" ${l?'':'aria-label="Animale ancora da trovare"'}>${l?`<img class="pigra" data-f="${r.img}" alt="">`:'<span class="ig">?</span>'}<b>${l?`<i>${r.n}</i>`:'Da trovare'}</b>${l===2?`<em>${ICO.ok}</em>`:''}</button>`).join('')}</div></details>`}).join('')}</div>`;pigre()},
 cerca(){EN=[];app.innerHTML=testata('Esplora',`<div class="porte">${[['enc','Enciclopedia',ICO.libro],['tempo','Tempo',ICO.ore]].map(([v,t,i])=>`<button data-vai="${v}">${i}<span>${t}</span></button>`).join('')}</div><input class="cerca" id="cerca" type="search" enterkeyhint="search" autocomplete="off" aria-label="Cerca"><div class="scelte" role="group" aria-label="Dove cercare">${[['atlante','Atlante'],['parole','Parole'],['testo','Manuale']].map(([k,t])=>`<button data-dove="${k}">${t}</button>`).join('')}</div>`)+'<div class="dentro pag" id="voci"></div>';cercaIn(DOVE);$('#cerca').oninput=e=>{Q=e.target.value;trova()}},
 tu(){const n=TAPPE.filter(fatta).length;
  app.innerHTML=testata('Tu')+`<div class="dentro pag"><div class="conti"><div><b>${serie()}</b>${serie()===1?'giorno':'giorni di fila'}</div><div><b>${n}/${TAPPE.length}</b>tappe</div><div><b>${P.punti}</b>punti</div></div>
  <button class="riprendi" data-vai="raccolta"><small>La tua raccolta</small><b>${RIT.filter(livello).length} animali su ${RIT.length}</b><i><u style="width:${100*RIT.filter(livello).length/RIT.length}%"></u></i></button>
  ${IN_APP()?'':`<h2>Sul telefono</h2>${bloccoInstalla()}`}
  <h2>Senza connessione</h2><div id="scar">${window.FIGURE?'<p>Scarica manuale e figure su questo dispositivo: circa 70 MB. I video restano online.</p><button class="bott piano" data-a="scarica">Scarica tutto</button>':'<p>Disponibile sul sito.</p>'}</div>
  <h2>Tema</h2>${temi()}
  <h2>Ascolto</h2><p>Teoria e capitoli letti dalla voce del telefono.</p><button class="bott piano" data-vo="voce">${ICO.voce}Scegli la voce</button>
  <h2>I tuoi progressi</h2><p>Restano su questo dispositivo. Salva ogni tanto una copia: se il browser cancella i dati, la ricarichi. Serve anche a passare dal PC al telefono, perché le due copie si uniscono.</p><p class="eti" id="ultima" style="margin-top:12px">${statoSalva()}</p><button class="bott" data-a="salvaFile">${ICO.giu}Salva una copia</button><div class="scelte due2" style="margin-top:10px"><button data-a="caricaFile">Carica una copia</button><button data-a="esporta">Copia come codice</button><button data-a="importa">Incolla un codice</button></div><div id="cod"></div>
  <h2>Aggiornamenti</h2><p>L’app si aggiorna da sola quando la apri con la rete. Se vedi ancora la versione vecchia, controlla da qui.</p><button class="bott" data-a="aggiorna" style="margin-top:12px">${ICO.giu}Cerca aggiornamenti</button><p id="agg" role="status" style="margin-top:10px;font-weight:600"></p>${MOBILE?`<details style="margin-top:8px"><summary style="padding:12px 0;font-weight:700;cursor:pointer">L’icona è ancora quella vecchia?</summary><p>La cambia il telefono, non l’app. Se hai installato con Chrome: apri Dinosauria, tocca il menu ⋮ e cerca l’avviso di aggiornamento dell’app. Se non c’è, chiudi l’app, apri Chrome, scrivi <b>chrome://webapks</b> nella barra degli indirizzi e tocca «Update» sotto Dinosauria.</p></details>`:''}
  <h2>Chi è Altan</h2><p>La guida di Dinosauria, un <i>Deinocheirus mirificus</i>. In mongolo «altan» vuol dire «dorato», e Altan Uul III è il sito del Gobi dove nel 1965 furono trovate le prime ossa della sua specie: due braccia lunghe 2,4 metri. Cranio e scheletro sono noti solo dal 2014.</p><p class="nota" style="margin-top:8px">Lee e altri 2014, Nature. Aspetto ricostruito su quello studio; piumaggio e colori sono ipotetici.</p>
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
 app.innerHTML=`<div class="cielo alba">${SCENA()}<div class="dentro"><div class="barra"><span class="tit">Dinosauria</span>
 <span class="gett" title="Giorni di fila">${ICO.sole}<span>${serie()} ${serie()===1?'giorno':'giorni'}</span></span>
</div>
 <div class="dice"><h1>${n?(pros?'Il fiume continua':'Sei arrivato in fondo'):'Benvenuto nel Cretaceo'}</h1><p>${n?`${n} tappe su ${TAPPE.length} · ${P.punti} punti`:'Altan ti fa da guida. Si parte dalle chiome e si scende fino al fondo del fiume.'}</p></div>
 <div class="via">${pros?`<button class="bott" data-t="${pros.id}">${n?'Continua':'Comincia'}: ${pros.t}</button>`:`<button class="bott" data-a="libero">Domande a caso</button>`}</div></div></div>
 <div class="acqua"><div class="dentro"><p class="dida">Altan è un <i>Deinocheirus mirificus</i>: Mongolia, 70 milioni di anni fa. Colori ipotetici.</p>${rip?`<button class="ripasso" data-a="ripasso"><span>Da ripassare oggi</span><b>${rip}</b></button>`:''}${IN_APP()||AS.noinst?'':`<div class="inst"><button data-a="${MOBILE?'installa':'mostraTu'}">${ICO.giu}<span><b>${MOBILE?'Scarica l’app sul telefono':'Mettila sul telefono'}</b><small>${MOBILE?'Icona, schermo intero, uso senza rete':'Inquadra un codice e continua da lì'}</small></span></button><button class="x" data-a="noinst" aria-label="Nascondi">${ICO.x}</button></div>`}</div></div>`+
 PERCORSO.map(([nome,lez],k)=>`<section class="strato" style="--s:${STRATI[k]};--p:${k?STRATI[k-1]:'var(--s0)'}">${VITA[k]()}<div class="dentro"><h2>${nome}</h2>`+
 lez.map(([num,tit])=>{const L=LEZIONI[num],vp=P.prove['l'+num];if(!L)return `<div class="futura"><span>${num}</span>${tit}</div>`;
  const fatte=L.filter(fatta).length;let liv=0;
  return `<details class="lez" ${(ricordo?ricordo.a.includes(String(num)):pros&&pros.l===num)?'open':''} data-l="${num}"><summary><span>${num}</span><b>${tit}</b><em>${fatte}/${L.length}</em></summary><button class="leggilo" data-c="${num}">${ICO.libro}Leggi il capitolo</button><button class="leggilo" data-pr="l${num}">${ICO.penna}${vp?`Prova: ${dettoVoto(vp.v)}`:'Fai la prova'}</button><ol class="tappe">`+L.map((t,i)=>{const f=fatta(t),v=t.liv||1,cap=v!==liv?`<li class="liv">${['Essenziale','Approfondimenti','Nel dettaglio'][v-1]}</li>`:'';liv=v;return `${cap}<li><button class="tappa ${f?'fatta':''} ${t===pros?'ora':''}" style="--x:${X[i%4]}" data-t="${t.id}"><span class="nodo">${f?ICO.ok:i+1}</span><span><b>${t.t}</b><small>${f?(t.nd?P.salt[t.id]?'Superata con la prova':`Fatta: ${P.fatte[t.id]}% al primo colpo`:'Teoria letta'):`${t.c.length} ${t.c.length===1?'scheda':'schede'}${t.nd?` e ${t.nd} domande`:', domande in arrivo'}${P.fatte[t.id]===-1?' · teoria letta':''}${t.s.some(s=>s.k==='video')?' · video':''}`}</small></span></button></li>`}).join('')+'</ol></details>'}).join('')+`<button class="provone" data-pr="s${k}">${ICO.penna}<span><b>Prova della sezione</b><small>${P.prove['s'+k]?`Voto migliore: ${dettoVoto(P.prove['s'+k].v)}`:'20 domande miste, voto in trentesimi'}</small></span></button></div></section>`).join('')+
 '';riempi();pigre();
};
/* ---------- gioco ---------- */
const avvia=(tit,passi,tappa,prova)=>{while(sopra.firstChild)chiudi();if(document.body.dataset.v==='percorso')ricorda();fermaLettura();document.body.classList.remove('intero');vista('gioco');G={tit,coda:[...passi],i:0,tot:passi.length,tappa,primi:0,dom:0,visti:new Set(),err:[],prova};[...passi.flatMap(s=>s.k==='galleria'?s.o:[s.img]),...(tappa?[...schedeDi(tappa).map(c=>c.h).join('').matchAll(/data-f="([^"]+)"/g)].map(m=>m[1]):[])].slice(0,14).forEach(n=>n&&figura(n).catch(()=>{}));mostra()};
const schedeDi=id=>TAPPE.find(t=>t.id===id).c;
/* Una tappa: prima le schede di teoria, poi le domande */
const passiDi=t=>[...t.c.map((c,i)=>({k:'teoria',c,i,n:t.c.length})),...t.s.filter(s=>s.k==='video'),...(t.nd?[{k:'soglia',n:t.nd}]:[]),...t.s.filter(s=>s.k!=='video')];
const foto=(s,tap)=>s.img?`<figure><${tap?'div':'button'} class="foto" ${tap?'id="tocca"':`data-z="${s.img}" aria-label="Ingrandisci la figura"`}><img data-f="${s.img}" alt="${tap?'Figura da toccare':(s.t||'Figura della domanda')}"></${tap?'div':'button'}>${s.cr?`<figcaption>${tap?'':'Tocca per ingrandire · '}${s.cr}</figcaption>`:''}</figure>`:'';
const mostra=()=>{
 const s=G.coda[G.i],seguita=V.on||V.segue;V.segue=false;zitto();if(!s)return finale();
 G.fatto=false;G.ris=null;
 app.innerHTML=`<div class="gioco"><div class="testa"><div class="dentro"><button class="x" data-a="casa" aria-label="Esci dalla tappa">${ICO.x}</button><div class="prog" role="progressbar" aria-label="Avanzamento" aria-valuenow="${G.i}" aria-valuemax="${G.coda.length}"><i style="width:${100*G.i/G.coda.length}%"></i></div>${s.k==='teoria'?`<button class="x" data-a="ascolta" aria-label="Ascolta">${ICO.voce}</button>`:''}${s.k==='teoria'&&G.coda.some(x=>x.k==='soglia')?'<button class="salta" data-a="salta">Alle domande</button>':G.tappa&&!['teoria','video','soglia'].includes(s.k)?`<button class="x" data-a="rivedi" aria-label="Rivedi la teoria">${ICO.libro}</button>`:''}</div></div>
 <div class="dentro passo" id="passo"></div><div class="esito" id="esito"><div class="dentro"></div></div></div>`;
 scrollTo(0,0);TIPI[s.k]($('#passo'),s);
 if(seguita&&s.k==='teoria')ascoltaCarta();
 const h=$('#passo h2');if(h){h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})}
};
const sotto=h=>$('#esito .dentro').innerHTML=h;
const AVANTI='<button class="bott" data-a="avanti">Avanti</button>';
const CONTR='<button class="bott" id="contr" disabled>Controlla</button>';
const pronto=f=>{const b=$('#contr');b.disabled=!f;b.onclick=f?()=>f():null};
const dopo=(s,ok,agg='')=>{
 if(G.fatto)return;G.fatto=true;
 if(!G.visti.has(s.id0)){G.visti.add(s.id0);G.dom++;if(ok)G.primi++;segna(s.id0,ok);salva()}
 if(!ok)G.prova?G.err.push(s):G.coda.push(s);
 const e=$('#esito');e.classList.add(ok?'ok':'ko');
 sotto(`<h3 role="status">${ok?['Giusto','Proprio così','Esatto'][G.i%3]:'Non ancora'}</h3><p>${agg}${conParole(s.p||'')}${ok||G.prova?'':' <b>Te la richiedo alla fine.</b>'}</p>${AVANTI}`);
 document.querySelectorAll('#passo .o').forEach(b=>b.disabled=true);
 $('#esito [data-a]').focus({preventScroll:true});
 if(!ok&&navigator.vibrate)try{navigator.vibrate(40)}catch{}
};
const scelte=(el,s,opz,giusta)=>{const d=document.createElement('div');d.className='opz';d.innerHTML=opz.map((o,i)=>`<button class="o" data-i="${i}">${o}</button>`).join('');el.append(d);sotto(CONTR);let sc=null;
 d.onclick=e=>{const b=e.target.closest('.o');if(!b||G.fatto)return;sc=b;d.querySelectorAll('.o').forEach(x=>x.classList.toggle('sel',x===b));
 const v=el.querySelector('.vuoto');if(v)v.textContent=b.textContent;
 pronto(()=>{const ok=sc.textContent===giusta;d.querySelectorAll('.o').forEach(x=>{x.classList.remove('sel');if(x.textContent===giusta)x.classList.add('ok')});if(!ok)sc.classList.add('ko');dopo(s,ok)})}};
const TIPI={
 teoria(el,{c,i,n}){el.innerHTML=`<p class="eti">${c.n?`${c.n} · `:''}Teoria, ${i+1} di ${n}</p><div class="teo${c.intro?' intro':''}"><h2>${c.t}</h2>${c.intro?DEINO('legge'):''}${c.h}</div>`;
  sotto(`<div class="nav">${G.i?'<button class="bott piano" data-a="indietro">Indietro</button>':''}${AVANTI}</div>`)},
 soglia(el,{n}){el.innerHTML=`<div class="fine">${DEINO()}<h2>Ora tocca a te</h2><p>Altan ha ${n===1?'una domanda':n+' domande'} su quello che hai letto. Se ti serve, il libro in alto riapre la teoria.</p></div>`;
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
 galleria(el,s){el.innerHTML=`<p class="eti">Tocca la figura giusta</p><h2>${s.q}</h2><div class="gall"></div>`;const d=el.querySelector('.gall'),v=mischia(s.o);d.innerHTML=v.map((n,i)=>`<button class="o" data-i="${n}" aria-label="Figura ${i+1}"><img data-f="${n}" alt=""></button>`).join('');sotto(CONTR);let sc=null;
  d.onclick=e=>{const b=e.target.closest('.o');if(!b||G.fatto)return;sc=b;d.querySelectorAll('.o').forEach(x=>x.classList.toggle('sel',x===b));pronto(()=>{const ok=sc.dataset.i===s.o[0];d.querySelectorAll('.o').forEach(x=>{x.classList.remove('sel');if(x.dataset.i===s.o[0])x.classList.add('ok')});if(!ok)sc.classList.add('ko');dopo(s,ok);
   s.nomi&&d.querySelectorAll('.o').forEach(x=>x.insertAdjacentHTML('beforeend',`<small><i>${s.nomi[s.o.indexOf(x.dataset.i)]}</i></small>`))})}},
 tocca(el,s){el.innerHTML=`<p class="eti">Tocca la figura</p><h2>${s.q}</h2>${foto(s,true)}`;sotto('<button class="bott" disabled>Tocca un punto della figura</button>');
  const t=$('#tocca');t.style.cursor='crosshair';t.tabIndex=0;t.onclick=e=>{if(G.fatto)return;const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,[a,b,w,h]=s.z,ok=x>=a&&x<=a+w&&y>=b&&y<=b+h;
   t.insertAdjacentHTML('beforeend',`<i class="zona" style="left:${a*100}%;top:${b*100}%;width:${w*100}%;height:${h*100}%"></i><i class="punto" style="left:${x*100}%;top:${y*100}%"></i>`);dopo(s,ok)}}
};
const finale=()=>{
 if(G.prova)return fineProva();
 const prima=G.tappa?RIT.map(livello):null;
 const perc=G.dom?Math.round(100*G.primi/G.dom):-1,pun=G.primi*10+(G.dom-G.primi)*4;
 P.punti+=pun;if(!P.giorni.includes(giorno()))P.giorni.push(giorno());if(G.tappa)P.fatte[G.tappa]=Math.max(P.fatte[G.tappa]??-1,perc);salva();
 const pros=TAPPE.find(t=>!fatta(t)),nuovi=prima?RIT.filter((x,i)=>!prima[i]&&livello(x)):[];navigator.storage?.persist?.().catch(()=>{});
 app.innerHTML=`<div class="dentro fine">${DEINO(perc<0?'legge':perc>=60?'festa':'dubbio')}<h2>${G.tappa?'Tappa finita':'Ripasso finito'}</h2><p>${perc<0?'Teoria letta. Le domande di questa tappa arriveranno.':perc===100?'Tutto giusto al primo colpo. Altan è impressionato.':'Le domande sbagliate tornano domani nel ripasso.'}</p>
 <div class="conti">${G.dom?`<div><b>${G.primi}/${G.dom}</b>al primo colpo</div><div><b>+${pun}</b>punti</div>`:''}<div><b>${serie()}</b>${serie()===1?'giorno':'giorni di fila'}</div></div>
 ${nuovi.length?`<div class="trovati"><p class="eti">${nuovi.length===1?'Nuovo nella raccolta':`${nuovi.length} nuovi nella raccolta`}</p><div class="racc">${nuovi.slice(0,4).map(r=>`<button class="l1" data-an="${r.n}"><img data-f="${r.img}" alt=""><b><i>${r.n}</i></b></button>`).join('')}</div></div>`:''}${serveSalvare()?`<button class="ripasso avv" data-vai="tu"><span>${AS.salvato?'È passata una settimana: salva una copia dei progressi':'Metti al sicuro i progressi: salva una copia'}</span>${ICO.dx}</button>`:''}
 ${pros?`<button class="bott" data-t="${pros.id}">Prossima: ${pros.t}</button>`:''}<button class="bott piano" style="margin-top:10px" data-a="casa">Torna al percorso</button></div>`;scrollTo(0,0);G=null};
/* ---------- comandi ---------- */
const AZ={
 indE:indietroE,tornaE,chiudi,indice,aspetto,
 installa(){const e=window.INSTALLA;if(!e)return come();e.prompt();e.userChoice.then(c=>{window.INSTALLA=null;if(c.outcome==='accepted'){AS.noinst=1;vesti();if(document.body.dataset.v!=='gioco'&&!L)vai(document.body.dataset.v)}})},
 async aggiorna(b){const e=$('#agg');b.disabled=true;e.textContent='Controllo…';
  try{const u=new URL('./index.html?agg='+Date.now(),location.href).href,x=await fetch(u,{cache:'no-store'});if(!x.ok)throw 0;const h=await x.text();
   window.caches&&caches.open('scavo').then(c=>setTimeout(()=>c.delete(u),500));
   const d=h.match(/DATI="([^"]+)"/)?.[1],v=h.match(/stile\.css\?v=(\w+)/)?.[1];
   if(window.DATI&&(d!==window.DATI||v!==window.VERSIONE)){e.textContent='C’è una versione nuova: la carico…';await (await navigator.serviceWorker?.getRegistration())?.update().catch(()=>{});return setTimeout(()=>location.reload(),900)}
   e.textContent='Hai già la versione più recente.'}
  catch{e.textContent='Non riesco a controllare: serve la connessione.'}
  b.disabled=false},
 mostraTu(){vai('tu')},noinst(b){AS.noinst=1;vesti();b.closest('.inst').remove()},
 segna(b){const c=INDICE[L.n-1],q=segnoQui();if(q)LB.segni=LB.segni.filter(x=>x!==q);else LB.segni.push({c:L.n,h:L.sez?L.sez[0]:'',i:L.i,t:L.sez?L.sez[2]:c.t});salvaLB();misura()},
 torna(b){const [n,i]=salto.pop();if(!salto.length)b.remove();else b.lastChild.textContent='Torna al capitolo '+salto.at(-1)[0];if(L&&L.n===n)portaA(L.b[i]);else leggi_(n,{i})},
 tuttiVideo(){apri(`<div class="foglio alto" role="dialog" aria-label="Tutti i video"><div class="dentro"><div class="barra stic"><h2 style="margin-right:auto">Tutti i video</h2><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div><ul class="capi vid">${TAPPE.flatMap(t=>t.s.filter(s=>s.k==='video').map(s=>`<li><button data-y="${s.id}">${ICO.play}<span><b>${s.t}</b><small>Lezione ${t.l} · ${s.chi}${s.it?' · in italiano':''}</small></span></button></li>`)).join('')}</ul></div></div>`)},
 cercaLibro(){while(sopra.firstChild)chiudi();DOVE='testo';vai('cerca');$('#cerca').focus()},
 async scarica(b){b.disabled=true;try{navigator.storage?.persist&&await navigator.storage.persist();const c=await caches.open('scavo'),m=await mancanti(),t=m.length;let f=0,ko=0;await Promise.all([1,2,3,4,5,6].map(async()=>{while(m.length){const u=m.pop();try{const r=await fetch(u);if(!r.ok)throw 0;await c.put(u,r)}catch{ko++}f++;b.textContent=`Scarico: ${Math.round(100*f/t)}%`}}));if(ko)throw ko}catch{b.disabled=false;b.textContent='Interrotto. Riprendi';return}statoScarico()},
 ascolta(){if(V.on)return comandaVoce(V.libro?'pausa':'fine');if(L){if(V.q.length)return comandaVoce('pausa');const f=foglie($('#libro')),da=L.b[L.i];let k=f.findIndex(e=>e===da||!!(da&&(da.compareDocumentPosition(e)&4)));const n=L.n;leggiVoce(f.slice(Math.max(0,k)),true,null)}else ascoltaCarta()},
 leNote,async copiaNote(b){const t=[...NOT()].sort((a,b)=>a.c-b.c||a.i-b.i).map(x=>`${x.c} · ${x.s}\n«${x.q}»${x.t?'\n'+x.t:''}`).join('\n\n');try{await navigator.clipboard.writeText(t);b.textContent='Copiato'}catch{b.textContent='Il browser non lo permette'}},
 soloErrori(){sessione('Solo gli errori',viste().filter(sbagliata))},soloFigure(){sessione('Solo figure',viste().filter(conFigura))},
 figureTutte(){avvia('Figure a caso',alterna(mischia(Object.keys(DOMANDE).filter(conFigura)).slice(0,LUNGO()).map(i=>DOMANDE[i])))},
 salvaFile(){const u=URL.createObjectURL(new Blob([CUSTODIA()],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=`Dinosauria_progressi_${giorno()}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);AS.salvato=giorno();vesti();const e=$('#ultima');if(e)e.textContent='Copia salvata tra i download di questo dispositivo.'},
 caricaFile(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json,text/plain';i.onchange=async()=>{const f=i.files[0];if(!f)return;try{unisci(JSON.parse(await f.text()));accolto();sorveglia()}catch{$('#cod').innerHTML='<p role="alert" style="margin-top:10px;font-weight:600">Questo file non contiene i progressi di Dinosauria.</p>'}};i.click()},
 indietro(){if(G.i){G.i--;mostra()}},salta(){G.i=G.coda.findIndex(x=>x.k==='soglia')+1;mostra()},
 rivedi(){apri(`<div class="foglio alto" role="dialog" aria-label="Teoria"><div class="dentro"><div class="barra stic"><h2 style="margin-right:auto">Teoria</h2><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div>${schedeDi(G.tappa).map(c=>`<div class="teo"><h2>${c.t}</h2>${c.h}</div>`).join('')}</div></div>`)},
 casa(){vai('percorso')},avanti(){G.i++;mostra()},
 ripasso(){avvia('Ripasso',alterna(daRipassare().slice(0,LUNGO()).map(i=>DOMANDE[i])))},
 libero(){avvia('Domande a caso',alterna(mischia(Object.values(DOMANDE)).slice(0,LUNGO())))},
 async esporta(b){const c=btoa(unescape(encodeURIComponent(CUSTODIA())));try{await navigator.clipboard.writeText(c);b.textContent='Copiato'}catch{$('#cod').innerHTML='<textarea readonly aria-label="Codice dei progressi"></textarea>';const t=$('#cod textarea');t.value=c;t.select()}},
 importa(){$('#cod').innerHTML='<textarea id="incolla" placeholder="Incolla qui il codice" aria-label="Codice da incollare"></textarea><button class="bott" style="margin-top:10px" data-a="carica">Carica i progressi</button><p id="imp" role="status" style="margin-top:8px"></p>'},
 carica(){try{unisci(JSON.parse(decodeURIComponent(escape(atob($('#incolla').value.trim())))));accolto()}catch{$('#imp').textContent='Questo codice non è valido. Copialo di nuovo dall’altro dispositivo.'}}
};
document.addEventListener('click',e=>{
 if(e.target===sopra){chiudi();return}
 const b=e.target.closest('[data-a],[data-t],[data-g],[data-z],[data-n],[data-vai],[data-c],[data-v],[data-r],[data-s],[data-ds],[data-tema],[data-car],[data-z1],[data-dove],[data-riprendi],[data-y],[data-pr],[data-via],[data-salta],[data-rl],[data-dur],[data-an],[data-su],[data-ge],[data-par],[data-cg],[data-vo],[data-evi],[data-ev],[data-sn],[data-tn],[data-vn],[data-voz],[data-eg],[data-es],[data-tutti],[data-apre],[data-tuttie],[data-ancora]');if(!b||b.tagName==='BODY'||b.disabled)return;const d=b.dataset;
 if(d.a!=='torna'&&!d.v&&(d.vai||d.c||d.t||d.r)){salto=null;$('#torna')?.remove()}
 if(d.a)AZ[d.a](b);else if(d.g)parola(d.g);else if(d.n)nota(d.n);else if(d.z)visore(d.z,figureVicine(b));
 else if(d.y)video(d.y);
 else if(d.vai){while(sopra.firstChild)chiudi();vai(d.vai)}
 else if(d.vo)comandaVoce(d.vo);else if(d.voz)provaVoce(+d.voz,b);
 else if(d.evi)evidenzia(d.evi==='2');
 else if(d.ev){if(getSelection().isCollapsed)apriNota(d.ev)}
 else if(d.sn){const x=NOT().find(x=>x.id===d.sn);x.t=$('#teston').value.trim();x.d=Date.now();salvaLB();chiudi();metteNote()}
 else if(d.tn){LB.note=NOT().filter(x=>x.id!==d.tn);salvaLB();chiudi();metteNote()}
 else if(d.vn)vaiNota(d.vn);
 else if(d.pr)apriProva(d.pr);
 else if(d.via){const p=PROVE(d.via);avvia('Prova',pesca(p.lez,p.n),null,{k:d.via,p})}
 else if(d.salta){for(const l of PROVE(d.salta).lez)for(const t of LEZIONI[l])if(!fatta(t)){P.fatte[t.id]=t.nd?0:-1;P.salt[t.id]=1}salva();vai('percorso')}
 else if(d.rl)sessione(nomeL(+d.rl),bilancio()[d.rl].ids);
 else if(d.dur){AS.dur=+d.dur;vesti();const y=scrollY;vai('ripasso');scrollTo(0,y)}
 else if(d.apre){const k=d.apre;AP.has(k)?AP.delete(k):AP.add(k);alberoE();$(`[data-apre="${k}"]`).focus({preventScroll:true})}
 else if(d.tuttie){const l=conFigli();AP=l.every(x=>AP.has(x))?new Set(['Dinosauri','Saurischi','Teropodi','Sauropodomorfi','Ornitischi']):new Set(l);alberoE()}
 else if(d.eg)apriE('g',d.eg);else if(d.es)apriE('s',d.es);
 else if(d.tutti)enc().then(D=>riempiE(D,b.closest('[data-arg]'),true));
 else if(d.an)scheda(d.an);
 else if(d.ancora){$('#'+d.ancora).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
 else if(d.su){const r=RIT.find(x=>x.n===d.su);sessione(d.su,suDi(r),null)}
 else if(d.ge)genere(+d.ge);
 else if(d.par)paragrafo(d.par);
 else if(d.cg){while(sopra.firstChild)chiudi();DOVE='testo';Q=d.cg;vai('cerca')}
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
addEventListener('pagehide',()=>{misura(true);if(TTS)TTS.cancel()});if(TTS)TTS.getVoices();document.addEventListener('visibilitychange',()=>{if(document.hidden)misura(true)});
setTimeout(()=>pulizia().catch(()=>{}),4000);
if('serviceWorker'in navigator&&VIDEO_INTERNO&&/^http/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
