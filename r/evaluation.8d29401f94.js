/* L'évaluation avant les examens (sa demande du 29/12 : « je ne reviens pas à 0 pour l'exam », « en 1 h je dois avoir été évalué sur chaque matière »).
   Le premier niveau vient du journal : notions réussies ou ratées dans les parcours des CC, bilans des vraies épreuves. L'évaluation ne pose que
   le reste : 7 min par matière, le plus de points d'abord. Juste, une question plus dure ; faux ou « jamais vu », la notion suivante.
   Les questions sont dans eval-<matière>.js, refaites par tools/verif-evaluation.js. Chaque réponse est un événement ev {s, n, q, r, ms} du
   journal : la place se retrouve d'après lui, sur n'importe quel appareil, et rien n'est écrit dans le code public.
   express.js (parcours, séance du jour) et feuille-1h.js lisent niveaux() pour enlever ce qui est su et commencer au bon endroit. */
(function(){
"use strict";
const EXT=window.EXT,V=window.EVAL||{};if(!EXT||!window.EXPRESS_OUTILS)return;
let A=null,DER=null;
const $=s=>document.querySelector(s),tx=h=>window.W.tx(window.F1H.insec(h.replace(/(\d) h\b/g,"$1\u00a0h"))),O=window.EXPRESS_OUTILS;
const BUDGET=7,PLUS=5,MARGE=0.6,MOTS=40;
const NOM={algo:"Algo",lin:"Algèbre",geo:"Géométrie",calc:"Calculus",ana:"Analyse",pf:"PF",usi:"USI",aut:"Automates"};
const virg=x=>String(Math.round(x*10)/10).replace(".",",");
const mots=h=>String(h||"").replace(/<[^>]+>/g," ").split(/\s+/).filter(m=>/[\p{L}\p{N}]/u.test(m)).length;
const est=q=>mots(q.q+" "+(q.o||[]).join(" "))/MOTS+q.m;
const horloge=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};

/* ce que dit le journal, relu seulement quand il a grandi */
let MJ={n:-1};
function lu(){const J=A.journal();if(MJ.n===J.length)return MJ;const ev={},cc={},neuf=()=>({ms:0,de:0,min:BUDGET,L:[],rep:{},t:{}});
  const met=(c,v,t)=>{if(!cc[c]||t>=cc[c].t)cc[c]={v,t};};
  J.forEach(e=>{
    if(e.k==="ev"){if(e.raz){ev[e.s]=neuf();return;}const o=ev[e.s]||(ev[e.s]=neuf());if(e.plus){o.de=o.ms;o.min=e.plus;return;}
      /* tp : le temps devant la question, page affichée et fenêtre devant ; ms sert aux minutes travaillées */
      o.L.push(e);o.t[e.n]=e.t;o.ms+=Math.min(e.tp==null?e.ms||0:e.tp,5*60e3);(o.rep[e.n]=o.rep[e.n]||{})[e.q]=e.r;}
    else if(e.k==="cch")met(e.s+"/"+e.ep+"/"+e.n,e.ok?"su":"rate",e.t);
    else if(e.k==="bep")Object.entries(e.n||{}).forEach(([n,v])=>met(e.s+"/"+e.ep+"/"+n,v==="r"?"su":v==="m"?"moitie":"rate",e.t));});
  return MJ={n:J.length,ev,cc};}
const evDe=sid=>lu().ev[sid]||{ms:0,de:0,min:BUDGET,L:[],rep:{},t:{}},resteMs=o=>o.min*60e3-o.ms+o.de;
const epDe=sid=>{const S=A.SUBJ[sid],i=(A.examsOf(S)||[]).findIndex(e=>e.id===V[sid].ep);return i>=0?A.examAt(S,i):null;};
/* les matières dont l'examen est à venir, dans l'ordre des examens */
const matieres=()=>Object.keys(V).filter(s=>A.SUBJ[s]).map(sid=>({sid,E:epDe(sid)})).filter(x=>x.E&&x.E.day&&A.NOW()<new Date(x.E.day+"T"+(x.E.start||"23:59")))
  .sort((a,b)=>(a.E.day+a.E.start<b.E.day+b.E.start?-1:1));
/* ajout : une notion de la feuille d'1 h qui n'est pas dans le parcours de l'examen */
const notionsDe=sid=>O.toutes(sid,V[sid].ep).concat(V[sid].ajout||[]),ptsDe=(sid,n)=>(notionsDe(sid).find(x=>x.id===n)||{}).pts||0;
/* nf : ni « a », ni « f 0 », ni « x » ne passent en écriture mathématique (Automates, PF, USI) */
const brut=(sid,h)=>V[sid].nf?`<div class="nf">${h}</div>`:h;
const estCas=(sid,n)=>(V[sid]&&V[sid].cas||[]).includes(n);
const themeDe=(sid,n)=>V[sid].themes.find(T=>T.n===n);
/* sa dernière réponse connue sur la notion : même notion aux CC (T.av : « épreuve/notion »), ou déjà faite dans le parcours de l'examen */
const avant=(sid,n)=>(derniere(sid,n)||{}).v||"";
function derniere(sid,n){const T=themeDe(sid,n),cc=lu().cc;let d=null;
  (T&&T.av||[]).concat([V[sid].ep+"/"+n,V[sid].ep+"plus/"+n]).forEach(r=>{const x=cc[sid+"/"+r];if(x&&(!d||x.t>=d.t))d=x;});return d;}
const reussie=(sid,n)=>["","plus","1h"].some(x=>(lu().cc[sid+"/"+V[sid].ep+x+"/"+n]||{}).v==="su");

/* su : retiré ; revoir : l'exercice d'abord ; apprendre : l'explication d'abord ; "" : rien de connu. Ratée à l'évaluation, une notion
   s'explique d'abord, même réussie à un CC d'avant (30/12) ; réussie depuis dans le parcours, elle est à revoir */
function niveau(sid,n){const O1=evDe(sid),R=O1.rep[n],d=derniere(sid,n),av=d?d.v:"";
  if(R){const r=Object.values(R),juste=r.includes(1);if(r.every(x=>x===1))return "su";
    return juste||d&&d.t>O1.t[n]&&av!=="rate"?"revoir":"apprendre";}
  return av?"revoir":"";}
let NV={};
function niveaux(sid){if(!V[sid]||!A)return {};const m=NV[sid],J=A.journal().length;if(m&&m.n===J)return m.o;
  const o={};notionsDe(sid).forEach(n=>{o[n.id]=niveau(sid,n.id);});NV[sid]={n:J,o};return o;}

function suivante(sid){const o=evDe(sid),reste=MARGE+resteMs(o)/60e3,d=o.L[o.L.length-1],C=[];
  V[sid].themes.forEach(T=>{const R=o.rep[T.n],av=avant(sid,T.n),pts=ptsDe(sid,T.n),dur=av==="su"&&T.q.length>1?1:0;
    if(!R){if(!reussie(sid,T.n))C.push({T,q:dur,v:10+pts*({su:0.7,moitie:0.9,rate:0.35}[av]||1)});}
    else if(R[0]===1&&R[1]==null&&T.q.length>1)C.push({T,q:1,v:(d&&d.n===T.n&&pts>=3?100:0)+pts});});
  return C.sort((a,b)=>b.v-a.v).find(x=>est(x.T.q[x.q])<=reste)||null;}
const commence=sid=>evDe(sid).L.length>0,fait=sid=>commence(sid)&&!suivante(sid);
/* finie, mais des notions n'ont pas eu leur question : « Continuer 5 min », seulement s'il touche le lien */
const jamaisPosees=sid=>fait(sid)?V[sid].themes.filter(T=>!evDe(sid).rep[T.n]&&!reussie(sid,T.n)).length:0;
const prochaine=()=>{const L=matieres();return L.find(x=>commence(x.sid)&&!fait(x.sid))||L.find(x=>!fait(x.sid))||null;};

/* une fourchette, d'après les points de chaque notion (estimés) : rien de plus sûr que ça */
function estimation(sid){const nv=niveaux(sid),N=notionsDe(sid).filter(n=>!estCas(sid,n.id)),tot=N.reduce((s,n)=>s+n.pts,0),P={su:0.85,revoir:0.5,apprendre:0.12,"":0.3};
  const x=20*N.reduce((s,n)=>s+n.pts*P[nv[n.id]],0)/(tot||1);return [Math.max(0,Math.floor(x-2)),Math.min(20,Math.ceil(x+1.5))];}
const parNiveau=sid=>{const nv=niveaux(sid),r={su:[],revoir:[],apprendre:[],"":[]};notionsDe(sid).forEach(n=>{if(!estCas(sid,n.id))r[nv[n.id]].push(n);});return r;};
const court=(sid,n)=>(themeDe(sid,n.id)||{}).c||n.t.charAt(0).toLowerCase()+n.t.slice(1);
const liste=(sid,L)=>L.map(n=>court(sid,n)).join(", ");
const quand=E=>A.dayName(E.day,false,true);

function accueil(){const L=matieres(),P=prochaine(),nf=L.filter(x=>fait(x.sid)).length;$("#main").className="";
  const ligne=x=>{const f=fait(x.sid),c=commence(x.sid),r=parNiveau(x.sid),e=estimation(x.sid);
    const d=f?[["su",r.su],["à revoir",r.revoir],["à apprendre",r.apprendre],["pas mesuré",r[""]]].filter(y=>y[1].length).map(([k,M])=>`<strong>${k}</strong> : ${liste(x.sid,M)}`).join("<br>")
      :c?"commencée : tu reprends à la même question":(k=>k?`le site connaît déjà ${k} notion${k>1?"s":""} de tes CC`:"environ 7 min")(r.revoir.length);
    return `<a class="s-${x.sid}${f?"":" zero"}" href="#/evaluer/${x.sid}"><span>${NOM[x.sid]} · ${quand(x.E)}<small>${d}</small></span><b>${f?`${e[0]} à ${e[1]} / 20`:c?"en cours":"7 min"}</b></a>${jamaisPosees(x.sid)?`<p class="muted"><a href="#/evaluer/${x.sid}/plus">Continuer ${PLUS} min : ${NOM[x.sid]}</a></p>`:""}`;};
  $("#main").innerHTML=tx(`<div class="page"><a class="back" href="#/">‹ Aujourd'hui</a><h1 class="stitle">Ton niveau avant les examens</h1>
   <p class="hlead">Environ 7 min par matière, dans l'ordre des examens. Le site part de tes CC1 et CC2 et ne demande que le reste.</p>
   ${P?`<ul><li>Prends un brouillon et un stylo.</li><li>La réponse est courte, corrigée toute seule.</li><li>Notion jamais vue : dis-le, on passe à la suivante.</li><li>Arrête-toi quand tu veux : ta place est gardée.</li></ul>
   <div class="acts"><a class="btn pri big" href="#/evaluer/${P.sid}/go">${commence(P.sid)?"Reprendre":"Commencer"} : ${NOM[P.sid]}</a></div>`:`<p><b>C'est fait.</b> Tes feuilles d'1 h, tes parcours et ta séance du jour suivent ce résultat.</p>`}
   <h2>${nf?"Où tu en es":"Les matières"}</h2><div class="el-bar">${L.map(ligne).join("")}</div>
   ${nf?`<p class="muted">Les notes sont une estimation d'après quelques questions, avec des points par notion estimés par Claude. Ce n'est pas une promesse.</p>`:""}</div>`);}

const lien=(sid,n)=>{if(n.lien)return n.lien;const ep=V[sid].ep,E=(window.EXPRESS[sid]||{})[ep];return `#/express/${sid}/${E&&E.notions.some(x=>x.id===n.id)?ep:ep+"plus"}/notion/${n.id}`;};
function bilan(sid){const r=parNiveau(sid),o=evDe(sid),e=estimation(sid),L=matieres(),S=A.SUBJ[sid],f=fait(sid),P=L.find(x=>x.sid!==sid&&!fait(x.sid));
  const bloc=(t,M,aide)=>M.length?`<h2>${t}</h2><p class="muted">${aide}</p><div class="el-bar">${M.map(n=>`<a href="${lien(sid,n)}"><span>${n.t}</span><b>${virg(n.pts)} pt${n.pts>1?"s":""}</b></a>`).join("")}</div>`:"";
  const faux=o.L.filter(x=>x.r!==1).map(x=>{const T=themeDe(sid,x.n);return T&&T.q[x.q];}).filter(Boolean);
  document.body.classList.remove("in-lesson");$("#main").className="s-"+sid;
  $("#main").innerHTML=tx(`<div class="page s-${sid}"><a class="back" href="#/evaluer">‹ Ton niveau</a><h1 class="stitle">${NOM[sid]} : ${f?"c'est mesuré":commence(sid)?"en cours":"ce que le site sait déjà"}</h1>
   ${f?`<section class="el-recap"><p class="el-gros"><span class="el-n">${e[0]} à ${e[1]}</span> sur 20 si l'examen était aujourd'hui</p><p class="el-pt">Une estimation d'après ${o.L.length} question${o.L.length>1?"s":""}${V[sid].themes.some(T=>avant(sid,T.n))?" et tes CC":""}. Pas une promesse.</p></section>`:""}
   <div class="acts">${f?`${P?`<a class="btn pri big" href="#/evaluer/${P.sid}/go">${commence(P.sid)?"Reprendre":"Suite"} : ${NOM[P.sid]} · 7 min</a>`:""}<a class="btn${P?"":" pri big"}" href="#/${sid}/p/feuille-1h">Ma feuille d'1 h</a><a class="btn" href="#/express/${sid}/${V[sid].ep}">Mon parcours</a><a class="btn" href="#/evaluer">M'arrêter là</a>`:`<a class="btn pri big" href="#/evaluer/${sid}/go">${commence(sid)?"Reprendre":"Commencer · 7 min"}</a>`}</div>
   ${bloc("À apprendre",r.apprendre,"L'explication d'abord, puis un exercice.")}${bloc("À revoir",r.revoir,f?"Déjà vu : l'exercice d'abord, la méthode si tu bloques.":"Vu à tes CC.")}${bloc("Su",r.su,"Retiré de ta feuille et de ton parcours, toujours à un clic.")}${bloc("Pas encore mesuré",r[""],f?"Pas eu le temps : ces notions restent dans ta feuille et ton parcours.":"C'est ce que l'évaluation demande.")}
   ${faux.length?`<details class="ex"><summary><span>Tes erreurs, corrigées (${faux.length})</span></summary><div class="body">${faux.map(q=>`<div class="redac">${brut(sid,`<div>${q.q}</div><p><b>Réponse : ${montre(q)}</b></p><p>${q.e}</p>`)}</div>`).join("")}</div></details>`:""}
   ${o.L.length?`<p><button class="btn" id="ev-raz" type="button">Refaire l'évaluation ${/^[AÉE]/.test(NOM[sid])?"d'":"de "}${NOM[sid]}</button></p>`:""}</div>`);
  const z=$("#ev-raz");if(z)z.addEventListener("click",()=>{A.emit({k:"ev",s:sid,raz:1});O.adapteTout();DER=null;location.hash=`#/evaluer/${sid}/go`;});}

const montre=q=>q.o?q.o[q.r]:q.montre||(q.code?"<code>"+window.W.esc(q.r)+"</code>":"")||String(q.r).split(";").map(x=>x.trim().replace(/-/g,"−")).join(" ; ");
/* 1 juste, 0 faux, null : pas lisible */
function juge(q,s){const G=window.GEN.outils;
  if(q.x){const vars=Object.assign({e:Math.E},q.v||{}),a=G.calcule(s,vars),b=G.calcule(q.r,vars);return a==null||Number.isNaN(a)?null:Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b))?1:0;}
  if(q.code){const p=x=>String(x).normalize("NFKC").replace(/[’‘′]/g,"'").replace(/[“”«»]/g,'"').replace(/[−–—]/g,"-").replace(/\s+/g,q.espaces?" ":"").replace(/;+$/,"").trim(),b=p(s);return !b?null:[q.r].concat(q.ou||[]).some(r=>p(r)===b)?1:0;}
  const R=String(q.r).split(";"),n=R.length,L=n>1?G.liste(s.replace(/^[^=]*=(?=[^=]*$)/,""),n):[G.nombre(s.replace(/^.*=/,""))];
  if(!L||L.some(x=>!x))return null;const B=R.map(G.nombre);if(q.ens)[L,B].forEach(M=>M.sort((a,b)=>a.n/a.d-b.n/b.d));
  return L.every((x,i)=>G.egal(x,B[i]))?1:0;}
/* une case par valeur : son nom vient de n, sinon de l (« $a$ ; $b$ ») */
const noms=q=>q.o||q.code||!String(q.r).includes(";")?null:q.n||q.l.split(";").map(x=>x.trim());
const forme=(sid,q)=>q.x?`une valeur exacte, ${q.f}`:["algo","aut","pf","usi"].includes(sid)?"un nombre entier, par exemple 25":"un nombre, par exemple 2/5";
function cases(sid,q){const N=noms(q),nf=V[sid].nf?" nf":"",un=(nom,cl,plus)=>`<label class="en-case${cl}">${nom}<input class="en-in${cl&&" en-large"}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" ${plus}></label>`;
  const aide=q.code?"":N?`Dans chaque case : ${forme(sid,q)}.`:`Attendu : ${forme(sid,q)}.`;
  return `<div class="mq-row${nf}">${N?(q.n&&q.l?`<span>${q.l} :</span>`:"")+N.map((x,i)=>un(x+" =","",`enterkeyhint="${i<N.length-1?"next":"done"}"`)).join("")
    :un(q.l||"Réponse"," en-long",`enterkeyhint="done" placeholder="${q.code?q.f:q.x?"valeur exacte":"un nombre"}"`)}</div><p class="muted" id="ev-msg" aria-live="polite">${aide}</p>`;}

/* le temps de la question s'arrête quand la page est cachée ou qu'une autre fenêtre passe devant */
let T0=0,TIC=0,T1=0,ACC=0;
const actif=t=>window.ACTIF?window.ACTIF.depuis(t):Date.now()-t,temps=()=>ACC+(T1?actif(T1):0);
const pause=()=>{if(T1){ACC+=actif(T1);T1=0;}},reprend=()=>{if(!T1&&!document.hidden)T1=Date.now();};
addEventListener("blur",pause);addEventListener("focus",reprend);document.addEventListener("visibilitychange",()=>document.hidden?pause():reprend());
function question(sid){const X=suivante(sid);clearInterval(TIC);if(!X){if(commence(sid))O.adapteTout();return bilan(sid);}
  const {T,q:k}=X,q=T.q[k],o=evDe(sid),pct=Math.min(100,(o.ms-o.de)/60e3/o.min*100),R0=window.GEN.outils.alea(parseInt(window.GEN.outils.hache(sid+T.n+k),36));
  $("#main").className="s-"+sid;
  $("#main").innerHTML=`<div class="lp s-${sid}"><div class="lp-top"><a class="lp-x" href="#/evaluer" aria-label="Quitter (tu reprendras ici)">✕</a><div class="lp-bar" role="progressbar" aria-label="Temps passé sur cette matière" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><i style="width:${pct}%"></i></div><span class="lp-n" id="ev-ch"></span></div>
   <div class="lp-kicker">${NOM[sid]} · question ${o.L.length+1}${k?" · un cran plus dur":""}</div><div class="lp-body" id="lpb"></div><div class="lp-foot" id="ev-pied"></div></div>`;
  queueMicrotask(()=>document.body.classList.add("in-lesson"));window.scrollTo(0,0);
  const ordre=q.o?R0.mel(q.o.map((_,i)=>i)):null;
  $("#lpb").innerHTML=tx(`${DER&&DER.sid===sid?`<div class="verdict ${DER.r===1?"ok":"no"}">${DER.r===1?"Question d'avant : juste.":`Question d'avant : la réponse était <span${V[sid].nf?` class="nf"`:""}>${montre(DER.q)}</span>.`}</div>`:""}
   <div class="lq lq-long${V[sid].nf?" nf":""}">${/^\s*</.test(q.q)?q.q:`<p>${q.q}</p>`}</div>
   ${q.o?`<div class="opts${V[sid].nf?" nf":""}">${ordre.map(i=>`<button type="button" data-i="${i}">${q.o[i]}</button>`).join("")}</div>`
     :cases(sid,q)}
   ${q.s?`<p class="muted" id="ev-src"></p>`:""}
   <p class="muted"><button class="linkbtn" type="button" id="ev-jv">Jamais vu</button> · <button class="linkbtn" type="button" id="ev-nsp">Je ne sais plus faire</button></p>`);
  if(q.s)$("#ev-src").textContent="D'où ça vient : "+q.s.replace(/^(Tombé|Cours|Poly|Comme|La |Partie|Question|Feuille)/,m=>m.toLowerCase())+".";
  $("#ev-pied").innerHTML=q.o?"":`<button class="btn pri big" id="ev-ok" type="button">Valider</button>`;
  T0=T1=Date.now();ACC=0;const reste=()=>{const c=$("#ev-ch");if(!c){clearInterval(TIC);return;}c.textContent=horloge(resteMs(o)-temps());};reste();TIC=setInterval(reste,1000);
  let parti=false;
  const rend=(r,tape)=>{if(parti)return;parti=true;const ms=Date.now()-T0;A.emit({k:"ev",s:sid,n:T.n,q:k,r,ms,tp:Math.round(temps())});
    const g=(notionsDe(sid).find(n=>n.id===T.n)||{}).exo,th=T.th||g&&(window.GEN.par[g.g]||{}).th;if(th)A.emit({k:"diag",s:sid,th,ok:r===1?1:0,n:1});
    A.logRep({o:"Ton niveau avant les examens",s:sid,th:th||null,enonce:A.brut(q.q),reponse:tape||(r===-1?"jamais vu":"je ne sais plus faire"),ok:r===1?1:0,ms});
    DER={sid,q,r};question(sid);};
  if(q.o)$("#lpb").querySelectorAll(".opts button").forEach(b=>b.addEventListener("click",()=>rend(+b.dataset.i===q.r?1:0,A.brut(q.o[+b.dataset.i]))));
  else{const C=[...$("#lpb").querySelectorAll(".mq-row .en-in")],n=C.length;
    const refuse=(c,m)=>{C.forEach(x=>x.removeAttribute("aria-invalid"));c.setAttribute("aria-invalid","true");$("#ev-msg").textContent=m;c.focus();};
    const va=()=>{const L=C.map(c=>n>1?c.value.replace(/^.*=/,"").trim():c.value.trim()),vide=L.findIndex(x=>!x);
      if(vide>=0)return refuse(C[vide],n>1?"Il manque cette valeur. Remplis la case, ou choisis en dessous.":"Écris une réponse, ou choisis en dessous.");
      const r=juge(q,L.join(" ; "));if(r!=null)return rend(r,L.join(" ; "));
      refuse(C[n>1?Math.max(0,L.findIndex(x=>!window.GEN.outils.nombre(x))):0],`Je n'arrive pas à lire. Attendu : ${forme(sid,q)}${q.x?"":", sans lettre ni calcul"}.`);};
    $("#ev-ok").addEventListener("click",va);
    C.forEach((c,i)=>{c.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();if(i<n-1)C[i+1].focus();else va();}});
      /* « ; » tapé ou collé : la suite va dans les cases d'après (à l'événement input, car les claviers de téléphone ne donnent pas la touche) */
      if(n>1)c.addEventListener("input",()=>{if(!c.value.includes(";"))return;const P=c.value.split(";").map(x=>x.trim());P.forEach((x,j)=>{if(C[i+j]&&(x||!j))C[i+j].value=x;});C[Math.min(i+P.length-1,n-1)].focus();});});
    if(matchMedia("(pointer:fine)").matches)C[0].focus();}
  $("#ev-jv").addEventListener("click",()=>rend(-1));$("#ev-nsp").addEventListener("click",()=>rend(0));}

