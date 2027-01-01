/* L'examen d'Automates (jeudi 7/01/2027, 13 h, 1 h ; 100 % de la note, aucun document), préparé en 1 h 30.
   Modèle : le sujet de janvier 2026 de la même enseignante (A.-E. Baert), 1 h : QCM 5 points (sous-mot, deux questions
   d'expressions régulières, mots acceptés), ex. 1 automate complet à 3 états (1), ex. 2 expression et automate (2),
   ex. 3 déterminisation (3), ex. 4 quotients à gauche (9). Les sujets de 2023 et 2024 (2 h) posent la même chose avec
   une autre opération (L−p, miroir, a⁻¹L, L−d), plus le complémentaire et les équations de langages.
   Les exemples sont refaits par tools/verif/express/aut.js ; les exercices sont tirés de gen-aut.js. */
(()=>{
const U=window.GEN&&window.GEN.aut;if(!U)return;
const E=s=>U.erH(s),D=(noms,init,fin,T)=>U.dessin(U.auto(noms,init,fin,T));
const Lu=u=>`L<sub>${u}</sub>`;
const tab=(tete,L)=>`<table class="tbl"><thead><tr>${tete.map(x=>`<th class="var">${x}</th>`).join("")}</tr></thead><tbody>${L.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
/* écrit pour quelqu'un qui n'est pas allé en cours (29/12) : tout mot est expliqué ici ou dans la feuille d'1 h */
(window.EXPRESS=window.EXPRESS||{}).aut={exam:{
 t:"L'examen d'Automates en 1 h 30",du:"de l'examen",au:"à l'examen",duree:90,liste:"Une notion à la fois, dans l'ordre",aide:"Un mot te manque ? <a href='#/aut/p/feuille-1h'>Tout est expliqué depuis zéro ici</a>.",coeur:["table","det","qfini","qtous","qcmer","deux","preuve"],court:[0,1,2,3],
 lead:"<b>Tu n'as rien compris à cette matière ? <a href='#/aut/p/feuille-1h'>Commence par « Depuis zéro »</a>, 14 min</b> : une lampe, un bouton, et tous les mots du cours. Reviens ici après. Pour chaque notion, tu lis l'essentiel, tu regardes un exemple fait en entier, puis tu fais un exercice. Un sujet noté sur 20 termine le parcours.",
 carte:"une notion à la fois, avec un exemple fait devant toi avant chaque exercice. À faire après « Depuis zéro », au début de la feuille d'1 h.",
 courtLead:"Quatre questions, comme à l'examen : une du QCM, un automate à construire, un automate à déterminiser, puis les quotients. Fais-les sans revenir en arrière. La note est une estimation.",
 plusLead:"Ce qui ne tient pas dans 1 h 30 : décrire un langage par une expression et un automate (1,5 point sur 20), puis un autre sujet express. Rien d'ici n'est dans ton planning.",
 blancLead:"Quatre questions, comme à l'examen : une du QCM, un automate à construire, un automate à déterminiser, puis les quotients. Fais-les sans revenir en arrière. La note est une estimation.",
 paliers:[[10,"Moyenne assurée"],[14,"Bonne note"]],
 notions:[
 {id:"table",jour:"2027-01-05",t:"La table et le dessin, et lire un mot",pts:2.5,ou:"TD, A2 et A3 ; janvier 2026, QCM",lect:2,exo:{g:"AU2",lv:1},
  ess:`<ul><li>La table dit la même chose que le dessin : une ligne par état, une colonne par lettre. Chaque case dit où on arrive. → marque le départ, * un état acceptant (rond double).</li>
<li><b>Déterministe</b> : jamais de choix. Un seul départ, un état au plus par case.</li>
<li><b>Complet</b> : aucune case vide.</li>
<li>Un mot est accepté si <b>un</b> chemin finit sur un rond double. Quand il y a un choix, on garde tous les états possibles, lettre après lettre.</li></ul>`,
  meth:`<p><b>1. De la table au dessin</b> (A2). Un rond par état, puis une flèche par case. Ligne qd, colonne a : q1. Donc une flèche a, de qd vers q1.</p>
${tab(["état","a","b"],[["→ qd","q1","q2"],["q1","qd","q2"],["* q2","q2","qd"]])}
${D(["qd","q1","q2"],["qd"],["q2"],[["qd","a","q1"],["qd","b","q2"],["q1","a","qd"],["q1","b","q2"],["q2","a","q2"],["q2","b","qd"]])}
<p>Un état dans chaque case : il est déterministe et complet.</p>
<p><b>2. Du dessin à la table</b> (A3). Depuis q1, la lettre b mène à q3 et à q4 : la case contient les deux.</p>
${D(["q1","q2","q3","q4"],["q1"],["q1","q2","q3"],[["q1","a","q4"],["q1","b","q3"],["q1","b","q4"],["q2","a","q1"],["q3","a","q2"],["q3","b","q1"],["q3","b","q2"],["q4","a","q3"]])}
${tab(["état","a","b"],[["→ * q1","q4","q3, q4"],["* q2","q1","—"],["* q3","q2","q1, q2"],["q4","q3","—"]])}
<p>Deux états dans les cases (q1, b) et (q3, b) : non déterministe. Cases (q2, b) et (q4, b) vides : non complet.</p>
<p><b>3. Lire un mot.</b> Lire bb : {q1} → {q3, q4} → {q1, q2}, accepté, car q1 est acceptant. Lire ab : {q1} → {q4} → ∅, refusé : plus aucun chemin.</p>`,
  piege:`Une case vide n'empêche pas d'être déterministe : elle empêche d'être complet. Et un chemin raté ne suffit pas pour refuser un mot : il faut qu'ils ratent tous.`},
 {id:"deux",t:"Deux conditions à la fois",pts:2,ou:"TD, 3.5, marqué « examen » ; 2025",lect:1.5,
  rappel:{min:3,q:`Les mots qui ont un nombre <b>pair</b> de a et qui finissent par <b>b</b>. 1) Dessine les deux petits automates. 2) Écris la table des couples. 3) Comment obtenir « et » avec seulement « ou » et le complémentaire ?`,
   r:`<p>Nombre pair de a : P (départ, acceptant) et I ; a change d'état, b ne change rien. Finit par b : 0 (départ) et 1 (acceptant) ; b mène en 1, a mène en 0.</p>
