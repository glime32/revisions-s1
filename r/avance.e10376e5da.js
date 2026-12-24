/* Où le prof s'est arrêté (sa note : « Même si jsuis pas allé a 1 cours me demandé où il c arrêté »).
   Après un cours de l'emploi du temps, une carte sous l'emploi du temps d'Aujourd'hui demande « J'y étais » ou « Pas venu », puis le
   chapitre, dans les deux cas. La réponse (réglage fin:<jour>:<début> = {c:rang du chapitre, f:fini, p:présent}) place l'avancement
   de la matière : APP.avancement(sid). On la change en touchant le cours dans l'emploi du temps.
   Sous l'emploi du temps aussi, « Le cours du semestre » (sa réponse PC1a) : une ligne par matière, un morceau de barre par chapitre. */
(function(){
"use strict";
const EXT=window.EXT;if(!EXT)return;
let A=null;
/* le plan de chaque prof (poly, diapos, feuilles), et ce qui est déjà sûr : [jour de la preuve, rang du chapitre, fini].
   vu : un caractère par chapitre, quand la preuve ne couvre pas tout ce qui précède (d : à confirmer) ; n : compté en exercices de TD */
const PLAN={
 lin:{t:["Repères","Les vecteurs de ℝⁿ","Systèmes linéaires","Sous-espaces vectoriels","Matrices","Applications linéaires","Orthogonalité et distances"],su:["2026-12-03",4,1]},
 geo:{t:["Axiomes du plan","Parallèles et Thalès","Parallélogrammes et vecteurs","Pythagore et trigonométrie","Autour du cercle","Le plan complexe","Transformations en complexes","Isométries du plan"],su:["2026-12-01",6,1],vu:"vvvvdvv"},
 algo:{t:["Généralités","Structures linéaires","Validité d'un algorithme","Complexité","Recherche dans un tableau","Algorithmes de tri"],su:["2026-12-03",3,1]},
 ana:{t:["Les réels","Les suites","Limites de fonctions","Continuité","Dérivabilité","Fonctions usuelles","Asymptotes","Convexité"],su:["2026-12-09",5,1]},
 calc:{t:["TD 1","TD 2","TD 3"],su:["2026-12-04",2,0],n:22,vu:"v".repeat(14)+"d".repeat(8)}
};
/* les cours finis : le nombre de chapitres ou de séances du plan */
const FINIS={aut:4,pf:8,usi:4,rai:4};
const LIGNES=[["calc","Calculus"],["lin","Algèbre"],["aut","Automates"],["ana","Analyse"],["algo","Algo"],["geo","Géométrie"],["pf","Prog. fonct."],["usi","USI"],["rai","Raisonnement"]];
const fini=(c,n)=>c.day<A.today()||c.day===A.today()&&A.mm(c.end)<=n.getHours()*60+n.getMinutes();
/* le cours fait avancer le plan : le CM, ou le TD quand la matière n'a pas de CM */
const compte=c=>PLAN[c.sid]&&(/^CM/.test(c.detail)||c.sid==="calc");
/* « Arrêté où ? » écrit dans la notification du téléphone (« 7.3 », « fini le chapitre 7 ») : le chapitre, s'il se lit sans deviner */
function lu(sid,ou){const P=PLAN[sid],m=(sid==="calc"?/(?:feuille|td)\s*(\d{1,2})/i:/^\s*(\d{1,2})(?:[.,]\d+)+(?!\d)|^\s*(\d{1,2})\s*$|\bch(?:a\S*p\S*)?\.?\s*(\d{1,2})/i).exec(ou),n=m&&+(m[1]||m[2]||m[3]);
  return P&&n>=1&&n<=P.t.length?{c:n-1,f:/\bfini\b/i.test(ou)&&!/\bpas\b/i.test(ou)?1:0}:null;}
const cle=c=>c.day+":"+c.start,rep=c=>{const r=(A.hub.fin||{})[cle(c)];return r&&r.ou&&r.c==null?Object.assign({},r,lu(c.sid,r.ou)):r;};
function passes(){const n=A.NOW();return Object.keys(A.CLASSES).filter(d=>d<=A.today()).sort().flatMap(d=>A.coursJour(d)).filter(c=>compte(c)&&fini(c,n));}
/* un seul cours par matière, le dernier passé : le prof n'est jamais revenu en arrière. Rien quand la dernière épreuve est passée. */
function aDemander(){const D={};passes().forEach(c=>{D[c.sid]=c;});
  return Object.values(D).filter(c=>!rep(c)&&c.day>PLAN[c.sid].su[0]&&A.examStart(A.SUBJ[c.sid])>A.NOW()).sort((a,b)=>a.day<b.day?1:a.day>b.day?-1:A.mm(b.start)-A.mm(a.start));}
/* { c, f, e, n, vus, pc, le } : chapitre atteint, fini ou non, état de chaque chapitre (v : vu, d : à confirmer, n : pas vu), nombre de
   chapitres, chapitres finis, pourcentage, jour de la preuve */
function avancement(sid){const P=PLAN[sid];if(!P)return null;let [le,c,f]=P.su;const n=P.n||P.t.length,L=passes().filter(x=>x.sid===sid&&x.day>le);
  L.forEach(x=>{const r=rep(x);if(r&&r.c!=null&&(r.c>c||r.c===c&&r.f)){le=x.day;c=r.c;f=r.f?1:0;}});
  const finis=c+(f?1:0),der=L[L.length-1],doute=der&&der.day>le&&!(rep(der)&&rep(der).c!=null);
  const e=(le===P.su[0]&&P.vu||"v".repeat(finis===P.t.length?n:finis)).padEnd(n,doute?"d":"n"),vus=e.split("v").length-1;
  return {c,f:!!f,e,n,vus,pc:Math.round(vus/n*100),le};}
/* au-delà de 12 morceaux, un seul par état */
const barre=e=>(e.length>12?["v","d","n"].map(x=>[x,e.split(x).length-1]).filter(x=>x[1]):[...e].map(x=>[x,1])).map(([x,k])=>`<i class="${x}" style="flex:${k}"></i>`).join("");
function semestre(){const pg=document.querySelector("#main .page"),vers=pg&&(pg.querySelector(".xp-vers")||pg.querySelector(".av-carte")||edtDe(pg));if(!vers||!accueil())return;
  let el=pg.querySelector(".av-sem");if(!el){el=document.createElement("section");el.className="tiroir av-sem";vers.insertAdjacentElement("afterend",el);}
  el.innerHTML=`<h2 class="tiroir__title">Le cours du semestre</h2><div class="av-lignes">${LIGNES.map(([sid,nom])=>{const e=FINIS[sid]?"v".repeat(FINIS[sid]):avancement(sid).e;
    return `<a class="s-${sid}" href="#/${sid}"><b>${nom}</b><span class="av-barre" aria-hidden="true">${barre(e)}</span><span class="av-pc">${Math.round((e.split("v").length-1)/e.length*100)} %</span></a>`;}).join("")}</div>
   <p class="av-leg"><i class="v"></i>vu en cours <i class="d"></i>à confirmer <i class="n"></i>pas encore vu</p>`;}

const absent=c=>["abs","dort","rev"].includes(c.skip);
const bouton=(k,v,t,on)=>`<button class="btn" type="button" data-av="${k}" data-v="${v}" aria-pressed="${!!on}">${t}</button>`;
/* la question, dans une carte ou dans la boîte d'un cours ; e : ce qui est choisi pour l'instant */
function question(c,e){const P=PLAN[c.sid];
  if(e.p==null)return `<div class="filters">${bouton("p",1,"J'y étais")}${bouton("p",0,"Pas venu")}</div>`;
  return `<p>${e.p?"Où le prof s'est-il arrêté ?":"Même si tu as raté ce cours : où le prof s'est-il arrêté ? Un camarade le sait peut-être."}</p>
  ${e.ou?`<p class="muted">Ta réponse sur le téléphone : « ${String(e.ou).replace(/[&<>]/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[x])} »</p>`:""}
  <div class="filters">${P.t.map((t,i)=>bouton("c",i,`${/^TD/.test(t)?"":i+1+". "}${t}`,e.c===i)).join("")}${bouton("c","","Je ne sais pas")}</div>
  ${e.c!=null?`<div class="filters">${bouton("f",1,"Fini",e.f===1)}${bouton("f",0,"Pas fini",e.f===0)}</div>`:""}`;}
/* garde la réponse, puis suite(texte) */
function lier(box,c,e,suite){
  const dessine=()=>{box.innerHTML=question(c,e);};dessine();
  const garde=()=>{if(e.dit){const s=e.p?"go":"abs";if((e.p?absent(c):!absent(c)))A.emit({k:"set",key:"skip:"+cle(c),v:s});}
    A.emit({k:"set",key:"fin:"+cle(c),v:{c:e.c,f:e.f||0,p:e.p}});
    const v=avancement(c.sid);semestre();suite(e.c==null?"Noté. Si tu l'apprends, touche ce cours dans l'emploi du temps.":`Noté. ${A.SUBJ[c.sid].name} : ${v.vus} sur ${v.n} finis, ${v.pc} % du cours.`);};
  box.addEventListener("click",x=>{const b=x.target.closest("[data-av]");if(!b)return;x.stopPropagation();const k=b.dataset.av,v=b.dataset.v;
    if(k==="p"){e.p=+v;e.dit=1;}else if(k==="c"){if(v===""){e.c=null;return garde();}e.c=+v;e.f=null;}else{e.f=+v;return garde();}
    dessine();});}
const depart=c=>{const r=rep(c);return r?{p:r.p,c:r.c,f:r.f,ou:r.ou}:{p:absent(c)?0:null,c:null,f:null};};

const accueil=()=>(location.hash||"#/").replace(/^#\/?/,"")==="";
const edtDe=pg=>[...pg.querySelectorAll(".tiroir")].find(t=>/^Emploi du temps/.test((t.querySelector(".tiroir__title")||{}).textContent||""));
function carte(){const pg=document.querySelector("#main .page");if(!pg||!accueil()||pg.querySelector(".av-carte"))return;
  const L=aDemander(),edt=edtDe(pg);if(!L.length||!edt)return;
  const el=document.createElement("section");el.className="el-recap av-carte";edt.insertAdjacentElement("afterend",el);
  const pose=dit=>{const c=aDemander()[0];
    if(!c){el.innerHTML=`<p>${dit}</p>`;return;}
    el.innerHTML=`${dit?`<p class="muted">${dit}</p>`:""}<p class="prekick">${A.SUBJ[c.sid].name} · cours ${c.day===A.today()?"d'aujourd'hui":"du "+A.dayName(c.day,true)}</p><div class="av-q" style="display:grid;gap:8px"></div>`;
    lier(el.querySelector(".av-q"),c,depart(c),pose);};
  pose("");}
/* toucher un cours passé dans l'emploi du temps : la même question, sous les choix qui existent déjà */
function boite(e){const el=e.target.closest&&e.target.closest("[data-cl]");if(!el)return;const[d,h]=el.dataset.cl.split("|");
  setTimeout(()=>{const c=A.coursJour(d).find(x=>x.start===h),b=[...document.querySelectorAll("[data-k]")].find(x=>x.dataset.k===d+":"+h&&!x.hidden);
    if(!c||!b||!compte(c)||!fini(c,A.NOW())||b.querySelector(".av-q"))return;
    const z=document.createElement("div");z.className="av-q";z.style.cssText="display:grid;gap:8px;margin-top:10px";b.appendChild(z);
    const e0=depart(c);if(e0.p==null)e0.p=1;lier(z,c,e0,t=>{z.innerHTML=`<p>${t}</p>`;});},0);}

const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;A.avancement=avancement;A.coursADemander=aDemander;
  setTimeout(()=>{try{document.addEventListener("click",boite);const pose=()=>{carte();semestre();};new MutationObserver(pose).observe(A.$("#main"),{childList:true});pose();}catch(x){console.error(x);}},0);
  return ext;};
})();
