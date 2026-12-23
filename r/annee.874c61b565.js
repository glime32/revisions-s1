/* Mon année (sa note Keep du 9/12, choix CN1a CN2a CN3a CN4a) : ses notes des deux semestres, épreuve par épreuve, avec les modalités
   2026-2027 de la double licence (documents/mcc-2026-2027-double-L1-maths-info.pdf). Les blocs maths et informatique sont « compensables »
   sur l'année : il faut 10 de moyenne dans chacun. Ce qu'il tape ici (notes d'essai, coefficients, pourcentages) reste dans son journal
   (réglages annee:…), jamais dans le site, et ne change ni ses vraies notes ni le planning. */
(function(){
"use strict";
const EXT=window.EXT;if(!EXT)return;
let A=null;
const $=s=>document.querySelector(s),fr=x=>String(Math.round(x*100)/100).replace(".",",");
/* second semestre et matières hors blocs, lus dans le PDF ; le premier semestre vient des modalités du planning (APP.MCC).
   Analyse II et Algèbre II : le PDF donne 40 % pour les deux CC ensemble, la part égale est supposée (egal). */
const AUTRES=[
  {id:"ang1",nom:"Anglais S1",b:"h",s:1,coef:1,ep:[["quiz","Quiz",1]]},
  {id:"ana2",nom:"Analyse II",b:"m",s:2,coef:6,egal:1,ep:[["cc1","CC1",0.2],["cc2","CC2",0.2],["ct","Examen",0.6]]},
  {id:"lin2",nom:"Algèbre II",b:"m",s:2,coef:6,egal:1,ep:[["cc1","CC1",0.2],["cc2","CC2",0.2],["ct","Examen",0.6]]},
  {id:"ari",nom:"Arithmétique et dénombrement",b:"m",s:2,coef:6,ep:[["ct","Examen",1]]},
  {id:"algo2",nom:"Algorithmique 2",b:"i",s:2,coef:5,sc:"premex",ep:[["cc1","CC1",0.33],["cc2","CC2",0.33],["cc3","CC3",0.34]]},
  {id:"progc",nom:"Programmation C",b:"i",s:2,coef:5,sc:"premex",ep:[["tp1","TP noté 1",0.2],["tp2","TP noté 2",0.4],["ds","Devoir surveillé",0.4]]},
  {id:"web",nom:"Programmation événementielle et web",b:"i",s:2,coef:4,ep:[["ct","Examen",1]]},
  {id:"ang2",nom:"Anglais S2",b:"h",s:2,coef:2,sc:"mincex",ep:[["o1","Oral 1",0.35],["o2","Oral 2",0.25],["ds","Devoir surveillé",0.4]]},
  {id:"cg",nom:"Culture générale (UE au choix)",b:"h",s:2,coef:2,ep:[["n","Note",1]]}];
const BLOCS={m:"Bloc maths",i:"Bloc informatique"};

let ET={n:-1,v:{}},EDIT=false;
function etat(){const J=A.journal();if(ET.n===J.length)return ET.v;const v={};
  J.forEach(e=>{if(e.k!=="set"||typeof e.key!=="string"||e.key.indexOf("annee:")!==0)return;const k=e.key.slice(6);if(typeof e.v==="number")v[k]=e.v;else delete v[k];});
  ET={n:J.length,v};return v;}
const pose=(k,v)=>A.emit({k:"set",key:"annee:"+k,v});
const nb=(x,max)=>typeof x==="number"&&x>=0&&x<=max?x:null;
/* le texte d'une case (n: note, w: pourcentage, c: coefficient) : un nombre, null si la case est vide, undefined s'il ne va pas */
const MAX={n:20,w:100,c:99},lit=(k,t)=>{t=t.trim().replace(",",".");if(!t)return null;const v=nb(Number(t),MAX[k[0]]);return v==null?undefined:v;};
/* la fiche ouverte sur téléphone : matière, case choisie, texte pas encore validé (compté tout de suite, écrit dans le journal à OK) */
let F=null;
const enCours=()=>{const v=F&&F.t!=null?lit(F.k,F.t):undefined;return v===undefined?etat():Object.assign({},etat(),{[F.k]:v});};

/* la note d'une matière, comme sur la page Examens : moyenne pondérée des épreuves notées ; avec une seconde chance, l'épreuve
   qui s'efface (la première, ou la moins coefficientée) sort du calcul quand ça l'arrange */
function note(E,sc){
  const calc=L=>{const W=L.reduce((s,x)=>s+x.w,0)||1,G=L.filter(x=>x.n!=null),wg=G.reduce((s,x)=>s+x.w,0)/W,pts=G.reduce((s,x)=>s+x.w*x.n,0)/W;
    return {wg,pts,moy:wg?pts/wg:null,need:wg<0.999?(10-pts)/(1-wg):null,fin:wg>=0.999?pts:null};};
  const X=calc(E),drop=sc&&E.length>1?(sc==="premex"?E[0]:E.slice().sort((x,y)=>x.w-y.w)[0]):null,B=drop?calc(E.filter(x=>x!==drop)):null;
  const efface=!!(B&&drop.n!=null&&(X.fin!=null?B.fin>X.fin:B.need!=null&&B.need<X.need)),V=efface?B:X;
  return {moy:V.moy!=null?V.moy:X.moy,fin:X.fin!=null?V.fin:null,wg:V.wg,pts:V.pts,efface:efface?drop.label:""};}
function ues(){const V=enCours(),M=A.MCC||{};
  const L=A.SIDS.filter(id=>M[id]).map(id=>({id,nom:id==="rai"?"Raisonnement et théorie des ensembles (HAX101X)":A.SUBJ[id].name,b:M[id].b,s:1,coef:A.SUBJ[id].coef,sc:M[id].sc,ep:M[id].ep,note:M[id].note,reel:1})).concat(AUTRES);
  return L.map(u=>{const c=nb(V["c:"+u.id],99);
    const E=u.ep.map(([id,label,w])=>{const k=u.id+"."+id,r=u.reel?nb(A.hub.notes[k],20):null,e=nb(V["n:"+k],20),p=nb(V["w:"+k],100);
      return {id,k,label,w0:w,w:p!=null?p/100:w,reel:r,essai:e,n:e!=null?e:r};});
    return Object.assign({},u,{coef0:u.coef,coef:c!=null?c:u.coef,E},note(E,u.sc));});}
/* un bloc sur l'année : moy = moyenne du moment des matières notées ; fin = note du bloc quand tout est noté ;
   need = moyenne qu'il faut à tout ce qui n'est pas encore noté pour avoir 10 */
function bloc(U,b){const L=U.filter(u=>u.b===b),C=L.reduce((s,u)=>s+u.coef,0)||1,G=L.filter(u=>u.moy!=null),cg=G.reduce((s,u)=>s+u.coef,0);
  const pts=L.reduce((s,u)=>s+u.coef*u.pts,0)/C,part=L.reduce((s,u)=>s+u.coef*u.wg,0)/C;
  return {n:G.length,sur:L.length,moy:cg?G.reduce((s,u)=>s+u.coef*u.moy,0)/cg:null,fin:part>=0.999?pts:null,need:part<0.999?(10-pts)/(1-part):null};}

const besoin=v=>fr(Math.ceil(v*100-1e-6)/100),sur20=v=>`${fr(v)} sur 20`,pct=w=>fr(w*100)+" %",pl=(n,m)=>n>1?m+"s":m;
function phraseBloc(B){
  if(!B.n)return "pas encore de note";
  if(B.fin!=null)return `<b>${sur20(B.fin)}</b> · ${B.fin>=10?"validé":`pas validé, il manque ${fr(10-B.fin)} point`}`;
  return `<b>${sur20(B.moy)}</b> pour l'instant (${B.n} ${pl(B.n,"matière")} ${pl(B.n,"notée")} sur ${B.sur}) · ${B.need<=0?"déjà 10, quoi qu'il arrive ensuite":B.need>20?`10 n'est plus possible avec ce qui reste (il faudrait ${besoin(B.need)})`:`il te faut ${besoin(B.need)} de moyenne sur tout ce qui reste`}`;}
function verdict(U){const m=bloc(U,"m"),i=bloc(U,"i"),H=U.filter(u=>u.b==="h");
  const an=m.fin!=null&&i.fin!=null?(m.fin>=10&&i.fin>=10?"<b>Année : les deux blocs sont validés.</b>":"<b>Année : pas validée</b>, il faut 10 dans chaque bloc."):
    (m.fin!=null&&m.fin<10)||(i.fin!=null&&i.fin<10)||(m.need>20)||(i.need>20)?"<b>Année : pas validée en l'état</b>, il faut 10 dans chaque bloc.":"<b>Année : pas encore jouée.</b> Il te faut 10 dans chaque bloc.";
  return `<h2 style="font-size:1.1rem">Est-ce que je valide mon année ?</h2>
   <div><b>${BLOCS.m}</b>, sur l'année : ${phraseBloc(m)}</div><div><b>${BLOCS.i}</b>, sur l'année : ${phraseBloc(i)}</div>
   ${H.map(u=>`<div><b>${u.nom}</b> : ${u.moy!=null?sur20(u.fin!=null?u.fin:u.moy):"pas encore de note"} · <span class="muted">règle à confirmer</span></div>`).join("")}
   <div style="margin-top:8px">${an}</div>`;}
const noteUE=u=>u.moy==null?`<span class="muted">pas encore de note</span>`:`<b>${sur20(u.fin!=null?u.fin:u.moy)}</b>${u.fin==null?` <span class="muted">pour l'instant</span>`:""}${u.efface?` <span class="muted">· ${u.efface} effacé (seconde chance)</span>`:""}`;
const moyB=(L,b)=>{const B=bloc(L,b);return B.moy!=null?fr(B.moy):"—";};
const resume=(U,s)=>{const L=U.filter(u=>u.s===s);return `${L.length} matières · maths ${moyB(L,"m")} · info ${moyB(L,"i")}`;};
const titreBloc=(L,b)=>b==="h"?"règle à confirmer":moyB(L,b)==="—"?"pas encore de note":moyB(L,b);
const champ=(k,v,ph,nom,l)=>`<span class="manote"><input class="en-in" type="text" inputmode="decimal" autocomplete="off" data-an="${k}" value="${v!=null?fr(v):""}"${ph!=null?` placeholder="${fr(ph)}"`:""} aria-label="${nom}"${l?` style="width:${l}"`:""}></span>`;
function ligneUE(u){
  return `<div data-ue="${u.id}" style="padding:10px 0;border-top:1px solid rgba(255,255,255,.12)"><b>${u.nom}</b> <span class="muted">· coef ${EDIT?champ("c:"+u.id,u.coef!==u.coef0?u.coef:null,u.coef0,"Coefficient, "+u.nom,"3.2em"):fr(u.coef)} ·</span> <span data-note>${noteUE(u)}</span>
   <div style="display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:6px">${u.E.map(x=>`<label style="white-space:nowrap">${x.label} (${EDIT?champ("w:"+x.k,x.w!==x.w0?x.w*100:null,x.w0*100,"Pourcentage, "+x.label+", "+u.nom,"3.6em")+" %":pct(x.w)}) ${champ("n:"+x.k,x.essai,x.reel,(x.reel!=null?"Note d'essai, ":"Note, ")+x.label+", "+u.nom)}${x.reel!=null?` <span class="muted">vraie note : ${fr(x.reel)}</span>`:""}</label>`).join("")}</div>
   ${u.egal?`<div class="muted" style="font-size:.9rem;margin-top:4px">Les modalités donnent 40 % aux deux CC ensemble : la moitié chacun est supposée.</div>`:""}${u.note?`<div class="muted" style="font-size:.9rem;margin-top:4px">${u.note}</div>`:""}</div>`;}
/* les matières du semestre rangées par bloc (champ b), puis celles hors blocs */
function sem(U,s,ouvert){const L=U.filter(u=>u.s===s);
  const grp=b=>{const G=L.filter(u=>u.b===b);return G.length?`<h3 style="margin:14px 0 4px">${BLOCS[b]||"Hors blocs"} <span class="muted" data-moy="${b}">· ${titreBloc(L,b)}</span></h3>${G.map(ligneUE).join("")}`:"";};
  return `<details class="day blkfold" data-sem="${s}"${ouvert?" open":""} style="margin-top:12px"><summary><b>Semestre ${s}</b><span data-res>${resume(U,s)}</span></summary><div style="padding:0 12px 12px">${["m","i","h"].map(grp).join("")}</div></details>`;}
function maj(){const U=ues(),m=$("#main");const v=m.querySelector("#an-v");if(!v)return;v.innerHTML=verdict(U);
  U.forEach(u=>{const el=m.querySelector(`[data-ue="${u.id}"] [data-note]`);if(el)el.innerHTML=noteUE(u);});
  [1,2].forEach(s=>{const el=m.querySelector(`[data-sem="${s}"] [data-res]`);if(el)el.textContent=resume(U,s);
    m.querySelectorAll(`[data-sem="${s}"] [data-moy]`).forEach(x=>{x.textContent="· "+titreBloc(U.filter(u=>u.s===s),x.dataset.moy);});});
  const K=Object.keys(etat()),r=m.querySelector("#an-raz"),c=m.querySelector("#an-mcc");if(r)r.hidden=!K.some(k=>k[0]==="n");if(c)c.hidden=!K.some(k=>k[0]!=="n");}
const ESSAI=`Une case vide prend ta vraie note quand tu en as une (page <a href="#/examens">Examens et coefficients</a>). Ce que tu tapes ici est un essai : il reste dans ton journal privé, ne change pas tes vraies notes ni ton planning.`;
const REGLES=`Tes modalités (document officiel du 11/09/2026) : 10 de moyenne sur l'année dans le bloc maths et dans le bloc informatique, les matières se compensent à l'intérieur d'un bloc. Elles ne disent pas en toutes lettres ce qui arrive à l'anglais et à la culture générale, qui sont hors des blocs : à confirmer auprès de la scolarité. La seconde chance est comptée comme sur la page Examens : à confirmer auprès des enseignants.`;

/* ---- sur téléphone (sa réponse AN1a du 10/12) : deux anneaux, une carte par matière, et une fiche qui monte du bas ---- */
const TEINTE={m:"var(--violet-hi)",i:"#3BE8F0",h:"var(--cornflower)"},COURT={m:"Bloc maths",i:"Bloc info",h:"Hors blocs"};
let VUE=0;
const laNote=u=>u.fin!=null?u.fin:u.moy,tiret=v=>v!=null?fr(v):"—";
function anneau(B,b){const L=100*Math.PI,v=laNote(B),p=v==null?0:Math.min(v/20,1);
  const reste=!B.n?"Pas encore de note":B.fin!=null?(B.fin>=10?"<b>Validé</b>":`Pas validé, il manque ${fr(10-B.fin)}`):B.need<=0?"<b>Déjà 10</b>, quoi qu'il arrive":B.need>20?"10 n'est plus possible":`Il te faut <b>${besoin(B.need)}</b><br>sur le reste`;
  return `<div class="an-bloc"><h2>${COURT[b]}</h2><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50"/>${p?`<circle cx="60" cy="60" r="50" style="stroke:${TEINTE[b]}" stroke-dasharray="${L*p} ${L}" transform="rotate(-90 60 60)"/>`:""}<path d="M60 101v18"/></svg><p class="an-n"><b>${tiret(v)}</b>sur 20</p><p>${reste}</p></div>`;}
const carte=u=>`<button type="button" class="an-mat" data-fiche="${u.id}" style="--b:${TEINTE[u.b]}"><span><b>${u.nom}</b><small>coef ${fr(u.coef)}${u.E.map(x=>` · ${x.label} ${tiret(x.n)}`).join("")}</small></span><span class="an-val"><b>${tiret(laNote(u))}</b> /20</span></button>`;
function tel(){const U=ues(),m=$("#main"),L=U.filter(u=>u.s===VUE);
  const grp=b=>{const G=L.filter(u=>u.b===b),v=moyB(L,b);return G.length?`<h2 class="an-grp">${COURT[b]}<span>${b==="h"?"règle à confirmer":v==="—"?"pas encore de note":v+" ce semestre"}</span></h2>${G.map(carte).join("")}`:"";};
  m.innerHTML=`<div class="page an-tel"><h1 class="stitle">Mon année</h1><p class="hlead">Tape une note : tout se recalcule.</p>
   <div class="an-blocs">${["m","i"].map(b=>anneau(bloc(U,b),b)).join("")}</div>
   <div class="an-seg">${[[1,"Semestre 1"],[2,"Semestre 2"],[3,"Année"]].map(([v,t])=>`<button type="button" data-vue="${v}" aria-pressed="${v===VUE}">${t}</button>`).join("")}</div>
   ${VUE===3?`<section class="check">${verdict(U)}</section><p class="muted">${REGLES}</p>`:["m","i","h"].map(grp).join("")}
   <p class="muted">${ESSAI}</p>${Object.keys(etat()).some(k=>k[0]==="n")?`<p><button type="button" class="linkbtn" id="an-raz">Effacer mes notes d'essai</button></p>`:""}</div>`;
  m.querySelectorAll("[data-vue]").forEach(b=>b.addEventListener("click",()=>{VUE=+b.dataset.vue;tel();m.querySelector(`[data-vue="${VUE}"]`).focus({preventScroll:true});}));
  m.querySelectorAll("[data-fiche]").forEach(b=>b.addEventListener("click",()=>fiche(b.dataset.fiche)));
  const r=m.querySelector("#an-raz");if(r)r.addEventListener("click",()=>vide(k=>k[0]==="n"));}
const vide=f=>{Object.keys(etat()).filter(f).forEach(k=>pose(k,null));page();};

/* les cases de la fiche : une note par épreuve, ou (« Changer… ») le coefficient et les pourcentages */
function cases(u){
  if(F.mcc)return [{k:"c:"+u.id,nom:"Coefficient",sub:`modalités : ${fr(u.coef0)}`,v:u.coef,mien:u.coef!==u.coef0}].concat(u.E.map(x=>({k:"w:"+x.k,nom:x.label,sub:`modalités : ${pct(x.w0)}`,v:x.w*100,mien:x.w!==x.w0,pc:1})));
  const reste=u.E.filter(x=>x.n==null).length,il=u.wg<0.999?(10-u.pts)/(1-u.wg):0;
  const faut=!u.wg?"pas encore de note":il<=0?"déjà 10 sans elle":il>20?"10 n'est plus possible":`il te faut ${besoin(il)} ${reste>1?"sur le reste":"pour 10"}`;
  return u.E.map(x=>({k:"n:"+x.k,nom:x.label,sub:pct(x.w)+" · "+(x.essai!=null?"essai"+(x.reel!=null?` (vraie note : ${fr(x.reel)})`:""):x.reel!=null?"vraie note":faut),v:x.n,mien:x.essai!=null}));}
function peins(d){const U=ues(),u=U.find(x=>x.id===F.id),C=cases(u),B=u.b!=="h"?bloc(U,u.b):null,E=u.sc&&u.E.length>1?(u.sc==="premex"?u.E[0]:u.E.slice().sort((x,y)=>x.w-y.w)[0]).label:"",ici=document.activeElement.dataset.case;
  d.style.setProperty("--b",TEINTE[u.b]);
  d.querySelector(".an-corps").innerHTML=`<h2>${u.nom}</h2><p class="muted">${COURT[u.b]} · coef ${fr(u.coef)}${E?` · seconde chance : ${u.efface?u.efface+" effacé":E+" peut s'effacer"}`:""}</p>
   <div class="an-duo"><div>Note de la matière<b>${tiret(laNote(u))}</b></div><div>${COURT[u.b]}${B?`<b>${tiret(laNote(B))}</b>`:"<small>règle à confirmer</small>"}</div></div>
   ${C.map(c=>{const on=c.k===F.k;return `<div class="an-ep"><div><b>${c.nom}</b><small>${on&&F.trop?`<span class="r">entre 0 et ${MAX[c.k[0]]}</span>`:c.sub}</small>${on&&c.mien?`<button type="button" class="linkbtn" data-vide>${F.mcc?"Remettre":"Effacer"}</button>`:""}</div><button type="button" class="an-case${c.v==null?" vide":""}" data-case="${c.k}" aria-pressed="${on}" aria-label="${c.nom}, ${u.nom}">${on&&F.t?F.t:tiret(c.v)}${c.pc?" %":""}</button></div>`;}).join("")}
   ${u.egal?`<p class="muted">Les modalités donnent 40 % aux deux CC ensemble : la moitié chacun est supposée.</p>`:""}${u.note?`<p class="muted">${u.note}</p>`:""}
   <p><button type="button" class="linkbtn" data-mcc>${F.mcc?"Revenir aux notes":"Changer le coefficient et les pourcentages"}</button></p>`;
  if(ici){const b=d.querySelector(`[data-case="${ici}"]`);if(b)b.focus({preventScroll:true});}}
function garde(){if(F.t!=null){const v=lit(F.k,F.t),c=etat()[F.k];if(v!==undefined&&v!==(c==null?null:c))pose(F.k,v);}F.t=null;F.trop=0;}
function choisis(d,k){garde();const L=cases(ues().find(u=>u.id===F.id));F.k=k||(L.find(c=>c.v==null)||L[0]).k;peins(d);d.querySelector('[aria-pressed="true"]').scrollIntoView({block:"nearest"});}
function touche(d,t){
  if(t==="OK")return d.close();
  if(t==="←"){const c=d.querySelector(`[data-case="${F.k}"]`).textContent.replace(/[^\d,]/g,"");F.t=(F.t!=null?F.t:c).slice(0,-1);F.trop=0;return peins(d);}
  const n=((F.t||"")+t).replace(/^,/,"0,").replace(/^0(?=\d)/,"");if(!/^\d*(,\d{0,2})?$/.test(n))return;
  F.trop=lit(F.k,n)===undefined;if(!F.trop)F.t=n;peins(d);}
function fiche(id){const d=document.createElement("dialog"),y=scrollY;d.className="an-fiche";d.tabIndex=-1;F={id,k:"",t:null};
  d.innerHTML=`<div class="an-corps"></div><div class="an-clavier">${["1","2","3","4","5","6","7","8","9",",","0","OK"].map(t=>`<button type="button" data-t="${t}">${t}</button>`).join("")}</div>`;
  $("#main .page").append(d);d.showModal();d.focus();choisis(d);
  d.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===d)return d.close();if(!b)return;const x=b.dataset;
    if(x.t)touche(d,x.t);else if(x.case)choisis(d,x.case);else if("vide" in x){F.t="";F.trop=0;peins(d);}else if("mcc" in x){garde();F.mcc=!F.mcc;choisis(d);}});
  d.addEventListener("keydown",e=>{const t=/^[0-9]$/.test(e.key)?e.key:e.key===","||e.key==="."?",":e.key==="Backspace"?"←":e.key==="Enter"&&(e.target===d||e.target.dataset.case===F.k)?"OK":"";
    if(t&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();touche(d,t);}});
  let y0=null;d.addEventListener("touchstart",e=>{y0=!e.target.closest(".an-clavier")&&d.firstElementChild.scrollTop<=0?e.touches[0].clientY:null;},{passive:true});
  d.addEventListener("touchend",e=>{if(y0!==null&&e.changedTouches[0].clientY-y0>70)d.close();},{passive:true});
  d.addEventListener("close",()=>{garde();F=null;if(!d.isConnected)return;tel();scrollTo(0,y);const b=$(`[data-fiche="${id}"]`);if(b)b.focus({preventScroll:true});});}