${tab(["état","a","b","acceptant ?"],[["(P, 0)","(I, 0)","(P, 1)","non"],["(I, 0)","(P, 0)","(I, 1)","non"],["(P, 1)","(I, 0)","(P, 1)","oui"],["(I, 1)","(P, 0)","(I, 1)","non"]])}
<p>On essaie aab : (P, 0) → (I, 0) → (P, 0) → (P, 1), accepté.</p>
<p>A ∩ B est le complémentaire de (Ā ∪ B̄).</p>`},
  ess:`<p>Deux petits automates avancent en même temps, comme deux compteurs côte à côte. Chaque lettre fait bouger les deux.</p>
<ul><li>Un état est un <b>couple</b> : où en est le premier, où en est le second. Les deux doivent être déterministes et complets.</li>
<li>« Et », écrit ∩ : les <b>deux</b> sont sur un rond double. « Ou », écrit ∪ : <b>un seul</b> suffit.</li>
<li>Le <b>complémentaire</b>, écrit Ā : les mots que A refuse. On échange acceptant et non acceptant.</li>
<li>Être dans A et dans B, c'est n'être refusé par aucun : A ∩ B est le complémentaire de (Ā ∪ B̄).</li></ul>`,
  meth:`<p>Les mots qui ont un nombre impair de a et qui finissent par a.</p>
