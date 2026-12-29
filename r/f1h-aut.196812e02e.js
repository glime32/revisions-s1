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
function lecture(m){let q=0;const P=[["Au départ, la lampe est éteinte : état 0.",0,-1]];[...m].forEach((x,i)=>{const n=va(q,x);P.push([`${DIT[x]} : ${n===q?"je reste en "+n:"de "+q+" à "+n}.`,n,i]);q=n;});
  return `<ol class="az-pas">${P.map(([s,n,i])=>`<li><p class="az-mot" aria-hidden="true">${[...m].map((x,k)=>`<span${k===i?' class="la"':k<i?' class="lu"':""}>${x}</span>`).join("")}</p>${lampe({ici:n})}<p>${s}</p></li>`).join("")}</ol>`;}
const FINIT=[["1","a","1"],["1","b","1"],["1","a","2"],["2","b","3"]];
pose("aut",{ep:"exam",t:"L'examen d'Automates en 1 h",fin:"Bon examen.",
carte:"on part de zéro, avec une lampe et un bouton. Puis lire un automate, le déterminiser, les quotients. Cinq exercices.",
suite:{t:"Automates : la suite de la feuille",lead:`<p>Une partie de plus que <a href="#/aut/p/feuille-1h">la feuille d'1 h</a>, à faire après elle.</p>`},
lead:`<p>Tu n'es pas allé en cours ? C'est fait pour. La première partie n'utilise aucun mot que tu ne connais pas.</p>`,
apres:`<a href="#/express/aut/exam">Le parcours en 1 h 30</a> reprend tout sur le sujet de janvier 2026. Pas dans cette feuille : <a href="#/aut/p/feuille-suite">les expressions régulières et les deux conditions à la fois</a>, et les <a href="#/aut/annales">autres opérations des sujets de 2023 à 2025</a>.`,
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

{t:"Lire un automate",min:9,info:"A2 et A3, marqués « attention, CC » au TD du 5 novembre. Question 4 du QCM.",h:`
<p><b>Un mot</b> est une suite de lettres, ici a et b. <b>ε</b> est le mot vide, sans aucune lettre. <b>Un langage</b> est un ensemble de mots.</p>
<p><b>Un automate</b> lit un mot lettre par lettre en suivant des flèches. Il part de l'état <b>initial</b> (la flèche d'entrée). Le mot est <b>accepté</b> si on peut finir sur un état <b>acceptant</b> (double rond).</p>
${D(["1","2","3"],["1"],["3"],FINIT)}
${tab(["état","a","b"],[["→ 1","1, 2","1"],["2","—","3"],["* 3","—","—"]])}
<p>La table dit la même chose : → pour l'initial, * pour l'acceptant.</p>
<ul><li><b>Déterministe</b> : un seul état initial et au plus une arrivée par case. Ici non : la case (1, a) en a deux.</li><li><b>Complet</b> : aucune case vide. Ici non.</li></ul>
<p><b>Lire aab.</b> On garde tous les états possibles : {1}, puis {1, 2}, {1, 2}, {1, 3}. L'état 3 est dedans : accepté. Il suffit <b>d'un chemin</b> qui marche. Pour aba, on finit sur {1, 2} : refusé.</p>
${toi(3.5,`${D(["p","q","r"],["p"],["r"],[["p","a","q"],["p","b","p"],["q","a","q"],["q","a","r"],["q","b","r"],["r","b","p"]])}<p>1) Écrire sa table. 2) Est-il déterministe ? complet ? 3) Les mots aa, abb et baab sont-ils acceptés ?</p>`,
`${tab(["état","a","b"],[["→ p","q","p"],["q","q, r","r"],["* r","—","p"]])}<p>Non déterministe : deux états dans la case (q, a). Non complet : la case (r, a) est vide.</p><ul><li>aa : {p}, {q}, {q, r}. <b>Accepté</b>.</li><li>abb : {p}, {q}, {r}, {p}. <b>Refusé</b>.</li><li>baab : {p}, {p}, {q}, {q, r}, {p, r}. <b>Accepté</b>.</li></ul>`)}`},

