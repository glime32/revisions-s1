/* Où le prof s'est arrêté (sa note : « Même si jsuis pas allé a 1 cours me demandé où il c arrêté »).
   Après un cours de l'emploi du temps, une carte sous l'emploi du temps d'Aujourd'hui demande « J'y étais » ou « Pas venu », puis le
   chapitre, dans les deux cas. La réponse (réglage fin:<jour>:<début> = {c:rang du chapitre, f:fini, p:présent}) place l'avancement
   de la matière : APP.avancement(sid). On la change en touchant le cours dans l'emploi du temps. */
(function(){
"use strict";
const EXT=window.EXT;if(!EXT)return;
let A=null;
/* le plan de chaque prof (poly, diapos, feuilles), et ce qui est déjà sûr : [jour de la preuve, rang du chapitre, fini] */
const PLAN={
 lin:{t:["Repères","Les vecteurs de ℝⁿ","Systèmes linéaires","Sous-espaces vectoriels","Matrices","Applications linéaires","Orthogonalité et distances"],su:["2026-12-03",4,1]},
 geo:{t:["Axiomes du plan","Parallèles et Thalès","Parallélogrammes et vecteurs","Pythagore et trigonométrie","Autour du cercle","Le plan complexe","Transformations en complexes","Isométries du plan"],su:["2026-12-01",6,1]},
 algo:{t:["Généralités","Structures linéaires","Validité d'un algorithme","Complexité","Recherche dans un tableau","Algorithmes de tri"],su:["2026-12-03",3,1]},
 ana:{t:["Les réels","Les suites","Limites de fonctions","Continuité","Dérivabilité","Fonctions usuelles","Asymptotes","Convexité"],su:["2026-12-09",5,1]},
 calc:{t:["TD 1","TD 2","TD 3"],su:["2026-12-04",2,0]}
};
const fini=(c,n)=>c.day<A.today()||c.day===A.today()&&A.mm(c.end)<=n.getHours()*60+n.getMinutes();
/* le cours fait avancer le plan : le CM, ou le TD quand la matière n'a pas de CM */
const compte=c=>PLAN[c.sid]&&(/^CM/.test(c.detail)||c.sid==="calc");
const cle=c=>c.day+":"+c.start,rep=c=>(A.hub.fin||{})[cle(c)];
function passes(){const n=A.NOW();return Object.keys(A.CLASSES).filter(d=>d<=A.today()).sort().flatMap(d=>A.coursJour(d)).filter(c=>compte(c)&&fini(c,n));}
/* un seul cours par matière, le dernier passé : le prof n'est jamais revenu en arrière. Rien quand la dernière épreuve est passée. */
function aDemander(){const D={};passes().forEach(c=>{D[c.sid]=c;});
  return Object.values(D).filter(c=>!rep(c)&&c.day>PLAN[c.sid].su[0]&&A.examStart(A.SUBJ[c.sid])>A.NOW()).sort((a,b)=>a.day<b.day?1:a.day>b.day?-1:A.mm(b.start)-A.mm(a.start));}
/* { c, f, n, vus, pc, le } : chapitre atteint, fini ou non, nombre de chapitres, chapitres finis, pourcentage, jour de la preuve */
function avancement(sid){const P=PLAN[sid];if(!P)return null;let [le,c,f]=P.su;
  passes().filter(x=>x.sid===sid&&x.day>P.su[0]).forEach(x=>{const r=rep(x);if(r&&r.c!=null&&(r.c>c||r.c===c&&r.f)){le=x.day;c=r.c;f=r.f?1:0;}});
  const vus=c+(f?1:0);return {c,f:!!f,n:P.t.length,vus,pc:Math.round(vus/P.t.length*100),le};}

const absent=c=>["abs","dort","rev"].includes(c.skip);
const bouton=(k,v,t,on)=>`<button class="btn" type="button" data-av="${k}" data-v="${v}" aria-pressed="${!!on}">${t}</button>`;
/* la question, dans une carte ou dans la boîte d'un cours ; e : ce qui est choisi pour l'instant */
function question(c,e){const P=PLAN[c.sid];
  if(e.p==null)return `<div class="filters">${bouton("p",1,"J'y étais")}${bouton("p",0,"Pas venu")}</div>`;
  return `<p>${e.p?"Où le prof s'est-il arrêté ?":"Même si tu as raté ce cours : où le prof s'est-il arrêté ? Un camarade le sait peut-être."}</p>
  <div class="filters">${P.t.map((t,i)=>bouton("c",i,`${/^TD/.test(t)?"":i+1+". "}${t}`,e.c===i)).join("")}${bouton("c","","Je ne sais pas")}</div>
  ${e.c!=null?`<div class="filters">${bouton("f",1,"Fini",e.f===1)}${bouton("f",0,"Pas fini",e.f===0)}</div>`:""}`;}
/* garde la réponse, puis suite(texte) */
function lier(box,c,e,suite){
  const dessine=()=>{box.innerHTML=question(c,e);};dessine();
  const garde=()=>{if(e.dit){const s=e.p?"go":"abs";if((e.p?absent(c):!absent(c)))A.emit({k:"set",key:"skip:"+cle(c),v:s});}
    A.emit({k:"set",key:"fin:"+cle(c),v:{c:e.c,f:e.f||0,p:e.p}});
    const v=avancement(c.sid);suite(e.c==null?"Noté. Si tu l'apprends, touche ce cours dans l'emploi du temps.":`Noté. ${A.SUBJ[c.sid].name} : ${v.vus} sur ${v.n} finis, ${v.pc} % du cours.`);};
  box.addEventListener("click",x=>{const b=x.target.closest("[data-av]");if(!b)return;x.stopPropagation();const k=b.dataset.av,v=b.dataset.v;
    if(k==="p"){e.p=+v;e.dit=1;}else if(k==="c"){if(v===""){e.c=null;return garde();}e.c=+v;e.f=null;}else{e.f=+v;return garde();}
    dessine();});}
const depart=c=>{const r=rep(c);return r?{p:r.p,c:r.c,f:r.f}:{p:absent(c)?0:null,c:null,f:null};};

function carte(){const pg=document.querySelector("#main .page");if(!pg||(location.hash||"#/").replace(/^#\/?/,"")!==""||pg.querySelector(".av-carte"))return;
  const L=aDemander();if(!L.length)return;
  const edt=[...pg.querySelectorAll(".tiroir")].find(t=>/^Emploi du temps/.test((t.querySelector(".tiroir__title")||{}).textContent||""));if(!edt)return;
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
  setTimeout(()=>{try{document.addEventListener("click",boite);new MutationObserver(carte).observe(A.$("#main"),{childList:true});carte();}catch(x){console.error(x);}},0);
  return ext;};
})();