<p><b>1. Le premier compteur</b> : le nombre de a. P : pair, le départ. I : impair, acceptant.</p>
${D(["P","I"],["P"],["I"],[["P","a","I"],["P","b","P"],["I","a","P"],["I","b","I"]])}
<p><b>2. Le second</b> : la dernière lettre. 1 : c'est a, acceptant. 0 : ce n'est pas a, le départ.</p>
${D(["0","1"],["0"],["1"],[["0","a","1"],["0","b","0"],["1","a","1"],["1","b","0"]])}
<p><b>3. Les couples.</b> Départ (P, 0). Avec a : P va en I, 0 va en 1, donc (I, 1). Avec b : rien ne bouge, (P, 0). On continue avec chaque couple nouveau.</p>
${tab(["état","a","b","acceptant ?"],[["(P, 0)","(I, 1)","(P, 0)","non"],["(I, 1)","(P, 1)","(I, 0)","oui"],["(P, 1)","(I, 1)","(P, 0)","non"],["(I, 0)","(P, 1)","(I, 0)","non"]])}
<p>En passant par « ou » : refusés par au moins un, les couples avec P ou 0. On échange, il reste (I, 1).</p>`,
  piege:`Il faut vraiment les deux conditions : aba finit par a, mais il a deux a, donc il est refusé. aaba est accepté.`},
 {id:"qfini",jour:"2027-01-05",t:"Le quotient : ce qui manque encore",pts:4,ou:"janvier 2026, ex. 4",lect:2,exo:{g:"AU6",lv:0},
  ess:`<p>Ton téléphone finit les mots : tu as écrit le début u, il propose ce qui manque. C'est le quotient ${Lu("u")}.</p>
<ul><li>${Lu("u")} : tout ce qu'on peut écrire <b>après u</b> pour obtenir un mot de L.</li>
<li>L est une liste : garde les mots qui commencent par u, et <b>efface</b> ce début.</li>
<li>L est une phrase : demande-toi ce qu'il faut encore, u étant déjà écrit.</li>
<li>u est déjà un mot de L : ε est dans ${Lu("u")}. Aucun mot ne commence par u : ${Lu("u")} = ∅.</li></ul>`,
  meth:`<p><b>Une liste.</b> L = {abb, bbab}. J'efface le a de abb : ${Lu("a")} = {bb}. J'efface un b de bbab : ${Lu("b")} = {bab}. J'efface ab de abb : ${Lu("ab")} = {b}.</p>
