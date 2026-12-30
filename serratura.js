'use strict';
// Apre i contenuti cifrati (AES-256-GCM). La chiave resta solo su questo dispositivo.
{
const app=document.querySelector('#app'),POSTO='scavo-chiave';
const chiaveDa=async t=>crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',new TextEncoder().encode('scavo:'+t.toUpperCase().replace(/[^A-Z0-9]/g,''))),'AES-GCM',false,['decrypt']);
const prendi=async n=>{const r=await fetch('f/'+n);if(!r.ok)throw new Error('rete');return new Uint8Array(await r.arrayBuffer())};
const apri=(k,b)=>crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},k,b.subarray(12));
const entra=async t=>{
 const b=await prendi(window.DATI).catch(()=>{throw new Error('rete')}),k=await chiaveDa(t);
 let d;try{d=await apri(k,b)}catch{throw new Error('chiave')}
 try{localStorage.setItem(POSTO,t)}catch{}
 window.APRI_FIGURA=async n=>URL.createObjectURL(new Blob([await apri(k,await prendi(window.FIGURE[n]))],{type:'image/webp'}));
 const sgonfia=x=>new Response(new Blob([x]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 window.APRI_CAPITOLO=async n=>sgonfia(await apri(k,await prendi(window.CAPITOLI[n])));
 const s=document.createElement('script');s.textContent=await sgonfia(d);document.body.append(s);
 const a=document.createElement('script');a.src='app.js?v=d457a3f1fc';document.body.append(a)};
const chiedi=m=>{app.innerHTML=`<form class="dentro" style="padding-block:18vh 40px;max-width:460px"><h1 style="font-size:40px">Dinosauria</h1><p style="margin:10px 0 4px">Contenuti privati. Incolla la chiave: su questo dispositivo te la chiedo una volta sola.</p><p class="nota">Hai già Dinosauria aperta sul computer? Vai in «Tu» e inquadra il codice con il telefono: si sblocca da solo.</p><input class="cerca" id="chiave" aria-label="Chiave" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-…"><button class="bott">Apri</button><p id="err" role="alert" style="margin-top:12px;font-weight:600"></p></form>`;
 const e=app.querySelector('#err');e.textContent=m||'';
 app.querySelector('form').onsubmit=async ev=>{ev.preventDefault();e.textContent='Apro…';try{await entra(app.querySelector('#chiave').value)}catch(x){e.textContent=dire(x)}}};
const dire=x=>x.message==='rete'?'Non riesco a scaricare i contenuti. Controlla la connessione e riprova.':'La chiave non è giusta. Ricopiala dal file, tutta intera.';
let t=null;const h=location.hash.match(/^#k=([A-Za-z0-9-]+)$/);if(h){t=h[1];history.replaceState(null,'',location.pathname+location.search)}
if(!t)try{t=localStorage.getItem(POSTO)}catch{}
if(t)entra(t).catch(x=>chiedi(dire(x)));else chiedi();
}
