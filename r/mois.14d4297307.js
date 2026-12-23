/* Mon mois (sa demande du 15/12, aspect choisi le 23/12) : ses révisions en carrés verts, comme sur GitHub, avec le temps de chaque jour
   calculé par activite.js et le sport en rond blanc. Rien d'autre que des durées : ni jours de suite, ni objectif.
   #/mois : les neuf dernières semaines ; #/mois/1 : les neuf d'avant. */
(function(){
"use strict";
const EXT=window.EXT;if(!EXT||!window.ACTIVITE)return;
const SEM=9;
let A=null,V={n:-1},choisi="";
const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const COURT=["Janv.","Févr.","Mars","Avr.","Mai","Juin","Juil.","Août","Sept.","Oct.","Nov.","Déc."];
const nomMois=j=>MOIS[+j.slice(5,7)-1],maj=s=>s.charAt(0).toUpperCase()+s.slice(1),jourN=j=>+j.slice(8)===1?"1er":String(+j.slice(8));
const duree=n=>n<60?n+" min":Math.floor(n/60)+" h"+(n%60?" "+String(n%60).padStart(2,"0"):"");
const lundi=j=>A.addDays(j,-((new Date(+j.slice(0,4),+j.slice(5,7)-1,+j.slice(8)).getDay()+6)%7));
const nomMat=s=>s==="mix"?"Mini-contrôles mélangés":A.SUBJ[s]?A.SUBJ[s].name:"Autres";

function releve(){const J=A.journal(),t0=A.today();if(V.n===J.length&&V.t0===t0)return V;
  const R=ACTIVITE.jours(J),D={};for(const j in R)D[j]=Object.assign({},R[j],{min:Math.round(R[j].min)});
  V={n:J.length,t0,D,debut:Object.keys(D).filter(j=>D[j].min||D[j].series).sort()[0]||t0};return V;}
const total=(R,m)=>{let s=0;for(const j in R.D)if(j.slice(0,7)===m&&j<=R.t0)s+=R.D[j].min;return s;};
/* les minutes par matière, arrondies pour que leur somme soit celle du jour */
function parts(d){const L=Object.entries(d.mat).map(([s,v])=>({s,n:Math.floor(v),r:v%1})).sort((x,y)=>y.r-x.r);
  let k=d.min-L.reduce((s,x)=>s+x.n,0);L.forEach(x=>{if(k>0){x.n++;k--;}});return L.filter(x=>x.n).sort((x,y)=>y.n-x.n);}

/* k fois neuf semaines en arrière, sans remonter avant la première semaine du journal */
function fenetre(R,k){const l0=lundi(R.debut),borne=l=>l<l0?l0:l;let de=borne(A.addDays(lundi(R.t0),-7*(SEM-1))),n=0;
  for(;n<k&&de>l0;n++)de=borne(A.addDays(de,-7*SEM));
  return {n,de,a:A.addDays(de,7*SEM-1),avant:de>l0};}
const niveau=n=>n<1?0:n<30?1:n<60?2:n<120?3:4;
function carres(R,F){let jours="",noms="",dernier=SEM;
  for(let c=SEM-1;c>=0;c--){const l=A.addDays(F.de,7*c),d=A.addDays(l,6),neuf=+d.slice(8)<=7;
    if(neuf||c===0&&dernier>1){noms+=`<span class="mo-m" style="grid-column:${c+2}">${COURT[+(neuf?d:l).slice(5,7)-1]}</span>`;dernier=c;}}
  for(let n=0;n<7*SEM;n++){const j=A.addDays(F.de,n),d=R.D[j]||{min:0,series:0},hors=j>R.t0||j<R.debut,dit=`${A.dayName(j)} : ${duree(d.min)}${d.series?", sport":""}`;
    jours+=`<button type="button" class="mo-j${hors?"":" n"+niveau(d.min)}" style="grid-area:${n%7+2}/${Math.floor(n/7)+2}" data-j="${j}" aria-pressed="${j===choisi}"${hors?" disabled":` title="${dit}"`} aria-label="${dit}">${d.series?"<s></s>":""}</button>`;}
  return `<div class="mo-g">${noms}${[..."LMMJVSD"].map((x,i)=>`<span aria-hidden="true" style="grid-area:${i+2}/1">${x}</span>`).join("")}${jours}</div>
   <p class="mo-leg"><span>0 min</span>${[0,1,2,3,4].map(k=>`<u class="n${k}"></u>`).join("")}<span>2 h ou plus</span><span class="mo-sp"><s></s>sport</span></p>`;}
function detail(R){const d=R.D[choisi]||{min:0,mat:{},series:0,cochees:0};
  return `<div class="mo-l"><b>${A.dayName(choisi,true)}</b><b>${duree(d.min)}</b></div>${parts(d).map(x=>`<div class="mo-l"><span>${nomMat(x.s)}</span><span>${duree(x.n)}</span></div>`).join("")}
   ${d.series?`<div class="mo-l"><span>Sport</span><span>${d.series} ${d.series>1?"séries":"série"}</span></div>`:""}${d.cochees?`<p class="muted">${d.cochees>1?d.cochees+" étapes cochées":"1 étape cochée"} à la main, sans chrono : pas dans le total.</p>`:""}`;}
function totaux(R,F){const L=[],m0=R.t0.slice(0,7);
  for(let j=F.de<R.debut?R.debut:F.de;j<=F.a&&j<=R.t0;j=A.addDays(j,1))if(!L.includes(j.slice(0,7)))L.push(j.slice(0,7));
  return `<div class="mo-tot">${L.map(m=>`<div class="mo-l"><span>${maj(nomMois(m))}${m===m0?", jusqu'au "+jourN(R.t0):""}</span><b>${duree(total(R,m))}</b></div>`).join("")}</div>`;}

function page(p){const R=releve(),F=fenetre(R,/^\d{1,3}$/.test(p&&p[0]||"")?+p[0]:0),de=nomMois(F.de),a=nomMois(F.a);
  if(!choisi||choisi<F.de||choisi>F.a||choisi>R.t0)choisi=F.a<R.t0?F.a:R.t0;
  const fleche=(k,t,nom,ok)=>ok?`<a href="#/mois${k?"/"+k:""}" aria-label="${nom}">${t}</a>`:`<span class="fin" aria-hidden="true">${t}</span>`;
  document.querySelector("#main").innerHTML=`<div class="page mo nf"><a class="back" href="#/">‹ Aujourd'hui</a><h1>Mes révisions</h1>
   <div class="mo-nav">${fleche(F.n+1,"‹","Les semaines d'avant",F.avant)}<b>${de===a?de:de+" à "+a}</b>${fleche(F.n-1,"›","Les semaines d'après",F.n>0)}</div>
   ${carres(R,F)}
   <section class="check mo-det" aria-live="polite">${detail(R)}</section>
   ${totaux(R,F)}
   <p class="muted mo-pied">Compté par les chronos du site depuis le ${jourN(R.debut)} ${nomMois(R.debut)}. Le travail fait ailleurs n'y est pas.</p></div>`;
  document.querySelector(".mo-g").addEventListener("click",e=>{const b=e.target.closest("[data-j]");if(!b||b.disabled)return;choisi=b.dataset.j;
    document.querySelectorAll(".mo-j").forEach(x=>x.setAttribute("aria-pressed",x===b));document.querySelector(".mo-det").innerHTML=detail(R);});}

const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;ext.routes=ext.routes||{};ext.routes.mois=page;return ext;};
window.MOIS={texte(){const R=releve();return duree(total(R,R.t0.slice(0,7)));}};
})();
