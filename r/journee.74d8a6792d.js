/* Ma journée (ses notes Keep du 30/11, réponses MJ1-MJ5 et page du 2/12) : la séance de sport sans matériel, la sieste, le coucher et les soirées.
   Tout va dans le journal synchronisé : spt (une série, avec chaque toucher), spf (séance finie), spv (version choisie à la main), sie (sieste lancée).
   Une soirée est un réglage sans:<jour>:<début> du site, qui retire les révisions de ces heures-là. */
/* Temps actif (sa demande du 3/12, 23 h 45 : « si je suis AFK sur le site, ça compte pas ») : onglet visible et un geste
   (clic, touche, défilement, saisie) dans les 2 dernières minutes. ACTIF.depuis(t) donne le temps actif depuis t, sans minuteur. */
window.ACTIF=(()=>{
  const P=2*60e3,S=[];let a=0,b=0;
  const clore=n=>{if(b)S.push([a,Math.min(n,b+P)]);a=b=0;if(S.length>300)S.splice(0,100);};
  const geste=()=>{if(document.hidden)return;const n=Date.now();if(b&&n-b<=P){b=n;return;}clore(n);a=b=n;};
  ["pointerdown","keydown","wheel","scroll","touchstart","input"].forEach(t=>addEventListener(t,geste,{capture:true,passive:true}));
  document.addEventListener("visibilitychange",()=>document.hidden?clore(Date.now()):geste());
  geste();
  return{depuis(t){const n=Date.now();let s=0;for(const[x,y]of b?[...S,[a,Math.min(n,b+P)]]:S)s+=Math.max(0,Math.min(y,n)-Math.max(x,t));return s;}};
})();
(function(){
"use strict";
const EXT=window.EXT;if(!EXT)return;
let A=null;

/* Programme réglé d'après les études comme l'appli Sport (8/12, écran « Pourquoi ce programme » de l'appli) :
   3 tours, au moins repos s pour le muscle qui revient, entre s seulement entre deux exercices de muscles différents. */
const R={agenda:true,exos:["pompes","jambes","pont"],parSemaine:3,tours:3,repos:180,entre:60,groupe:{pompes:0,jambes:1,pont:1},trajet:30,
  sportVers:17*60+30,sportDe:12*60,sportAvantCoucher:150,
  sieste:30,petite:25,longue:105,siesteDe:12*60+30,siesteA:15*60+30,longueA:14*60+30,
  soiree:19*60,coucher:[23*60,23*60,23*60,23*60,23*60,24*60+30,24*60+30],
  leverSansCours:10*60+30,leverAvant:60,leverMax:9*60,midi:12*60};

const EXOS={
  pompes:{min:8,max:15,d:2,v:["Pompes, mains contre le mur","Pompes, mains sur la table","Pompes, mains sur le lit","Pompes","Pompes, pieds sur le lit","Pompes lentes, pieds sur le lit (3 s pour descendre)","Pompes archer"]},
  jambes:{min:8,max:15,d:2,v:["Squat","Fente arrière lente","Squat bulgare, pied sur le lit","Squat bulgare lent (3 s pour descendre)","Squat bulgare, 2 s de pause en bas"]},
  pont:{min:10,max:20,d:1,v:["Pont fessier","Pont fessier sur une jambe","Pont sur une jambe, dos contre le lit","Pont sur une jambe, dos contre le lit, 2 s en haut"]}
};
const parJambe=t=>/fente|bulgare|une jambe/i.test(t);
const jour=t=>A.ymd(new Date(t));
const hm=m=>{m=((m%1440)+1440)%1440;const h=Math.floor(m/60),n=m%60;return h+" h"+(n?" "+String(n).padStart(2,"0"):"");};
const duree=s=>s<60?s+" s":Math.floor(s/60)+" min"+(s%60?" "+(s%60):"");
const jsem=d=>{const[y,m,j]=d.split("-").map(Number);return new Date(y,m-1,j).getDay();};
const android=/Android/i.test(navigator.userAgent);
const nbSeries=()=>R.exos.length*R.tours;
const pause=()=>Math.ceil((nbSeries()+(nbSeries()-1)*2+5)/5)*5;

/* 1 min de repos en plus pour chaque séance où une série a perdu plus d'un quart des répétitions du 1er tour
   (même version) : le muscle n'avait pas récupéré. Sans plafond ; même calcul dans l'appli (Niveaux.reposEnPlus). */
function enPlus(id){const p={},s=new Set();
  A.journal().filter(e=>e.k==="spt"&&e.ex===id).sort((a,b)=>a.t-b.t).forEach(e=>{
    if(e.n===1){p[e.se]=e;return;}const a=p[e.se];if(a&&a.r>0&&a.v===e.v&&e.r<a.r*.75)s.add(e.se);});
  return s.size*60;}
/* repos avant la série de id, en ms, si la série de fini se termine à fin */
function reposAvant(id,fini,fin){const g=R.groupe[id],d=g===R.groupe[fini]?0:(S.finG&&S.finG[g]!=null?fin-S.finG[g]:Infinity);
  return Math.max(R.entre*1000,(R.repos+enPlus(id))*1000-d);}

function niveaux(){
  const ev=A.journal().filter(e=>e.k==="spt"||e.k==="spv").slice().sort((a,b)=>a.t-b.t);
  const grp=new Map(),suite=[];
  ev.forEach(e=>{if(e.k==="spv"){suite.push(e);return;}const k=e.se+"|"+e.ex;
    if(!grp.has(k)){const g={k:"g",t:e.t,ex:e.ex,v:e.v,r:[]};grp.set(k,g);suite.push(g);}grp.get(k).r[e.n-1]=e.r;});
  const N={};Object.keys(EXOS).forEach(id=>N[id]={v:EXOS[id].d,haut:0,der:null,bouge:0});
  suite.forEach(g=>{const x=N[g.ex],X=EXOS[g.ex];if(!x)return;
    if(g.k==="spv"){x.v=g.v;x.haut=0;x.der=null;x.bouge=0;return;}
    x.v=g.v;x.der={v:g.v,r:g.r.slice()};x.bouge=0;
    const r=g.r.filter(n=>n!=null);
    if(r.length>=R.tours&&r.every(n=>n>=X.max)){x.haut++;if(x.haut>=2&&x.v<X.v.length-1){x.v++;x.haut=0;x.der=null;x.bouge=1;}}
    else{x.haut=0;if(r.length&&r[0]<X.min-3&&x.v>0){x.v--;x.der=null;x.bouge=-1;}}});
  return N;}

function vise(x,id,n){const X=EXOS[id],der=x.der&&x.der.r[n-1];
  if(der==null)return {txt:`Entre ${X.min} et ${X.max}`,pre:X.min};
  return der>=X.max?{txt:`Vise ${X.max} ou plus`,pre:X.max}:{txt:`Vise ${der+1} ou plus`,pre:der+1};}

/* en circuit : chaque exercice une fois, puis le tour suivant ; le repos vient de reposAvant() */
function seance(){const N=niveaux(),L=[];
  for(let n=1;n<=R.tours;n++)R.exos.forEach(id=>{const x=N[id],t=EXOS[id].v[x.v];
    L.push({id,n,v:x.v,t,jambe:parJambe(t),vise:vise(x,id,n),bouge:x.bouge});});
  return L;}

const joursFaits=()=>{const s=new Set();A.journal().forEach(e=>{if(e.k==="spt")s.add(jour(e.t));});return s;};
const soireeDu=d=>{const s=A.sansDu(d).find(([a,b])=>b>=1440);return s?s[0]:null;};

function occupe(d,blocs){const L=[];
  A.coursJour(d).forEach(c=>{if(!c.skip)L.push([A.mm(c.start)-R.trajet,A.mm(c.end)+R.trajet]);});
  A.epreuvesDu(d).forEach(({e})=>{const a=A.mm(e.start);L.push([a-R.trajet-30,(e.end?A.mm(e.end):a+120)+R.trajet]);});
  (A.creneauxDu(d)||[]).forEach(c=>L.push([c.a,c.b]));
  blocs.filter(b=>b.day===d).forEach(b=>L.push([b.start,b.end]));
  const s=soireeDu(d);if(s!=null)L.push([s,1440]);
  return L;}
const libre=(L,a,b)=>L.every(([x,y])=>b<=x||a>=y);

function siesteDu(d,blocs){const L=occupe(d,blocs);let a=null,longue=false;
  for(let s=R.siesteDe;s<=R.siesteA;s+=5)if(libre(L,s,s+R.sieste)){a=s;break;}
  for(let s=R.siesteDe;s<=R.longueA;s+=5)if(libre(L,s,s+R.longue+5)){if(a==null||s===a){a=s;longue=true;}break;}
  return a==null?null:{a,longue};}

/* fin d'après-midi : le corps est au plus fort vers 17-18 h, le sport après une révision aide à la retenir,
   et rien d'intense dans les 2 h 30 avant le coucher */
function sportDu(d,blocs){const L=occupe(d,blocs),p=pause(),fin=coucherDu(d)-R.sportAvantCoucher;let best=null;
  for(let s=R.sportDe;s+p<=fin;s+=5)if(libre(L,s,s+p)&&(best==null||Math.abs(s-R.sportVers)<Math.abs(best-R.sportVers)))best=s;
  return best;}

function joursSport(n,blocs){const t0=A.today(),fait=joursFaits(),oui=new Set();
  for(let i=-7;i<0;i++){const d=A.addDays(t0,i);if(fait.has(d))oui.add(d);}
  const tard=A.NOW().getHours()>=21;
  for(let i=0;i<n;i++){const d=A.addDays(t0,i);
    if(fait.has(d)){oui.add(d);continue;}
    if(i===0&&tard)continue;
    if(A.epreuvesDu(d).length||oui.has(A.addDays(d,-1))||sportDu(d,blocs)==null)continue;
    let k=0;for(let j=1;j<7;j++)if(oui.has(A.addDays(d,-j)))k++;
    if(k<R.parSemaine)oui.add(d);}
  return oui;}

const coucherDu=d=>R.coucher[jsem(d)];
function leverDu(d){
  const h=[...A.coursJour(d).filter(c=>!c.skip).map(c=>A.mm(c.start)),...A.epreuvesDu(d).map(({e})=>A.mm(e.start))];
  const a=h.length?Math.min(...h):null;
  if(a==null||a>=R.midi)return a==null?{m:R.leverSansCours}:{m:R.leverSansCours,cours:a};
  return {m:Math.min(a-R.leverAvant,R.leverMax),cours:a};}

/* Vélo et ménage (ses réponses MN du 4/12), les mêmes que dans son agenda Google (évènements avec rappel) : en semaine,
   il n'est pas à l'appart le week-end ; rien pendant les vacances de Noël. */
const TACHES=[
  {titre:"Vélo : pneus et chaîne",de:"2026-12-07",tous:21,a:18*60+30,dur:15},
  {titre:"Ménage : balai et salle de bain",de:"2026-12-09",tous:14,a:18*60+30,dur:35},
  {titre:"Draps dans le sac",de:"2026-12-10",tous:14,a:21*60,dur:10},
  {titre:"Serviette propre",de:"2026-12-06",tous:7,a:20*60,dur:5},
  {titre:"Vélo : chaîne à fond",rentree:true,a:18*60+30,dur:20}];
const tachesDu=d=>d>="2026-12-19"&&d<="2027-01-03"?[]:TACHES.filter(t=>t.rentree?jsem(d)===1&&d.slice(5,7)==="09"&&+d.slice(8)<=7
  :d>=t.de&&Math.round((Date.parse(d)-Date.parse(t.de))/864e5)%t.tous===0).map(t=>({t,a:t.a}));

const nJours=d=>1+Math.max(0,Math.round((Date.parse(d)-Date.parse(A.today()))/864e5));
function journee(d,P){const blocs=(P||A.plan()).blocks||[];
  return {sieste:siesteDu(d,blocs),sport:joursSport(nJours(d),blocs).has(d)?sportDu(d,blocs):null,sportFait:joursFaits().has(d),
    soiree:soireeDu(d),coucher:coucherDu(d),lever:leverDu(A.addDays(d,1))};}

function soiree(d,on){A.emit({k:"set",key:`sans:${d}:${R.soiree}`,v:on?1440:""});
  try{localStorage.removeItem(AKEY);}catch(e){}setTimeout(envoieAgenda,2000);}

const ICS="ma-journee.ics",AKEY="rev-s1-agenda";
const esc=s=>String(s).replace(/([\\,;])/g,"\\$1");
const ics2=n=>String(n).padStart(2,"0");
const quand=(d,m)=>{const j=m>=1440?A.addDays(d,1):d;m%=1440;return j.replace(/-/g,"")+"T"+ics2(Math.floor(m/60))+ics2(m%60)+"00";};
function agenda(n){const P=A.plan(),t0=A.today(),blocs=P.blocks||[],sp=joursSport(n,blocs),L=[];
  const ev=(id,d,a,b,titre,txt,libre)=>L.push(["BEGIN:VEVENT","UID:"+id+"-"+d+"@mes-revisions","DTSTAMP:"+quand(t0,0)+"Z",
    "DTSTART;TZID=Europe/Paris:"+quand(d,a),"DTEND;TZID=Europe/Paris:"+quand(d,b),"SUMMARY:"+esc(titre),"DESCRIPTION:"+esc(txt),"TRANSP:"+(libre?"TRANSPARENT":"OPAQUE"),"END:VEVENT"].join("\r\n"));
  for(let i=0;i<n;i++){const d=A.addDays(t0,i),so=soireeDu(d),lv=leverDu(A.addDays(d,1));
    const s=siesteDu(d,blocs);if(s)ev("sieste",d,s.a,s.a+R.sieste,"Sieste","Petite sieste : réveil au bout de "+R.petite+" min."+(s.longue?" Longue possible (1 h 45) : rien avant "+hm(s.a+R.longue+5)+".":""));
    if(sp.has(d)){const t=sportDu(d,blocs);if(t!=null)ev("sport",d,t,t+pause(),"Sport",R.exos.map(id=>EXOS[id].v[0].split(",")[0]).join(", ")+" : la séance est sur le site, page Aujourd'hui.");}
    if(so!=null)ev("soiree",d,so,coucherDu(d)+60,"Soirée","Pas de révision ce soir.");
    else{const c=coucherDu(d);ev("coucher",d,c,c+15,"Coucher","Lever à "+hm(lv.m)+(lv.cours?" (premier cours à "+hm(lv.cours)+")":"")+".",true);}}
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Mes revisions//Ma journee//FR","CALSCALE:GREGORIAN","X-WR-CALNAME:Ma journée","X-WR-TIMEZONE:Europe/Paris",
    "REFRESH-INTERVAL;VALUE=DURATION:PT6H","X-PUBLISHED-TTL:PT6H",...L,"END:VCALENDAR"].join("\r\n")+"\r\n";}

/* Pour le widget de Rempart sur l'écran de verrouillage (WV1a, 8/12) : séances de révision des 3 jours, 3 prochains CC, sport du jour. */
function pourWidget(){const P=A.plan(),t0=A.today(),fin=A.addDays(t0,2),SU=A.SUBJ||{};
  const seances=(P.blocks||[]).filter(b=>b.sid&&b.day>=t0&&b.day<=fin).map(b=>({d:b.day,a:b.start,b:b.end,m:(SU[b.sid]||{}).name||b.sid}));
  const cc=[];for(let i=0;i<60&&cc.length<3;i++){const d=A.addDays(t0,i);A.epreuvesDu(d).forEach(({S,e})=>cc.push({d,h:e.start||"",m:S.name,l:e.label||"CC"}));}
  /* rev : minutes de révision mesurées aujourd'hui et l'heure visée (9/12), pour « séance du jour faite » dans Rempart */
  const J=journee(t0,P);return JSON.stringify({jour:t0,seances,cc:cc.slice(0,3),sport:J.sport!=null&&!J.sportFait?J.sport:null,rev:{fait:A.doneTodayMin(),but:60}});}

/* vite : la page passe en arrière-plan, ou il travaille depuis 10 min. Rempart ouvre YouTube d'après rev.fait : sans ça, une heure de
   leçon puis le site fermé laissait l'ancien chiffre. L'envoi finit même si la page se ferme (keepalive, 64 Ko au plus) */
async function envoieAgenda(vite,encore){if(!R.agenda)return;let SY=null,M={};
  try{SY=JSON.parse(localStorage.getItem("rev-s1-synchro")||"null");M=JSON.parse(localStorage.getItem(AKEY)||"{}")||{};}catch(e){return;}
  if(!SY||!SY.token||!SY.gist||!navigator.onLine)return;
  const txt=agenda(14),wj=pourWidget(),tout=txt.replace(/DTSTAMP:[^\r]*/g,"")+wj,sig=tout.length+":"+[...tout].reduce((h,c)=>(h*31+c.charCodeAt(0))|0,0);
  if(M.sig===sig||Date.now()-(M.t||0)<(vite?60e3:600e3))return;
  const corps=JSON.stringify({files:{[ICS]:{content:txt},"widget.json":{content:wj}}});let ok=false;
  try{const r=await fetch("https://api.github.com/gists/"+SY.gist,{method:"PATCH",keepalive:!!vite&&new Blob([corps]).size<60e3,headers:{"Accept":"application/vnd.github+json","Authorization":"Bearer "+SY.token,"Content-Type":"application/json"},body:corps});
    try{if(r.body)r.body.cancel();}catch(e){}
    ok=r.ok;if(ok)localStorage.setItem(AKEY,JSON.stringify({sig,t:Date.now()}));}catch(e){}
  /* la synchronisation écrit au même moment dans la même sauvegarde : un seul autre essai */
  if(!ok&&vite&&!encore)setTimeout(()=>envoieAgenda(vite,true),4000);}

let S=null,verrou=null;
async function eveille(on){try{if(on&&!verrou&&navigator.wakeLock)verrou=await navigator.wakeLock.request("screen");else if(!on&&verrou){await verrou.release();verrou=null;}}catch(e){verrou=null;}}
function bip(){try{const c=S&&S.ac;if(!c)return;[0,.25].forEach(t=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=880;g.gain.setValueAtTime(.18,c.currentTime+t);
  g.gain.exponentialRampToValueAtTime(.001,c.currentTime+t+.18);o.connect(g).connect(c.destination);o.start(c.currentTime+t);o.stop(c.currentTime+t+.2);});}catch(e){}}