{t:"Déterminiser, puis le complémentaire",min:11,info:"Janvier 2026, exercice 3, 3 points. Une recette sans surprise.",h:`
<p><b>L'idée</b> : au lieu de suivre plusieurs chemins, on suit <b>l'ensemble</b> des états possibles. Chaque ensemble devient un état.</p>
<ol><li>La première ligne est l'ensemble des états initiaux.</li><li>Pour chaque lettre, on réunit les arrivées de tous les états de l'ensemble.</li><li>Chaque ensemble nouveau a sa ligne. On s'arrête quand il n'y en a plus.</li><li>Un ensemble est acceptant s'il contient au moins un état acceptant.</li></ol>
<p><b>Exemple</b>, avec l'automate du début :</p>
${tab(["état","a","b","acceptant ?"],[["{1}","{1, 2}","{1}","non"],["{1, 2}","{1, 2}","{1, 3}","non"],["{1, 3}","{1, 2}","{1}","oui"]])}
<p>La case ({1, 2}, b) : 1 va en 1, 2 va en 3, donc {1, 3}.</p>
<p>Si aucune flèche ne part, l'arrivée est <b>∅</b>, l'ensemble vide. Il a sa ligne aussi : de ∅ on va à ∅. On l'appelle le puits.</p>
<p><b>Le complémentaire</b> : les mots refusés. On déterminise d'abord, avec la ligne ∅, puis on échange acceptant et non acceptant. Sur un automate non déterministe, l'échange donne un résultat faux.</p>
${toi(5,`${D(["1","2","3"],["1"],["3"],[["1","a","1"],["1","a","2"],["2","b","2"],["2","b","3"],["3","a","1"]])}<p>1) Déterminiser cet automate : la table complète, avec la colonne « acceptant ? ». 2) Quels états seraient acceptants pour le complémentaire ?</p>`,
`${tab(["état","a","b","acceptant ?"],[["{1}","{1, 2}","∅","non"],["{1, 2}","{1, 2}","{2, 3}","non"],["{2, 3}","{1}","{2, 3}","oui"],["∅","∅","∅","non"]])}<p>Pour le complémentaire : <b>{1}, {1, 2} et ∅</b>.</p><p><b>Piège</b> : oublier la ligne ∅. Sans elle, l'automate n'est pas complet.</p>`)}`},

{t:"Les quotients",min:13,info:"Janvier 2026, exercice 4 : 9 points sur 20, avec la partie suivante.",h:`
<p>${Lu("u")} = { v | uv ∈ L }. En mots : <b>ce qu'on peut écrire après u pour obtenir un mot de L</b>.</p>
<p><b>L est une liste.</b> On garde les mots qui commencent par u, et on efface ce début. L = {ab, aab, ba} :</p>
<ul><li>${Lu("a")} = {b, ab} ;</li><li>${Lu("b")} = {a} ;</li><li>${Lu("ab")} = {ε}, car après ab il n'y a plus rien à écrire.</li></ul>
<p><b>L est une phrase.</b> On se demande ce qui reste à faire, u étant déjà lu. L = les mots qui finissent par a :</p>
<ul><li>${Lu("b")} = L : ce b ne change rien, il faut encore finir par a.</li><li>${Lu("a")} = ${E("ε + (a + b)*a")} : on peut s'arrêter tout de suite, car a est déjà dans L, ou continuer et finir par a.</li></ul>
<p><b>L est une expression.</b> On regarde quel bloc commence par u. L = ${E("(ab)*")}, des blocs ab à la suite :</p>
<ul><li>${Lu("a")} = ${E("b(ab)*")} : le premier bloc est entamé, il manque son b.</li><li>${Lu("b")} = ∅ : aucun mot de L ne commence par b.</li></ul>
<p>Par deux lettres, on fait l'une puis l'autre : ${Lu("ab")} est le quotient de ${Lu("a")} par b.</p>
<p><b>L'oubli classique</b> : si u est dans L, alors ε est dans ${Lu("u")}.</p>
<p>Ne confonds pas <b>∅</b>, aucun mot, et <b>{ε}</b>, un mot : le mot vide.</p>
${toi(5.5,`<p>1) L = {aba, ab, bb} : donner ${Lu("a")}, ${Lu("b")} et ${Lu("ab")}. 2) L = les mots qui contiennent au moins un b : ${Lu("a")} et ${Lu("b")}. 3) L = ${E("(ba + a)*")} : ${Lu("a")} et ${Lu("b")}.</p>`,
`<ol><li>${Lu("a")} = <b>{ba, b}</b>, ${Lu("b")} = <b>{b}</b>, ${Lu("ab")} = <b>{a, ε}</b> : ε, car ab est dans L.</li><li>${Lu("a")} = <b>L</b> : il manque toujours un b. ${Lu("b")} = <b>${E("(a + b)*")}</b> : c'est déjà gagné, tout convient.</li><li>Un mot qui commence par a commence par le bloc a, qui est fini : ${Lu("a")} = <b>${E("(ba + a)*")}</b> = L. Un mot qui commence par b commence par le bloc ba : ${Lu("b")} = <b>${E("a(ba + a)*")}</b>.</li></ol>`)}`},

