/* « Mes vidéos, dans l'ordre » (sa demande du 30/12) : #/mes-videos, les vidéos de ~/Vidéos/Cours jour par jour jusqu'à chaque examen, à cocher.
   Les vidéos ne sont pas en ligne : la page donne seulement leur nom, leur durée et l'exercice qui suit. La liste est dans mes-videos-liste.js.
   Une case cochée va dans le journal synchronisé ({k:"mv", x:nom, v}) ; elle ne compte aucune minute. */
(function(){
"use strict";
const EXT=window.EXT;if(!EXT)return;
const L=(window.MES_VIDEOS_LISTE||"").split("\n").map(x=>x.trim()).filter(Boolean).map(x=>{const[j,s,t,d,ex]=x.split("|").map(y=>y.trim());
  return {j:j==="plus"?"":j,s,t,min:+d||0,ex:ex||""};}).filter(v=>v.t);
let A=null,OUV={};

function vues(){const R={};A.journal().filter(e=>e.k==="mv").sort((x,y)=>x.t-y.t).forEach(e=>{if(e.v)R[e.x]=1;else delete R[e.x];});return R;}
const avenir=v=>!!A.SUBJ[v.s]&&A.examStart(A.SUBJ[v.s])>A.NOW();
const suivante=()=>{const R=vues();return L.filter(v=>v.j&&avenir(v)&&!R[v.t]).sort((x,y)=>x.j<y.j?-1:x.j>y.j?1:0)[0];};
const heure=h=>{const[a,b]=h.split(":");return +a+" h"+(b==="00"?"":" "+b);};

function ligne(v,R){const f=!!R[v.t];
  return `<li class="task s-${v.s}${f?" done":""}"><button type="button" class="tick" data-mv="${L.indexOf(v)}" aria-pressed="${f}" title="Cocher" aria-label="J'ai vu ${v.t}">${f?"✓":""}</button><div><div class="tt">${v.t}</div><div class="meta">${v.min?v.min+" min":"bientôt"}${v.ex?" · puis l'exercice : "+v.ex:""}</div></div></li>`;}
const liste=(V,R)=>`<ul class="mv-l">${V.map(v=>ligne(v,R)).join("")}</ul>`;

function page(){const R=vues(),t0=A.today(),dem=A.addDays(t0,1),V=L.filter(avenir),
    retard=V.filter(v=>v.j&&v.j<t0&&!R[v.t]),passees=L.filter(v=>R[v.t]&&(v.j?v.j<t0:!avenir(v))),
    ex={};A.SIDS.forEach(s=>{const S=A.SUBJ[s],e=A.exam(S);if(e&&e.day>=t0&&A.examStart(S)>A.NOW()&&L.some(v=>v.s===s))(ex[e.day]=ex[e.day]||[]).push({s,e});});
  /* « en plus » : le jour de la dernière vidéo prévue dans la matière, donc avant l'examen */
  const pj={};V.forEach(v=>{if(!pj[v.s])pj[v.s]=t0;if(v.j>pj[v.s])pj[v.s]=v.j;});
  const jours=[...new Set(V.filter(v=>v.j>=t0).map(v=>v.j).concat(Object.keys(ex),Object.values(pj)))].sort();
  const nom=j=>j===t0?"Aujourd'hui":j===dem?"Demain":A.dayName(j,true);
  const plus=s=>{const P=V.filter(v=>v.s===s&&!v.j);if(!P.length)return"";
    return `<details class="day s-${s}" data-plus="${s}"${OUV[s]?" open":""}><summary><b>${A.SUBJ[s].name}, en plus</b><span>si tu as le temps · ${P.filter(v=>R[v.t]).length} sur ${P.length}</span></summary><div class="mv-p">${liste(P,R)}</div></details>`;};
  A.$("#main").innerHTML=`<style>.mv .mv-l{list-style:none;margin:0;padding:0;display:grid;gap:10px}.mv-l .task{grid-template-columns:30px minmax(0,1fr)}.mv h2{margin:0}.mv section{display:grid;gap:10px}.mv-p{padding:0 14px 14px}</style>
   <div class="page mv nf"><a class="back" href="#/">‹ Aujourd'hui</a><div class="title-row"><h1>Mes vidéos, dans l'ordre</h1></div>
   <p class="muted">Sur l'ordinateur portable, dans Vidéos › Cours, sous le même nom. Regarde la vidéo, fais l'exercice, coche.</p>
   ${retard.length?`<section><h2>Pas encore vues</h2>${liste(retard,R)}</section>`:""}
   ${jours.map(j=>{const D=V.filter(v=>v.j===j),E=(ex[j]||[]).sort((x,y)=>x.e.start<y.e.start?-1:1),
       groupe=S=>{const G=D.filter(v=>S(v.s));return (G.length?liste(G,R):"")+A.SIDS.filter(s=>S(s)&&pj[s]===j).map(plus).join("");};
     /* le jour d'un examen : ses vidéos, puis l'examen, puis le reste */
     return `<section><h2>${nom(j)}</h2>${E.map(({s,e})=>groupe(x=>x===s)+`<p class="prekick">${e.label} · ${A.SUBJ[s].name}, ${heure(e.start)}</p>`).join("")}${groupe(x=>!E.some(y=>y.s===x))}</section>`;}).join("")||"<p>Tous les examens sont passés.</p>"}
   ${passees.length?`<details class="day" data-plus="vues"${OUV.vues?" open":""}><summary><b>Déjà vues</b><span>${passees.length}</span></summary><div class="mv-p">${liste(passees,R)}</div></details>`:""}</div>`;
  const m=A.$("#main");
  m.querySelectorAll("[data-mv]").forEach(b=>b.addEventListener("click",()=>{const v=L[+b.dataset.mv],k=b.dataset.mv;A.emit({k:"mv",s:v.s,x:v.t,v:R[v.t]?0:1});page();const n=m.querySelector(`[data-mv="${k}"]`);if(n)n.focus({preventScroll:true});}));
  m.querySelectorAll("[data-plus]").forEach(d=>d.addEventListener("toggle",()=>{OUV[d.dataset.plus]=d.open;}));}

const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;ext.routes=ext.routes||{};ext.routes["mes-videos"]=page;return ext;};
window.MES_VIDEOS={L,lien(){const v=A&&suivante();return v?`<a class="nf" href="#/mes-videos">Mes vidéos, dans l'ordre : ${v.t}</a>`:"";}};
})();