function route(p){clearInterval(TIC);const sid=p[0];if(sid==="go"){const x=prochaine();if(x){location.replace(`#/evaluer/${x.sid}/go`);return;}return accueil();}
  if(!sid||!V[sid]||!epDe(sid))return accueil();
  if(p[1]==="plus"){if(jamaisPosees(sid))A.emit({k:"ev",s:sid,plus:PLUS});DER=null;location.replace(`#/evaluer/${sid}/go`);return;}
  if(p[1]==="go"&&!fait(sid)){if(!DER||DER.sid!==sid)DER=null;return question(sid);}return bilan(sid);}

/* sur Aujourd'hui, sous le gros bouton : une carte tant que ce n'est pas fini, un lien ensuite */
function carte(){const L=matieres(),P=prochaine();if(!L.length)return "";const nf=L.filter(x=>fait(x.sid)).length;
  if(!P)return `<p class="gomore"><a href="#/evaluer">Ton niveau dans chaque matière</a></p>`;
  return `<section class="el-recap xp-carte xp-niveau"><p class="prekick">Ton niveau avant les examens · ${nf} matière${nf>1?"s":""} sur ${L.length}</p><p><b>7 min par matière</b>, en partant de tes CC1 et CC2. Ensuite, tes feuilles et tes parcours enlèvent ce que tu sais.</p><div class="acts"><a class="btn pri" href="#/evaluer/${P.sid}/go">${commence(P.sid)?"Reprendre":"Commencer"} : ${NOM[P.sid]}</a><a class="btn" href="#/evaluer">Voir tout</a></div></section>`;}

/* finie, ou quatre réponses : assez pour refaire la feuille. Finie puis continuée, elle reste refaite */
window.EVALUATION={assez:sid=>fait(sid)||evDe(sid).L.length>3||evDe(sid).min!==BUDGET,jamaisPosees,carte,niveaux,fait,commence,estimation,parNiveau,suivante,matieres,est,juge,noms,forme,avant,rappel:(sid,n)=>(themeDe(sid,n)||{}).rap||"",
  de:(sid,ep)=>!!(A&&V[sid]&&V[sid].ep===ep),parties:sid=>V[sid]&&V[sid].feuille||null,cas:estCas,liste:(sid,k)=>liste(sid,parNiveau(sid)[k])};
const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;try{ext.routes=ext.routes||{};ext.routes.evaluer=route;O.adapteTout();}catch(e){console.error(e);}return ext;};
})();
