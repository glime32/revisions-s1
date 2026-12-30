/* Le CC en 1 h (sa demande du 21/11) : tout le programme d'une épreuve en 60 minutes au plus, ce qui rapporte le plus de points d'abord.
   Pour chaque notion : l'essentiel, la méthode du CC, puis un exercice tiré d'un générateur, à faire soi-même avant la correction.
   À la fin, un sujet express noté sur 20. Le contenu est dans express-<matière>.js (window.EXPRESS[sid][épreuve]).
   Ce qui est réussi vient du journal (événements cch et cchb). La position et le chrono sont gardés sur l'appareil et envoyés
   aussi dans le journal (événement xp) : celle d'un autre appareil l'emporte quand elle est plus récente. */
(function(){
"use strict";
const EXT=window.EXT,GEN=window.GEN,SUBJ=window.SUBJ;if(!EXT||!GEN)return;
let A=null;
const $=s=>document.querySelector(s);
const tx=h=>window.W.tx(h);
const virg=x=>String(Math.round(x*100)/100).replace(".",",");
const horloge=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};
const KEY="rev-s1-express";
/* la durée du parcours : 60 min, ou duree dans le contenu (90 pour un examen terminal) ; « Passer au sujet express » aux trois quarts */
const hmn=m=>m<60?m+" min":Math.floor(m/60)+" h"+(m%60?" "+String(m%60).padStart(2,"0"):"");
const maxMin=C=>C&&C.duree||60,presseMin=C=>Math.round(maxMin(C)*0.75),dureeTxt=C=>hmn(maxMin(C));
const lit=()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||"{}");return o&&typeof o==="object"?o:{};}catch(x){return {};}};
const ecrit=o=>{try{localStorage.setItem(KEY,JSON.stringify(o));}catch(x){}};
const X=(sid,ep)=>(window.EXPRESS||{})[sid]&&window.EXPRESS[sid][ep]||null;
const base=(sid,ep)=>"#/express/"+sid+"/"+ep;
const graine=(...k)=>parseInt(GEN.outils.hache(k.join("|")),36);
const exoMin=x=>{const m=x.exo?(GEN.par[x.exo.g].paliers[x.exo.lv].cc||4):x.rappel?x.rappel.min||2:0,r=x.rythme||x.exo&&x.exo.rythme;return r?Math.round(m*r):m;};
const minNotion=n=>n.lect+exoMin(n),minBlanc=C=>C.blanc.reduce((s,q)=>s+exoMin({exo:q}),0);
const prevu=C=>C.notions.reduce((s,n)=>s+minNotion(n),0)+minBlanc(C);
const surBlanc=C=>C.blanc.reduce((s,q)=>s+q.pts,0);
/* les examens en 1 h 30 (sa demande du 27/12). Dans le contenu, coeur = les notions du parcours, court = les questions de son sujet express.
   Le reste et le sujet complet passent dans « si tu as le temps » : une épreuve « <ep>plus », ouverte depuis le parcours, jamais au planning.
   Le temps est compté à sa vitesse réelle, comme pour les feuilles d'1 h : 40 mots par minute, 1,3 fois le temps de l'épreuve par exercice */
const RYTHME=1.3,mots=h=>String(h||"").replace(/<[^>]+>/g," ").split(/\s+/).filter(m=>/[\p{L}\p{N}]/u.test(m)).length;
Object.values(window.EXPRESS||{}).forEach(E=>Object.keys(E).forEach(ep=>{const C=E[ep];if(!C.coeur)return;
  const tous=C.notions,sujet=C.blanc.map(q=>Object.assign({},q,{rythme:RYTHME}));
  tous.forEach(n=>{n.rythme=RYTHME;n.lect=Math.round(mots([n.ess,n.meth,n.piege].join(" "))/40);});
  E[ep+"plus"]={t:C.t.replace(/ en 1 h 30$/,"")+" : si tu as le temps",du:C.du,au:C.au,lead:C.plusLead,carte:"",blancLead:C.blancLead,paliers:C.paliers,notions:tous.filter(n=>!C.coeur.includes(n.id)),blanc:sujet};
  C.notions=C.coeur.map(id=>tous.find(n=>n.id===id));C.blanc=C.court.map(k=>sujet[k]);C.blancLead=C.courtLead;
  E[ep+"plus"].duree=Math.round(prevu(E[ep+"plus"])/5)*5;}));
/* un parcours de 2 h gardé, et le même en 1 h à côté (sa réponse du 29/12, Calculus et Géométrie). Dans le contenu, une = {t, lead, carte, blancLead,
   ids : les notions gardées, qs : les questions du sujet express}. Il s'appelle « <ep>1h » : ce qui y est réussi compte aussi dans le parcours de 2 h */
Object.values(window.EXPRESS||{}).forEach(E=>Object.keys(E).forEach(ep=>{const C=E[ep],U=C.une;if(!U)return;
  ["lead","blancLead"].forEach(k=>{U[k]=U[k].replace(/(\d) h\b/g,"$1\u00a0h");});
  E[ep+"1h"]=Object.assign({},C,U,{une:null,duree:60,notions:U.ids.map(id=>{const n=C.notions.find(m=>m.id===id);return Object.assign({},n,{rythme:RYTHME,lect:Math.round(mots([n.ess,n.meth,n.piege].join(" "))/40)});}),
    blanc:U.qs.map(k=>Object.assign({},C.blanc[k],{rythme:RYTHME}))});}));
/* d'après l'évaluation (evaluation.js, 29/12) : ce qui est su sort du parcours et reste dans sa suite, replié ; la place gagnée va aux notions
   suivantes ; une notion déjà vue commence par l'exercice (n.niv) et son explication compte pour moitié. Refait à chaque dessin, d'après le journal */
const BASE={};let ADN=-1;
function adapteTout(){const V=window.EVALUATION;if(!V||!A||ADN===A.journal().length)return;ADN=A.journal().length;
  Object.entries(window.EXPRESS||{}).forEach(([sid,E])=>Object.keys(E).filter(ep=>V.de(sid,ep)).forEach(ep=>{const C=E[ep],P=E[ep+"plus"],H=E[ep+"1h"],k=sid+"/"+ep;
    const B=BASE[k]||(BASE[k]={n:C.notions.slice(),p:P?P.notions.slice():[],P,H,lead:C.lead,carte:C.carte,t:C.t,duree:C.duree,pl:P&&P.lead,pd:P&&P.duree}),nv=V.niveaux(sid);if(C.jours){C.chemin=0;C.t=B.t;C.duree=B.duree;if(P){P.lead=B.pl;P.duree=B.pd;}}const max=maxMin(C)-minBlanc(C);
    const m=n=>nv[n.id]==="revoir"?Object.assign({},n,{niv:"revoir",rap:V.rappel(sid,n.id),lect:Math.max(0.5,n.lect/2)}):nv[n.id]==="su"?Object.assign({},n,{niv:"su"}):n;
    const tous=B.n.concat(B.p).map(m),L=tous.slice(0,B.n.length).filter(n=>n.niv!=="su");
    /* un chemin par jour (sa demande du 30/12) : jours = [[le jour, ses notions…]…], feuille = le jour de la feuille d'1 h. Le planning le suit ;
       le reste est dans la suite */
    if(C.jours&&V.assez(sid)){const J=C.jours.flatMap(([j,...ids])=>ids.map(id=>tous.find(n=>n.id===id)).filter(n=>n&&n.niv!=="su").map(n=>Object.assign({},n,{jour:j})));
      C.notions=J;C.eval=C.chemin=1;C.t=C.tj;C.duree=Math.max(5,Math.round(prevu(C)/5)*5);
      const pts=virg(J.reduce((s,n)=>s+n.pts,0)),nb=J.length+(J.length>1?" notions":" notion");
      C.lead=`D'après ton évaluation : ${nb} à travailler, ${pts} points sur 20 (points estimés par moi), un peu chaque jour. Pour chacune : l'idée, en partant de ce que tu sais, un exercice fait en entier, puis le tien. ${C.suiteJours}`.replace(/(\d) h\b/g,"$1\u00a0h");
      C.carte=`${nb} que tu ne sais pas encore, ${pts} points sur 20, un peu chaque jour jusqu'à l'examen.`;
      if(P){P.notions=tous.filter(n=>!J.some(x=>x.id===n.id));P.duree=Math.round(prevu(P)/5)*5;P.lead="Ce qui n'est pas dans ton chemin par jour, puis le sujet express complet. Rien d'ici n'est dans ton planning.";}}
    else if(L.length===B.n.length){C.notions=L;C.lead=B.lead;C.carte=B.carte;if(P)P.notions=tous.slice(B.n.length);}
    else{let t=L.reduce((s,n)=>s+minNotion(n),0);tous.slice(B.n.length).forEach(n=>{if(n.niv!=="su"&&n.pts&&!V.cas(sid,n.id)&&t+minNotion(n)<=max){L.push(n);t+=minNotion(n);}});
      const pts=virg(L.reduce((s,n)=>s+n.pts,0)),nb=L.length+(L.length>1?" notions":" notion");
      C.notions=L;C.eval=1;C.lead=`D'après ton évaluation : ${nb} à travailler, ${pts} points sur 20 (points estimés par moi). Une notion déjà vue à tes CC commence par l'exercice. À la fin, un sujet express noté sur 20.`;
      C.carte=`${nb} que tu ne sais pas encore, d'après ton évaluation (${pts} points sur 20), puis un sujet express noté sur 20.`;
      const R=tous.filter(n=>!L.includes(n));E[ep+"plus"]=Object.assign({t:C.t.replace(/ en \d.*$/,"")+" : le reste",du:C.du,au:C.au,carte:"",blancLead:C.blancLead,paliers:C.paliers,blanc:C.blanc},B.P||{},{notions:R});
      if(!B.P)E[ep+"plus"].duree=Math.max(5,Math.round(prevu(E[ep+"plus"])/5)*5),E[ep+"plus"].lead="Ce que tu sais déjà et ce qui ne tient pas dans le parcours. Rien d'ici n'est dans ton planning.";}
    if(C.notions.length===B.n.length&&!B.P)delete E[ep+"plus"];
    if(B.H&&H){let t=0;const mh=60-minBlanc(H),ordre=B.H.base||(B.H.base=H.notions.slice()),LH=[];ordre.concat(C.notions).forEach(n0=>{const n=m(n0);if(n.niv==="su"||LH.some(x=>x.id===n.id))return;const y=Object.assign({},n,{rythme:RYTHME});if(LH.length&&t+minNotion(y)>mh)return;LH.push(y);t+=minNotion(y);});
      H.notions=LH.length?LH:ordre;}}));}
