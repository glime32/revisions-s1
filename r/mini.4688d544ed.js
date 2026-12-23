/* Mini-leçons à lire sur le téléphone en 1 à 2 min (sa demande du 10/12, réponse LZ1a) : une idée par écran, un exemple, une question
   facile à la fin. #/mini/<matière>/<id>. Les deux premières sont en Algèbre : il les regarde avant qu'on en fasse d'autres. */
(function(){
"use strict";
const EXT=window.EXT;if(!EXT)return;
let A=null;
const mat=R=>`<span class="mat" style="--n:${R[0].length}">${R.flat().map(x=>`<span>${String(x).replace("-","−")}</span>`).join("")}</span>`;
const MINI=window.MINI={lin:[
 {id:"applin",t:"Une application linéaire, et sa matrice",E:[
  ["Une machine à vecteurs",`<p>Une application f prend un vecteur et en rend un autre.</p><div class="formula">f(x, y, z) = (x + y, y + z, x − z)</div><p>On lui donne (1, 2, 3). Elle rend (1 + 2, 2 + 3, 1 − 3), donc <b>(3, 5, −2)</b>.</p>`],
  ["Linéaire : que des multiples, additionnés",`<p>f est <b>linéaire</b> quand chaque case du résultat est faite de nombres fois x, y, z, additionnés.</p><p>2x + y − 3z : oui.</p><p>x², xy ou x + 1 : non.</p><p>Alors f(u + v) = f(u) + f(v), et f(5u) = 5 f(u).</p>`],
  ["Le test rapide : f(0) = 0",`<p>Une application linéaire envoie toujours 0 sur 0.</p><div class="formula">g(x, y) = (x + 1, y)</div><p>g(0, 0) = (1, 0). Ce n'est pas (0, 0), donc g <b>n'est pas linéaire</b>.</p><p>Le test ne marche que dans ce sens : x² donne 0 en 0, et n'est pas linéaire.</p>`],
  ["La matrice : les nombres, bien rangés",`<p>On garde seulement les nombres devant x, y, z. <b>Une ligne par case du résultat.</b></p><div class="formula">f(x, y, z) = (2x + y − 3z,<br>−x − 2y + 5z)</div><p>La matrice de f est ${mat([[2,1,-3],[-1,-2,5]])}</p>`],
  ["Les colonnes disent où va chaque axe",`<p>Avec la même f : f(1, 0, 0) = (2, −1).</p><p>C'est la <b>première colonne</b>. La deuxième est f(0, 1, 0) = (1, −2), la troisième f(0, 0, 1) = (−3, 5).</p><p>C'est comme ça qu'on trouve la matrice d'une projection ou d'une symétrie.</p>`]],
  q:"f(x, y) = (3x − y, x + 2y). Quelle est sa matrice ?",o:[mat([[3,-1],[1,2]]),mat([[3,1],[-1,2]]),mat([[-1,3],[2,1]])],a:0,
  e:"Première ligne : 3x − y, donc 3 et −1. Deuxième ligne : x + 2y, donc 1 et 2."},
 {id:"ker-im",t:"Le noyau et l'image",E:[
  ["Deux questions sur la même machine",`<div class="formula">f(x, y, z) = (x + y, y + z, x − z)</div><p>Quels vecteurs f envoie-t-elle sur 0 ? C'est le <b>noyau</b>, ker f.</p><p>Quels vecteurs peut-elle rendre ? C'est l'<b>image</b>, im f.</p>`],
  ["Le noyau : ce qui donne 0",`<p>Essayons (1, −1, 1) :</p><div class="formula">(1 − 1, −1 + 1, 1 − 1) = (0, 0, 0)</div><p>Donc (1, −1, 1) est <b>dans ker f</b>.</p><p>Le vecteur 0 est toujours dans le noyau.</p>`],
  ["Le trouver en entier : f = 0",`<p>x + y = 0, y + z = 0, x − z = 0.</p><p>Donc y = −x et z = x. Les solutions sont les (x, −x, x), c'est-à-dire x fois (1, −1, 1).</p><div class="formula">ker f = Vect((1, −1, 1))</div>`],
  ["L'image : ce que f peut rendre",`<p>(1, 0, 1) est dans im f, parce que f(1, 0, 0) = (1, 0, 1).</p><p>Pour savoir si (a, b, c) y est, on cherche x, y, z avec <b>f(x, y, z) = (a, b, c)</b>.</p>`],
  ["La condition pour être dans l'image",`<p>x + y = a, y + z = b, x − z = c.</p><p>La première moins la deuxième donne x − z = a − b. Or x − z = c.</p><div class="formula">(a, b, c) est dans im f quand a − b = c</div><p>(1, 1, 1) n'y est pas : 1 − 1 = 0, et pas 1.</p>`]],
  q:"f(x, y) = (x − 2y, 2x − 4y). Quel vecteur est dans ker f ?",o:["(2, 1)","(1, 2)","(1, 1)"],a:0,
  e:"f(2, 1) = (2 − 2, 4 − 4) = (0, 0). Les deux autres ne donnent pas 0."}]};

let M=null;
function page(p){const L=MINI[p[0]]||[],k=L.findIndex(m=>m.id===p[1]),m=L[k];
  if(!m){A.$("#main").innerHTML=`<div class="page"><h1>Mini-leçon introuvable</h1><p><a class="btn pri" href="#/">Aujourd'hui</a></p></div>`;return;}
  M={sid:p[0],m,suite:L[k+1],i:0,rep:null,o:m.o.map((_,i)=>i).sort(()=>Math.random()-.5)};dessine();}
function dessine(){const {sid,m,suite,i,rep,o}=M,N=m.E.length+1,q=i===N-1;
  A.$("#main").innerHTML=`<div class="lp mini s-${sid}">
   <div class="lp-top"><a class="lp-x" href="#/" aria-label="Quitter la mini-leçon">✕</a><div class="lp-bar" role="progressbar" aria-label="Avancement" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="${i+1}"><i style="width:${(i+(rep==null?0:1))/N*100}%"></i></div><span class="lp-n">${i+1}/${N}</span></div>
   <div class="lp-kicker">${A.SUBJ[sid].name} · ${m.t}</div>
   <div class="lp-body">${!q?`<h2>${m.E[i][0]}</h2><div class="lx">${m.E[i][1]}</div>`:`<p class="lq">${m.q}</p><div class="opts">${o.map(j=>`<button type="button" data-o="${j}"${rep==null?"":` disabled class="${j===m.a?"good":j===rep?"bad":""}"`}>${m.o[j]}</button>`).join("")}</div>
     ${rep==null?"":`<div class="expl${rep===m.a?"":" no"}" role="status"><b>${rep===m.a?"Exact.":"Pas tout à fait."}</b> ${m.e}</div>`}`}</div>
   <div class="lp-foot"><button class="btn" type="button" id="mi-av"${i?"":" hidden"}>Retour</button>${!q?`<button class="btn pri big" type="button" id="mi-ap">Suivant</button>`:rep==null?"":suite?`<a class="btn pri big" href="#/mini/${sid}/${suite.id}">La suite : ${suite.t.charAt(0).toLowerCase()+suite.t.slice(1)}</a>`:`<a class="btn pri big" href="#/">Fini</a>`}</div></div>`;
  const va=n=>()=>{M.i+=n;dessine();scrollTo(0,0);},b=A.$("#mi-ap"),c=A.$("#mi-av");if(b)b.addEventListener("click",va(1));c.addEventListener("click",va(-1));
  if(q&&rep==null)A.$("#main .opts").addEventListener("click",e=>{const x=e.target.closest("[data-o]");if(x){M.rep=+x.dataset.o;dessine();}});}
const init0=EXT.init;
EXT.init=function(A0){const ext=init0.call(EXT,A0);A=A0;ext.routes=ext.routes||{};ext.routes.mini=page;return ext;};
})();
