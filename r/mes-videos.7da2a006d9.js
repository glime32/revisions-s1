/* « Mes vidéos, dans l'ordre » (sa demande du 30/12) : #/mes-videos, les vidéos de ~/Vidéos/Cours jour par jour jusqu'à chaque examen, à cocher.
   Les vidéos ne sont pas en ligne : la page donne seulement leur nom, leur durée et l'exercice qui suit. La liste est dans mes-videos-liste.js.
   Une case cochée va dans le journal synchronisé ({k:"mv", x:nom, v}) ; elle ne compte aucune minute. */
(function(){
"use strict";
const EXT=window.EXT;if(!EXT)return;
const L=(window.MES_VIDEOS_LISTE||"").split("\n").map(x=>x.trim()).filter(Boolean).map(x=>{const[j,s,t,d,ex]=x.split("|").map(y=>y.trim());
  return {j:j==="plus"?"":j,s,t,min:+d||0,ex:ex||""};}).filter(v=>v.t);
let A=null;

function vues(){const R={};A.journal().filter(e=>e.k==="mv").sort((x,y)=>x.t-y.t).forEach(e=>{if(e.v)R[e.x]=1;else delete R[e.x];});return R;}
const avenir=v=>!!A.SUBJ[v.s]&&A.examStart(A.SUBJ[v.s])>A.NOW();
const MATHS=["lin","ana","calc","geo"];
/* les matières par examen, le plus proche d'abord ; dans une matière, les vidéos prévues par jour, puis « en plus » */
const matieres=V=>[...new Set(V.map(v=>v.s))].sort((x,y)=>A.examStart(A.SUBJ[x])-A.examStart(A.SUBJ[y]));
const parJour=V=>V.slice().sort((x,y)=>(x.j||"z")<(y.j||"z")?-1:(x.j||"z")>(y.j||"z")?1:0);
const ordre=V=>matieres(V).flatMap(s=>parJour(V.filter(v=>v.s===s)));
/* celle à regarder maintenant : la première pas vue qui est prête, sinon la première pas vue ; les maths d'abord */
const suivante=()=>{const R=vues(),V=ordre(L.filter(v=>avenir(v)&&!R[v.t])),M=V.filter(v=>MATHS.includes(v.s));return M.find(v=>v.min)||M[0]||V.find(v=>v.min)||V[0];};
const heure=h=>{const[a,b]=h.split(":");return +a+" h"+(b==="00"?"":" "+b);};

function ligne(v,R){const f=!!R[v.t],t0=A.today(),j=!v.j?"en plus":v.j<t0?"en retard":v.j===t0?"aujourd'hui":v.j===A.addDays(t0,1)?"demain":A.dayName(v.j,false,true);
  const q=v.s!=="ana"?j:v.j==="2027-01-04"&&t0<=v.j?j+", après 15 h":v.j==="2027-01-05"&&t0<=v.j?j+", au matin":j;
  return `<li class="task s-${v.s}${f?" done":""}"><button type="button" class="tick" data-mv="${L.indexOf(v)}" aria-pressed="${f}" title="Cocher" aria-label="J'ai vu ${v.t}">${f?"✓":""}</button><div><div class="tt">${v.t}</div><div class="meta"><b>${v.min?v.min+" min":"bientôt"}</b> · ${q}${v.ex?"<br>Puis l'exercice : "+v.ex:""}</div></div></li>`;}
const liste=(V,R)=>`<ul class="mv-l">${V.map(v=>ligne(v,R)).join("")}</ul>`;

function page(){const R=vues(),V=L.filter(avenir),N=suivante();
  const bloc=s=>{const e=A.exam(A.SUBJ[s]);return `<section class="s-${s}"><h2>${A.SUBJ[s].name}</h2><p class="prekick">${e.label} · ${A.dayName(e.day,true)}, ${heure(e.start)}</p>${s==="lin"&&A.today()<="2027-01-03"?"<p><b>Dimanche 3 :</b> le sujet d'Algèbre de janvier 2024 en conditions, 2 h, sans les exercices 1 et 2 ni le noyau, puis sa correction.</p>":""}${s==="ana"&&A.today()<="2027-01-05"?"<p>Chaque vidéo a des exercices à faire en pause, 15 à 25 min. <b>Dimanche :</b> la vidéo A seule, ses exercices lundi.</p>":""}${liste(parJour(V.filter(v=>v.s===s)),R)}</section>`;};
  const M=matieres(V),maths=M.filter(s=>MATHS.includes(s)),autres=M.filter(s=>!MATHS.includes(s));
  A.$("#main").innerHTML=`<style>.mv .mv-l{list-style:none;margin:0;padding:0;display:grid;gap:10px}.mv-l .task{grid-template-columns:30px minmax(0,1fr)}.mv h2{margin:0}.mv section{display:grid;gap:10px}.mv-now .task{border-width:3px;border-color:var(--encre)}.mv-now .tt{font-size:1.15rem}</style>
   <div class="page mv nf"><a class="back" href="#/">‹ Aujourd'hui</a><div class="title-row"><h1>Mes vidéos, dans l'ordre</h1></div>
   <p class="muted">Sur l'ordinateur portable, dans Vidéos › Cours, sous le même nom. Regarde, fais l'exercice, coche.</p>
   ${N?`<section class="mv-now"><h2>${N.min?"À regarder maintenant":"La prochaine"}</h2>${liste([N],R).replaceAll("data-mv=","data-mvn=")}</section>`:""}
   ${maths.map(bloc).join("")||""}${autres.length?`<h2>Les autres matières</h2>${autres.map(bloc).join("")}`:""}${V.length?"":"<p>Tous les examens sont passés.</p>"}</div>`;
  const m=A.$("#main");
  m.querySelectorAll("[data-mv],[data-mvn]").forEach(b=>b.addEventListener("click",()=>{const n=b.dataset.mvn,k=n??b.dataset.mv,v=L[+k];A.emit({k:"mv",s:v.s,x:v.t,v:R[v.t]?0:1});page();const c=m.querySelector(`[data-mv="${k}"]`);if(c&&n==null)c.focus({preventScroll:true});}));}

const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;ext.routes=ext.routes||{};ext.routes["mes-videos"]=page;return ext;};
window.MES_VIDEOS={L,lien(){const v=A&&suivante();return v?`<a class="nf" href="#/mes-videos">Mes vidéos, dans l'ordre : ${v.t}</a>`:"";}};
})();