const lienNotion=(sid,ep,id)=>base(sid,(X(sid,ep)||{notions:[]}).notions.some(n=>n.id===id)?ep:ep+"plus")+"/notion/"+id;
const racine=ep=>ep.replace(/(plus|1h)$/,""),paire=ep=>{const r=racine(ep);return [r,r+"plus",r+"1h"];},toutes=(sid,ep)=>paire(ep).slice(0,2).flatMap(e=>(X(sid,e)||{notions:[]}).notions);
const lien1h=(sid,ep)=>X(sid,ep+"1h")?`<a class="btn" href="${base(sid,ep+"1h")}">Le parcours en 1 h</a>`:"";
/* « une heure et c'est tout » (sa demande du 23/12) : dans un parcours plus long, les premières notions qui tiennent en 60 min */
const heure=C=>{let k=0,min=0,pts=0;for(const n of C.notions){if(min+minNotion(n)>60)break;min+=minNotion(n);pts+=n.pts;k++;}return maxMin(C)>60&&k?{k,min:Math.round(min),pts}:null;};

/* les points d'une épreuve : ceux du parcours et de sa suite « si tu as le temps » */
function bilan(sid,ep){const P=paire(ep),ok={},essais={},blancs=[];
  A.journal().forEach(e=>{if(e.s!==sid||!P.includes(e.ep))return;if(e.k==="cch"){essais[e.n]=(essais[e.n]||0)+1;if(e.ok)ok[e.n]=1;}else if(e.k==="cchb"&&e.ep===ep)blancs.push(e);});
  toutes(sid,racine(ep)).forEach(n=>{if(n.niv==="su")ok[n.id]=1;});
  const pts=toutes(sid,ep).reduce((s,n)=>s+(ok[n.id]?n.pts:0),0);
  return {ok,essais,pts,blancs,meilleur:blancs.length?Math.max(...blancs.map(b=>b.note||0)):null,dernier:blancs.length?blancs[blancs.length-1]:null};}
let XJ={n:-1,m:{}};
const xpJournal=()=>{const J=A.journal();if(J.length!==XJ.n){const m={},moi=A.device()+"-";J.forEach(e=>{if(e.k==="xp"&&e.p&&String(e.i).indexOf(moi)!==0){const c=e.s+"/"+e.ep;if(!m[c]||e.t>=m[c].t)m[c]=e;}});XJ={n:J.length,m};}return XJ.m;};
const posDe=(sid,ep)=>{const c=sid+"/"+ep,l=lit()[c],e=xpJournal()[c];
  const p=e&&(!l||!l.ts||e.t>l.ts+1000)?Object.assign({},e.p,{ts:e.t}):l;
  return Object.assign({i:0,st:0,k:0,ms:0,bq:0,bres:[],bk:0},p||{});};
let XP=null,XPT=0;
const envoie=()=>{clearTimeout(XPT);if(!XP)return;const e=XP;XP=null;const p=Object.assign({},e.p);delete p.ts;A.emit({k:"xp",s:e.sid,ep:e.ep,p});};
const garde=(sid,ep,p)=>{const o=lit();p.ts=A.stamp();o[sid+"/"+ep]=p;ecrit(o);
  if(XP&&(XP.sid!==sid||XP.ep!==ep))envoie();XP={sid,ep,p};clearTimeout(XPT);XPT=setTimeout(envoie,4000);};
const palier=(C,pts)=>{let r=null;C.paliers.forEach(p=>{if(pts>=p[0])r=p;});return r;};
const prochainPalier=(C,pts)=>C.paliers.find(p=>pts<p[0])||null;

/* le chrono : le temps passé sur les écrans du parcours, gardé avec la position */
let CH=null,TIC=0;
function tic(){if(!CH)return;const p=posDe(CH.sid,CH.ep),now=Date.now();p.ms=(p.ms||0)+Math.max(0,Math.min(now-CH.t,10*60e3));CH.t=now;garde(CH.sid,CH.ep,p);}
function arrete(){tic();CH=null;clearInterval(TIC);}
function lance(sid,ep){if(!CH||CH.sid!==sid||CH.ep!==ep){arrete();CH={sid,ep,t:Date.now()};}
  clearInterval(TIC);TIC=setInterval(()=>{const el=$("#xp-ch");if(!el){arrete();return;}el.textContent=horloge(posDe(sid,ep).ms+Date.now()-CH.t);},1000);}
const ecoule=(sid,ep)=>posDe(sid,ep).ms+(CH&&CH.sid===sid&&CH.ep===ep?Date.now()-CH.t:0);

/* la jauge des points du CC, avec les repères des paliers (choix 72a) ; dans la barre du haut d'un écran, sans repères */
function jauge(C,pts,cls,court){const P=prochainPalier(C,pts),R=palier(C,pts),rep=cls!=="xp-j";
  return `<div class="lp-bar${cls?" "+cls:""}${rep?" xp-reperes":""}" role="progressbar" aria-label="Points ${C.du} assurés" aria-valuemin="0" aria-valuemax="20" aria-valuenow="${pts}"><i style="width:${Math.min(100,pts/20*100)}%"></i>${rep?C.paliers.map(p=>`<span class="xp-trait" style="left:${p[0]*5}%"></span><span class="xp-num" style="left:${p[0]*5}%">${p[0]}</span>`).join(""):""}</div>
   <p class="el-pt">${court?"":C.paliers.map(p=>`<b>${p[0]}</b> : ${p[1].charAt(0).toLowerCase()+p[1].slice(1)}`).join(" · ")+" · "}${P?`encore ${virg(P[0]-pts)} point${P[0]-pts>1?"s":""} pour ${P===C.paliers[0]?"la moyenne":P[1].charAt(0).toLowerCase()+P[1].slice(1)}`:R?`${R[1]} !`:""}</p>`;}