function son(){try{S.ac=S.ac||new (window.AudioContext||window.webkitAudioContext)();if(S.ac.state==="suspended")S.ac.resume();}catch(e){}}

function pageSport(){if(!S||S.fini)S={se:A.device()+"-"+Date.now().toString(36),L:seance(),i:0,r:[],debut:Date.now(),repos:0,fini:false,tp:[],t0:Date.now(),rp:0,cor:0};
  eveille(true);dessine(A.$("#main"));}

function dessine(main){if(!S||!main)return;const tot=S.L.length,min=Math.floor((Date.now()-S.debut)/60000);
  /* le titre de l'onglet : Rempart ne compte pas « Sport » comme de la révision (110 min en trop le 8/12) */
  const titre=`<h1 class="sr-only">Sport</h1>`,haut=`${titre}<div class="jr-haut"><span class="muted">Sport · ${min} min</span><button class="btn" id="jr-stop">Arrêter</button></div>`;
  if(S.fini){main.innerHTML=`<div class="page">${titre}<div class="jr-ex"><span class="jr-k">Fini</span><h2>${S.r.filter(r=>r!=null).length} séries en ${min} min</h2>
    <p class="muted">${S.L.map((x,i)=>S.r[i]!=null?`${x.t.split(",")[0]} : ${S.r[i]}`:"").filter(Boolean).join(" · ")}</p>${S.monte.length?`<p>La prochaine fois, plus dur : ${S.monte.join(", ")}.</p>`:""}<a class="btn big pri" href="#/">Retour à aujourd'hui</a></div></div>`;return;}
  const x=S.L[S.i],X=EXOS[x.id];
  if(S.repos>Date.now()){const s=Math.ceil((S.repos-Date.now())/1000),p=Math.max(0,Math.min(100,100-s*1000/(S.dureeRepos||R.repos*1000)*100));
    main.innerHTML=`<div class="page">${haut}<div class="jr-ex" style="text-align:center"><span class="jr-k">Repos</span>
      <div class="jr-rond" style="--p:${p}%"><span>${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}</span></div>
      <p class="muted">Ensuite : ${x.t.toLowerCase()}${x.jambe?", chaque jambe":""}. ${x.vise.txt}.</p><button class="btn" id="jr-passe">Passer le repos</button></div></div>`;
    A.$("#jr-passe").onclick=()=>{S.repos=0;nouvelle();dessine(main);};A.$("#jr-stop").onclick=arreter;
    clearTimeout(S.tic);S.tic=setTimeout(()=>{if(!S)return;if(S.repos&&S.repos<=Date.now()){S.repos=0;nouvelle();bip();try{navigator.vibrate&&navigator.vibrate([300,150,300]);}catch(e){}}
      if(location.hash==="#/sport")dessine(A.$("#main"));},1000);return;}
  const der=S.L.map((y,i)=>i<S.i&&y.id===x.id?S.r[i]:null).filter(r=>r!=null),suiv=S.L[S.i+1],n=S.tp.length;
  main.innerHTML=`<div class="page">${haut}<div class="jr-ex"><span class="jr-k">Série ${S.i+1} sur ${tot}</span><h2>${x.t}</h2>
    <p class="muted">${x.vise.txt}${/^Entre/.test(x.vise.txt)?"":` (de ${X.min} à ${X.max})`}${x.jambe?", compte une jambe puis fais-en autant de l'autre":""}. ${x.n<R.tours?"Arrête quand il ne t'en reste qu'une ou deux propres.":"Dernier tour : jusqu'au bout, tant que c'est propre."}${x.bouge>0?" Nouvelle version : tu as fait le haut de la fourchette deux fois.":""}</p>
    <button class="jr-tape" id="jr-tape" aria-label="Une répétition de plus"><span class="jr-n" aria-live="polite">${n}</span><span class="muted">Touche à chaque répétition</span></button>
    ${der.length?`<p class="muted" style="text-align:center">Tout à l'heure : ${der.join(" et ")}</p>`:""}
    <div class="jr-bas"><button class="btn" id="jr-moins" aria-label="Une de moins"${n?"":" disabled"}>−1</button><button class="btn big pri" id="jr-fini">Série finie</button></div>
    <button class="btn" id="jr-dur">Trop dur : version plus facile</button></div>
    ${suiv?`<p class="muted">Ensuite : <b>${suiv.t.toLowerCase()}</b>, après ${duree(Math.round(reposAvant(suiv.id,x.id,Date.now())/1000))} de repos.</p>`:""}</div>`;
  A.$("#jr-tape").onclick=()=>{son();S.tp.push(Math.round((Date.now()-S.t0)/100));try{navigator.vibrate&&navigator.vibrate(20);}catch(e){}dessine(main);};
  A.$("#jr-moins").onclick=()=>{S.tp.pop();S.cor++;dessine(main);};
  A.$("#jr-dur").onclick=()=>{if(x.v>0){A.emit({k:"spv",ex:x.id,v:x.v-1,de:x.v,se:S.se,n:x.n});const L=seance();S.L=S.L.slice(0,S.i).concat(L.slice(S.i));nouvelle();}dessine(main);};
  A.$("#jr-fini").onclick=()=>{son();const r=S.tp.length;
    A.emit({k:"spt",se:S.se,ex:x.id,v:x.v,n:x.n,r,ci:x.vise.pre,d:Math.round((Date.now()-S.t0)/1000),tp:S.tp,rp:S.rp,cor:S.cor});
    S.r[S.i]=r;S.i++;const t=Date.now();
    if(S.i>=S.L.length)finir();else{S.dureeRepos=reposAvant(S.L[S.i].id,x.id,t);S.finG=S.finG||{};S.finG[R.groupe[x.id]]=t;S.repos=t+S.dureeRepos;S.finSerie=t;}dessine(main);};
  A.$("#jr-stop").onclick=arreter;}

function nouvelle(){S.rp=S.finSerie?Math.round((Date.now()-S.finSerie)/1000):0;S.t0=Date.now();S.tp=[];S.cor=0;}

function finir(){const N=niveaux();S.fini=true;S.monte=Object.keys(N).filter(id=>N[id].bouge>0).map(id=>EXOS[id].v[N[id].v].toLowerCase());
  A.emit({k:"spf",se:S.se,debut:S.debut,s:Math.round((Date.now()-S.debut)/1000),min:Math.round((Date.now()-S.debut)/60000),n:S.r.filter(r=>r!=null).length});
  eveille(false);
  rempart("sport?n="+S.r.filter(r=>r!=null).length+"&r="+S.r.reduce((a,r)=>a+(r||0),0));}

/* Rempart (sur le tel) : son bilan du soir et le minuteur de l'Horloge */
/* j : le lien vient bien d'ici et pas d'une autre page. Tiré de l'identifiant de la sauvegarde, que Rempart connaît déjà ;
   sans sauvegarde, pas de jeton : Rempart refuserait un faux */
async function rempart(q){if(!android)return;let j="";
  try{const g=JSON.parse(localStorage.getItem("rev-s1-synchro")).gist;
    if(g){const h=new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("rempart\n"+g)));
      j="&j="+[...h.slice(0,16)].map(b=>b.toString(16).padStart(2,"0")).join("");}}catch(e){}
  location.href=`intent://${q}${j}#Intent;scheme=rempart;package=fr.glime.rempart;end`;}

function arreter(){if(S&&S.r.length)A.emit({k:"spf",se:S.se,debut:S.debut,s:Math.round((Date.now()-S.debut)/1000),min:Math.round((Date.now()-S.debut)/60000),n:S.r.filter(r=>r!=null).length,stop:1});
  if(S)clearTimeout(S.tic);S=null;eveille(false);location.hash="#/";}

function siesteGo(min){A.emit({k:"sie",min});rempart("sieste?min="+min);}

function carte(){if(!/^#?\/?$/.test(location.hash))return;const main=A.$("#main");if(!main||main.querySelector(".jr-jour"))return;
  const d=A.today(),J=journee(d),now=A.NOW().getHours()*60+A.NOW().getMinutes(),L=[],N=niveaux();
  if(J.sieste&&J.sieste.a+R.sieste>now)L.push([J.sieste.a,`<div class="jr-pause jr-sieste"><div><b>${hm(J.sieste.a)} · Sieste</b><span class="muted">${android?"Le réveil se règle tout seul dans l'Horloge.":"Lance-la depuis le tel : le réveil se règle tout seul."}${J.sieste.longue?` La longue finit à ${hm(J.sieste.a+R.longue)}.`:""}</span></div>
    ${android?`<div class="jr-deux"><button class="btn" data-sie="${R.petite}">Petite · ${R.petite} min</button>${J.sieste.longue?`<button class="btn" data-sie="${R.longue}">Longue · 1 h 45</button>`:""}</div>`:""}</div>`]);
  if(J.sport!=null)L.push([J.sport,J.sportFait?`<div class="jr-pause"><div><b>Sport fait aujourd'hui</b><span class="muted">Prochaine séance dans 2 jours au plus tôt.</span></div></div>`
    :`<div class="jr-pause"><div><b>${hm(J.sport)} · Sport, ${pause()} min</b><span class="muted">${R.exos.map(id=>EXOS[id].v[N[id].v].split(",")[0].toLowerCase()).join(", ")}. Sans sauter.</span></div><a class="btn pri" href="#/sport">Commencer</a></div>`]);
  const lv=`lever ${hm(J.lever.m)}${J.lever.cours?` (cours à ${hm(J.lever.cours)})`:""}`;
  L.push([2000,J.soiree!=null?`<div class="jr-nuit"><b>Soirée ce soir</b><span class="muted">· pas de révision après ${hm(J.soiree)} · ${lv}</span><button class="btn" data-soir="${d}">Annuler</button></div>`
    :`<div class="jr-nuit"><span class="muted">Ce soir</span><b>coucher ${hm(J.coucher)}</b><span class="muted">· ${lv}</span><button class="btn" data-soir="${d}" data-on="1">Soirée ce soir</button></div>`]);
  const autres=[];for(let i=1;i<=6;i++){const j=A.addDays(d,i);autres.push(`<button class="btn" data-soir="${j}"${soireeDu(j)==null?' data-on="1"':""} aria-pressed="${soireeDu(j)!=null}">${A.dayName(j,false).split(" ")[0]}</button>`);}
  L.push([2001,`<div class="jr-soirs"><span class="muted">Soirée un autre soir :</span>${autres.join("")}</div>`]);
  const box=document.createElement("div");box.className="jr-jour";box.innerHTML=L.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join("");
  box.addEventListener("click",e=>{const s=e.target.closest("[data-sie]");if(s){siesteGo(+s.dataset.sie);return;}
    const b=e.target.closest("[data-soir]");if(b){soiree(b.dataset.soir,!!b.dataset.on);box.remove();setTimeout(()=>{A.route&&A.route();carte();},50);}});
  const fr=[...main.querySelectorAll(".jcol.today")].pop();let ici=fr;while(ici&&ici.parentNode&&!ici.parentNode.matches(".page"))ici=ici.parentNode;
  if(ici&&ici.parentNode)ici.after(box);else{const b=main.querySelector(".blk,.blkfold,.page");if(b&&b.matches(".page"))b.appendChild(box);else if(b)b.before(box);}}

/* sieste, sport et soirée comme des créneaux à part (SP6b), dans l'emploi du temps de la semaine et dans la frise du jour.
   La frise resserre les heures libres (échelle 0) : là, seule la carte au-dessus les montre. */
function grille(){const cols=[...document.querySelectorAll(".edt-col[data-day],.jbody[data-day]")].filter(c=>!c.querySelector(".jr-ev"));if(!cols.length)return;
  const t0=A.today(),P=A.plan(),blocs=P.blocks||[],sp=joursSport(14,blocs),fait=joursFaits();
  cols.forEach(c=>{const d=c.dataset.day;if(d<t0)return;
    const seg=c.dataset.y?c.dataset.y.split(",").map(s=>s.split(":").map(Number)):[[450,1380,0,0.78]];
    const y=m=>{const s=seg.find(([a,b])=>m>=a&&m<=b);return s&&s[3]?s[2]+(m-s[0])*s[3]:null;};
    const pos=(a,b)=>{b=Math.min(b,seg[seg.length-1][1]);const h=y(a),f=y(b);return h==null||f==null||f<=h?null:`top:${h+1}px;height:${Math.max(22,f-h-2)}px`;};
    const ev=(a,b,cl,html,href)=>{const p=pos(a,b);if(p)c.insertAdjacentHTML("beforeend",href?`<a class="ev jr-ev${cl}" href="${href}" style="${p}">${html}</a>`:`<div class="ev jr-ev${cl}" style="${p}">${html}</div>`);};
    const si=siesteDu(d,blocs);if(si)ev(si.a,si.a+R.sieste," jr-ev-sieste",`<b>Sieste</b><span class="l2">${hm(si.a)}</span>`);
    const t=(sp.has(d)||fait.has(d))?sportDu(d,blocs):null;
    if(t!=null)ev(t,t+pause(),"",`<b>${fait.has(d)?"Sport fait":"Sport"}</b><span class="l2">${hm(t)} · ${pause()} min</span>`,d===t0&&!fait.has(d)?"#/sport":null);
    tachesDu(d).forEach(({t,a})=>ev(a,a+t.dur,"",`<b>${t.titre}</b><span class="l2">${hm(a)} · ${t.dur} min</span>`));
    const so=soireeDu(d);if(so!=null)ev(so,1440," jr-ev-soir",`<b>Soirée</b><span class="l2">pas de révision</span>`);});}

const CSS=`.jr-haut{display:flex;justify-content:space-between;align-items:center;gap:10px}
.jr-ex{display:grid;gap:14px;background:var(--feuille);border:2px solid var(--trait);border-radius:18px;padding:18px;--sc:var(--cornflower)}
.jr-ex h2{font:400 1.7rem/1.1 var(--f-serif);color:var(--head);margin:0}.jr-ex p{margin:0}
.jr-k{font:850 .7rem/1.2 var(--f-sans);letter-spacing:.07em;text-transform:uppercase;color:var(--sc)}
.jr-tape{display:grid;place-items:center;gap:6px;min-height:46vh;width:100%;border:2px solid var(--sc);border-radius:18px;background:color-mix(in srgb,var(--sc) 10%,#000);color:#fff;font:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.jr-tape:active{background:color-mix(in srgb,var(--sc) 22%,#000)}
.jr-n{font:780 6rem/1 var(--f-sans);color:#fff;font-variant-numeric:tabular-nums}
.jr-bas{display:grid;grid-template-columns:72px minmax(0,1fr);gap:10px}.jr-bas .btn{min-height:56px}
.jr-rond{width:220px;height:220px;border-radius:50%;margin:6px auto;display:grid;place-items:center;position:relative;background:conic-gradient(var(--sc) 0 var(--p),var(--trait) 0)}
.jr-rond::before{content:"";position:absolute;inset:12px;border-radius:50%;background:#000}.jr-rond span{position:relative;font:780 3.4rem var(--f-sans);color:#fff;font-variant-numeric:tabular-nums}
.jr-jour{display:grid;gap:10px;margin-bottom:14px}
.jr-pause{--sc:var(--cornflower);display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;border:2px solid var(--sc);border-radius:14px;padding:12px 14px;background:color-mix(in srgb,var(--sc) 8%,#000)}
.jr-pause.jr-sieste{--sc:var(--violet-hi);grid-template-columns:minmax(0,1fr)}.jr-pause b{display:block;color:#fff}.jr-pause .muted{font-size:.88rem}
.jr-deux{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.jr-nuit{display:flex;gap:8px;flex-wrap:wrap;align-items:baseline;border-top:2px dashed var(--trait);padding-top:10px}.jr-nuit b{color:var(--head)}.jr-nuit .btn{margin-left:auto}
.jr-soirs{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.jr-soirs .btn{min-height:36px;padding:4px 10px;font-size:.85rem}
.ev.jr-ev{--sc:var(--cornflower);background:color-mix(in srgb,var(--sc) 22%,#000);border:2px solid var(--sc);color:#fff}
.ev.jr-ev-sieste{--sc:var(--violet-hi)}.ev.jr-ev-soir{--sc:var(--violet);border-style:dashed}`;

const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;
  try{ext.routes=ext.routes||{};ext.routes.sport=()=>pageSport();
    const st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
    ext.journee={journee,joursSport,seance,niveaux,siesteDu,sportDu,leverDu,R,EXOS};
    window.addEventListener("hashchange",()=>{if(location.hash!=="#/sport")eveille(false);if(/^#?\/?$/.test(location.hash))setTimeout(envoieAgenda,3000);});
    setTimeout(envoieAgenda,8000);
    document.addEventListener("visibilitychange",()=>{if(document.hidden)envoieAgenda(true);});
    setInterval(()=>{if(!document.hidden&&ACTIF.depuis(Date.now()-600e3)>0)envoieAgenda(true);},600e3);
    setTimeout(()=>{try{const m=A.$("#main");new MutationObserver(()=>{carte();grille();}).observe(m,{childList:true});carte();grille();}catch(e){console.error(e);}},0);
  }catch(e){console.error(e);}
  return ext;};
window.JOURNEE={agenda:n=>agenda(n||14),niveaux:()=>niveaux(),seance:()=>seance(),joursSport:n=>joursSport(n,A.plan().blocks||[]),journee:d=>journee(d),leverDu:d=>leverDu(d),grille,pause,R,EXOS};
})();
