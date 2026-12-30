/* Minutes travaillées, jour par jour, lues dans le journal du site. Une minute ne compte qu'une fois : chaque chrono est placé sur
   l'horloge, de son début à sa fin, et ce qui se recouvre n'est ajouté qu'une fois. Sert à Aujourd'hui, au rang du jour, à
   « Mon mois » et à Rempart, dont ~/rempart/tools/minutes-revision.js lit ce fichier en direct. Cas d'essai : tools/verif/minutes.js. */
globalThis.ACTIVITE=(()=>{
"use strict";
const MIN=60e3,ACTIFS=new Set(["les","tr","card","cch","cchb","qm","mix","miss","pq","xb","bil","quiz","fr","vq","ev","f1h"]);
/* une heure de vidéo vaut 45 min (sa demande du 29/12) */
const VIDEO=.75;
/* le journal est presque dans l'ordre : garder le dernier jour calculé évite des milliers de dates */
let de=0,a=0,nom="";
const jourDe=t=>{if(t>=de&&t<a)return nom;const d=new Date(t),A=d.getFullYear(),M=d.getMonth(),D=d.getDate();
  de=+new Date(A,M,D);a=+new Date(A,M,D+1);return nom=A+"-"+String(M+1).padStart(2,"0")+"-"+String(D).padStart(2,"0");};
/* « déjà vue » : la dernière pose du bouton sur chaque vidéo ; d.reste, le contenu que le lecteur n'avait pas compté avant */
function dejaVues(T){const D={},vu={};
  T.forEach(e=>{if(e.k!=="vid")return;
    if(e.deja==null){if(!D[e.v])vu[e.v]=(vu[e.v]||0)+(e.vu||0);}
    else if(!e.deja)delete D[e.v];
    else if(!D[e.v])D[e.v]={e,reste:Math.max(0,(e.d||0)-(vu[e.v]||0))};});
  return D;}
const somme=L=>L.reduce((n,x)=>n+x.b-x.a,0);

function chronos(T,jour){
  const L=[],lu={},P={},V=dejaVues(T);
  const trait=(e,ms)=>({j:jourDe(e.t),a:e.t-ms,b:e.t,s:e.s||(e.sids&&e.sids.length===1?e.sids[0]:"mix")}),pose=(e,ms)=>{if(ms>0)L.push(trait(e,ms));};
  T.forEach(e=>{
    const j=jourDe(e.t),c=e.s+"/"+e.ep,parcours=()=>P[j+"|"+c]=P[j+"|"+c]||{chrono:[],notions:[]};
    if(e.k==="xp"||e.k==="cchb"){
      /* le chrono d'un parcours est cumulé depuis son début ; le sujet express (cchb) note ce même chrono, il n'ajoute rien */
      const ms=e.k==="xp"?e.p&&e.p.ms||0:e.ms||0,av=lu[c];
      if(e.k==="xp"&&!e.p||e.k==="cchb"&&av&&ms<=av.ms)return;
      lu[c]={t:e.t,j,ms,st:e.k==="xp"?e.p.st:0};
      if(jour&&j!==jour)return;
      let d=Math.max(0,ms-(av?av.ms:0));
      if(av&&av.j===j){
        const passe=e.t-av.t;d=Math.min(d,passe);
        /* pendant l'exercice (st 2), fait sur papier, le temps entre deux pas compte jusqu'à 20 min */
        if(av.st>=2)d=Math.max(d,Math.min(passe,20*MIN));
      }
      if(d)parcours().chrono.push(trait(e,d));
    }
    else if(e.k==="cch"){if(e.ms)parcours().notions.push(trait(e,e.ms));}
    else if(e.k==="tr"&&e.m==="xb")return;/* un exercice d'examen blanc est dans la durée de l'examen */
    else if(e.k==="pos"||e.k==="les"){
      /* le chrono d'une leçon est cumulé d'un écran à l'autre (pos) ; la fin (les) le redonne, à la minute près. Une leçon pas finie
         compte donc aussi, le jour où elle est lue ; la même, finie sur un autre appareil, ne recompte pas */
      const k="L|"+e.s+"/"+e.l,fini=e.k==="les",ms=fini?(e.dur||0)*MIN:e.dur||0;let av=lu[k];if(av&&av.fini&&av.j!==j)av=null;
      const d=!av?ms:ms>=av.ms?ms-av.ms:fini?0:ms;
      if(av&&!fini&&ms===av.ms)return;/* la même position envoyée deux fois : le temps court depuis la première */
      lu[k]={t:e.t,j,ms:fini&&av?Math.max(ms,av.ms):ms,fini};
      if(!jour||j===jour)pose(e,av&&av.j===j?Math.min(d,e.t-av.t):d);
    }
    /* w : le temps à l'horloge ; vu : le contenu lu, plus long en vitesse 1,5. Après « déjà vue », la même vidéo ne recompte pas */
    else if(e.k==="vid"){if(e.deja!=null||!(e.w>0)||jour&&j!==jour||V[e.v]&&V[e.v].e.t<e.t)return;L.push(Object.assign(trait(e,e.w),{f:VIDEO*Math.min(2,e.vu/e.w)}));}
    else if(e.k==="mix")pose(e,10*MIN);
    else if(ACTIFS.has(e.k))pose(e,e.ms||0);
  });
  for(const k in P)L.push(...(somme(P[k].chrono)>=somme(P[k].notions)?P[k].chrono:P[k].notions));
  return L;
}
/* les étapes cochées et les leçons sans chrono, une fois chacune par jour. Pas celles que le site coche lui-même (en-, et xb- quand
   l'examen blanc a été passé ici) ni une leçon chronométrée : leur temps est déjà compté */
function sansChrono(T){
  const C={},vrai=new Set();
  T.forEach(e=>{const j=jourDe(e.t)+"|";if(e.k==="xb")(e.sids||[]).forEach(s=>vrai.add(j+s));else if(e.k==="les"&&e.dur)vrai.add(j+e.s+"/L-"+e.l);});
  T.forEach(e=>{const j=jourDe(e.t);
    if(e.k==="les"){const k=j+"|"+e.s+"/L-"+e.l;if(!vrai.has(k))C[k]={j,e};}
    else if(e.k==="task"&&!/^en-/.test(e.x)){const k=j+"|"+e.s+"/"+e.x;
      if(!e.v)delete C[k];else if(!vrai.has(k)&&!(/^xbm?-/.test(e.x)&&vrai.has(j+"|"+e.s)))C[k]={j,e};}});
  return Object.values(C);
}

/* {jour : {min, mat : {matière : min}, series, cochees}}. o.jour : ce jour seulement. o.prevu(e) : minutes prévues d'une étape cochée ou
   d'une leçon sans chrono (seul le site les connaît) ; sans lui, elles sont comptées dans cochees, pas dans min */
function jours(E,o={}){
  const garde=!o.jour?e=>e.t:e=>{if(!e.t)return false;const j=jourDe(e.t);return j===o.jour||j<o.jour&&(e.k==="xp"||e.k==="cchb"||e.k==="pos"||e.k==="les"||e.k==="vid");};
  const T=E.filter(garde).sort((x,y)=>x.t-y.t),R={},P={};
  const du=j=>R[j]||(R[j]={min:0,mat:{},series:0,cochees:0}),ajoute=(j,s,n)=>{const r=du(j);r.min+=n;r.mat[s]=(r.mat[s]||0)+n;};
  T.forEach(e=>{if(e.k==="spt")du(jourDe(e.t)).series++;});
  chronos(T,o.jour).forEach(x=>(P[x.j]=P[x.j]||[]).push(x));
  for(const j in P){
    let pris=[];
    /* les plus courts d'abord : une minute partagée va au travail le plus précis */
    P[j].sort((x,y)=>(x.b-x.a)-(y.b-y.a)).forEach(({a,b,s,f=1})=>{
      const libre=b-a-pris.reduce((n,[c,d])=>n+Math.max(0,Math.min(b,d)-Math.max(a,c)),0);
      if(libre<=0)return;
      ajoute(j,s,f*libre/MIN);
      const pres=pris.filter(([c,d])=>d>=a&&c<=b);
      pris=pris.filter(([c,d])=>d<a||c>b);
      pris.push([Math.min(a,...pres.map(x=>x[0])),Math.max(b,...pres.map(x=>x[1]))]);
    });
  }
  Object.values(dejaVues(T)).forEach(({e,reste})=>{const j=jourDe(e.t);if(reste&&(!o.jour||j===o.jour))ajoute(j,e.s,VIDEO*reste/MIN);});
  sansChrono(T).forEach(({j,e})=>{if(o.jour&&j!==o.jour)return;if(e.k==="task")du(j).cochees++;const n=o.prevu?o.prevu(e):0;if(n>0)ajoute(j,e.s,n);});
  return R;
}
const minutes=(E,jour,prevu)=>{const r=jours(E,{jour,prevu})[jour];return r?Math.round(r.min):0;};
return {ACTIFS,jourDe,jours,minutes};
})();
