/* Les feuilles d'1 h pour les épreuves de janvier (sa demande du 27/12) : une par matière, #/<matière>/p/feuille-1h, avec un minuteur.
   Le contenu est dans f1h-<matière>.js. La durée de chaque partie est comptée par tools/verif-feuilles-1h.js :
   40 mots par minute pour lire et comprendre, 1,3 fois le temps de l'épreuve pour chaque exercice, correction comprise. */
(function(){
"use strict";
const CSS=`<style>
#fa-bar{position:sticky;top:86px;z-index:6;margin:6px 0 10px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 14px;align-items:center;padding:12px 14px;border:2px solid color-mix(in srgb,var(--sc) 60%,transparent);border-radius:16px;background:color-mix(in srgb,var(--sc) 9%,#050409);box-shadow:0 10px 28px rgba(0,0,0,.6)}
#fa-bar .fa-k{display:block;font:760 .76rem/1.2 var(--f-sans);letter-spacing:.07em;text-transform:uppercase;color:var(--sc)}
#fa-bar .fa-t{display:block;font:680 1.02rem/1.25 var(--f-sans);color:var(--encre);margin-top:2px}
#fa-bar .fa-h{font:820 2rem/1 var(--f-sans);font-variant-numeric:tabular-nums;color:var(--encre);text-align:right}
#fa-bar .fa-tot{display:block;font:600 .8rem/1.2 var(--f-sans);color:var(--graphite);text-align:right;margin-top:4px}
#fa-bar.fa-over{border-color:var(--rouge)}#fa-bar.fa-over .fa-h{color:var(--rouge)}
#fa-bar .fa-msg{grid-column:1/-1;margin:0;font:650 .9rem/1.3 var(--f-sans);color:var(--rouge)}#fa-bar .fa-msg:empty{display:none}
#fa-bar .fa-acts{grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap}#fa-bar .fa-acts .btn{min-height:40px}
#fa-bar .fa-prog{grid-column:1/-1;display:flex;gap:3px;height:7px}
#fa-bar .fa-prog i{position:relative;overflow:hidden;border-radius:4px;background:color-mix(in srgb,var(--sc) 20%,transparent)}
#fa-bar .fa-prog b{position:absolute;inset:0;background:var(--sc);transform:scaleX(0);transform-origin:left}
.fa-page section.sec{scroll-margin-top:250px;border-radius:16px}
@media (max-width:980px){#fa-bar{top:6px}.fa-page section.sec{scroll-margin-top:200px}}
.fa-page section.sec.fa-cur>h2 .num{outline:3px solid var(--encre);outline-offset:3px}
.fa-info{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin:0;color:var(--graphite);font-size:.92rem}
.fa-ici{margin-left:auto;background:none;border:0;padding:4px 0;color:var(--sc);font:650 .86rem var(--f-sans);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.fa-page .fa-k2{margin:0;font:760 .78rem/1.2 var(--f-sans);letter-spacing:.07em;text-transform:uppercase;color:var(--sc)}
.fa-page .fa-toi{display:grid;gap:8px;padding:14px 16px;border-radius:14px;border:2px dashed color-mix(in srgb,var(--sc) 55%,transparent)}
.fa-page .fa-toi>*,.fa-page .redac>*{min-width:0}
.fa-page .preuve{border-left:3px solid var(--sc);padding-left:12px}
.fa-page .preuve ol{margin:.3em 0}
.fa-page pre.code{max-width:100%}@media (max-width:480px){.fa-page pre.code{font-size:.78rem}}
.az-lampe{display:block;width:300px;max-width:100%;height:auto;margin:6px 0;font-size:14px}
.az-pas{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:12px}
.az-pas li{display:grid;gap:4px;padding:12px;border:2px solid var(--trait);border-radius:14px;min-width:0}.az-pas p{margin:0}
.az-mot{display:flex;gap:5px}.az-mot span{min-width:1.7em;text-align:center;border:2px solid var(--trait);border-radius:8px;font-weight:700}
.az-mot .lu{opacity:.45}.az-mot .la{border-color:var(--sc);background:color-mix(in srgb,var(--sc) 35%,#000)}
.az-liste{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.az-liste>div{display:flex;flex-wrap:wrap;gap:6px 12px;align-content:start;padding:12px 14px;border:2px solid var(--trait);border-radius:14px}.az-liste>div:first-child{border-color:var(--sc)}.az-liste b{flex-basis:100%}
.fa-page .mx-l{overflow-x:auto;-webkit-overflow-scrolling:touch}
</style>`;
const mat=(R,aug)=>{const c=R[0].length;return `<span class="mat" style="--n:${c}">${R.map(r=>r.map((x,j)=>`<span${aug!=null&&j===aug?' class="au"':""}>${String(x).replace(/^-/,"−").replace(/^[a-z]$/,"<i>$&</i>")}</span>`).join("")).join("")}</span>`;};
/* une matrice sur sa ligne, avec ce qui la précède ; aug : le numéro de la première colonne après la barre */
const ligne=(avant,R,aug)=>`<p class="mx-l">${avant} ${mat(R,aug)}</p>`;
/* un exercice : cc = les minutes qu'il prendrait le jour de l'épreuve */
const toi=(cc,q,r)=>`<div class="fa-toi" data-cc="${cc}"><p class="fa-k2">À toi, sur papier</p>${q}</div><details class="ex"><summary><span>Voir le corrigé</span></summary><div class="redac">${r}</div></details>`;

/* d'après l'évaluation (sa demande du 29/12) : une partie sue passe en bas, repliée ; une partie à revoir commence par l'exercice, la méthode
   en dessous ; le temps gagné va aux notions de l'examen que la feuille n'avait pas, tirées du parcours. Sans évaluation, rien ne change */
const EX=/<div class="fa-toi"[\s\S]*?<\/details>/g,mots=h=>h.replace(/<[^>]+>/g," ").split(/\s+/).filter(m=>/[\p{L}\p{N}]/u.test(m)).length;
/* apres : la feuille telle qu'elle sera une fois ces notions travaillées, pour que le planning compte la bonne durée */
function adaptee(sid,D,apres){const V=window.EVALUATION,O=window.EXPRESS_OUTILS,M=V&&V.parties(sid);if(!M||!O||!V.de(sid,D.ep)||!V.assez(sid))return D;
  const nv=Object.assign({},V.niveaux(sid)),su=[],norm=[],cas=[],vus={};let tot=0;(apres||[]).forEach(i=>{if(nv[i]!=="su")nv[i]="revoir";});
  D.parties.forEach((p,k)=>{const ids=M[k]||[],L=ids.map(i=>nv[i]);ids.forEach(i=>{vus[i]=1;});if(L.length&&L.every(x=>x==="su")){su.push(p);return;}
    let q=p;const exos=p.h.match(EX);
    if(L.length&&exos&&L.every(x=>x==="su"||x==="revoir")){const cours=p.h.replace(EX,""),cc=[...p.h.matchAll(/data-cc="([\d.]+)"/g)].reduce((s,x)=>s+ +x[1],0),rap=ids.filter(i=>nv[i]==="revoir").map(i=>V.rappel(sid,i)).filter(Boolean);
      q={t:p.t,info:"Déjà vu : l'exercice d'abord. "+p.info,min:Math.max(3,Math.round(cc*1.3+mots(rap.join(" "))/40+mots(cours)/80)),
        h:rap.map(r=>`<p><b>À te rappeler.</b> ${r}</p>`).join("")+exos.join("")+`<details class="ex"><summary><span>Tu bloques ? Toute la méthode, avec l'exemple</span></summary><div class="redac">${cours}</div></details>`};}
    if(ids.length&&ids.every(i=>V.cas(sid,i))){cas.push(p);return;}tot+=q.min;norm.push(q);});
  O.toutes(sid,D.ep).forEach(n=>{if(vus[n.id]||nv[n.id]==="su"||!n.pts||V.cas(sid,n.id))return;const rev=nv[n.id]==="revoir",min=Math.max(2,Math.round(O.minNotion(n)));if(tot+min>60)return;tot+=min;
    const lien=`<p><a class="btn" href="${O.lienNotion(sid,D.ep,n.id)}/exo">${n.exo?"L'exercice, corrigé tout de suite":"À réécrire de mémoire"}</a></p>`,meth=`${n.ess}<p><b>La méthode, sur un exemple.</b></p>${n.meth}<p><b>Piège.</b> ${n.piege||""}</p>`;
    norm.push({t:n.t,info:(rev?"Déjà vu : l'exercice d'abord. ":"")+n.ou,min,h:rev?`<p><b>À te rappeler.</b> ${V.rappel(sid,n.id)}</p>${lien}<details class="ex"><summary><span>Tu bloques ? Toute la méthode, avec l'exemple</span></summary><div class="redac">${meth}</div></details>`:meth+lien});});
  const parties=norm;if(!parties.length)return D;
  return Object.assign({},D,{parties,sues:su,cas:cas.concat(D.cas||[]),cle:"-"+mots(parties.map(p=>p.t).join(" "))+"-"+tot+"-"+parties.length,
    lead:D.lead+`<p><b>Refaite d'après ton évaluation : ${tot} min.</b> ${su.length?`Ce que tu sais est replié en bas (${su.map(p=>p.t).join(" ; ")}). `:""}Une partie déjà vue commence par l'exercice.</p>`});}

function chrono(root,sid,P,fin,cle,finie){
  const bar=root.querySelector("#fa-bar"),K="rev-s1-f1h-"+sid+(cle||""),N=P.length,TOT=P.reduce((s,p)=>s+p.min,0),secs=[...root.querySelectorAll("section.sec")],q=s=>bar.querySelector(s);
  let st=null;try{st=JSON.parse(localStorage.getItem(K));}catch(e){}
  if(!st||typeof st.i!=="number"||st.i>=N)st={i:-1};
  const now=()=>Date.now(),save=()=>{try{localStorage.setItem(K,JSON.stringify(st));}catch(e){}};
  const ici=()=>st.el+(st.run?now()-st.run:0),tot=()=>st.tot+(st.run?now()-st.run:0);
  const flush=()=>{if(st.run){const d=now()-st.run;st.el+=d;st.tot+=d;st.run=now();}};
  const mmss=ms=>{const s=Math.floor(Math.abs(ms)/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};
  const aller=(k,voir)=>{if(st.i<0||st.fin)st={i:k,el:0,tot:0,run:now()};else{flush();st.i=k;st.el=0;if(!st.run)st.run=now();}save();montre(true);
    if(voir&&secs[k])secs[k].scrollIntoView({behavior:"smooth",block:"start"});};
  const bouton=(t,f,pri)=>{const b=document.createElement("button");b.type="button";b.className="btn"+(pri?" pri":"");b.textContent=t;b.onclick=f;return b;};
  const zero=()=>{st={i:-1};save();montre(true);root.querySelector(".title-row").scrollIntoView({behavior:"smooth"});};
  let mode="";
  function montre(force){
    const rest=st.i>=0&&!st.fin?P[st.i].min*60000-ici():0,over=rest<0,m=st.i<0?"zero":st.fin?"fin":(st.run?"run":"pause")+st.i+(over?"o":"");
    const tx=(s,v)=>{const e=q(s);if(e.textContent!==v)e.textContent=v;};
    if(st.i<0){tx(".fa-k",N+" parties, "+TOT+" min en tout");tx(".fa-t","Le minuteur part quand tu appuies sur Commencer");tx(".fa-h",TOT+":00");tx(".fa-tot","");}
    else if(st.fin){tx(".fa-k","Feuille finie");tx(".fa-t",`Tu as tout fait en ${Math.max(1,Math.round(st.tot/60000))} min. ${fin}`);tx(".fa-h",mmss(st.tot));tx(".fa-tot","en tout");}
    else{tx(".fa-k",`Partie ${st.i+1} sur ${N} · ${P[st.i].min} min${st.run?"":" · en pause"}`);tx(".fa-t",P[st.i].t);
      tx(".fa-h",(over?"+":"")+mmss(rest));tx(".fa-tot",`en tout ${mmss(tot())} sur ${TOT}:00`);}
    tx(".fa-msg",over?(st.i<N-1?"Le temps de cette partie est fini : passe à la suivante.":"Le temps est fini : la feuille est faite."):"");
    bar.classList.toggle("fa-over",over);
    bar.querySelectorAll(".fa-prog b").forEach((b,j)=>{b.style.transform="scaleX("+(st.fin||j<st.i?1:j===st.i?Math.min(1,ici()/(P[j].min*60000)):0).toFixed(3)+")";});
    secs.forEach((s,j)=>s.classList.toggle("fa-cur",!st.fin&&j===st.i));
    if(over&&st.bz!==st.i){st.bz=st.i;save();try{navigator.vibrate&&navigator.vibrate([200,100,200]);}catch(e){}}
    if(m===mode&&!force)return;mode=m;
    const A=q(".fa-acts");A.textContent="";
    if(st.i<0)A.append(bouton("Commencer · "+TOT+" min",()=>aller(0,true),true));
    else if(st.fin)A.append(bouton("Recommencer la feuille",zero,true));
    else{A.append(bouton(st.i<N-1?"Partie suivante":"J'ai fini",()=>{if(st.i<N-1)aller(st.i+1,true);else{flush();st.run=0;st.fin=1;save();finie(st.tot);montre(true);}},true));
      A.append(bouton(st.run?"Pause":"Reprendre",()=>{if(st.run){flush();st.run=0;}else st.run=now();save();montre(true);}));
      if(!st.run)A.append(bouton("Tout recommencer",zero));}}
  root.querySelectorAll(".fa-ici").forEach(b=>b.onclick=()=>aller(+b.dataset.fa,false));
  /* pas de dessin pendant qu'il fait défiler : le texte sautait sous le doigt */
  let bouge=0;const vu=()=>{bouge=now();},EV=["scroll","touchmove","wheel"];EV.forEach(e=>addEventListener(e,vu,{passive:true}));
  montre(true);const t=setInterval(()=>{if(!bar.isConnected){clearInterval(t);EV.forEach(e=>removeEventListener(e,vu));return;}if(now()-bouge>1200)montre(false);},1000);
}

/* une ligne ne commence jamais par « : », « ; », « ? » ou « » » ; le code et les formules ne sont pas touchés */
const insec=h=>h.replace(/<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>|<[^>]+>|\$[^$]+\$| (?=[:;?!»])|(?<=«) /g,m=>m===" "?"\u00a0":m);
const html=(D,sec)=>CSS+window.W.tx(insec(`<div class="fa-page"><div class="title-row"><h1>${D.t}</h1></div>
${D.lead}
<div id="fa-bar" class="nf"><div><span class="fa-k"></span><span class="fa-t"></span></div><div><div class="fa-h"></div><span class="fa-tot"></span></div><p class="fa-msg" aria-live="polite"></p><div class="fa-prog">${D.parties.map(p=>`<i style="flex:${p.min} 1 0"><b></b></i>`).join("")}</div><div class="fa-acts"></div></div>
${D.parties.map((p,k)=>sec(k+1,p.t,`<p class="fa-info"><span class="chip">${p.min} min</span><span>${p.info}</span><button type="button" class="fa-ici" data-fa="${k}">Minuteur sur cette partie</button></p>${p.h}`)).join("\n")}
${D.sues&&D.sues.length?D.sues.map(p=>`<details class="ex"><summary><span>Tu sais déjà : ${p.t}</span></summary><div class="redac">${p.h}</div></details>`).join(""):""}${(D.cas||[]).map(p=>`<details class="ex"><summary><span>Au cas où, hors de l'heure : ${p.t}</span></summary><div class="redac">${p.h}</div></details>`).join("")}
<p><b>Et après ?</b> ${D.apres}</p>
<p class="muted">Durée comptée : 40 mots par minute pour lire et comprendre, et 1,3 fois le temps de l'épreuve pour chaque exercice, écriture et correction comprises. Les exercices sont écrits par Claude sur le modèle des anciens sujets, et leurs résultats sont recalculés par programme.</p></div>`));

/* D : {ep, t, lead, carte, fin, apres, parties:[{t, min, info, h}]}. Une partie hors:true sort de la feuille et va dans D.hors ; avec suite:{t, lead}, ces parties ont leur page, #/<matière>/p/feuille-suite ; sinon, elles sont repliées en bas de la feuille. La carte s'affiche en tête de la matière, avant le parcours (express.js) */
const L={};
function pose(sid,D){L[sid]=D;D.hors=D.parties.filter(p=>p.hors);D.parties=D.parties.filter(p=>!p.hors);if(!D.suite)D.cas=D.hors;const S=(window.SUBJ||{})[sid];if(!S)return;
  D.t=D.t.replace(/1 h$/,"1\u00a0h");
  S.pages.unshift({id:"feuille-1h",t:D.t,render:(el,{sec})=>{const F=adaptee(sid,D);el.innerHTML=html(F,sec);chrono(el,sid,F.parties,D.fin,F.cle,ms=>window.APP&&APP.emit({k:"f1h",s:sid,ep:D.ep,ms:Math.min(ms,F.parties.reduce((s,p)=>s+p.min,0)*90e3)}));}});
  if(D.suite&&D.hors.length)S.pages.push({id:"feuille-suite",t:D.suite.t,render:(el,{sec})=>{el.innerHTML=CSS+window.W.tx(insec(`<div class="fa-page"><div class="title-row"><h1>${D.suite.t}</h1></div>${D.suite.lead}${D.hors.map((p,k)=>sec(k+1,p.t,`<p class="fa-info"><span class="chip">${p.min} min</span><span>${p.info}</span></p>${p.h}`)).join("\n")}</div>`));}});
  S.fiches=S.fiches||{};
  S.fiches[D.ep]=`<section class="el-recap xp-carte"><p class="prekick nf">La feuille d'une heure</p><p><b>${D.t}</b> : ${D.carte}</p><div class="acts"><a class="btn pri big" href="#/${sid}/p/feuille-1h">Ouvrir la feuille · 1 h</a></div></section>`+(S.fiches[D.ep]||"");}
window.F1H={L,pose,toi,mat,ligne,adaptee,insec};
})();
