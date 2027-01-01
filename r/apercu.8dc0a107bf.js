/* « ?apercu » : l'emploi du temps seul, en lecture seule, pour le troisième écran du Nouvel onglet (1/01). Mêmes données que le
   site, mais rien n'est écrit ni envoyé : un onglet neuf ne doit ni toucher à la progression ni compter comme du travail. */
if(/[?&]apercu\b/.test(location.search)){
  Storage.prototype.setItem=Storage.prototype.removeItem=Storage.prototype.clear=()=>{};
  window.fetch=()=>new Promise(()=>{});
  navigator.sendBeacon=()=>true;
  document.documentElement.classList.add("apercu");
  const css=document.createElement("style");
  css.textContent=".apercu .topwrap,.apercu .tabbar,.apercu #edtnav,.apercu .edt-legend,.apercu #main .lead,.apercu #main .muted{display:none!important}.apercu body{overflow:hidden}";
  document.head.append(css);
  addEventListener("load",()=>{
    const main=document.getElementById("main");
    /* toute la semaine tient dans l'écran, sans défiler */
    const tenir=()=>{main.style.zoom=1;main.style.zoom=Math.min(1,innerHeight/main.getBoundingClientRect().height);};
    setTimeout(tenir,50);setTimeout(tenir,600);addEventListener("resize",tenir);
  });
}