function accueil(sid,ep){arrete();const C=X(sid,ep),S=SUBJ[sid],B=bilan(sid,ep),p=posDe(sid,ep),N=C.notions.length,min=prevu(C),suite=/plus$/.test(ep),H=suite||C.chemin?null:heure(C),passe=Math.round(p.ms/60e3),PL=X(sid,ep+"plus");
  const ou=p.i<N?`Reprendre : ${C.notions[p.i].t}`:"Reprendre : le sujet express";
  const neuf=!p.ms&&!Object.keys(B.essais).length&&!B.blancs.length;
  const R=A.exam(S).id===ep?aRevoir(sid):{};
  const lignes=C.notions.map((n,k)=>`<a href="${base(sid,ep)}/n/${k}"${B.ok[n.id]?"":` class="zero"`}><span>${k+1}. ${n.t}<small>${n.jour?A.dayName(n.jour,false,true)+" · ":""}${n.ou} · ${Math.round(minNotion(n))} min${R[n.id]?` · à revoir d'après ton bilan ${duEp(R[n.id])}`:""}</small></span><b>${B.ok[n.id]?"✓ ":""}${virg(n.pts)} pt${n.pts>1?"s":""}</b></a>`).join("")+
    `<a href="${base(sid,ep)}/sujet"${B.blancs.length?"":` class="zero"`}><span>${N+1}. Le sujet express, noté sur 20<small>${C.blanc.length} questions comme ${C.au} · ${minBlanc(C)} min</small></span><b>${B.meilleur!=null?virg(B.meilleur)+" / 20":"—"}</b></a>`;
  $("#main").className="s-"+sid;
  $("#main").innerHTML=`<div class="page s-${sid}"><a class="back" href="${suite?base(sid,paire(ep)[0]):"#/"+sid}">‹ ${suite?X(sid,paire(ep)[0]).t:S.name}</a><h1 class="stitle">${C.t}</h1>
   <p class="hlead">${C.lead} Temps prévu : ${virg(min)} min.</p>${lien1h(sid,ep)?`<p><b>Une heure et c'est tout ?</b> ${X(sid,ep+"1h").notions.length} notions et un sujet express court, en une heure. Ce que tu y réussis compte aussi ici.</p><div class="acts">${lien1h(sid,ep)}</div>`:H?`<p><b>Une heure et c'est tout ?</b> Fais ${H.k<N?`les notions 1 à ${H.k}`:`les ${N} notions`} : environ ${H.min} min, ${virg(H.pts)} points sur 20. Puis arrête-toi, c'est fini. Le sujet express (${minBlanc(C)} min) est pour un autre jour.</p>`:""}
   <section class="el-recap"><p class="el-gros"><span class="el-n">${virg(B.pts)}</span> points ${C.du} sur 20 que tu sais aller chercher</p>${jauge(C,B.pts)}${B.dernier?`<p class="el-pt">Dernier sujet express : ${virg(B.dernier.note)} sur 20${B.meilleur>B.dernier.note?` (meilleur : ${virg(B.meilleur)})`:""}.</p>`:""}</section>
   <div class="acts"><a class="btn pri big" href="${base(sid,ep)}/go">${C.chemin&&p.i<N?"La séance du jour":neuf?`Commencer · ${dureeTxt(C)} chrono`:ou}</a>${neuf?"":`<button class="btn" id="xp-zero">Tout recommencer</button>`}${p.i<N?`<a class="btn" href="${base(sid,ep)}/sujet">Aller au sujet express</a>`:""}</div>
   ${neuf?"":`<p class="muted">Chrono : ${passe} min sur ${maxMin(C)}.</p>`}
   <h2>${C.liste||(C.chemin?"Le parcours, jour par jour":"Le parcours, ce qui rapporte le plus d'abord")}</h2><div class="el-bar">${lignes}</div>
   ${PL&&PL.notions.some(n=>n.niv==="su")?`<details class="ex"><summary><span>Tu sais déjà : ${(L=>L.length+" notion"+(L.length>1?"s":"")+", "+virg(L.reduce((s,n)=>s+n.pts,0))+" points")(PL.notions.filter(n=>n.niv==="su"))}</span></summary><div class="body"><div class="el-bar">${PL.notions.filter(n=>n.niv==="su").map(n=>`<a href="${base(sid,ep+"plus")}/notion/${n.id}"><span>${n.t}</span><b>✓ ${virg(n.pts)} pt${n.pts>1?"s":""}</b></a>`).join("")}</div></div></details>`:""}
   ${PL&&PL.notions.some(n=>n.niv!=="su")?`<h2>Si tu as le temps</h2><p>Pas compris dans les ${dureeTxt(C)}, et jamais dans ton planning : ${PL.notions.filter(n=>n.niv!=="su").map(n=>n.t.charAt(0).toLowerCase()+n.t.slice(1)).join(" ; ")}, puis le sujet express complet.</p><div class="acts"><a class="btn" href="${base(sid,ep+"plus")}">La suite · ${dureeTxt(PL)}</a></div>`:""}</div>`;
  const z=$("#xp-zero");if(z)z.addEventListener("click",()=>{garde(sid,ep,{i:0,st:0,k:(p.k||0)+1,ms:0,bq:0,bres:[],bk:(p.bk||0)+1});accueil(sid,ep);});}

/* une étiquette qui monte, comme les points de l'entraînement */
function etiquette(txt,or){const v=document.querySelector("#xp-fb .verdict")||document.querySelector(".lp-bar");if(!v)return;const r=v.getBoundingClientRect();
  const box=document.createElement("div");box.className="el-shots";box.setAttribute("aria-hidden","true");box.style.top=Math.max(8,Math.min(innerHeight-120,r.bottom-8))+"px";box.style.right=Math.max(8,innerWidth-r.right+6)+"px";
  box.innerHTML=`<div class="el-shot${or?" or":""}">${txt}</div>`;document.body.appendChild(box);setTimeout(()=>box.remove(),2600);}

function cadre(sid,ep,kicker,pts){const C=X(sid,ep);
  $("#main").className="s-"+sid;
  $("#main").innerHTML=`<div class="lp s-${sid}"><div class="lp-top"><a class="lp-x" href="${base(sid,ep)}" aria-label="Quitter (tu reprendras ici)">✕</a>${jauge(C,pts,"xp-j").split("</div>")[0]}</div><span class="lp-n" id="xp-ch">${horloge(ecoule(sid,ep))}</span></div>
   <div class="lp-kicker">${kicker}</div><div class="lp-body" id="lpb"></div><div class="lp-foot" id="xp-pied"></div></div>`;
  queueMicrotask(()=>document.body.classList.add("in-lesson"));window.scrollTo(0,0);lance(sid,ep);}
const pied=h=>{$("#xp-pied").innerHTML=h;};
const presse=(sid,ep)=>ecoule(sid,ep)>presseMin(X(sid,ep))*60e3?`<a class="btn" href="${base(sid,ep)}/sujet">Passer au sujet express</a>`:"";

/* trop flou : la leçon liée à l'exercice de la notion ; une base qui manque (fractions, puissances…) : la feuille de 5 min de rappels.js,
   dans la matière si elle y est. La place dans le parcours est gardée */
const lienLecon=(sid,n)=>{const g=n.exo&&GEN.par[n.exo.g],l=(g&&g.lecons||[]).map(id=>((A.LES||{})[sid]||[]).find(x=>x.id===id)).find(Boolean);
  return l?`Trop flou ? <a href="#/lecon/${sid}/${l.id}">La leçon pas à pas</a>, ${l.min} min.`:"";};
const lienBase=(sid,k)=>{const f=(window.BASES||{})[k];if(!f)return "";const s=(SUBJ[sid].pages||[]).some(p=>p.id==="rappel-"+k)?sid:f[0];
  return `Une base te manque ? <a href="#/${s}/p/rappel-${k}">${f[1]}, en ${f[2]} min</a>.`;};
const aideNotion=(sid,n,C)=>{const L=[C&&C.aide,lienLecon(sid,n),n.base?lienBase(sid,n.base):""].filter(Boolean);return L.length?`<p class="muted">${L.join(" ")} Ta place ici est gardée.</p>`:"";};
/* la séance du jour en cours, si cette notion en fait partie */
const enSeance=(sid,ep,id)=>{const o=seLit();return o&&!o.fin&&o.sid===sid&&o.ep===ep&&o.ids.includes(id)?o:null;};
/* quand s'arrêter : à la fin du bloc, le bloc suivant du jour ou « c'est fini » ; au milieu, une pause toutes les 25 min de travail (chrono du parcours) */
function motPause(se,finBloc,ms){
  if(finBloc){let J=null;try{J=A.blocsDuJour();}catch(x){}
    return J?`<p id="xp-pause"><b>Bloc fini.</b> Fais 5 min de pause, loin de l'écran. Il reste un bloc aujourd'hui : ${J.N[0].ids.length?`${J.N[0].ids.length} notion${J.N[0].ids.length>1?"s":""}`:J.N[0].h?"la feuille d'une heure":"le sujet express"}, ${J.N[0].min} min.</p>`:`<p id="xp-pause"><b>C'est fini pour aujourd'hui.</b> Repose-toi : la suite est déjà placée sur tes prochains jours.</p>`;}
  if(ms-(se.ms0||0)<SEANCE*60e3)return "";se.ms0=ms;seEcrit(se);
  return `<p id="xp-pause"><b>${SEANCE} minutes de travail.</b> Si tu fatigues, fais 5 min de pause : ta place est gardée.</p>`;}
function notion(sid,ep){const C=X(sid,ep),p=posDe(sid,ep),N=C.notions.length;if(p.i>=N)return sujet(sid,ep);
  const n=C.notions[p.i],B=bilan(sid,ep),S=SUBJ[sid],s0=enSeance(sid,ep,n.id),rang=s0?s0.ids.indexOf(n.id)+1:p.i+1,sur=s0?s0.ids.length:N;/* dans la séance, on compte les notions du bloc, pas les dix du parcours */
  cadre(sid,ep,p.st>=2?`${rang}/${sur} · ${virg(n.pts)} pt${n.pts>1?"s":""} · ${exoMin(n)} min`:`Notion ${rang} sur ${sur}${s0?" de ta séance":""} · ${virg(n.pts)} point${n.pts>1?"s":""} ${C.du} · ${n.ou}`,B.pts);const b=$("#lpb");
  if(p.st===0&&n.niv==="revoir"&&p.rv!==n.id){p.rv=n.id;p.st=2;garde(sid,ep,p);}
  const va=st=>{tic();const q=posDe(sid,ep);q.st=st;garde(sid,ep,q);notion(sid,ep);};
  if(p.st===0){b.innerHTML=tx(`<p class="prekick">L'essentiel · ${virg(Math.max(1,n.lect))} min</p><h2>${n.t}</h2>${n.ess}${aideNotion(sid,n,C)}`);
    pied(`${presse(sid,ep)}<button class="btn pri big" id="xp-go">La méthode ${C.du}</button>`);$("#xp-go").addEventListener("click",()=>va(1));return;}
  if(p.st===1){b.innerHTML=tx(`<p class="prekick">La méthode ${C.du}</p><h2>${n.t}</h2>${n.meth}${n.piege?`<div class="piege"><b>Le piège.</b>${/^\s*<(p|ul|ol)[ >]/.test(n.piege)?n.piege:`<p>${n.piege}</p>`}</div>`:""}`);/* le piège après la méthode : il cite souvent son exemple */
    pied(`<button class="btn" id="xp-av">Revoir l'essentiel</button><button class="btn pri big" id="xp-go">À toi : l'exercice</button>`);
    $("#xp-av").addEventListener("click",()=>va(0));$("#xp-go").addEventListener("click",()=>va(2));return;}
  const fini=r=>{const nouveau=r.ok&&!B.ok[n.id],H=heure(C);
    const ev={k:"cch",s:sid,ep,n:n.id,nt:n.t,ok:r.ok?1:0,part:Math.round(r.part*100)/100,ms:r.ms};A.emit(ev);
    if(window.ENT){try{ENT.shot(ev);ENT.pastille();}catch(x){}}
    tic();const q=posDe(sid,ep);q.k=(q.k||0)+1;if(r.ok){q.i=p.i+1;q.st=0;}else q.st=2;garde(sid,ep,q);
    if(nouveau){const av=palier(C,B.pts),ap=palier(C,B.pts+n.pts);if(n.pts>0)setTimeout(()=>etiquette(`+${virg(n.pts)} pt${n.pts>1?"s":""} ${C.du}`),300);
      if(ap&&ap!==av)setTimeout(()=>etiquette(ap[1]+" !",true),1300);
      const bar=$(".xp-j i");if(bar)setTimeout(()=>{bar.style.width=Math.min(100,(B.pts+n.pts)/20*100)+"%";},200);}
    const se=enSeance(sid,ep,n.id),dansSe=!!se,nx=dansSe?se.ids[se.ids.indexOf(n.id)+1]:null,kx=nx?C.notions.findIndex(m=>m.id===nx):-1;
    const suite=dansSe?(kx>=0?`Suite de ta séance : ${C.notions[kx].t}`:se.rouges?"Fin de la séance : tes cartes en rouge":"Fin de la séance"):p.i+1<N?`Notion suivante : ${C.notions[p.i+1].t}`:"Le sujet express";
    if(dansSe&&kx<0)envoie();/* le temps du bloc compte tout de suite : ce message et l'accueil disent la même chose */
    const msg=(r.ok?(nouveau?`<p class="muted">${virg(B.pts+n.pts)} points ${C.du} sur 20 assurés.</p>`:""):`<p class="muted">Refais-en un tout de suite, avec d'autres nombres : c'est là que ça rentre. ${lienLecon(sid,n)}</p>`)+(dansSe?tx(motPause(se,r.ok&&kx<0,q.ms)):H&&p.i+1===H.k?`<p id="xp-fin1h"><b>Ton heure est finie.</b> Tu as vu ce qui rapporte le plus : ${virg(H.pts)} points sur 20. Tu peux t'arrêter ici, ta place est gardée. <a href="#/">Retour à l'accueil</a></p>`:"");
    $("#xp-fb").insertAdjacentHTML("beforeend",msg);const pause=!!$("#xp-pause");
    pied(r.ok?pause&&kx>=0?`<a class="btn" href="#/">Faire une pause</a><button class="btn pri big" id="xp-go">Continuer</button>`:`<button class="btn" id="xp-re">Encore un, pour être sûr</button><button class="btn pri big" id="xp-go">${suite}</button>`
      :`<button class="btn" id="xp-go">Passer à la suite</button><button class="btn pri big" id="xp-re">Refais-en un</button>`);
    $("#xp-go").addEventListener("click",()=>{if(dansSe){if(kx>=0){const q=posDe(sid,ep);q.i=kx;q.st=0;garde(sid,ep,q);notion(sid,ep);}else{se.fin=1;seEcrit(se);location.hash=se.rouges?"#/"+sid+"/cartes/rouge":"#/";}return;}
      const q=posDe(sid,ep);q.i=p.i+1;q.st=0;garde(sid,ep,q);notion(sid,ep);});
    const re=$("#xp-re");if(re)re.addEventListener("click",()=>{const q=posDe(sid,ep);q.i=p.i;q.st=2;garde(sid,ep,q);notion(sid,ep);});};
  b.innerHTML=(n.niv==="revoir"?tx(`<p class="muted"><b>Déjà vu, l'exercice d'abord.</b> ${n.rap} <button class="linkbtn" type="button" id="xp-rv">Revoir la méthode</button></p>`):"")+`<div id="xp-ex"></div><div id="xp-fb"></div>`;
  const rv=$("#xp-rv");if(rv)rv.addEventListener("click",()=>va(1));
  pied(presse(sid,ep));
  if(n.rappel)rappel($("#xp-ex"),n.rappel,r=>{$("#xp-fb").innerHTML=`<div class="verdict ${r.ok?"ok":"no"}">${r.ok?"Bien : tu l'as.":"Pas encore : relis-la, puis réécris-la de mémoire."}</div>`;fini(r);},C.t);
  else{const e=ENT.exoDans($("#xp-ex"),{g:n.exo.g,lv:n.exo.lv,gr:graine(sid,ep,n.id,p.k||0)},r=>{$("#xp-fb").innerHTML=`<div class="verdict ${r.ok?"ok":"no"}">${r.ok?"Notion réussie.":"Notion pas encore réussie."}</div>`;fini(r);},{origine:C.t,sobre:1});
    if(!e)pied(`<button class="btn pri big" id="xp-go">Passer à la suite</button>`),$("#xp-go").addEventListener("click",()=>{const q=posDe(sid,ep);q.i=p.i+1;q.st=0;garde(sid,ep,q);notion(sid,ep);});}}

