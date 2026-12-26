/* « Mes chapitres » (idée V2 du 24/12) : une carte par chapitre de la prochaine épreuve, solide, fragile ou jamais vu, d'après ses réponses.
   Allumé par défaut depuis le 26/12, son choix ALL2a (réglage chapitres, dans le journal, donc sur tous ses appareils) : s'il l'éteint, seule la page
   #/chapitres existe, avec le bouton. Rien ici ne change le planning. */
(function(){
"use strict";
const EXT=window.EXT;if(!EXT)return;
let A=null,OUV={};
/* au site, mais sans doute pas à l'épreuve cette année : pas de carte */
const HORS={lin:["poly","polyrac"]};
const ETATS=[["f","fragile"],["n","jamais vu"],["s","solide"]];
/* tous les chapitres que l'épreuve couvre, ceux des contrôles d'avant compris */
function chapitres(sid){const S=A.SUBJ[sid],e=A.exam(S),cov=e.covers||[e.id],ex0=A.examsOf(S)[0].id;
  return (S.themes||[]).filter(T=>cov.includes(T.ex||ex0)&&!(HORS[sid]||[]).includes(T.id));}
/* les 8 derniers exercices de l'entraînement et le dernier essai de chaque notion des parcours, rangés par chapitre */
function preuves(){const R={},de=(s,g)=>{const d=GEN.par[g],k=d&&d.sid===s&&s+"/"+d.th;return k?R[k]||(R[k]={tr:[],pa:{}}):null;};
  A.journal().forEach(e=>{
    if(e.k==="tr"&&(e.r===0||e.r===1)){const x=de(e.s,e.g);if(x)x.tr=x.tr.concat(e.r).slice(-8);}
    else if(e.k==="cch"){const X=((window.EXPRESS||{})[e.s]||{})[e.ep],n=X&&X.notions.find(m=>m.id===e.n),x=n&&n.exo&&de(e.s,n.exo.g);if(x)x.pa[e.ep+e.n]=e.ok?1:0;}});
  return R;}
/* solide : au moins 3 réponses justes sur 4, avec assez de réponses (une notion de parcours en vaut 3). d.n perd la moitié tous les
   3 jours quand une réponse arrive : 2 veut dire trois bonnes réponses étalées sur quelques jours. */
function etat(sid,T,P){const st=A.ST[sid],d=st.diag[T.id]||{},x=P[sid+"/"+T.id]||{tr:[],pa:{}},pa=Object.values(x.pa),som=L=>L.reduce((a,b)=>a+b,0);
  const n=(d.n||0)+x.tr.length+3*pa.length,ok=(d.ok||0)+som(x.tr)+3*som(pa),lec=(T.les||[]).filter(l=>(st.les[l]||{}).n).length;
  return {e:n?n>=2&&ok/n>=0.75?"s":"f":lec?"f":"n",pc:n?Math.round(ok/n*100):null,lec,peu:n>0&&n<2};}
const dit=(x,T)=>x.pc!=null?x.peu&&x.pc>=75?`${x.pc} % juste, trop peu de réponses`:`${x.pc} % juste`:x.lec?"leçon vue, aucune réponse":(T.les||[]).length?"rien fait pour l'instant":"aucune réponse";
const lien=(sid,T,e)=>e==="s"||!(T.les||[]).length?`#/${sid}/niveau`:`#/lecon/${sid}/${T.les[0]}`;
function matiere(sid,P,ouvert){const S=A.SUBJ[sid],e=A.exam(S),L=chapitres(sid).map(T=>({T,x:etat(sid,T,P)})),nb=k=>L.filter(c=>c.x.e===k).length;
  L.sort((a,b)=>ETATS.findIndex(t=>t[0]===a.x.e)-ETATS.findIndex(t=>t[0]===b.x.e)||b.T.pts-a.T.pts);
  return `<details class="day s-${sid}" data-ch="${sid}"${ouvert?" open":""}><summary><b>${S.name}</b><span>${e.label||"CC"} ${A.dayName(e.day,false,true)} · ${nb("s")} ${nb("s")>1?"solides":"solide"} sur ${L.length}</span></summary>
   <ul class="ch-l">${L.map(({T,x})=>`<li><a class="ch-c ch-${x.e}" href="${lien(sid,T,x.e)}"><span class="ch-e">${ETATS.find(t=>t[0]===x.e)[1]}</span><b>${T.t}</b><span class="muted">${dit(x,T)}</span></a></li>`).join("")}</ul></details>`;}
function page(p){const on=!!A.hub.chapitres,n=A.NOW(),av=A.SIDS.filter(s=>A.examStart(A.SUBJ[s])>n&&chapitres(s).length).sort((a,b)=>A.examStart(A.SUBJ[a])-A.examStart(A.SUBJ[b])),P=on?preuves():null,choix=av.includes(p[0])?p[0]:av[0];
  A.$("#main").innerHTML=`<div class="page"><div class="title-row"><h1>Mes chapitres</h1></div>
   <p class="muted">${on?"Solide : au moins 3 réponses justes sur 4. Fragile : moins, ou pas encore testé. Touche une carte pour ouvrir sa leçon.":"Une carte par chapitre de tes prochaines épreuves : solide, fragile ou jamais vu, d'après tes réponses. C'est éteint : le site reste comme avant."}</p>
   ${on?av.length?av.map(s=>matiere(s,P,OUV[s]!=null?OUV[s]:s===choix)).join(""):`<p>Aucune épreuve à venir.</p>`:""}
   <div class="acts"><button class="btn${on?"":" pri"}" type="button" id="ch-on">${on?"Éteindre « Mes chapitres »":"Allumer « Mes chapitres »"}</button></div></div>`;
  A.$("#ch-on").addEventListener("click",()=>{A.emit({k:"set",key:"chapitres",v:on?0:1});page(p);});
  A.$("#main").querySelectorAll("[data-ch]").forEach(d=>d.addEventListener("toggle",()=>{OUV[d.dataset.ch]=d.open;}));}
const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;ext.routes=ext.routes||{};ext.routes.chapitres=page;
  A.chapitres=sid=>{const P=preuves();return chapitres(sid).map(T=>Object.assign({id:T.id},etat(sid,T,P)));};return ext;};
})();