function page(){F=null;if(!VUE)VUE=A.today()<"2027-01-25"?1:2;if(matchMedia("(max-width:700px)").matches)return tel();
  const U=ues(),m=$("#main"),o=s=>{const d=m.querySelector(`[data-sem="${s}"]`);return d?d.open:s===1;},o1=o(1),o2=o(2),V=etat();
  m.innerHTML=`<div class="page wide"><h1 class="stitle">Mon année</h1><p class="hlead">Change les notes comme tu veux : le calcul se refait tout de suite.</p>
   <section class="check" id="an-v">${verdict(U)}</section>${sem(U,1,o1)}${sem(U,2,o2)}
   <p style="display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-top:16px"><button type="button" class="btn" id="an-coef">${EDIT?"J'ai fini":"Changer les coefficients et les pourcentages"}</button>${EDIT?`<button type="button" class="linkbtn" id="an-mcc"${Object.keys(V).some(k=>k[0]!=="n")?"":" hidden"}>Remettre ceux des modalités</button>`:""}<button type="button" class="linkbtn" id="an-raz"${Object.keys(V).some(k=>k[0]==="n")?"":" hidden"}>Effacer mes notes d'essai</button></p>
   <p class="muted" style="font-size:.9rem">${ESSAI}</p>
   <p class="muted" style="font-size:.9rem">${REGLES}</p></div>`;
  m.querySelector("#an-coef").addEventListener("click",()=>{EDIT=!EDIT;page();});
  m.querySelector("#an-raz").addEventListener("click",()=>vide(k=>k[0]==="n"));
  const r=m.querySelector("#an-mcc");if(r)r.addEventListener("click",()=>vide(k=>k[0]!=="n"));
  m.querySelector(".page").addEventListener("change",e=>{const i=e.target.closest("[data-an]");if(!i)return;const v=lit(i.dataset.an,i.value);
    if(v===undefined)i.value="";pose(i.dataset.an,v===undefined?null:v);maj();});}
const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;ext.routes=ext.routes||{};ext.routes.annee=page;return ext;};
window.ANNEE={ues,bloc,note};
})();