/* une question de cours à réécrire de mémoire, puis comparée */
function rappel(host,R,fin,orig){const t0=Date.now();
  host.innerHTML=tx(`${/^\s*</.test(R.q)?`<div class="lq lq-long">${R.q}</div>`:`<p class="lq">${R.q}</p>`}<div class="paper"><p><b>Sur ta feuille</b>, de mémoire, puis compare.</p></div><div class="acts"><button class="btn pri" id="xr-v">Voir la réponse</button></div><div id="xr-r"></div>`);
  host.querySelector("#xr-v").addEventListener("click",()=>{host.querySelector("#xr-v").parentNode.remove();
    host.querySelector("#xr-r").innerHTML=tx(`<h3>La réponse</h3>${R.r}<div class="acts"><button class="btn" id="xr-n">Pas tout à fait</button><button class="btn pri" id="xr-o">Je l'avais, tout</button></div>`);
    const fait=ok=>{host.querySelectorAll("#xr-r .acts").forEach(x=>x.remove());A.logRep({o:orig||"le CC en 1 h",s:R.sid||"",enonce:A.brut(R.q),reponse:ok?"je l'avais":"pas tout à fait",ok:ok?1:0,ms:Date.now()-t0});fin({ok,part:ok?1:0,ms:Date.now()-t0});};
    host.querySelector("#xr-o").addEventListener("click",()=>fait(true));host.querySelector("#xr-n").addEventListener("click",()=>fait(false));});}

function sujet(sid,ep,depart){const C=X(sid,ep),N=C.notions.length;let p=posDe(sid,ep);
  if(depart&&p.i<N){p.i=N;p.st=0;p.bq=0;p.bres=[];garde(sid,ep,p);}
  const B=bilan(sid,ep),Q=C.blanc,sur=surBlanc(C);
  if(p.st===0||p.bq>=Q.length&&!p.bres.length){cadre(sid,ep,`Le sujet express · ${Q.length} questions · noté sur ${sur}`,B.pts);
    $("#lpb").innerHTML=tx(`<p class="prekick">Comme ${C.au} · ${minBlanc(C)} min</p><h2>Le sujet express</h2><p>${C.blancLead}</p><div class="el-bar">${Q.map((q,k)=>`<div><span>${k+1}. ${q.t}<small>${q.ou}</small></span><b>${virg(q.pts)} pts</b></div>`).join("")}</div>`);
    pied(`<button class="btn pri big" id="xp-go">Commencer le sujet</button>`);
    $("#xp-go").addEventListener("click",()=>{tic();const q=posDe(sid,ep);q.i=N;q.st=1;q.bq=0;q.bres=[];garde(sid,ep,q);sujet(sid,ep);});return;}
  if(p.bq>=Q.length)return note(sid,ep);
  const q=Q[p.bq];
  cadre(sid,ep,`Le sujet express · question ${p.bq+1} sur ${Q.length} · ${virg(q.pts)} points · ${q.ou}`,B.pts);
  $("#lpb").innerHTML=`<p class="prekick">${q.t} · ${exoMin({exo:q})} min</p><div id="xp-ex"></div><div id="xp-fb"></div>`;pied("");
  ENT.exoDans($("#xp-ex"),{g:q.g,lv:q.lv,gr:graine(sid,ep,"blanc",p.bk||0,p.bq)},r=>{tic();const z=posDe(sid,ep);z.bres[p.bq]=Math.round(r.part*100)/100;z.bq=p.bq+1;garde(sid,ep,z);
    $("#xp-fb").innerHTML=`<div class="verdict ${r.ok?"ok":"no"}">${virg(r.part*q.pts)} sur ${virg(q.pts)}</div>`;
    pied(`<button class="btn pri big" id="xp-go">${p.bq+1<Q.length?"Question suivante":"Voir ma note"}</button>`);$("#xp-go").addEventListener("click",()=>sujet(sid,ep));},{origine:C.t+" : le sujet express",sobre:1});}

