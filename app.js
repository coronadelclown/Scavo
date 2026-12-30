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
const riempi=()=>document.querySelectorAll('img[data-f]:not([src])').forEach(i=>figura(i.dataset.f).then(u=>{i.src=u}).catch(()=>{i.alt='Figura non disponibile senza connessione'}));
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
const elenco=()=>{const righe=q=>GLOSSARIO.filter(g=>(g[0]+' '+g[1]).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>b[0].toLowerCase().startsWith(q.toLowerCase())-a[0].toLowerCase().startsWith(q.toLowerCase())).map(g=>`<dt>${g[0]}</dt><dd>${g[1]}</dd>`).join('')||'<p>Nessuna parola trovata.</p>';
apri(`<div class="foglio" role="dialog" aria-label="Parole"><div class="dentro"><div class="barra"><h2 style="margin-right:auto">Parole</h2><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div><input class="cerca" id="cerca" placeholder="Cerca tra ${GLOSSARIO.length} parole" aria-label="Cerca una parola"><dl id="voci" style="height:56vh;overflow:auto">${righe('')}</dl></div></div>`);
$('#cerca').oninput=e=>$('#voci').innerHTML=righe(e.target.value.trim())};
/* ---------- atlante ---------- */
const liscia=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const atlante=()=>{const IND=ATLANTE.map(a=>liscia(a.join(' ')));
 const righe=q=>{const w=liscia(q).split(/\s+/).filter(Boolean),T=[];ATLANTE.forEach((a,i)=>{if(w.every(x=>IND[i].includes(x)))T.push(a)});if(w[0])T.sort((a,b)=>liscia(b[0]).startsWith(w[0])-liscia(a[0]).startsWith(w[0]));
  return `<p class="eti">${T.length} ${T.length===1?'scheda':'schede'}${T.length>60?', ecco le prime 60':''}</p><dl>`+T.slice(0,60).map(a=>`<dt><i>${a[0]}</i></dt><dd>${a[1]}<br><b>${a[2]} ${a[3]}</b> · ${a[4]}<br>${a[5]} · ${a[6]}<br><span class="cr">${a[7]}</span></dd>`).join('')+'</dl>'};
 apri(`<div class="foglio alto" role="dialog" aria-label="Atlante"><div class="dentro"><div class="barra"><h2 style="margin-right:auto">Atlante dei generi</h2><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div><input class="cerca" id="cerca" placeholder="Nome, gruppo, paese, epoca" aria-label="Cerca nell’atlante"><div id="voci">${righe('')}</div></div></div>`);
 $('#cerca').oninput=e=>$('#voci').innerHTML=righe(e.target.value)};