<p><b>Une phrase.</b> L = les mots où on trouve ab, collés.</p>
<ol><li>J'ai écrit b : ça n'aide pas, il faut encore trouver ab. ${Lu("b")} = L.</li>
<li>J'ai écrit a : il suffit d'un b plus loin, car le premier b viendra juste après un a. ${Lu("a")} = ${E("(a + b)*b(a + b)*")}.</li>
<li>J'ai écrit ab : c'est gagné, tout convient. ${Lu("ab")} = ${E("(a + b)*")}.</li></ol>
<p><b>Le début et la fin.</b> L = les mots qui commencent et finissent par a. ${Lu("a")} = ${E("ε + (a + b)*a")} : ε, car a tout seul est déjà dans L. Et ${Lu("b")} = ∅.</p>
<p><b>Autant de a que de b.</b> L = {aⁿbⁿ | n > 0} : ab, aabb, aaabbb… Après un a, il faut un b de plus que de a : b, abb, aabbb… On l'écrit ${Lu("a")} = {aᵏbᵏ⁺¹ | k ≥ 0}.</p>
<p><b>Des blocs.</b> L = ${E("(b + aba)*")} : des blocs b ou aba, à la suite. Si le mot commence par a, c'est le bloc aba, et il en reste ba. ${Lu("a")} = ${E("ba(b + aba)*")}, puis ${Lu("ab")} = ${E("a(b + aba)*")}.</p>`,
  piege:`L'oubli le plus fréquent : ε, quand u est déjà dans L. Et on efface bien u : ${Lu("u")} n'est pas « les mots de L qui commencent par u ».`},
 {id:"qtous",t:"Tous les quotients font un automate",pts:3,ou:"janvier 2026, ex. 4",lect:2,exo:{g:"AU6",lv:3},
  ess:`<p>Un état pour chaque « ce qui manque encore ».</p>
<ol><li>Le départ, c'est L : rien n'est lu.</li>
<li>Pour chaque état : que manque-t-il après a ? après b ?</li>
<li>C'est nouveau : un état de plus. Déjà vu : une flèche vers lui.</li>
<li>∅ compte comme un état.</li>
<li>Rond double : les états où ε est dans le quotient. Le mot peut s'arrêter là.</li></ol>`,
  meth:`<p>L = ${E("a*b*")} : des a, puis des b.</p>
<ol><li><b>Départ, q0</b> : il manque ${E("a*b*")}. Je lis a : il manque toujours ${E("a*b*")}, je reste en q0. Je lis b : plus de a possible, il reste ${E("b*")}. Nouveau : q1.</li>
<li><b>Depuis q1</b> : je lis b, il reste ${E("b*")}. Je lis a : impossible, ∅. Nouveau : q2.</li>
<li><b>Depuis q2</b> : on n'en sort plus.</li>
<li>ε est dans ${E("a*b*")} et ${E("b*")} : rond double en q0 et q1.</li></ol>
${tab(["état","a","b","acceptant ?"],[["q0","q0","q1","oui"],["q1","q2","q1","oui"],["q2","q2","q2","non"]])}
${D(["q0","q1","q2"],["q0"],["q0","q1"],[["q0","a","q0"],["q0","b","q1"],["q1","a","q2"],["q1","b","q1"],["q2","a","q2"],["q2","b","q2"]])}`,
  piege:`Sans l'état ∅, l'automate n'est pas complet. Et le rond double se décide avec ε : ici q1 en a un aussi, car ${E("b*")} contient ε.`},
 {id:"det",jour:"2027-01-05",t:"Déterminiser : enlever les choix",pts:3,ou:"janvier 2026, ex. 3",lect:2,exo:{g:"AU5",lv:0},
  ess:`<p>Quand il y a des choix, on suit tous les états possibles à la fois. Déterminiser, c'est faire <b>un état de chaque groupe</b>.</p>
<ol><li>Première ligne : le groupe de départ.</li>
<li>Pour chaque lettre, on réunit les endroits où va chaque état du groupe.</li>
<li>Un groupe nouveau a sa ligne. On s'arrête quand il n'y en a plus.</li>
<li>Personne n'a de flèche : le groupe vide ∅. Il a sa ligne, avec ∅ partout.</li>
<li>Un groupe est acceptant s'il contient un ancien rond double.</li></ol>`,
  meth:`<p>Départ 1, rond double 2.</p>
${D(["1","2","3"],["1"],["2"],[["1","a","1"],["1","a","2"],["2","b","1"],["1","b","3"],["2","b","3"],["3","a","2"]])}
<ol><li>{1} avec a : 1 va en 1 et en 2, donc {1, 2}. Avec b : {3}.</li>
<li>{1, 2} avec a : 2 n'a pas de flèche a, il reste {1, 2}. {1, 2} avec b : 1 va en 3, 2 va en 1 et en 3, donc {1, 3}.</li>
<li>{3} avec a : {2}. Avec b : aucune flèche, donc ∅.</li>
<li>Pareil pour {1, 3}, {2} et ∅. Plus rien de nouveau : fini.</li></ol>
${tab(["état","a","b","acceptant ?"],[["{1}","{1, 2}","{3}","non"],["{1, 2}","{1, 2}","{1, 3}","oui"],["{3}","{2}","∅","non"],["{1, 3}","{1, 2}","{3}","non"],["{2}","∅","{1, 3}","oui"],["∅","∅","∅","non"]])}
<p>Les acceptants contiennent 2 : {1, 2} et {2}.</p>`,
  piege:`On n'écrit que les groupes rencontrés. Pour le <b>complémentaire</b>, les mots refusés : déterminise d'abord, avec la ligne ∅, et échange seulement ensuite acceptant et non acceptant.`},
 {id:"qcmer",t:"Le QCM : expressions et sous-mots",pts:2,ou:"janvier 2026, QCM",lect:1.5,exo:{g:"AU3",lv:1},
  ess:`<p>Une expression régulière décrit une liste de mots. + veut dire « ou ». L'étoile répète ce qui est devant, zéro fois ou plus.</p>
<ul><li>Pour écarter une réponse, un seul mot suffit : un mot en trop, ou un mot qui manque.</li>
<li>Essaie toujours ε, a, b, puis un mot plus long.</li>
<li>Une mauvaise case coûte 0,5 point.</li>
<li><b>Sous-mot</b> : on efface des lettres, sans changer l'ordre (acbac est un sous-mot de abcabcabc, aabbcc non). <b>Facteur</b> : un morceau d'un seul tenant.</li></ul>`,
  meth:`<p><b>Quelles expressions donnent les mots de longueur paire ?</b></p><ul><li>${E("(a + b)*")} : non, elle donne a, une seule lettre.</li><li>${E("(a + b)(a + b)")} : non, seulement des mots de 2 lettres.</li><li>${E("(aa + ab + ba + bb)*")} : oui, des paquets de deux.</li></ul>
<p><b>Et les mots avec au moins deux b ?</b></p><ul><li>${E("(a + b)*b(a + b)*b(a + b)*")} : oui, on voit les deux b.</li><li>${E("(a + b)*b(a + ε)*b(a + b)*")} et ${E("(a + b)*ba*b(a + b)*")} : oui, deux b avec seulement des a entre eux.</li>
<li>${E("(a + b)*(ba*b)*")} et ${E("(ba*b)*")} : non, elles donnent ε.</li><li>${E("(b*a*b*)*")} : non, elle donne tous les mots.</li></ul>`,
  piege:`Une étoile autour de tout, <span class="nf">(…)<sup>∗</sup></span>, donne toujours ε. Si ε n'est pas dans le langage, l'expression est fausse.`},
 {id:"preuve",t:"La preuve sur les quotients",pts:2,ou:"janvier 2026, ex. 4 ; chaque année",lect:1.5,
  rappel:{min:2,q:`Cache la page et écris la preuve : si L est reconnaissable, alors ${Lu("u")} est reconnaissable. Puis donne les trois règles : (L₁ ∪ L₂)<sub>u</sub>, (L₁ ∩ L₂)<sub>u</sub> et le quotient du complémentaire de L.`,
   r:`<p>L est reconnu par un automate déterministe A = ⟨A, Q, q<sub>0</sub>, F, δ⟩. Soit q<sub>u</sub> = δ*(q<sub>0</sub>, u). L'automate A<sub>u</sub> = ⟨A, Q, q<sub>u</sub>, F, δ⟩ est le même, avec q<sub>u</sub> comme état initial. Pour tout mot v :</p>
<p>v ∈ L(A<sub>u</sub>) ⟺ δ*(q<sub>u</sub>, v) ∈ F ⟺ δ*(q<sub>0</sub>, uv) ∈ F ⟺ uv ∈ L ⟺ v ∈ ${Lu("u")}. Donc ${Lu("u")} est reconnaissable.</p>
<p>(L₁ ∪ L₂)<sub>u</sub> = (L₁)<sub>u</sub> ∪ (L₂)<sub>u</sub> ; (L₁ ∩ L₂)<sub>u</sub> = (L₁)<sub>u</sub> ∩ (L₂)<sub>u</sub> ; le quotient du complémentaire est le complémentaire de ${Lu("u")}.</p>
<p class="muted">Corrigé officiel de janvier 2026. ⟨A, Q, q<sub>0</sub>, F, δ⟩ est l'automate écrit en entier : l'alphabet, les états, le départ, les ronds doubles, les flèches. Les autres années, la même preuve avec une autre opération : L<sup>−p</sup> (2023 : départs en δ(q<sub>d</sub>, a) et δ(q<sub>d</sub>, b)), le miroir (janvier 2024 : flèches retournées, départs et arrivées échangés), a⁻¹L (juin 2024), L<sup>−d</sup> (juin 2023 : nouveaux acceptants q tels que δ(q, a) ou δ(q, b) est acceptant). L'entraînement AU6, palier 5, les fait toutes.</p>`},
  ess:`<p>La lampe : quelqu'un a déjà fait les gestes de u, et tu continues. C'est la même lampe, <b>seul le départ a changé</b>.</p>
<ul><li><b>Reconnaissable</b> : il existe un automate qui accepte exactement les mots de L.</li>
<li>q<sub>0</sub> : le départ. F : les ronds doubles. δ*(q, m) : l'état où on arrive en partant de q et en lisant m.</li>
<li>∈ se lit « est dans ». ⟺ se lit « exactement quand ».</li></ul>`,
  meth:`<ol><li>Soit A un automate déterministe et complet qui reconnaît L.</li>
<li>Soit q<sub>u</sub> = δ*(q<sub>0</sub>, u) : l'état où on est après avoir lu u.</li>
<li>A<sub>u</sub> est le même automate, avec q<sub>u</sub> comme départ.</li>
<li>Pour tout mot v : v est accepté par A<sub>u</sub> ⟺ δ*(q<sub>u</sub>, v) ∈ F ⟺ δ*(q<sub>0</sub>, uv) ∈ F ⟺ uv ∈ L ⟺ v ∈ ${Lu("u")}.</li>
<li>Donc ${Lu("u")} est reconnaissable.</li></ol>
<p>Les règles : le quotient passe à travers « ou », « et » et le complémentaire : (L₁ ∪ L₂)<sub>u</sub> = (L₁)<sub>u</sub> ∪ (L₂)<sub>u</sub>.</p>`,
  piege:`Les sujets de 2023 et 2024 changent l'opération : enlever la première lettre, ou lire à l'envers. Il peut alors y avoir plusieurs départs : c'est permis, écris-le.`},
 {id:"lang",t:"Un langage décrit : son expression et son automate",pts:1.5,ou:"exercice 2 (janvier 2026) ; question 1 tous les ans",lect:2,exo:{g:"AU3",lv:2},
  ess:`<ul><li>L'expression : on découpe le mot en blocs qui se répètent. Un bloc d'un nombre impair de a collés s'écrit ${E("a(aa)*")}. Attention : « un nombre impair de a » dans tout le mot, sur {a, b}, s'écrit ${E("b*ab*(ab*ab*)*")}.</li>
<li>L'automate : chaque état retient ce qu'il faut savoir du début du mot (combien de b, la dernière lettre…). Complet : une flèche a et une flèche b sur chaque état, avec un puits si besoin.</li>
<li>Vérifie avec les exemples de l'énoncé : ceux qui sont dans L et ceux qui n'y sont pas.</li></ul>`,
  meth:`<p>Exercice 2 : entre deux b successifs, un nombre impair de a. Entre deux b, le bloc est ${E("a(aa)*b")}. Le corrigé : ${E("a*(ε + b(a(aa)*b)*)a*")}. Le premier ${E("a*")} lit les a avant le premier b, le dernier ${E("a*")} ceux après le dernier b, dans tous les mots (aabab, aabaaa). Le ε sert aux mots sans b (aaa).</p>
<p>L'automate du corrigé retient la parité des a lus depuis le dernier b ; ⊥ est le puits, tous les autres états sont acceptants :</p>
${D(["q0","q1","q2","q3","⊥"],["q0"],["q0","q1","q2","q3"],[["q0","a","q0"],["q0","b","q1"],["q1","a","q2"],["q1","b","⊥"],["q2","a","q3"],["q2","b","q1"],["q3","a","q2"],["q3","b","⊥"],["⊥","a","⊥"],["⊥","b","⊥"]])}
<p>q1 et q3 font le même travail (un nombre pair de a depuis le dernier b) : on peut les fusionner, 4 états suffisent.</p>`,
  piege:`N'oublie pas les mots courts : ε, les mots sans b, les mots à un seul b. Une expression qui commence par un b obligatoire perd aabaaa.`}],
 blanc:[
  {t:"QCM : les sous-mots",ou:"QCM, question 1 (janvier 2026)",pts:3,g:"AU1",lv:1},
  {t:"Un automate complet, nombre d'états imposé",ou:"exercice 1 (janvier 2026)",pts:4,g:"AU4",lv:1},
  {t:"Déterminiser un automate à quatre états",ou:"exercice 3 (janvier 2026)",pts:5,g:"AU5",lv:1},
  {t:"Les quotients d'un langage décrit",ou:"exercice 4, question 1 (janvier 2026)",pts:8,g:"AU6",lv:1}]
}};})();
