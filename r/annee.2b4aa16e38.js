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

/* la note d'une matière, comme sur la page Examens : moyenne pondérée des épreuves notées ; avec une seconde chance, l'épreuve
   qui s'efface (la première, ou la moins coefficientée) sort du calcul quand ça l'arrange */
function note(E,sc){
  const calc=L=>{const W=L.reduce((s,x)=>s+x.w,0)||1,G=L.filter(x=>x.n!=null),wg=G.reduce((s,x)=>s+x.w,0)/W,pts=G.reduce((s,x)=>s+x.w*x.n,0)/W;
    return {wg,pts,moy:wg?pts/wg:null,need:wg<0.999?(10-pts)/(1-wg):null,fin:wg>=0.999?pts:null};};
  const X=calc(E),drop=sc&&E.length>1?(sc==="premex"?E[0]:E.slice().sort((x,y)=>x.w-y.w)[0]):null,B=drop?calc(E.filter(x=>x!==drop)):null;
  const efface=!!(B&&drop.n!=null&&(X.fin!=null?B.fin>X.fin:B.need!=null&&B.need<X.need)),V=efface?B:X;
  return {moy:V.moy!=null?V.moy:X.moy,fin:X.fin!=null?V.fin:null,wg:V.wg,pts:V.pts,efface:efface?drop.label:""};}
function ues(){const V=etat(),M=A.MCC||{};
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
function page(){const U=ues(),m=$("#main"),o=s=>{const d=m.querySelector(`[data-sem="${s}"]`);return d?d.open:s===1;},o1=o(1),o2=o(2),V=etat();
  m.innerHTML=`<div class="page wide"><h1 class="stitle">Mon année</h1><p class="hlead">Change les notes comme tu veux : le calcul se refait tout de suite.</p>
   <section class="check" id="an-v">${verdict(U)}</section>${sem(U,1,o1)}${sem(U,2,o2)}
   <p style="display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-top:16px"><button type="button" class="btn" id="an-coef">${EDIT?"J'ai fini":"Changer les coefficients et les pourcentages"}</button>${EDIT?`<button type="button" class="linkbtn" id="an-mcc"${Object.keys(V).some(k=>k[0]!=="n")?"":" hidden"}>Remettre ceux des modalités</button>`:""}<button type="button" class="linkbtn" id="an-raz"${Object.keys(V).some(k=>k[0]==="n")?"":" hidden"}>Effacer mes notes d'essai</button></p>
   <p class="muted" style="font-size:.9rem">Une case vide prend ta vraie note quand tu en as une (page <a href="#/examens">Examens et coefficients</a>). Ce que tu tapes ici est un essai : il reste dans ton journal privé, ne change pas tes vraies notes ni ton planning.</p>
   <p class="muted" style="font-size:.9rem">Tes modalités (document officiel du 11/09/2026) : 10 de moyenne sur l'année dans le bloc maths et dans le bloc informatique, les matières se compensent à l'intérieur d'un bloc. Elles ne disent pas en toutes lettres ce qui arrive à l'anglais et à la culture générale, qui sont hors des blocs : à confirmer auprès de la scolarité. La seconde chance est comptée comme sur la page Examens : à confirmer auprès des enseignants.</p></div>`;
  m.querySelector("#an-coef").addEventListener("click",()=>{EDIT=!EDIT;page();});
  const vide=f=>{Object.keys(etat()).filter(f).forEach(k=>pose(k,null));page();};
  m.querySelector("#an-raz").addEventListener("click",()=>vide(k=>k[0]==="n"));
  const r=m.querySelector("#an-mcc");if(r)r.addEventListener("click",()=>vide(k=>k[0]!=="n"));
  m.querySelector(".page").addEventListener("change",e=>{const i=e.target.closest("[data-an]");if(!i)return;const k=i.dataset.an,t=i.value.trim().replace(",","."),v=t===""?null:Number(t);
    if(v!=null&&!(v>=0&&v<=(k[0]==="n"?20:k[0]==="w"?100:99))){i.value="";pose(k,null);}else pose(k,v);
    maj();});}
const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;ext.routes=ext.routes||{};ext.routes.annee=page;return ext;};
window.ANNEE={ues,bloc,note};
})();