{t:"Tous les quotients, l'automate et la preuve",min:13,info:"Janvier 2026, exercice 4, questions 3 et 4. La preuve tombe tous les ans.",h:`
<p><b>Chaque quotient devient un état.</b> On part de L, on calcule ses quotients par a et par b, puis ceux des nouveaux, jusqu'à ne plus rien trouver.</p>
<p><b>Exemple</b> : L = ${E("ab*")}. Par a : ${E("b*")}. Par b : ∅. Puis ${E("b*")} donne ∅ par a et ${E("b*")} par b. Trois quotients :</p>
${tab(["état","a","b","acceptant ?"],[["→ q0 = "+E("ab*"),"q1","q2","non"],["q1 = "+E("b*"),"q2","q1","oui"],["q2 = ∅","q2","q2","non"]])}
<p>Un état est acceptant quand <b>ε est dans son quotient</b> : il n'y a plus rien à écrire. ∅ compte comme un état.</p>
<p><b>La preuve : si L est reconnaissable, ${Lu("u")} aussi.</b> « Reconnaissable » : un automate accepte exactement les mots de L. L'idée : lire u d'avance, et démarrer de là.</p>
<div class="preuve"><p>Soit A un automate déterministe qui reconnaît L, d'état initial q<sub>0</sub>. On note δ*(q, m) l'état où l'on arrive en lisant m depuis q. Soit q<sub>u</sub> = δ*(q<sub>0</sub>, u). On prend le même automate, avec q<sub>u</sub> comme état initial. Pour tout mot v :</p><p>v est accepté ⟺ δ*(q<sub>u</sub>, v) est acceptant ⟺ δ*(q<sub>0</sub>, uv) est acceptant ⟺ uv ∈ L ⟺ v ∈ ${Lu("u")}.</p><p>Donc ${Lu("u")} est reconnaissable.</p></div>
<p><b>Les règles</b> : le quotient passe à travers l'union, l'intersection et le complémentaire. Par exemple, (L₁ ∪ L₂)<sub>u</sub> = (L₁)<sub>u</sub> ∪ (L₂)<sub>u</sub>.</p>
${toi(5.5,`<p>1) L = ${E("a*b")} : trouver tous ses quotients, puis la table de l'automate qu'ils forment. 2) Cache la page et réécris la preuve.</p>`,
`<p>Par a : ${E("a*b")} = L. Par b : {ε}. De {ε}, on ne peut plus rien lire : ∅ par a et par b.</p>${tab(["état","a","b","acceptant ?"],[["→ q0 = "+E("a*b"),"q0","q1","non"],["q1 = {ε}","q2","q2","oui"],["q2 = ∅","q2","q2","non"]])}<p>Pour la preuve, il te faut trois choses : A déterministe, le nouvel état initial q<sub>u</sub>, et les quatre équivalences.</p>`)}`},

{t:"Expressions régulières et deux conditions",hors:true,min:11,info:"QCM (5 points), exercice 2, et 3.5 marqué « examen » au TD du 26 novembre.",h:`
<p><b>+</b> veut dire « ou ». L'<b>étoile</b> répète zéro fois ou plus, donc ${E("(ab)*")} contient ε, ab, abab. ${E("(a + b)*")} donne tous les mots.</p>
<ul><li>Au moins un a : ${E("(a + b)*a(a + b)*")}.</li><li>Un nombre pair de a : ${E("(b*ab*a)*b*")}.</li></ul>
<p><b>Au QCM</b>, un seul mot suffit pour écarter une expression : un mot en trop, ou un mot qui manque. Essaie ε, a, b, puis un mot un peu long. Une mauvaise case coûte 0,5 point.</p>
<p><b>Sous-mot</b> : on efface des lettres sans changer l'ordre. <b>Facteur</b> : un morceau d'un seul tenant. ac est un sous-mot de abc, pas un facteur.</p>
<p><b>Deux conditions à la fois</b> : deux automates déterministes et complets avancent ensemble. Un état est un <b>couple</b>. Un nombre impair de a (P pair, I impair), et finir par b (1 si la dernière lettre est b, 0 sinon) :</p>
${tab(["état","a","b","acceptant ?"],[["→ (P, 0)","(I, 0)","(P, 1)","non"],["(I, 0)","(P, 0)","(I, 1)","non"],["(P, 1)","(I, 0)","(P, 1)","non"],["(I, 1)","(P, 0)","(I, 1)","oui"]])}
<p>« Et » : les deux états doivent être acceptants. « Ou » : un seul suffit.</p>
${toi(3.5,`<p>1) Lesquelles décrivent les mots de longueur impaire ? ${E("(a + b)((a + b)(a + b))*")} ; ${E("((a + b)(a + b)(a + b))*")} ; ${E("(a + b)*a")}. 2) Une expression pour les mots qui commencent par a et finissent par b. 3) aca est-il un sous-mot de abcba ? un facteur ?</p>`,
`<ol><li>Seulement <b>la première</b> : une lettre, puis des paires. La deuxième contient ε, de longueur 0. La troisième contient ba, de longueur 2.</li><li><b>${E("a(a + b)*b")}</b>.</li><li>Sous-mot : <b>oui</b>, on efface les deux b. Facteur : <b>non</b>, a, c, a ne se suivent pas.</li></ol>`)}`}]});
})();
