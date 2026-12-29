/* La feuille d'1 h de l'examen d'Automates (7/01, 1 h, sans document). Choix des parties : le barème de janvier 2026 (quotients 9 points,
   QCM 5, déterminiser 3, un langage décrit 3) et les exercices marqués en TD (A2, A3, 3.5). Exemples refaits par tools/verif/feuilles-1h/aut.js.
   Chargé après gen-aut.js : les dessins et les expressions viennent de GEN.aut. */
(function(){
const U=window.GEN&&window.GEN.aut;if(!U)return;
const {pose,toi}=window.F1H,E=s=>U.erH(s),D=(noms,init,fin,T)=>U.dessin(U.auto(noms,init,fin,T)),Lu=u=>`L<sub>${u}</sub>`;
const tab=(tete,L)=>`<table class="tbl"><thead><tr>${tete.map(x=>`<th class="var">${x}</th>`).join("")}</tr></thead><tbody>${L.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
/* « Depuis zéro » (29/12, ses mots : « g pas compris 1 seul mots de la page des automates ») : la lampe, d'abord avec des gestes, puis avec les lettres.
   gestes : les gestes en toutes lettres, sans départ ni rond double ; ici : l'état où l'on est */
const LAMPE=[["0","a","1"],["0","b","0"],["1","a","0"],["1","b","1"]];
function lampe({gestes,ici}){const X=[82,218],Y=88,R=27,[A,B]=gestes?["j'appuie","j'attends"]:["a","b"],fl=(x,y,ux,uy)=>`<path d="M${x},${y} L${x-9*ux-5*uy},${y-9*uy+5*ux} L${x-9*ux+5*uy},${y-9*uy-5*ux} Z" fill="currentColor" stroke="none"/>`,tr='fill="none" stroke="currentColor" stroke-width="1.6"',tx=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const rond=k=>{const x=X[k],on=k===1,la=ici===k;return `<circle cx="${x}" cy="${Y}" r="${R}" fill="${la?"color-mix(in srgb,var(--sc) 55%,#000)":"var(--bg,transparent)"}" stroke="${la?"var(--sc)":"currentColor"}" stroke-width="${la?3.5:1.7}"/>${!gestes&&on?`<circle cx="${x}" cy="${Y}" r="${R-5}" fill="none" stroke="currentColor" stroke-width="1.4"/>`:""}<circle cx="${x}" cy="${Y-3}" r="8" fill="${on?"var(--ambre)":"none"}" stroke="${on?"var(--ambre)":"currentColor"}" stroke-width="1.6"/><path d="M${x-4},${Y+8} h8 M${x-3},${Y+12} h6" stroke="currentColor" stroke-width="1.8"/><path d="M${x-10},${Y-R+2} C${x-30},${Y-R-34} ${x+30},${Y-R-34} ${x+10},${Y-R+2}" ${tr}/>${fl(x+10,Y-R+2,-0.45,0.89)}${tx(x,Y-R-31,B)}${tx(x,Y+R+18,(gestes?"":k+" : ")+(on?"allumée":"éteinte"))}`;};
  return `<svg class="az-lampe" viewBox="0 12 300 126" role="img" aria-label="${gestes?"Une lampe éteinte ou allumée : appuyer change, attendre ne change rien":"L'automate de la lampe : départ 0, rond double 1"+(ici==null?"":", tu es dans l'état "+ici)}"><path d="M${X[0]+22},${Y-17} Q150,46 ${X[1]-22},${Y-17}" ${tr}/>${fl(X[1]-22,Y-17,0.88,0.47)}${tx(150,52,A)}<path d="M${X[1]-22},${Y+17} Q150,130 ${X[0]+22},${Y+17}" ${tr}/>${fl(X[0]+22,Y+17,-0.88,-0.47)}${tx(150,134,A)}${rond(0)}${rond(1)}${gestes?"":`<path d="M20,${Y} H${X[0]-R}" ${tr}/>${fl(X[0]-R,Y,1,0)}`}</svg>`;}
const va=(q,x)=>+LAMPE.find(t=>t[0]===String(q)&&t[1]===x)[2],DIT={a:"J'appuie",b:"J'attends"};
const casesMot=(m,i)=>`<p class="az-mot" aria-hidden="true">${[...m].map((x,k)=>`<span${k===i?' class="la"':k<i?' class="lu"':""}>${x}</span>`).join("")}</p>`;
function lecture(m){let q=0;const P=[["Au départ, la lampe est éteinte : état 0.",0,-1]];[...m].forEach((x,i)=>{const n=va(q,x);P.push([`${DIT[x]} : ${n===q?"je reste en "+n:"de "+q+" à "+n}.`,n,i]);q=n;});
  return `<ol class="az-pas">${P.map(([s,n,i])=>`<li>${casesMot(m,i)}${lampe({ici:n})}<p>${s}</p></li>`).join("")}</ol>`;}
const FINIT=[["1","a","1"],["1","b","1"],["1","a","2"],["2","b","3"]];
/* un mot lu sur ce dessin, tous les états possibles remplis à chaque pas ; D range les états tous les 88 px */
function suivre(m,phrases){let S=["1"];const N=["1","2","3"],nu=D(N,["1"],["3"],FINIT),P=[S];[...m].forEach(x=>P.push(S=N.filter(q=>FINIT.some(t=>S.includes(t[0])&&t[1]===x&&t[2]===q))));
  return `<ol class="az-pas">${P.map((E,i)=>`<li>${casesMot(m,i-1)}${E.reduce((s,q)=>s.replace(`<circle cx="${40+88*(+q-1)}" cy="0" r="17" fill="var(--bg, transparent)" stroke="currentColor" stroke-width="1.5"/>`,`<circle class="ici" cx="${40+88*(+q-1)}" cy="0" r="17" fill="color-mix(in srgb,var(--sc) 55%,#000)" stroke="var(--sc)" stroke-width="3"/>`),nu).replace(/aria-label="[^"]*"/,`aria-label="Tu peux être en ${E.join(" et ")}"`)}<p>${phrases[i]}</p></li>`).join("")}</ol>`;}
pose("aut",{ep:"exam",t:"L'examen d'Automates en 1 h",fin:"Bon examen.",
carte:"on part de zéro, avec une lampe et un bouton. Puis la table, déterminiser et les quotients, chacun avec un exemple fait en entier. Cinq exercices.",
suite:{t:"Automates : la suite de la feuille",lead:`<p>Deux parties à faire après <a href="#/aut/p/feuille-1h">la feuille d'1 h</a>, qui explique tous les mots utilisés ici.</p>`},
lead:`<p>Tu n'es pas allé en cours ? C'est fait pour. La première partie n'utilise aucun mot que tu ne connais pas.</p>`,
apres:`<a href="#/express/aut/exam">Le parcours en 1 h 30</a> reprend tout sur le sujet de janvier 2026. Pas dans cette feuille : <a href="#/aut/p/feuille-suite">la preuve sur les quotients, les expressions régulières et les deux conditions à la fois</a>, et les <a href="#/aut/annales">autres opérations des sujets de 2023 à 2025</a>.`,
parties:[
{t:"Depuis zéro : une lampe et un bouton",min:14,info:"Aucun cours à connaître avant.",h:`
<p><b>Oublie le cours.</b> On part d'une lampe. Elle est éteinte ou allumée. Quand tu appuies sur le bouton, elle change. Quand tu attends, rien ne change.</p>
${lampe({gestes:1})}
<p>Suis les flèches avec le doigt. « J'appuie » mène à l'autre rond. « J'attends » fait un tour et revient au même rond.</p>
<h3>Le même dessin, avec les mots du cours</h3>
<p>On raccourcit : <b>a</b> pour « j'appuie », <b>b</b> pour « j'attends ». Au début, la lampe est éteinte. On veut finir avec la lampe allumée.</p>
${lampe({})}
<ul><li>Un geste s'appelle une <b>lettre</b> : ici a ou b.</li>
<li>Un rond s'appelle un <b>état</b>. C'est la situation en ce moment. État 0 : éteinte. État 1 : allumée.</li>
<li>Une <b>flèche</b> dit dans quel état on arrive quand on lit sa lettre.</li>
<li>La petite flèche qui vient de nulle part montre le <b>départ</b>. Le cours dit « état initial ».</li>
<li>Le rond double montre où il faut finir. Le cours dit « état <b>acceptant</b> ».</li>
<li>Le dessin entier s'appelle un <b>automate</b>.</li></ul>
<h3>Lire un mot, une lettre à la fois</h3>
<p>Plusieurs gestes à la suite, c'est un <b>mot</b>. Le mot aba veut dire : j'appuie, j'attends, j'appuie. On le lit de gauche à droite. Le rond rempli montre où tu es.</p>
${lecture("aba")}
<p>Il n'y a plus de lettre. Tu es dans l'état 0, un rond simple : le mot aba est <b>refusé</b>.</p>
<p>Arrête-toi une lettre plus tôt. Le mot ab finit dans l'état 1, le rond double : ab est <b>accepté</b>.</p>
<h3>La liste des mots acceptés</h3>
<p>À l'entrée d'une fête, quelqu'un a la liste des invités. Ici, les invités sont les mots qui finissent sur le rond double.</p>
<div class="az-liste"><div><b>Sur la liste</b><span>a</span><span>ab</span><span>ba</span><span>bab</span><span>aaa</span><span>…</span></div><div><b>Pas sur la liste</b><span>b</span><span>aa</span><span>aba</span><span>bb</span><span>…</span></div></div>
<p>Cette liste s'appelle un <b>langage</b>. Elle ne finit jamais, alors on la dit en une phrase. La lampe finit allumée si on a appuyé 1 fois, 3 fois, 5 fois… Le langage, c'est donc « les mots qui ont un nombre impair de a ».</p>
<p>Et si tu ne fais aucun geste ? Ça compte comme un mot, le <b>mot vide</b>. On l'écrit <b>ε</b>. Tu restes au départ, dans l'état 0 : ε est refusé.</p>
${toi(2,`<p>La même lampe, dessinée comme au cours :</p>${D(["0","1"],["0"],["1"],LAMPE)}<p>1) Lis bab. Écris l'état au départ, puis après chaque lettre. Accepté ou refusé ? 2) Pareil pour aab. 3) Trouve un mot accepté de 4 lettres.</p>`,
`<ol><li>bab : 0, 0, 1, 1. Rond double : <b>accepté</b>.</li><li>aab : 0, 1, 0, 0. Rond simple : <b>refusé</b>.</li><li>Par exemple <b>abbb</b>, avec un seul a, ou <b>aaab</b>, avec trois a.</li></ol><p><b>Piège</b> : seul le dernier état compte. Passer par le rond double en chemin ne suffit pas.</p>`)}`},

{t:"La table : le même dessin, en tableau",min:12,info:"A2 et A3, marqués « attention, CC » au TD du 5 novembre.",h:`
<p>Le dessin tient aussi dans un tableau, la <b>table</b>. Elle répond à une question : « je suis ici, je lis cette lettre, où j'arrive ? »</p>
${D(["0","1"],["0"],["1"],LAMPE)}
${tab(["état","a","b"],[["→ 0","1","0"],["* 1","0","1"]])}
<p>Ligne 0, colonne a, je lis 1 : depuis 0, la lettre a mène à 1. La flèche → marque le départ. L'étoile * marque le rond double.</p>
<h3>Quand la route se sépare</h3>
<p>Un dessin peut laisser un choix, comme une route qui se sépare en deux.</p>
${D(["1","2","3"],["1"],["3"],FINIT)}
${tab(["état","a","b"],[["→ 1","1, 2","1"],["2","—","3"],["* 3","—","—"]])}
<p>Depuis 1, deux flèches portent la lettre a : la case contient 1 et 2. Depuis 2, aucune flèche ne porte a : la case est vide, on met un tiret.</p>
<ul><li><b>Déterministe</b> veut dire : jamais de choix. Un seul départ, et un état au plus dans chaque case. La lampe : oui. Ce dessin : non, à cause de la case qui contient 1 et 2.</li><li><b>Complet</b> veut dire : jamais de case vide. La lampe : oui. Ce dessin : non.</li></ul>
<h3>Lire un mot quand il y a un choix</h3>
<p>Imagine que tu te dédoubles à chaque séparation. On note tous les endroits où tu peux être, entre accolades. Lisons aab.</p>
${suivre("aab",["Au départ : {1}.","Depuis 1, a mène à 1 et à 2 : {1, 2}.","1 redonne 1 et 2. Depuis 2, pas de flèche a, celui-là s'arrête : {1, 2}.","1 donne 1, et 2 donne 3 : {1, 3}."])}
<p>L'état 3 est un rond double, et il est dans la liste : aab est <b>accepté</b>. Il suffit qu'un seul de tes doubles finisse au bon endroit.</p>
${toi(3,`${D(["p","q","r"],["p"],["r"],[["p","a","q"],["p","b","p"],["q","a","q"],["q","a","r"],["q","b","r"],["r","b","p"]])}<p>1) Écris sa table. 2) Est-il déterministe ? complet ? 3) Les mots aa, abb et baab sont-ils acceptés ?</p>`,
`${tab(["état","a","b"],[["→ p","q","p"],["q","q, r","r"],["* r","—","p"]])}<p>Pas déterministe : la ligne q, colonne a, contient deux états. Pas complet : la ligne r, colonne a, est vide.</p><ul><li>aa : {p}, {q}, {q, r}. <b>Accepté</b>.</li><li>abb : {p}, {q}, {r}, {p}. <b>Refusé</b>.</li><li>baab : {p}, {p}, {q}, {q, r}, {p, r}. <b>Accepté</b>.</li></ul>`)}`},

{t:"Déterminiser : enlever les choix",min:12,info:"Janvier 2026, exercice 3, 3 points. Toujours la même recette.",h:`
<p>Se dédoubler pour chaque mot, c'est long. On fait donc le travail une bonne fois : <b>chaque groupe d'endroits possibles devient un seul état</b>. On obtient un automate sans choix, qui accepte les mêmes mots. Ça s'appelle <b>déterminiser</b>.</p>
<p>On reprend le dessin d'avant, et on remplit la nouvelle table ligne par ligne.</p>
${D(["1","2","3"],["1"],["3"],FINIT)}
<p><b>Première ligne.</b> Au départ, le groupe est {1}. Avec a, je vais en 1 ou en 2 : {1, 2}. Avec b, je reste en 1 : {1}.</p>
${tab(["état","a","b"],[["{1}","{1, 2}","{1}"]])}
<p><b>Deuxième ligne.</b> Le groupe {1, 2} est nouveau, il lui faut sa ligne. Avec a : 1 donne 1 et 2, 2 ne donne rien, donc {1, 2}. Avec b : 1 donne 1, 2 donne 3, donc {1, 3}.</p>
<p><b>Troisième ligne.</b> {1, 3} est nouveau aussi. Avec a : 1 donne 1 et 2, 3 ne donne rien, donc {1, 2}. Avec b : 1 donne 1, 3 ne donne rien, donc {1}.</p>
<p>Plus aucun groupe nouveau : c'est fini.</p>
${tab(["état","a","b","acceptant ?"],[["{1}","{1, 2}","{1}","non"],["{1, 2}","{1, 2}","{1, 3}","non"],["{1, 3}","{1, 2}","{1}","oui"]])}
<p><b>Qui est acceptant ?</b> Les groupes qui contiennent un ancien rond double. C'était 3, donc seulement {1, 3}.</p>
<p><b>Et si personne n'a de flèche ?</b> Le groupe est vide, on l'écrit <b>∅</b>. C'est une impasse : une fois dedans, on n'en sort plus. Il a quand même sa ligne, avec ∅ partout. Le cours l'appelle le « puits ».</p>
${toi(4.5,`${D(["1","2","3"],["1"],["3"],[["1","a","1"],["1","a","2"],["2","b","2"],["2","b","3"],["3","a","1"]])}<p>Déterminise cet automate : écris la table entière, avec la colonne « acceptant ? ».</p>`,
`${tab(["état","a","b","acceptant ?"],[["{1}","{1, 2}","∅","non"],["{1, 2}","{1, 2}","{2, 3}","non"],["{2, 3}","{1}","{2, 3}","oui"],["∅","∅","∅","non"]])}<p>Première ligne : aucune flèche b ne part de 1, donc ∅.</p><p><b>Piège</b> : oublier la ligne ∅. Sans elle, l'automate n'est pas complet.</p>`)}`},

{t:"Le quotient : ce qui manque encore",min:11,info:"Janvier 2026, exercice 4 : 9 points sur 20, avec la partie suivante.",h:`
<p>Tu tapes « bon » sur ton téléphone. Il te propose la fin du mot.</p>
<div class="az-liste"><div><b>Les mots qu'il connaît</b><span>bonjour</span><span>bonsoir</span><span>bonne</span><span>salut</span></div><div><b>Après « bon »</b><span>jour</span><span>soir</span><span>ne</span></div></div>
<p>Il garde les mots qui commencent par « bon », et il efface ce début. « Salut » disparaît. C'est exactement ça, un <b>quotient</b>.</p>
<p>On l'écrit ${Lu("u")}. L est la liste de mots, qu'on met entre accolades { }. u est le début déjà écrit. ${Lu("u")}, c'est <b>tout ce qu'on peut écrire après u pour finir un mot de L</b>.</p>
<h3>Exemple avec une liste : L = {ab, aab, ba}</h3>
<ul><li>${Lu("a")} : je garde ab et aab, j'efface leur premier a. ${Lu("a")} = <b>{b, ab}</b>.</li><li>${Lu("b")} : je garde ba, j'efface le b. ${Lu("b")} = <b>{a}</b>.</li><li>${Lu("ab")} : seul ab commence par ab, et il ne reste rien après. ${Lu("ab")} = <b>{ε}</b>, le mot vide.</li><li>${Lu("bb")} : aucun mot ne commence par bb. ${Lu("bb")} = <b>∅</b>, une liste sans aucun mot.</li></ul>
<p>Ne mélange pas les deux derniers. {ε} : le mot est déjà fini, il ne manque rien. ∅ : ce début ne mène nulle part.</p>
<h3>Exemple avec une phrase : L = les mots qui finissent par a</h3>
<ul><li>J'ai écrit b. Que faut-il encore ? Finir par a. Rien n'a changé : ${Lu("b")} = <b>L</b>.</li><li>J'ai écrit a. Je peux m'arrêter là, car a finit par a. Ou continuer, et finir par a. ${Lu("a")} = <b>L, avec ε en plus</b>.</li></ul>
<p><b>À vérifier à chaque fois</b> : si u est déjà un mot de L, alors ε est dans ${Lu("u")}.</p>
${toi(3.5,`<p>1) L = {aba, ab, bb} : donne ${Lu("a")}, ${Lu("b")} et ${Lu("ab")}. 2) L = les mots qui contiennent au moins un b : donne ${Lu("a")} et ${Lu("b")}.</p>`,
`<ol><li>${Lu("a")} = <b>{ba, b}</b>, ${Lu("b")} = <b>{b}</b>, ${Lu("ab")} = <b>{a, ε}</b> : ε, car ab est dans L.</li><li>${Lu("a")} = <b>L</b> : il manque toujours un b. ${Lu("b")} = <b>tous les mots</b> : le b est déjà là, tout convient, même ε.</li></ol>`)}`},

{t:"Tous les quotients font un automate",min:11,info:"Janvier 2026, exercice 4, question 3.",h:`
<p>D'abord, quatre raccourcis pour écrire une longue liste de mots.</p>
${tab(["on écrit","on lit","des mots de la liste"],[[E("a*"),"des a, autant qu'on veut, même aucun","ε, a, aa, aaa…"],[E("ab*"),"un a, puis des b","a, ab, abb…"],[E("a + b"),"a ou b","a, b"],[E("(a + b)*"),"n'importe quelles lettres","ε, a, b, ab, ba…"]])}
<p>Une écriture comme ${E("ab*")} s'appelle une <b>expression régulière</b>.</p>
<p><b>L'idée.</b> Quand tu lis un mot, une seule chose compte : ce qui manque encore. On fait donc un état pour chaque « ce qui manque ». Exemple entier avec L = ${E("ab*")}.</p>
<ol><li><b>Départ.</b> Rien n'est lu, il manque un mot de ${E("ab*")}. C'est l'état q0.</li>
<li><b>Depuis q0.</b> Je lis a : le a est fait, il reste ${E("b*")}. C'est nouveau, je l'appelle q1. Je lis b : aucun mot de L ne commence par b, donc ∅. Nouveau aussi : q2.</li>
<li><b>Depuis q1</b>, où il manque ${E("b*")}. Je lis b : il manque encore ${E("b*")}, je reste en q1. Je lis a : impossible, je vais en q2.</li>
<li><b>Depuis q2</b>, l'impasse : j'y reste toujours.</li>
<li><b>Les ronds doubles</b> : ceux où il peut ne rien manquer, donc où ε est dans la liste. ${E("b*")} contient ε : c'est q1.</li></ol>
${tab(["état","a","b","acceptant ?"],[["→ q0 = "+E("ab*"),"q1","q2","non"],["q1 = "+E("b*"),"q2","q1","oui"],["q2 = ∅","q2","q2","non"]])}
${D(["q0","q1","q2"],["q0"],["q1"],[["q0","a","q1"],["q0","b","q2"],["q1","a","q2"],["q1","b","q1"],["q2","a","q2"],["q2","b","q2"]])}
${toi(3.5,`<p>L = ${E("a*b")} : des a, autant qu'on veut, puis un b. Trouve tous ses quotients, puis écris la table de l'automate.</p>`,
`<p>Je lis a : il manque toujours ${E("a*b")}. Je lis b : le mot est fini, il reste {ε}. Après, plus rien n'est possible : ∅.</p>${tab(["état","a","b","acceptant ?"],[["→ q0 = "+E("a*b"),"q0","q1","non"],["q1 = {ε}","q2","q2","oui"],["q2 = ∅","q2","q2","non"]])}<p><b>Piège</b> : oublier ∅. Il compte comme un état.</p>`)}`},

{t:"La preuve sur les quotients",hors:true,min:7,info:"Janvier 2026, exercice 4, question 4. Elle tombe tous les ans.",h:`
<p>Reprends la lampe. Quelqu'un a déjà fait les gestes du mot u avant ton arrivée. Toi, tu continues avec le mot v. C'est la même lampe : <b>seul le départ a changé</b>. Toute la preuve est là.</p>
<p><b>Reconnaissable</b> se dit d'un langage L quand un automate accepte exactement les mots de L. On veut montrer : si L est reconnaissable, ${Lu("u")} l'est aussi.</p>
<p>Trois notations. q<sub>0</sub> : l'état de départ. δ*(q, m) : l'état où on arrive en partant de q et en lisant m. ⟺ : « exactement quand ».</p>
<div class="preuve"><p>Soit A un automate déterministe et complet qui reconnaît L. Soit q<sub>u</sub> = δ*(q<sub>0</sub>, u), l'état où on est après avoir lu u. On prend le même automate, avec q<sub>u</sub> comme départ. Pour tout mot v :</p><p>v est accepté ⟺ δ*(q<sub>u</sub>, v) est acceptant ⟺ δ*(q<sub>0</sub>, uv) est acceptant ⟺ uv ∈ L ⟺ v ∈ ${Lu("u")}.</p><p>Donc ${Lu("u")} est reconnaissable.</p></div>
<p>∈ se lit « est dans ». uv veut dire : u, puis v collé derrière.</p>
<p><b>Les règles</b> : ∪ réunit deux listes, ∩ garde les mots communs. Le quotient passe à travers : (L₁ ∪ L₂)<sub>u</sub> = (L₁)<sub>u</sub> ∪ (L₂)<sub>u</sub>, pareil avec ∩, et pareil pour les mots qui ne sont pas dans L.</p>
${toi(1.5,`<p>Cache la page et réécris la preuve.</p>`,`<p>Il te faut trois choses : A déterministe et complet, le nouveau départ q<sub>u</sub>, et les quatre ⟺.</p>`)}`},

{t:"Expressions régulières et deux conditions",hors:true,min:11,info:"QCM (5 points), exercice 2, et 3.5 marqué « examen » au TD du 26 novembre.",h:`
<p><b>+</b> veut dire « ou ». L'<b>étoile</b> répète ce qui est devant, zéro fois ou plus, donc ${E("(ab)*")} contient ε, ab, abab. ${E("(a + b)*")} donne tous les mots.</p>
<ul><li>Au moins un a : ${E("(a + b)*a(a + b)*")}.</li><li>Un nombre pair de a : ${E("(b*ab*a)*b*")}.</li></ul>
<p><b>Au QCM</b>, un seul mot suffit pour écarter une expression : un mot en trop, ou un mot qui manque. Essaie ε, a, b, puis un mot un peu long. Une mauvaise case coûte 0,5 point.</p>
<p><b>Sous-mot</b> : on efface des lettres sans changer l'ordre. <b>Facteur</b> : un morceau d'un seul tenant. ac est un sous-mot de abc, pas un facteur.</p>
<p><b>Deux conditions à la fois</b> : deux automates déterministes et complets avancent ensemble. Un état est un <b>couple</b>. Un nombre impair de a (P pair, I impair), et finir par b (1 si la dernière lettre est b, 0 sinon) :</p>
${tab(["état","a","b","acceptant ?"],[["→ (P, 0)","(I, 0)","(P, 1)","non"],["(I, 0)","(P, 0)","(I, 1)","non"],["(P, 1)","(I, 0)","(P, 1)","non"],["(I, 1)","(P, 0)","(I, 1)","oui"]])}
<p>« Et » : les deux états doivent être acceptants. « Ou » : un seul suffit.</p>
<p><b>Le complémentaire</b>, ce sont les mots refusés. On déterminise d'abord, avec la ligne ∅, puis on échange acceptant et non acceptant. Sans déterminiser, le résultat est faux.</p>
${toi(3.5,`<p>1) Lesquelles décrivent les mots de longueur impaire ? ${E("(a + b)((a + b)(a + b))*")} ; ${E("((a + b)(a + b)(a + b))*")} ; ${E("(a + b)*a")}. 2) Une expression pour les mots qui commencent par a et finissent par b. 3) aca est-il un sous-mot de abcba ? un facteur ? 4) L = ${E("(ba + a)*")} : ${Lu("a")} et ${Lu("b")}.</p>`,
`<ol><li>Seulement <b>la première</b> : une lettre, puis des paires. La deuxième contient ε, de longueur 0. La troisième contient ba, de longueur 2.</li><li><b>${E("a(a + b)*b")}</b>.</li><li>Sous-mot : <b>oui</b>, on efface les deux b. Facteur : <b>non</b>, a, c, a ne se suivent pas.</li><li>Un mot qui commence par a commence par le bloc a, qui est fini : ${Lu("a")} = <b>${E("(ba + a)*")}</b> = L. Un mot qui commence par b commence par le bloc ba : ${Lu("b")} = <b>${E("a(ba + a)*")}</b>.</li></ol>`)}`}]});
})();
