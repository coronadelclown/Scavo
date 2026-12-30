// L'invito a installare arriva prima che i contenuti siano aperti: lo teniamo da parte
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.INSTALLA=e});
// true = i video si guardano dentro l'app; false = si aprono su YouTube
const VIDEO_INTERNO=true;