/* ---------- percorso ---------- */
const casa=()=>{
 G=null;const pros=TAPPE.find(t=>!fatta(t)),rip=daRipassare().length,n=TAPPE.filter(fatta).length;
 const X=['0px','56px','20px','72px'];
 app.innerHTML=`<div class="cielo"><div class="dentro"><div class="barra"><span class="tit">Scavo</span>
 <span class="gett" title="Giorni di fila">${ICO.sole}<span>${serie()} ${serie()===1?'giorno':'giorni'}</span></span>
 <button class="gett" data-a="parole">${ICO.libro}Parole</button><button class="gett" data-a="atlante">${ICO.osso}Atlante</button></div>
 <div class="scena"><div><h1>${n?(pros?'Si continua a scavare':'Tutto scavato, per ora'):'Un piccione è un dinosauro'}</h1><p>${n?`${n} tappe su ${TAPPE.length} · ${P.punti} punti`:'E ti farà da guida. Scendi uno strato alla volta, una tappa al giorno.'}</p>
 ${pros?`<button class="bott" data-t="${pros.id}">${n?'Continua':'Comincia'}: ${pros.t}</button>`:`<button class="bott" data-a="libero">Domande a caso</button>`}</div>${PICCIONE()}</div>
 ${rip?`<button class="ripasso" data-a="ripasso"><span>Da ripassare oggi</span><b>${rip}</b></button>`:''}</div></div>`+
 PERCORSO.map(([nome,lez],k)=>`<section class="strato" style="--s:${STRATI[k]};--p:${k?STRATI[k-1]:'#5d8a4a'}">${FOSSILI[k%3]}<div class="dentro"><h2>${nome}</h2>`+
 lez.map(([num,tit])=>{const L=LEZIONI[num];if(!L)return `<div class="futura"><span>${num}</span>${tit}</div>`;
  const fatte=L.filter(fatta).length;let liv=0;
  return `<details class="lez" ${pros&&pros.l===num?'open':''} data-l="${num}"><summary><span>${num}</span><b>${tit}</b><em>${fatte}/${L.length}</em></summary><ol class="tappe">`+L.map((t,i)=>{const f=fatta(t),v=t.liv||1,cap=v!==liv?`<li class="liv">${['Essenziale','Approfondimenti','Nel dettaglio'][v-1]}</li>`:'';liv=v;return `${cap}<li><button class="tappa ${f?'fatta':''} ${t===pros?'ora':''}" style="--x:${X[i%4]}" data-t="${t.id}"><span class="nodo">${f?ICO.ok:i+1}</span><span><b>${t.t}</b><small>${f?(t.nd?`Fatta: ${P.fatte[t.id]}% al primo colpo`:'Teoria letta'):`${t.c.length} ${t.c.length===1?'scheda':'schede'}${t.nd?` e ${t.nd} domande`:', domande in arrivo'}${P.fatte[t.id]===-1?' · teoria letta':''}${t.s.some(s=>s.k==='video')?' · video':''}`}</small></span></button></li>`}).join('')+'</ol></details>'}).join('')+'</div></section>').join('')+
 `<footer class="fondo"><div class="dentro"><h2>I tuoi progressi</h2><p>Restano su questo dispositivo. Per portarli altrove copia il codice e incollalo là.</p><div class="riga"><button class="bott piano" data-a="esporta">Copia il codice</button><button class="bott piano" data-a="importa">Incolla un codice</button></div><div id="cod"></div>
 <p style="margin-top:22px;font-size:15px">Per uso privato. La teoria è il testo del tuo manuale; le fonti sono sotto ogni figura e in fondo ai capitoletti.</p></div></footer>`;
};
/* ---------- gioco ---------- */
let G=null;
const avvia=(tit,passi,tappa)=>{G={tit,coda:[...passi],i:0,tot:passi.length,tappa,primi:0,dom:0,visti:new Set()};[...passi.map(s=>s.img),...(tappa?[...schedeDi(tappa).map(c=>c.h).join('').matchAll(/data-f="([^"]+)"/g)].map(m=>m[1]):[])].slice(0,14).forEach(n=>n&&figura(n).catch(()=>{}));mostra()};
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
 video(el,s){const u=`https://www.youtube.com/watch?v=${s.id}`;
  const dentro=VIDEO_INTERNO&&/^http/.test(location.protocol);
  const chi=`<span>${ICO.play}${dentro?'Guarda qui':'Guarda su YouTube'}</span>`;
  el.innerHTML=`<p class="eti">${s.extra?'Video facoltativo':'Video'} · ${s.chi}</p><h2>${s.t}</h2><div id="tv">${dentro?`<button class="video">${chi}</button>`:`<a class="video" href="${u}" target="_blank" rel="noopener">${chi}</a>`}</div><p class="txt" style="margin-top:16px">${s.x}</p><p class="nota">${s.muto?'':'In inglese. Per i sottotitoli in italiano: ingranaggio, Sottotitoli, Traduzione automatica.'}${dentro?` Se non parte, <a href="${u}" target="_blank" rel="noopener">aprilo su YouTube</a>.`:''}</p>`;
  if(dentro)$('#tv button').onclick=()=>{$('#tv').innerHTML=`<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1&rel=0&playsinline=1&hl=it&cc_load_policy=1&cc_lang_pref=it" title="${s.t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`};
  sotto(`<div class="nav"><button class="bott piano" data-a="indietro">Indietro</button>${AVANTI}</div>`)},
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
 chiudi,indietro(){if(G.i){G.i--;mostra()}},salta(){G.i=G.coda.findIndex(x=>x.k==='soglia')+1;mostra()},
 rivedi(){apri(`<div class="foglio alto" role="dialog" aria-label="Teoria"><div class="dentro"><div class="barra stic"><h2 style="margin-right:auto">Teoria</h2><button class="x" data-a="chiudi" aria-label="Chiudi">${ICO.x}</button></div>${schedeDi(G.tappa).map(c=>`<div class="teo"><h2>${c.t}</h2>${c.h}</div>`).join('')}</div></div>`)},
 atlante,casa(){casa();scrollTo(0,0)},parole:elenco,avanti(){G.i++;mostra()},
 ripasso(){avvia('Ripasso',daRipassare().slice(0,12).map(i=>DOMANDE[i]))},
 libero(){avvia('Domande a caso',mischia(Object.values(DOMANDE)).slice(0,10))},
 async esporta(b){const c=btoa(unescape(encodeURIComponent(JSON.stringify(P))));try{await navigator.clipboard.writeText(c);b.textContent='Copiato'}catch{$('#cod').innerHTML='<textarea readonly aria-label="Codice dei progressi"></textarea>';const t=$('#cod textarea');t.value=c;t.select()}},
 importa(){$('#cod').innerHTML='<textarea id="incolla" placeholder="Incolla qui il codice" aria-label="Codice da incollare"></textarea><button class="bott" style="margin-top:10px" data-a="carica">Carica i progressi</button><p id="imp" role="status" style="margin-top:8px"></p>'},
 carica(){try{const d=JSON.parse(decodeURIComponent(escape(atob($('#incolla').value.trim()))));
  if(typeof d.fatte!=='object'||!Array.isArray(d.giorni)||typeof d.carte!=='object')throw 0;
  const pul={fatte:{},carte:{},giorni:d.giorni.filter(g=>/^\d{4}-\d\d-\d\d$/.test(g)),punti:+d.punti||0};
  for(const t of TAPPE)if(+d.fatte[t.id]>=-1)pul.fatte[t.id]=+d.fatte[t.id];
  for(const i in DOMANDE){const c=d.carte[i];if(c&&/^\d{4}-\d\d-\d\d$/.test(c.q))pul.carte[i]={b:Math.max(0,Math.min(5,+c.b||0)),q:c.q}}
  P=pul;salva();casa();scrollTo(0,0)}catch{$('#imp').textContent='Questo codice non è valido. Copialo di nuovo dall’altro dispositivo.'}}
};
document.addEventListener('click',e=>{
 if(e.target===sopra)return chiudi();
 const b=e.target.closest('[data-a],[data-t],[data-g],[data-z],[data-n]');if(!b)return;const d=b.dataset;
 if(d.a)AZ[d.a](b);else if(d.g)parola(d.g);else if(d.n)nota(d.n);else if(d.z)apri(`<button class="ingr" data-a="chiudi" aria-label="Chiudi la figura"><img data-f="${d.z}" alt=""></button>`);
 else if(d.t){const t=TAPPE.find(x=>x.id===d.t);avvia(t.t,passiDi(t),t.id)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sopra.innerHTML)return chiudi();
 if((e.key==='Enter'||e.key===' ')&&(e.target.dataset?.g||e.target.dataset?.n)){e.preventDefault();return e.target.click()}
 if(!G||sopra.innerHTML||/INPUT|TEXTAREA/.test(e.target.tagName))return;
 if(/^[1-9]$/.test(e.key)){const b=[...document.querySelectorAll('#passo .o,#esito [data-j]')][e.key-1];b&&!b.disabled&&b.click()}
 else if(e.key==='Enter'&&!e.target.closest('button,a,summary')){const b=document.querySelector('#esito .bott:not(:disabled)');if(b){e.preventDefault();b.click()}}});
casa();
if('serviceWorker'in navigator&&VIDEO_INTERNO&&/^http/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