function note(sid,ep){const C=X(sid,ep),p=posDe(sid,ep),Q=C.blanc,sur=surBlanc(C),B0=bilan(sid,ep);
  const brut=Q.reduce((s,q,k)=>s+(p.bres[k]||0)*q.pts,0),n=Math.round(brut/sur*20*4)/4;
  tic();const ms=p.ms;A.emit({k:"cchb",s:sid,ep,note:n,ms,res:p.bres.slice()});if(window.ENT){try{ENT.pastille();}catch(x){}}
  const res=p.bres.slice();garde(sid,ep,Object.assign({},p,{bq:0,bres:[],bk:(p.bk||0)+1,st:0}));arrete();
  const R=palier(C,n),rates=C.notions.filter(x=>!bilan(sid,ep).ok[x.id]),mn=Math.round(ms/60e3);
  $("#main").className="s-"+sid;document.body.classList.remove("in-lesson");
  $("#main").innerHTML=`<div class="page lp-end s-${sid}"><p class="kick">${C.t}</p><h1>${R?R[1]:"Pas encore la moyenne"}</h1>
   <p class="score">${virg(n)} / 20</p><p class="lead">Une estimation de ta note avec ce sujet express${B0.meilleur!=null&&n>B0.meilleur?`, ta meilleure jusqu'ici (avant : ${virg(B0.meilleur)})`:""}. Chrono du parcours : ${mn} min${mn>maxMin(C)?` (prévu : ${prevu(C)} min)`:""}.</p>
   <div class="el-bar">${Q.map((q,k)=>`<div${res[k]?"":` class="zero"`}><span>${q.t}<small>${q.ou}</small></span><b>${virg((res[k]||0)*q.pts)} / ${virg(q.pts)}</b></div>`).join("")}</div>
   ${rates.length?`<p>À reprendre d'abord : ${rates.slice(0,3).map(x=>x.t).join(", ")}${rates.length>3?"…":"."}</p>`:""}
   <div class="acts"><a class="btn pri big" href="${base(sid,ep)}/sujet">Un autre sujet express (d'autres nombres)</a>${rates.length?`<a class="btn" href="${base(sid,ep)}/notion/${rates[0].id}">Reprendre : ${rates[0].t}</a>`:""}${X(sid,ep+"plus")?`<a class="btn" href="${base(sid,ep+"plus")}">Si tu as le temps : la suite</a>`:""}<a class="btn" href="#/">Retour à aujourd'hui</a></div></div>`;}

function route(sid,ep,parts){const C=X(sid,ep);if(!C||!SUBJ[sid]){location.replace("#/entrainer");return;}
  const a=parts[0];
  if(!a)return accueil(sid,ep);
  if(a==="go"&&C.chemin&&C.notions.some(n=>!bilan(sid,ep).ok[n.id])){location.replace(base(sid,ep)+"/seance");return;}
  if(a==="go"){const p=posDe(sid,ep);return p.i>=C.notions.length?sujet(sid,ep):notion(sid,ep);}
  if(a==="n"){const k=+parts[1],p=posDe(sid,ep);if(k>=0&&k<C.notions.length&&p.i!==k){p.i=k;p.st=0;garde(sid,ep,p);}return notion(sid,ep);}
  if(a==="sujet"){const p=posDe(sid,ep);if(p.i<C.notions.length||p.st===0||p.bq>=C.blanc.length){p.i=C.notions.length;p.st=0;p.bq=0;p.bres=[];garde(sid,ep,p);}return sujet(sid,ep);}
  if(a==="notion"&&parts[1]){const k=C.notions.findIndex(n=>n.id===parts[1]);if(k>=0){const p=posDe(sid,ep);p.i=k;p.st=parts[2]==="exo"&&C.notions[k].exo?2:0;garde(sid,ep,p);}return notion(sid,ep);}
  if(a==="seance"){const S0=seance();if(S0&&S0.sid===sid&&S0.ep===ep&&S0.sujet){location.replace(S0.h||base(sid,ep)+"/sujet");return;}
    const bon=S0&&S0.sid===sid&&S0.ep===ep&&S0.ids.length,ok=bilan(sid,ep).ok,se=seLit(),reprise=se&&se.sid===sid&&se.ep===ep&&!se.fin&&se.ids.some(id=>!ok[id]);
    /* le planning a changé entre l'affichage du bouton et le clic (le temps du jour vient d'être compté) : on ouvre quand même un bloc de cette matière */
    const ids=bon?S0.ids:[];if(!bon&&!reprise){let t=0;for(const n of C.notions){if(ok[n.id])continue;const m=minNotion(n);if(ids.length&&t+m>30)break;ids.push(n.id);t+=m;}if(!ids.length){location.replace(base(sid,ep));return;}}
    const o=reprise?se:{jour:A.today(),sid,ep,ids,rouges:bon?S0.rouges:0};o.ms0=posDe(sid,ep).ms;seEcrit(o);
    const id=o.ids.find(x=>!bilan(sid,ep).ok[x])||o.ids[0],k=C.notions.findIndex(n=>n.id===id),p=posDe(sid,ep);if(p.i!==k){p.i=k;p.st=0;garde(sid,ep,p);}return notion(sid,ep);}
  accueil(sid,ep);}

/* l'entrée : une carte en haut d'Aujourd'hui, de S'entraîner et de la page de la matière, les jours qui précèdent l'épreuve */
function proche(){const L=[];Object.keys(window.EXPRESS||{}).forEach(sid=>{const S=SUBJ[sid];if(!S)return;const E=A.exam(S);if(!E||!window.EXPRESS[sid][E.id])return;
  const j=(new Date(E.day+"T12:00")-new Date(A.today()+"T12:00"))/864e5;const C=X(sid,E.id);if(j>=0&&(j<=(E.report?14:10)||maxMin(C)>=90))L.push({sid,ep:E.id,E,j});/* reportée : posée à 14 jours ; examen en 1 h 30 ou 2 h : dès maintenant (76a) */});return L.sort((a,b)=>a.j-b.j);}
/* choix 70a : sur Aujourd'hui, la note que tu sais déjà aller chercher à chaque épreuve proche (estimation du site, ou le CC en 1 h si c'est plus) */
function notes(pg){if(pg.querySelector(".xp-notes"))return "";const t0=A.today(),L=[];
  A.SIDS.forEach(sid=>{const S=SUBJ[sid],E=A.exam(S);if(!E||E.off||!E.day)return;if(A.examStart(S)<=A.NOW())return;const j=(new Date(E.day+"T12:00")-new Date(t0+"T12:00"))/864e5;if(j<0||j>21)return;
    let v=null;try{const e=A.estime(sid);if(e)v=e.note;}catch(x){}const C=X(sid,E.id);if(C){const b=bilan(sid,E.id).pts;if(v==null||b>v)v=b;}L.push({sid,S,E,j,v});});
  if(!L.length)return "";L.sort((a,b)=>a.j-b.j);
  const ligne=x=>{const n=x.v==null?null:Math.round(x.v*2)/2;
    return `<div class="s-${x.sid}"><span>${x.S.name} · ${x.E.label} ${x.E.report?"reporté":A.dayName(x.E.day,false,true)}<small>${n==null?`à estimer : <a href="#/${x.sid}/niveau">Où j'en suis en ${x.S.name}</a>`:n>=14?"Bonne note":n>=10?"Moyenne assurée":`moyenne à 10 (encore ${virg(10-n)})`}</small><span class="lp-bar xp-ligne"><i style="width:${n==null?0:Math.min(100,n*5)}%"></i></span></span><b>${n==null?"?":virg(n)} / 20</b></div>`;};
  return `<section class="el-recap xp-notes"><p class="prekick">Tes notes, d'après ce que tu sais faire</p><div class="el-bar">${L.slice(0,4).map(ligne).join("")}</div></section>`;}
function carte(){const main=$("#main");if(!main)return;const pg0=main.querySelector(".page");
  if(pg0&&(location.hash||"#/").replace(/^#\/?/,"")===""&&!pg0.querySelector(".xp-notes")){const h=notes(pg0);if(h){const pr=pg0.querySelector(".tiroir.prog"),h1=pg0.querySelector("h1");if(pr)pr.insertAdjacentHTML("afterend",h);else if(h1)h1.insertAdjacentHTML("afterend",h);}}
  const h=(location.hash||"#/").slice(2).split("/").filter(Boolean);
  if(h[0]==="lecon"&&SUBJ[h[1]]&&h[2])return encadreLecon(main,h[1],h[2]);
  if(main.querySelector(".xp-carte:not(.xp-niveau),.xp-vers"))return;
  const pg=main.querySelector(".page");if(!pg)return;
  if(!h.length)return accueilJour(pg);
  const L=h.length===1&&SUBJ[h[0]]?aVenir(h[0]):proche().filter(x=>!h.length||h[0]==="entrainer"&&h.length===1);if(!L.length)return;
  const html=L.map(x=>{const C=X(x.sid,x.ep),B=bilan(x.sid,x.ep),p=posDe(x.sid,x.ep),quand=x.j===0?"aujourd'hui":x.j===1?"demain":A.dayName(x.E.day,false,true);
    /* la feuille seulement sur la page de sa matière : dans « S'entraîner », huit cartes de plus noyaient la page */
    return `${h[0]===x.sid&&(SUBJ[x.sid].fiches||{})[x.ep]||""}<section class="el-recap xp-carte"><p class="prekick">${x.E.label} ${SUBJ[x.sid].name} ${quand}${x.E.start?" à "+x.E.start.replace(":00"," h").replace(":"," h "):""}</p><p><b>${C.t}</b> : ${C.carte}</p>${jauge(C,B.pts)}<div class="acts"><a class="btn pri big" href="${base(x.sid,x.ep)}/go">${C.chemin?"La séance du jour":p.ms?"Reprendre":`Commencer · ${dureeTxt(C)} chrono`}</a><a class="btn" href="${base(x.sid,x.ep)}">Le parcours</a>${lien1h(x.sid,x.ep)}</div></section>`;}).join("");
  const h1=pg.querySelector("h1");let apres=h1;if(apres&&apres.nextElementSibling&&apres.nextElementSibling.matches(".hlead,.lead"))apres=apres.nextElementSibling;
  if(h.length===1&&SUBJ[h[0]]&&h1)apres=h1;
  if(apres)apres.insertAdjacentHTML("afterend",html);else pg.insertAdjacentHTML("afterbegin",html);
  if(h.length===1&&SUBJ[h[0]])replie(pg,"Le reste de la matière : leçons, fiches, annales");}

/* choix 80a et 81a (24/11 au soir) : sur Aujourd'hui, rien ne change en haut ; sous l'emploi du temps, la séance du jour en une petite carte
   et une ligne vers « Tes parcours » ; les notes estimées et le temps gagné sous le programme du jour */
const nomCourt=sid=>({algo:"Algo",rai:"Raisonnement",lin:"Algèbre",geo:"Géométrie",calc:"Calculus",ana:"Analyse",pf:"PF",usi:"USI",aut:"Automates"})[sid]||SUBJ[sid].name;
const quandEp=x=>x.E.report?"reporté":A.dayName(x.E.day,false,true);
function accueilJour(pg){const L=proche(),S0=seance(),G=gagne(),BL=aBilanner(),/* jamais le jour ni la veille d'une autre épreuve (8a), ni un jour de repos */
  t0=A.today(),pris=A.REPOS[t0]||A.epreuvesDu(t0).length||A.epreuvesDu(A.addDays(t0,1)).length,XB=window.ENT&&ENT.blancs&&!pris?ENT.blancs().filter(x=>x.j===2):[],SO=A.soirPropose?A.soirPropose():null;
  const edt=[...pg.querySelectorAll(".tiroir")].find(t=>/^Emploi du temps/.test((t.querySelector(".tiroir__title")||{}).textContent||"")),pr=pg.querySelector(".tiroir.prog");
  const ici=edt||pr;if(ici)lignePhotos(ici);if(!ici||!L.length&&!S0&&!BL.length&&!XB.length&&!SO)return;
  /* une seule « séance du jour » : la petite carte se tait quand le gros bouton du haut mène déjà à ce parcours */
  const gb=pg.querySelector(".gobig"),double=S0&&gb&&(gb.getAttribute("href")||"").startsWith(base(S0.sid,S0.ep)+"/");
  ici.insertAdjacentHTML("afterend",(BL.length?carteBilan(BL[0]):"")+XB.map(carteBlanc).join("")+(SO?carteSoir(SO):"")+(S0&&!double?carteSeance(S0):"")+(L.length?`<p class="gomore xp-vers"><a href="#/express">Tes parcours : ${L.map(x=>nomCourt(x.sid)+" "+quandEp(x)).join(" · ")}</a></p>`:""));
  if(G){const nt=pg.querySelector(".xp-notes")||pr;if(nt)nt.insertAdjacentHTML("afterend",`<p class="el-pt xp-gagne"><b>Temps gagné cette semaine : ${hm(G.g)}.</b> Le planning prévoyait ${hm(G.prevu)} de leçons pour ce que tu as réussi en ${hm(G.p)} dans les parcours.</p>`);}}
/* la page « Tes parcours » (#/express) : un parcours par épreuve à venir, de la plus proche à la plus lointaine */
function pageParcours(){const L=A.SIDS.flatMap(sid=>aVenir(sid)).sort((a,b)=>a.j-b.j);
  const C0=L.length?X(L[0].sid,L[0].ep):null,leg=C0?C0.paliers.map(p=>`<b>${p[0]}</b> : ${p[1].charAt(0).toLowerCase()+p[1].slice(1)}`).join(", "):"";
  $("#main").innerHTML=`<div class="page wide"><a class="back" href="#/">‹ Aujourd'hui</a><h1>Tes parcours</h1><p class="lead">Pour chaque épreuve, les exercices qui rapportent le plus de points d'abord, puis un sujet express noté sur 20.${leg?` Sur chaque barre, ${leg}.`:""}</p>${L.map(x=>{const C=X(x.sid,x.ep),B=bilan(x.sid,x.ep),p=posDe(x.sid,x.ep);
    return `<section class="el-recap xp-carte"><p class="prekick">${x.E.label} ${SUBJ[x.sid].name} · ${quandEp(x)}${x.E.start&&!x.E.report?" à "+x.E.start.replace(":00"," h").replace(":"," h "):""}</p><p><b>${C.t}</b> : ${C.carte}</p>${jauge(C,B.pts,"",true)}<div class="acts"><a class="btn pri" href="${base(x.sid,x.ep)}/go">${C.chemin?"La séance du jour":p.ms?"Reprendre":`Commencer · ${dureeTxt(C)} chrono`}</a><a class="btn" href="${base(x.sid,x.ep)}">Le parcours</a>${lien1h(x.sid,x.ep)}</div></section>`;}).join("")||`<p class="muted">Aucune épreuve à venir n'a de parcours.</p>`}</div>`;
  window.scrollTo(0,0);}

/* « un chemin par jour jusqu'à lundi » (30/12) : ce que le planning a posé pour les épreuves qui ont un chemin, un jour par ligne, sous le gros bouton */
const feuilleFaite=(sid,ep)=>A.journal().some(e=>e.k==="f1h"&&e.s===sid&&e.ep===ep);
function carteChemin(P){const EP=Object.keys(window.EXPRESS||{}).flatMap(sid=>{const S=SUBJ[sid],E=S&&A.exam(S),C=E&&X(sid,E.id);return C&&C.chemin&&A.examStart(S)>A.NOW()?[{sid,E,C}]:[];}).sort((a,b)=>a.E.day<b.E.day?-1:1);if(!EP.length)return "";
  const t0=A.today(),fin=EP[EP.length-1].E,court=(sid,n)=>((((window.EVAL||{})[sid]||{themes:[]}).themes.find(T=>T.n===n.id)||{}).c||n.t),jour=d=>d===t0?"Aujourd'hui":d===A.addDays(t0,1)?"Demain":A.dayName(d,false,true).replace(/^./,c=>c.toUpperCase()),L=[];
  EP.forEach(({sid,E,C})=>{const S=SUBJ[sid],par={};P.blocks.forEach(b=>{if(b.sid!==sid)return;b.tasks.forEach(id=>{const t=S.TB[id];if(!/^xp-/.test(id)||!t)return;const o=par[b.day]=par[b.day]||{q:[],min:0,h:""};o.min+=t.min;
      if(t.notions.length)o.q.push(...t.notions.map(i=>court(sid,C.notions.find(n=>n.id===i))));else{o.q.push("la feuille d'une heure");o.h=t.h;}o.un=o.un||t.notions[0];});});
    Object.entries(par).forEach(([d,o])=>L.push({d,o:d+"1",h:`<a class="s-${sid}" href="${d===t0?base(sid,E.id)+"/seance":o.un?base(sid,E.id)+"/notion/"+o.un:o.h}"><span>${jour(d)} · ${nomCourt(sid)}<small>${o.q.join(", ")}</small></span><b>${o.min} min</b></a>`}));
    L.push({d:E.day,o:E.day+"0",h:`<div class="s-${sid}"><span>${jour(E.day)} · Examen ${/^[AÉE]/.test(nomCourt(sid))?"d'":"de "}${nomCourt(sid)}</span><b>${E.start.replace(":00"," h").replace(":"," h ")}</b></div>`});});
  L.sort((a,b)=>a.o<b.o?-1:1);
  const ok=EP.flatMap(({sid,E,C})=>{const B=bilan(sid,E.id).ok;return C.notions.filter(n=>B[n.id]).map(n=>court(sid,n)).concat(feuilleFaite(sid,E.id)?["la feuille d'"+nomCourt(sid)]:[]);});
  return tx(`<section class="el-recap xp-chemin"><p class="prekick">Ton chemin jusqu'à ${A.dayName(fin.day).split(" ")[0]}</p>${ok.length?`<p class="el-pt"><b>Déjà fait :</b> ${ok.join(", ")}.</p>`:""}<div class="el-bar">${L.map(x=>x.h).join("")}</div><p class="muted">D'après ton évaluation, à ta vitesse. Un jour raté se replace tout seul.</p></section>`);}

/* choix 73a : la séance du jour, le plus court chemin vers la note : les notions pas encore réussies de l'épreuve la plus proche (25 min au plus), puis les cartes en rouge */
const SEKEY="rev-s1-seance",SEANCE=25;
const seLit=()=>{try{const o=JSON.parse(localStorage.getItem(SEKEY)||"null");return o&&o.jour===A.today()?o:null;}catch(x){return null;}};
const seEcrit=o=>{try{localStorage.setItem(SEKEY,JSON.stringify(o));}catch(x){}};
const rouges=sid=>{const S=SUBJ[sid],st=A.ST&&A.ST[sid];return S&&st&&st.review&&S.ORDER?S.ORDER.filter(c=>st.review[c.id]).length:0;};
/* quand le planning pose des blocs du parcours aujourd'hui, la séance est le premier bloc, avec les notions qu'annonce le gros bouton ; les cartes en rouge viennent après le dernier */
function seance(){if(A.REPOS[A.today()])return null;const J=A.blocsDuJour();
  if(J&&X(J.sid,J.ep)){const E=A.exam(SUBJ[J.sid]),x={sid:J.sid,ep:J.ep,E,j:Math.round((new Date(E.day+"T12:00")-new Date(A.today()+"T12:00"))/864e5)},b=J.N[0],r=J.N.length>1?0:Math.min(rouges(J.sid),10);
    return {sid:J.sid,ep:J.ep,x,C:X(J.sid,J.ep),B:bilan(J.sid,J.ep),ids:b.ids.slice(),rouges:r,sujet:!b.ids.length,h:b.h,min:Math.max(5,Math.round(b.min+r*0.5))};}
  const x=proche()[0];if(!x)return null;const C=X(x.sid,x.ep),B=bilan(x.sid,x.ep),r=Math.min(rouges(x.sid),10),ids=[],R=aRevoir(x.sid);let t=r*0.5;
  for(const n of C.notions.slice().sort((a,b)=>!!R[b.id]-!!R[a.id])){if(B.ok[n.id])continue;const m=minNotion(n);if(ids.length&&t+m>SEANCE)break;ids.push(n.id);t+=m;}
  if(!ids.length&&!r)return null;return {sid:x.sid,ep:x.ep,x,C,B,ids,rouges:r,min:Math.max(5,Math.round(t))};}
function carteSeance(S0){const {x,C,B,ids,rouges:r}=S0,quand=x.j===0?"aujourd'hui":x.j===1?"demain":A.dayName(x.E.day,false,true),fait=(seLit()||{}).fin;
  const de=/^[aeiouyéèêàâîôûh]/i.test(nomCourt(x.sid))?"d'":"de ",quoi=ids.length?`${ids.length} ${ids.length>1?"exercices":"exercice"} ${duLab(x.E)} ${de}${nomCourt(x.sid)} (${quand}) que tu ne sais pas encore faire${r?`, puis ${r} carte${r>1?"s":""} en rouge`:""}.`:`Le parcours ${duLab(x.E)} ${de}${nomCourt(x.sid)} est réussi : il reste ${r} carte${r>1?"s":""} en rouge.`;
  const go=ids.length?`${base(x.sid,x.ep)}/seance`:`#/${x.sid}/cartes/rouge`;
  return `<section class="el-recap xp-carte xp-seance"><p class="prekick">Ta séance du jour${fait?" (faite : encore une ?)":""} · ${S0.min} min</p><p>${quoi}</p><div class="acts"><a class="btn pri" href="${go}">Commencer</a></div></section>`;}
/* choix 78a : les leçons dont toutes les notions du parcours de la prochaine épreuve sont réussies, avec le jour de la réussite */
function leconsReussies(sid){const S=SUBJ[sid],E=S&&A.exam(S),C=E&&X(sid,E.id),R={};if(!C)return R;const quand={},par={};
  A.journal().forEach(e=>{if(e.k==="cch"&&e.s===sid&&paire(E.id).includes(e.ep)&&e.ok&&!quand[e.n])quand[e.n]=e.t;});
  C.notions.forEach(n=>{const g=n.exo&&GEN.par[n.exo.g];(g&&g.lecons||[]).forEach(l=>{(par[l]=par[l]||[]).push(n.id);});});
  Object.entries(par).forEach(([l,ids])=>{if(ids.every(id=>quand[id]))R[l]=A.ymd(new Date(Math.max(...ids.map(id=>quand[id]))));});return R;}
/* choix 79a : le temps gagné cette semaine, calculé : les minutes que le planning prévoyait pour les leçons réussies dans les parcours cette semaine,
   moins le temps passé sur ces notions (exercices mesurés, lecture prévue) ; rien si le calcul n'a pas de base */
function gagne(){const d=new Date(A.today()+"T12:00"),lun=A.ymd(new Date(d.getTime()-((d.getDay()+6)%7)*864e5));let prevu=0,passe=0;const vus={},lus={};
  Object.keys(window.EXPRESS||{}).forEach(sid=>{const S=SUBJ[sid],E=S&&A.exam(S),C=E&&X(sid,E.id);if(!C)return;
    Object.entries(leconsReussies(sid)).forEach(([l,j])=>{const T=S.TB&&S.TB["L-"+l];if(j>=lun&&T&&T.min&&!vus[sid+l]){vus[sid+l]=1;prevu+=T.min;}});
    A.journal().forEach(e=>{if(e.k==="cch"&&e.s===sid&&e.ep===E.id&&A.ymd(new Date(e.t))>=lun){passe+=(e.ms||0)/60e3;const n=C.notions.find(m=>m.id===e.n);if(n&&!lus[sid+n.id]){lus[sid+n.id]=1;passe+=n.lect||0;}}});});
  const p=Math.round(passe),g=Math.round(prevu-p);return prevu&&g>0?{g,prevu,p}:null;}
const hm=m=>m>=60?Math.floor(m/60)+" h"+(m%60?" "+String(m%60).padStart(2,"0"):""):m+" min";
/* choix 75a : sur la page d'une matière, un parcours par épreuve à venir */
function aVenir(sid){const S=SUBJ[sid],t0=A.today(),L=[];if(!S||!window.EXPRESS||!window.EXPRESS[sid])return L;
  (A.examsOf?A.examsOf(S):S.exams||[]).forEach((e0,i)=>{const E=A.examAt?A.examAt(S,i):e0;if(!E||E.off||!E.day||!window.EXPRESS[sid][E.id])return;const j=(new Date(E.day+"T12:00")-new Date(t0+"T12:00"))/864e5;
    if(j>0||j===0&&!(/^\d\d:\d\d$/.test(E.end||"")&&A.NOW()>=new Date(E.day+"T"+E.end)))L.push({sid,ep:E.id,E,j});});
  return L.sort((a,b)=>a.j-b.j);}
/* le reste de la page, replié derrière un bouton (73a, 75a) ; déplié, il le reste jusqu'à la fin de la visite */
function replie(pg,lib){let dep=false;try{dep=sessionStorage.getItem("rev-s1-deplie")===location.hash;}catch(x){}if(dep||pg.querySelector(".xp-reste"))return;
  const cach=[...pg.children].filter(x=>!x.matches("h1,.hlead,.lead,.back,.stitle,.kick,.xp-carte,.xp-gagne"));if(!cach.length)return;
  cach.forEach(x=>{x.dataset.xpAvant=x.style.display;x.style.display="none";});
  pg.insertAdjacentHTML("beforeend",`<div class="acts xp-reste"><button class="btn">${lib}</button></div>`);
  pg.querySelector(".xp-reste button").addEventListener("click",()=>{try{sessionStorage.setItem("rev-s1-deplie",location.hash);}catch(x){}cach.forEach(x=>{x.style.display=x.dataset.xpAvant||"";});pg.querySelector(".xp-reste").remove();});}
/* choix 74a : en haut d'une leçon liée au parcours de la prochaine épreuve, ce qu'elle rapporte ; une fois par visite */
let LVU=null;
function notionsDeLecon(sid,lid){const S=SUBJ[sid],E=S&&A.exam(S);if(!E)return null;
  for(const ep of paire(E.id)){const C=X(sid,ep),NS=C?C.notions.filter(n=>n.exo&&GEN.par[n.exo.g]&&(GEN.par[n.exo.g].lecons||[]).includes(lid)):[];if(NS.length)return {sid,ep,E,C,NS};}
  return null;}
/* la séance du jour est faite et le planning n'a plus de bloc aujourd'hui : l'accueil dit « C'est fini », comme la fin du bloc */
const seanceFinie=()=>{const o=seLit();if(!o||!X(o.sid,o.ep))return false;const ok=bilan(o.sid,o.ep).ok;return (o.fin||o.ids.every(id=>ok[id]))&&!A.blocsDuJour();};
/* une leçon ouverte depuis la séance du jour (« Trop flou ? ») : la croix ramène à la séance, pas à la liste des leçons */
const retourSeance=(sid,lid)=>{const o=seLit(),C=o&&!o.fin&&o.sid===sid&&X(sid,o.ep);return C&&C.notions.some(n=>o.ids.includes(n.id)&&n.exo&&(GEN.par[n.exo.g].lecons||[]).includes(lid))?base(sid,o.ep)+"/seance":"";};
function encadreLecon(main,sid,lid){if(LVU===location.hash||main.querySelector(".xp-lecon"))return;const D=notionsDeLecon(sid,lid);if(!D)return;
  const pg=main.querySelector(".page")||main,B=bilan(D.sid,D.ep),pts=D.NS.reduce((s,n)=>s+n.pts,0);LVU=location.hash;
  const html=`<section class="el-recap xp-lecon"><p class="prekick">Elle prépare ${virg(pts)} point${pts>1?"s":""} ${duLab(D.E)}</p><p>Dans le parcours : ${D.NS.map(n=>n.t.charAt(0).toLowerCase()+n.t.slice(1)).join(", ")}. La leçon, puis <b>un exercice du niveau ${duLab(D.E)}</b> à faire avant de voir la correction.</p>${jauge(D.C,B.pts)}</section>`;
  const h1=pg.querySelector("h1");if(h1)h1.insertAdjacentHTML("afterend",html);else pg.insertAdjacentHTML("afterbegin",html);}

/* SE4a (sa réponse du 30/11) : le soir d'une épreuve, matin envoie une notif qui ouvre #/bilan, et Aujourd'hui garde une carte
   jusqu'au bilan (7 jours au plus). Il coche les notions tombées et comment ça s'est passé : événement bep {s, ep, n:{id:"r"|"m"|"x"}, autre, res}.
   Ensuite, chaque notion tombée compte comme une réponse sur son thème (diag), et à l'épreuve suivante de la matière, les notions
   qui ont le même exercice ou le même thème qu'une notion ratée ou à moitié passent en tête de la séance du jour. */
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const deNom=sid=>/^[aeiouyéèêàâîôûh]/i.test(nomCourt(sid))?"d'":"de ";
/* « du CC2 », mais « de l'examen » */
const leLab=(E,A0)=>/^[eé]/i.test(E.label||"")?(A0?"L'":"l'")+E.label.toLowerCase():(A0?"Le ":"le ")+(E.label||"CC"),duLab=E=>leLab(E).replace(/^le /,"du ").replace(/^l'/,"de l'");
const duEp=b=>{const E=epDe(b.s,b.ep);return E?duLab(E):"";};
const bils=()=>{const m={};A.journal().forEach(e=>{if(e.k==="bep"&&e.ep)m[e.s+"/"+e.ep]=e;});return m;};
const epDe=(sid,ep)=>{const S=SUBJ[sid],i=(A.examsOf(S)||[]).findIndex(e=>e.id===ep);return i>=0?A.examAt(S,i):null;};
function aBilanner(){const n=A.NOW(),t0=A.today(),B=bils(),L=[];
  A.SIDS.forEach(sid=>{const S=SUBJ[sid];(A.examsOf(S)||[]).forEach((e0,i)=>{const E=A.examAt(S,i);if(!E||E.off||E.report||!E.day||!/^\d\d:\d\d$/.test(E.start||"")||B[sid+"/"+E.id])return;
    const fin=new Date(E.day+"T"+E.start);fin.setMinutes(fin.getMinutes()+90);const j=Math.round((new Date(t0+"T12:00")-new Date(E.day+"T12:00"))/864e5);
    if(n>=fin&&j<=7&&itemsBilan(sid,E.id).length)L.push({sid,ep:E.id,E,j});});});
  return L.sort((a,b)=>a.j-b.j);}
function itemsBilan(sid,ep){const C=X(sid,ep);
  if(C)return toutes(sid,ep).filter(n=>n.t).map(n=>{const g=n.exo&&n.exo.g,d=g&&GEN.par[g];return {id:n.id,t:n.t,ou:n.ou||"",g:d?g:null,th:d?d.th:null};});
  const S=SUBJ[sid],e1=((A.examsOf(S)||[])[0]||{}).id;return (S.themes||[]).filter(T=>(T.ex||e1)===ep).map(T=>({id:T.id,t:T.t,ou:T.src||"",g:null,th:T.id}));}
/* les notions de l'épreuve à venir qui reprennent ce qui a été raté ou à moitié réussi à une épreuve passée de la matière */
function aRevoir(sid){const S=SUBJ[sid],E=S&&A.exam(S),C=E&&X(sid,E.id),out={};if(!C)return out;const rg={},rt={};
  Object.values(bils()).forEach(b=>{if(b.s!==sid||b.ep===E.id)return;itemsBilan(sid,b.ep).forEach(x=>{const v=(b.n||{})[x.id];if(v!=="x"&&v!=="m")return;if(x.g)rg[x.g]=b;if(x.th)rt[x.th]=b;});});
  C.notions.forEach(n=>{const g=n.exo&&n.exo.g,th=g&&GEN.par[g]&&GEN.par[g].th,b=(g&&rg[g])||(th&&rt[th]);if(b)out[n.id]=b;});return out;}
/* SE3a : 2 ou 3 jours avant une épreuve, l'examen blanc comme le vrai (jamais la veille ni le jour même) */
function carteBlanc(x){const S=SUBJ[x.sid],E=A.exam(S),h=x.min>=60?Math.floor(x.min/60)+" h"+(x.min%60?" "+String(x.min%60).padStart(2,"0"):""):x.min+" min";
  return `<section class="el-recap xp-carte xp-blanc"><p class="prekick">${E.label} ${deNom(x.sid)}${nomCourt(x.sid)} · ${x.j===2?"après-demain":"dans 3 jours"}</p><p><b>L'examen blanc, comme le vrai : ${h} chrono.</b> Un sujet neuf au format ${duLab(E)}, corrigé à la fin, avec ta note prévue et ce qu'il faut revoir d'abord. ${x.j===2?"C'est le bon jour : demain, ce sera la veille.":"Aujourd'hui ou demain, pas la veille."}</p><div class="acts"><a class="btn pri" href="#/entrainer/examen/une/${x.sid}">Faire l'examen blanc</a></div></section>`;}
/* SE6a : la séance du soir, en option ; une carte les 3 jours avant une épreuve, sinon une ligne discrète */
const hSoir=m=>Math.floor(m/60)+" h"+(m%60?" "+String(m%60).padStart(2,"0"):"");
function carteSoir(so){const p=so.proches[0],quand=`${hSoir(so.a)} à ${hSoir(so.b)}`,btn=`<button type="button" class="btn${p?" pri":""}" id="xp-soir">Je la prends</button>`;
  setTimeout(()=>{const b=$("#xp-soir");if(b)b.addEventListener("click",()=>{const s=A.soirPropose();if(s)s.prends();});},0);
  if(!p)return `<p class="gomore xp-vers xp-soir">Ce soir, ${quand} : une séance en plus, si tu veux. ${btn}</p>`;
  return `<section class="el-recap xp-carte xp-soir"><p class="prekick">Ce soir · en option</p><p><b>Une séance de plus, ${quand} ?</b> ${leLab(p.e,1)} ${deNom(p.S.id)}${nomCourt(p.S.id)} est ${p.k===1?"demain":p.k===2?"après-demain":"dans 3 jours"}. Si tu la prends, le planning la remplit ; sinon, rien ne compte.</p><div class="acts">${btn}</div></section>`;}
function carteBilan(x){const quand=x.j===0?"aujourd'hui":x.j===1?"hier":A.dayName(x.E.day,false,true);
  return `<section class="el-recap xp-carte xp-bilan"><p class="prekick">${x.E.label} ${deNom(x.sid)}${nomCourt(x.sid)} · ${quand}</p><p><b>Qu'est-ce qui est tombé ?</b> Coche les notions tombées et comment ça s'est passé, et ajoute la photo du sujet si tu l'as : 2 minutes, et le site adapte la suite.</p><div class="acts"><a class="btn pri" href="#/bilan/${x.sid}/${x.ep}">Faire le bilan</a></div></section>`;}
function pageBilan(sid,ep){const E=epDe(sid,ep),I=E?itemsBilan(sid,ep):[];if(!E||!I.length){location.replace("#/");return;}
  const deja=bils()[sid+"/"+ep],v=deja&&deja.n||{},res=deja&&deja.res!=null?String(deja.res):"";
  const choix=(id,L,cur)=>`<div class="filters" data-n="${id}">${L.map(([k,l])=>`<button class="btn" type="button" data-v="${k}" aria-pressed="${cur===k}">${l}</button>`).join("")}</div>`;
  $("#main").className="s-"+sid;
  $("#main").innerHTML=tx(`<div class="page"><a class="back" href="#/">‹ Aujourd'hui</a><h1>Ton ${E.label} ${deNom(sid)}${nomCourt(sid)} : qu'est-ce qui est tombé ?</h1>
   <p class="lead">Pour chaque notion de ton parcours, dis si elle est tombée et comment ça s'est passé. Ce n'est pas une note : ça sert à savoir quoi retravailler pour la suite.${deja?" Tu peux corriger ton bilan : le dernier enregistré compte.":""}</p>
   ${I.map(x=>`<section class="check"><div><b>${x.t}</b>${x.ou?` <span class="muted">· ${x.ou}</span>`:""}</div>${choix(x.id,[["","Pas tombé"],["r","Tombé : réussi"],["m","À moitié"],["x","Raté"]],v[x.id]||"")}</section>`).join("")}
   <section class="check"><div><b>Autre chose est tombé ?</b> <span class="muted">· ce qui n'est pas dans la liste, en quelques mots</span></div><input type="text" id="bil-autre" autocomplete="off" value="${esc(deja&&deja.autre)}" aria-label="Autre chose tombé, en quelques mots"></section>
   <section class="check"><div><b>Photo du sujet</b> <span class="muted">· si tu l'as : gardée sur ce téléphone seulement, jamais en ligne</span></div><div id="bil-ph"></div><label class="btn">Ajouter une photo<input type="file" accept="image/*" multiple id="bil-phf" hidden></label><p class="muted" id="bil-phm" aria-live="polite"></p></section>
   <section class="check"><div><b>Dans l'ensemble, tu t'es senti comment ?</b></div>${choix("_res",[["2","Bien"],["1","Moyen"],["0","Mal"]],res)}</section>
   <div class="acts"><button class="btn pri big" id="bil-ok">Enregistrer</button></div><div id="bil-fin" aria-live="polite"></div></div>`);
  const pg=$("#main .page");
  pg.querySelectorAll(".filters[data-n] button").forEach(b=>b.addEventListener("click",()=>{b.parentNode.querySelectorAll("button").forEach(y=>y.setAttribute("aria-pressed",y===b));}));
  $("#bil-ok").addEventListener("click",()=>{const n={},lu=id=>{const b=pg.querySelector(`.filters[data-n="${id}"] [aria-pressed="true"]`);return b?b.dataset.v:"";};
    I.forEach(x=>{const k=lu(x.id);if(k)n[x.id]=k;});const r=lu("_res"),autre=$("#bil-autre").value.trim().slice(0,300);
    A.emit(Object.assign({k:"bep",s:sid,ep,n},autre?{autre}:{},r!==""?{res:+r}:{}));
    const vus={};I.forEach(x=>{const k=n[x.id];if(!k||!x.th||vus[x.th])return;vus[x.th]=1;A.emit({k:"diag",s:sid,th:x.th,ok:k==="r"?1:k==="m"?0.5:0,n:1});});
    $("#bil-fin").innerHTML=tx(suiteBilan(sid,ep,n));$("#bil-ok").textContent="Enregistré : corriger";$("#bil-fin").scrollIntoView({behavior:"smooth",block:"nearest"});});
  blocPhoto(sid,ep);window.scrollTo(0,0);}
/* AC1a (2/12) : la photo du sujet reste sur l'appareil, dans une base à part : ni le journal, ni le carnet des réponses, ni l'export, ni la synchro ne la voient */
let PHB=null,PHU=[];
const phDb=()=>PHB||(PHB=new Promise((ok,ko)=>{const r=indexedDB.open("rev-s1-photos",1);r.onupgradeneeded=()=>r.result.createObjectStore("ph");r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error);}).catch(e=>{PHB=null;throw e;}));
const phOp=(m,f)=>phDb().then(db=>new Promise((ok,ko)=>{const t=db.transaction("ph",m),q=f(t.objectStore("ph"));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>ko(t.error);}));
const photos=k=>phOp("readonly",s=>s.get(k)).then(L=>L||[]).catch(()=>[]);
const metPhotos=(k,L)=>phOp("readwrite",s=>L.length?s.put(L,k):s.delete(k));
const libere=()=>{PHU.forEach(u=>URL.revokeObjectURL(u));PHU=[];};
function reduit(f){return new Promise((ok,ko)=>{const u=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{URL.revokeObjectURL(u);const w=im.naturalWidth,h=im.naturalHeight,r=Math.min(1,2000/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.round(w*r);c.height=Math.round(h*r);
    c.getContext("2d").drawImage(im,0,0,c.width,c.height);c.toBlob(b=>b?ok(b):ko(new Error("jpeg")),"image/jpeg",0.85);};
  im.onerror=()=>{URL.revokeObjectURL(u);ko(new Error("image"));};im.src=u;});}
function blocPhoto(sid,ep){const k=sid+"/"+ep,z=$("#bil-ph"),msg=$("#bil-phm"),inp=$("#bil-phf");if(!z||!inp)return;
  const dessine=()=>photos(k).then(L=>{libere();if(!document.body.contains(z))return;
    z.innerHTML=L.map((p,i)=>{const u=URL.createObjectURL(p.b);PHU.push(u);return `<figure style="margin:.6em 0"><a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="Photo ${i+1} du sujet" style="display:block;max-width:100%;height:auto"></a><button class="btn" type="button" data-i="${i}">Retirer cette photo</button></figure>`;}).join("");
    z.querySelectorAll("button[data-i]").forEach(b=>b.addEventListener("click",()=>{L.splice(+b.dataset.i,1);metPhotos(k,L).then(dessine,()=>{msg.textContent="Ce téléphone n'a pas pu retirer la photo.";});}));});
  inp.addEventListener("change",()=>{const fs=[...inp.files];inp.value="";if(!fs.length)return;msg.textContent="Enregistrement de la photo…";
    try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}
    Promise.all(fs.map(reduit)).then(B=>photos(k).then(L=>metPhotos(k,L.concat(B.map(b=>({b,t:Date.now()})))).then(()=>{msg.textContent=fs.length>1?"Photos gardées sur ce téléphone.":"Photo gardée sur ce téléphone.";dessine();},
        ()=>{msg.textContent="Ce téléphone refuse de garder la photo dans le site : elle reste dans ta galerie. Le reste du bilan marche.";})),
      ()=>{msg.textContent="Cette image ne se lit pas : reprends la photo, ou choisis-la dans ta galerie.";});});
  dessine();}
/* sur Aujourd'hui, une semaine après une épreuve, un lien vers la photo de son sujet */
function lignePhotos(ici){const n=A.NOW(),t0=A.today(),R=[];
  A.SIDS.forEach(sid=>{const S=SUBJ[sid];(A.examsOf(S)||[]).forEach((e0,i)=>{const E=A.examAt(S,i);if(!E||E.off||!E.day)return;
    const j=Math.round((new Date(t0+"T12:00")-new Date(E.day+"T12:00"))/864e5);if(j>=0&&j<=7&&n>=new Date(E.day+"T"+(/^\d\d:\d\d$/.test(E.start||"")?E.start:"00:00")))R.push({sid,E});});});
  if(!R.length)return;
  Promise.all(R.map(x=>photos(x.sid+"/"+x.E.id).then(L=>L.length?x:null))).then(V=>{V=V.filter(Boolean);if(!V.length||!document.body.contains(ici))return;
    ici.insertAdjacentHTML("afterend",`<p class="gomore xp-vers xp-photo">${V.map(x=>`<a href="#/bilan/${x.sid}/${x.E.id}">Photo du sujet : ${x.E.label} ${deNom(x.sid)}${nomCourt(x.sid)}</a>`).join(" · ")}</p>`);});}
function suiteBilan(sid,ep,n){const S=SUBJ[sid],E=A.exam(S),fut=!!E&&E.id!==ep&&A.examStart(S)>A.NOW(),R=fut?aRevoir(sid):{},C=fut&&X(sid,E.id);
  const tombe=Object.keys(n).length,rates=Object.values(n).filter(k=>k!=="r").length;
  let h=`<div class="verdict ok">Bilan enregistré : ${tombe} ${tombe>1?"notions tombées":"notion tombée"}${tombe?`, dont ${rates} à retravailler`:""}.</div>`;
  if(!fut)h+=`<p>C'était la dernière épreuve ${deNom(sid)}${nomCourt(sid)} : ce bilan reste dans ton journal.</p>`;
  else if(C&&Object.keys(R).length)h+=`<p>Pour ton ${E.label} (le ${A.dayName(E.day,false)}), ces notions passent en tête de ta séance du jour : ${C.notions.filter(m=>R[m.id]).map(m=>m.t.charAt(0).toLowerCase()+m.t.slice(1)).join(" ; ")}.</p>`;
  else h+=`<p>Ton ${E.label} ${deNom(sid)}${nomCourt(sid)} (le ${A.dayName(E.day,false)}) porte sur d'autres notions : rien ne change dans son parcours. Ce bilan reste dans ton journal.</p>`;
  const autre=aBilanner()[0];h+=`<div class="acts">${autre?`<a class="btn pri" href="#/bilan/${autre.sid}/${autre.ep}">Bilan : ${autre.E.label} ${deNom(autre.sid)}${nomCourt(autre.sid)}</a>`:""}<a class="btn${autre?"":" pri"}" href="#/">Aujourd'hui</a></div>`;
  return h;}
function routeBilan(parts){arrete();if(parts[0]&&parts[1])return pageBilan(parts[0],parts[1]);const L=aBilanner();if(L.length)return pageBilan(L[0].sid,L[0].ep);
  const B=Object.values(bils()).sort((a,b)=>b.t-a.t);
  $("#main").className="";$("#main").innerHTML=`<div class="page"><a class="back" href="#/">‹ Aujourd'hui</a><h1>Bilans des épreuves</h1><p class="lead">Aucun bilan à faire : le site en propose un le soir de chaque épreuve.</p>${B.length?`<ul>${B.map(b=>{const E=epDe(b.s,b.ep);return E?`<li><a href="#/bilan/${b.s}/${b.ep}">${E.label} ${deNom(b.s)}${nomCourt(b.s)}</a> (${A.dayName(E.day,false,true)})</li>`:"";}).join("")}</ul>`:""}</div>`;}

const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;
  try{ext.routes=ext.routes||{};ext.routes.express=parts=>parts[0]?route(parts[0],parts[1],parts.slice(2)):pageParcours();ext.routes.bilan=routeBilan;
    window.addEventListener("hashchange",()=>{LVU=null;if(!/^#\/bilan/.test(location.hash))libere();if(!/^#\/express\//.test(location.hash))arrete();});
    window.addEventListener("pagehide",()=>{try{tic();envoie();}catch(e){}});
    document.addEventListener("visibilitychange",()=>{if(document.hidden){if(CH)tic();envoie();}else if(CH)CH.t=Date.now();},true);
    setTimeout(()=>{try{new MutationObserver(carte).observe($("#main"),{childList:true});carte();}catch(e){console.error(e);}},0);}catch(e){console.error(e);}
  return ext;};
window.EXPRESS_OUTILS={adapteTout,carteChemin,feuilleFaite,lienNotion,toutes,aBilanner,aRevoir,bilan,prevu,minNotion,minBlanc,surBlanc,posDe,proche,seance,aVenir,notionsDeLecon:(s,l)=>notionsDeLecon(s,l),leconsReussies:s=>leconsReussies(s),gagne:()=>gagne(),retourSeance:(s,l)=>retourSeance(s,l),seanceFinie:()=>seanceFinie()};/* pour les essais */
})();
