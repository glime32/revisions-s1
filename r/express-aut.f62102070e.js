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
(window.EXPRESS=window.EXPRESS||{}).aut={exam:{
 t:"L'examen d'Automates en 1 h 30",du:"de l'examen",au:"à l'examen",duree:90,coeur:["table","deux","qfini","qtous","det","qcmer","preuve"],court:[0,1,2,3],
 lead:"Sept notions, 18,5 points sur 20, sans document. D'abord les exercices que l'enseignante a marqués en TD : A2 et A3 (« attention, CC », le 5 novembre), puis 3.5 (« examen », le 26 novembre). Ensuite, ce qui rapporte le plus au sujet de janvier 2026 (même enseignante, 1 h, barème QCM 5, exercices 1, 2, 3 et 9 points). Les sujets de 2023 et 2024 (en 2 h) posent les mêmes questions avec une autre opération que le quotient : le parcours les signale. L'automate combiné (2025) n'y est que pour l'intersection, et les équations de langages (2023 à 2025) n'y sont pas : le cours de cette année n'en parle plus. Pour chaque notion : l'essentiel, la méthode sur l'exercice du sujet, puis un exercice à faire toi-même avant de voir la correction. À la fin, un sujet express noté sur 20.",
 carte:"sept notions qui font 18,5 points sur 20, les exercices marqués par l'enseignante d'abord (A2, A3, 3.5), puis un sujet express noté sur 20.",
 courtLead:"Quatre questions dans l'ordre du sujet de janvier 2026 : une question du QCM, un automate à construire, une déterminisation, puis les quotients. Fais-les sans revenir aux notions. La note qui sort est une estimation.",
 plusLead:"Ce qui ne tient pas dans 1 h 30 : décrire un langage par une expression et un automate (1,5 point sur 20), puis un autre sujet express. Rien d'ici n'est dans ton planning.",
 blancLead:"Quatre questions dans l'ordre du sujet de janvier 2026 : une question du QCM, un automate à construire, une déterminisation, puis les quotients. Fais-les sans revenir aux notions. La note qui sort est une estimation.",
 paliers:[[10,"Moyenne assurée"],[14,"Bonne note"]],
 notions:[
 {id:"table",t:"Table et dessin : déterministe ? complet ? mots acceptés",pts:2.5,ou:"A2 et A3, marqués « attention, CC » au TD du 5 novembre ; QCM, question 4 (janvier 2026)",lect:2,exo:{g:"AU2",lv:1},
  ess:`<ul><li>La table : une ligne par état, une colonne par lettre. Chaque case dit où mènent les flèches ; → marque l'état initial, * un état acceptant. Dans l'énoncé de A2, elle est couchée : une ligne par lettre.</li>
<li>De la table au dessin : un rond par état, double s'il est acceptant, une flèche d'entrée sur le départ, puis une flèche par case.</li>
<li><b>Déterministe</b> : un seul état initial, et au plus un état par case. <b>Complet</b> : aucune case vide.</li>
<li>Un mot est accepté s'il existe <b>un</b> chemin qui le lit, du départ à un état acceptant. Dans un automate non déterministe, on suit l'ensemble des états possibles, lettre après lettre. ε est accepté si l'état initial est acceptant.</li></ul>`,
  meth:`<p>A2 : départ qd, acceptant q2. Dessine-le d'après sa table, puis compare.</p>
${tab(["état","a","b"],[["→ qd","q1","q2"],["q1","qd","q2"],["* q2","q2","qd"]])}
${D(["qd","q1","q2"],["qd"],["q2"],[["qd","a","q1"],["qd","b","q2"],["q1","a","qd"],["q1","b","q2"],["q2","a","q2"],["q2","b","qd"]])}
<p>Un état dans chaque case : il est déterministe et complet.</p>
<p>A3, deuxième automate : écris sa table d'après le dessin.</p>
${D(["q1","q2","q3","q4"],["q1"],["q1","q2","q3"],[["q1","a","q4"],["q1","b","q3"],["q1","b","q4"],["q2","a","q1"],["q3","a","q2"],["q3","b","q1"],["q3","b","q2"],["q4","a","q3"]])}
${tab(["état","a","b"],[["→ * q1","q4","q3, q4"],["* q2","q1","—"],["* q3","q2","q1, q2"],["q4","q3","—"]])}
<p>Deux états dans les cases (q1, b) et (q3, b) : non déterministe. Cases (q2, b) et (q4, b) vides : non complet.</p>
<p>Lire bb : {q1} → {q3, q4} → {q1, q2}, accepté, car q1 est acceptant. Lire ab : {q1} → {q4} → ∅, refusé.</p>`,
  piege:`Une case vide n'empêche pas d'être déterministe : elle empêche d'être complet. Et dans un automate non déterministe, un chemin qui échoue ne prouve rien : il faut que tous échouent pour refuser le mot.`},
 {id:"deux",t:"Deux conditions à la fois : l'intersection",pts:2,ou:"3.5, marqué « examen » au TD du 26 novembre ; automate combiné (2025)",lect:1.5,
  rappel:{min:3,q:`Une variante de 3.5, sur {a, b} : l'automate des mots qui ont un nombre <b>pair</b> de a et qui finissent par <b>b</b>. Écris les deux petits automates, puis la table des couples. Et redis comment on obtient l'intersection avec seulement l'union et le complémentaire.`,
   r:`<p>Nombre pair de a : P (départ, acceptant) et I ; a change d'état, b ne change rien. Finit par b : 0 (départ) et 1 (acceptant) ; b mène en 1, a mène en 0.</p>
${tab(["état","a","b","acceptant ?"],[["(P, 0)","(I, 0)","(P, 1)","non"],["(I, 0)","(P, 0)","(I, 1)","non"],["(P, 1)","(I, 0)","(P, 1)","oui"],["(I, 1)","(P, 0)","(I, 1)","non"]])}
<p>On essaie aab : (P, 0) → (I, 0) → (P, 0) → (P, 1), accepté.</p>
<p>A ∩ B est le complémentaire de (Ā ∪ B̄).</p>`},
  ess:`<ul><li>On prend deux automates <b>déterministes et complets</b>, et on les fait avancer en même temps. Un état est un couple : (état du premier, état du second).</li>
<li>Intersection : un couple est acceptant si ses <b>deux</b> états le sont. Union : si <b>au moins un</b> l'est.</li>
<li>Complémentaire : le même automate, où l'on échange acceptant et non acceptant.</li>
<li>A ∩ B est le complémentaire de (Ā ∪ B̄), la loi de De Morgan : être dans les deux, c'est n'être hors d'aucun.</li></ul>`,
  meth:`<p>3.5 : les mots qui ont un nombre impair de a et qui finissent par a.</p>
<p>Nombre impair de a : P (pair, départ) et I (impair, acceptant).</p>
${D(["P","I"],["P"],["I"],[["P","a","I"],["P","b","P"],["I","a","P"],["I","b","I"]])}
<p>Finit par a : 0 (la dernière lettre n'est pas a, départ) et 1 (c'est a, acceptant).</p>
${D(["0","1"],["0"],["1"],[["0","a","1"],["0","b","0"],["1","a","1"],["1","b","0"]])}
<p>Les couples, en partant de (P, 0) :</p>
${tab(["état","a","b","acceptant ?"],[["(P, 0)","(I, 1)","(P, 0)","non"],["(I, 1)","(P, 1)","(I, 0)","oui"],["(P, 1)","(I, 1)","(P, 0)","non"],["(I, 0)","(P, 1)","(I, 0)","non"]])}
<p>L'énoncé veut passer par l'union : dans l'union des deux complémentaires, un couple est acceptant s'il contient P ou 0. On échange, et il ne reste que (I, 1) : c'est le même automate.</p>`,
  piege:`Avant d'échanger acceptant et non acceptant, l'automate doit être déterministe et complet. Et il faut les deux conditions : aba finit par a, mais il a deux a, donc il est refusé ; aaba est accepté.`},
 {id:"qfini",t:"Le quotient à gauche sur des exemples",pts:4,ou:"exercice 4, questions 1, 2 et 6 (janvier 2026)",lect:2,exo:{g:"AU6",lv:0},
  ess:`<ul><li>${Lu("u")} = { v | uv ∈ L } : les mots qu'on peut écrire <b>après u</b> pour obtenir un mot de L.</li>
<li>L fini : on garde les mots de L qui commencent par u, et on <b>enlève</b> ce début u.</li>
<li>L décrit par une phrase : on se demande ce qu'il faut encore à v, sachant que u est déjà lu.</li>
<li>Par deux lettres : ${Lu("ab")} = (${Lu("a")})<sub>b</sub>.</li></ul>`,
  meth:`<p>Janvier 2026, L = {abb, bbab} : ${Lu("a")} = {bb}, ${Lu("b")} = {bab}, ${Lu("ab")} = {b}.</p>
<p>L = les mots contenant le facteur ab :</p>
<ol><li>${Lu("b")} = L : un b au début ne commence pas de ab, il faut encore trouver ab dans v.</li>
<li>${Lu("a")} : il suffit que v contienne un b. Le premier b de v suit un a (celui de u ou un a de v). Donc ${Lu("a")} = ${E("(a + b)*b(a + b)*")}. Le corrigé écrit ${E("b(a + b)* + (a + b)*ab(a + b)*")} : c'est le même langage.</li>
<li>${Lu("ab")} = ${E("(a + b)*")} : le facteur ab est déjà lu.</li></ol>
<p>L = les mots commençant et terminant par a : ${Lu("a")} = ${E("ε + (a + b)*a")} (ε, car le mot a est dans L), et ${Lu("b")} = ∅.</p>
<p>L = {aⁿbⁿ | n > 0} : ${Lu("a")} = {aᵏbᵏ⁺¹ | k ≥ 0} (il manque un a, donc un b de plus que de a) et ${Lu("b")} = ∅.</p>
<p>Question 8, L = ${E("(b + aba)*")} : un mot qui commence par a commence par le bloc aba. Donc ${Lu("a")} = ${E("ba(b + aba)*")} et ${Lu("ab")} = ${E("a(b + aba)*")}.</p>`,
  piege:`Si u est lui-même dans L, alors ε ∈ ${Lu("u")} : c'est l'oubli le plus fréquent. Et ${Lu("u")} n'est pas « les mots de L qui commencent par u » : on enlève u.`},
 {id:"qtous",t:"Tous les quotients, puis l'automate qu'ils forment",pts:3,ou:"exercice 4, question 3 (janvier 2026)",lect:2,exo:{g:"AU6",lv:3},
  ess:`<ol><li>On part de L = ${Lu("ε")}. On calcule ${Lu("a")} et ${Lu("b")}.</li>
<li>Pour chaque quotient nouveau, on calcule ses deux quotients, jusqu'à ne plus rien trouver de nouveau. ∅ compte comme un quotient.</li>
<li>Un état par quotient distinct. L'état de ${Lu("u")} va, avec la lettre x, vers l'état de ${Lu("ux")}.</li>
<li>Un état est acceptant quand ε est dans son quotient. L'état initial est celui de L.</li></ol>`,
  meth:`<p>Janvier 2026, L = ${E("a*b*")} :</p>
<ol><li>${Lu("a")} = ${E("a*b*")} = L (après un a, on peut encore lire des a puis des b) ; ${Lu("b")} = ${E("b*")} (après un b, plus de a).</li>
<li>Les quotients de ${E("b*")} : par b, ${E("b*")} ; par a, ∅. Ceux de ∅ : ∅.</li>
<li>Trois quotients : q0 = ${E("a*b*")}, q1 = ${E("b*")}, q2 = ∅. ε est dans q0 et q1, pas dans q2.</li></ol>
${tab(["état","a","b","acceptant ?"],[["q0","q0","q1","oui"],["q1","q2","q1","oui"],["q2","q2","q2","non"]])}
${D(["q0","q1","q2"],["q0"],["q0","q1"],[["q0","a","q0"],["q0","b","q1"],["q1","a","q2"],["q1","b","q1"],["q2","a","q2"],["q2","b","q2"]])}`,
  piege:`Ne pas oublier le quotient ∅ : sans lui, l'automate n'est pas complet. Et un état est acceptant si ε est dans son quotient (ici q1 = ${E("b*")} contient ε), pas seulement l'état initial.`},
 {id:"det",t:"Déterminiser un automate",pts:3,ou:"exercice 3 (janvier 2026) ; complémentaire en 2023 et 2024",lect:2,exo:{g:"AU5",lv:0},
  ess:`<ol><li>Les états du nouvel automate sont des <b>ensembles</b> d'états. Le premier est l'ensemble des états initiaux.</li>
<li>Pour un ensemble et une lettre : on réunit les arrivées de chacun de ses états par cette lettre.</li>
<li>Chaque ensemble nouveau a sa ligne ; on s'arrête quand il n'y en a plus. L'ensemble vide ∅ est le puits : il a sa ligne aussi.</li>
<li>Un ensemble est acceptant s'il contient au moins un état acceptant.</li></ol>`,
  meth:`<p>Janvier 2026 : 1 initial, 2 acceptant.</p>
${D(["1","2","3"],["1"],["2"],[["1","a","1"],["1","a","2"],["2","b","1"],["1","b","3"],["2","b","3"],["3","a","2"]])}
${tab(["état","a","b","acceptant ?"],[["{1}","{1, 2}","{3}","non"],["{1, 2}","{1, 2}","{1, 3}","oui"],["{3}","{2}","∅","non"],["{1, 3}","{1, 2}","{3}","non"],["{2}","∅","{1, 3}","oui"],["∅","∅","∅","non"]])}
<p>Par exemple {1, 2} avec b : 1 va en 3, 2 va en 1 et en 3, donc {1, 3}. Les acceptants sont ceux qui contiennent 2 : {1, 2} et {2}.</p>`,
  piege:`On n'écrit que les ensembles atteints depuis {1}, pas toutes les parties. Pour le <b>complémentaire</b> (2023, 2024) : d'abord déterminiser et compléter (la ligne ∅), ensuite seulement échanger acceptant et non acceptant ; échanger sur l'automate non déterministe donne un faux résultat.`},
 {id:"qcmer",t:"QCM : quelles expressions décrivent ce langage ? et les sous-mots",pts:2,ou:"QCM, questions 1 à 3 (janvier 2026)",lect:1.5,exo:{g:"AU3",lv:1},
  ess:`<ul><li>Une expression est fausse si elle produit un mot de trop (trop large) ou s'il lui manque un mot du langage (trop étroite) : un seul mot suffit pour l'écarter.</li>
<li>On essaie les petits mots : ε, a, b, puis les mots limites (ici, deux b collés, deux b séparés).</li>
<li>Une mauvaise case coûte 0,5 point : ne coche que ce que tu as vérifié.</li>
<li>Question 1 : un sous-mot s'obtient en effaçant des lettres sans changer l'ordre (acbac est un sous-mot de abcabcabc, aabbcc non) ; un facteur est un morceau d'un seul tenant.</li></ul>`,
  meth:`<p>Longueur paire : ${E("(a + b)*")} contient a, non ; ${E("(a + b)(a + b)")} ne donne que la longueur 2, non ; ${E("(aa + ab + ba + bb)*")} oui.</p>
<p>Au moins deux b :</p><ul><li>oui : ${E("(a + b)*b(a + b)*b(a + b)*")}, ${E("(a + b)*b(a + ε)*b(a + b)*")} (car ${E("(a + ε)*")} = ${E("a*")}) et ${E("(a + b)*ba*b(a + b)*")} (on regarde les deux derniers b) ;</li>
<li>non : ${E("(a + b)*(ba*b)*")} et ${E("(ba*b)*")} contiennent ε ; ${E("(b*a*b*)*")} donne tous les mots.</li></ul>`,
  piege:`Une étoile autour de tout, <span class="nf">(…)<sup>∗</sup></span>, contient toujours ε : si ε n'est pas dans le langage, l'expression est fausse.`},
 {id:"preuve",t:"Démontrer que l'opération garde « reconnaissable », et les règles",pts:2,ou:"exercice 4, questions 4 et 5 (janvier 2026) ; même question tous les ans",lect:1.5,
  rappel:{min:2,q:`Montre que si L est reconnaissable, alors ${Lu("u")} est reconnaissable : quel automate, et quelle suite d'équivalences ? Puis exprime (L₁ ∪ L₂)<sub>u</sub>, (L₁ ∩ L₂)<sub>u</sub> et le quotient du complémentaire de L.`,
   r:`<p>L est reconnu par un automate déterministe A = ⟨A, Q, q<sub>0</sub>, F, δ⟩. Soit q<sub>u</sub> = δ*(q<sub>0</sub>, u). L'automate A<sub>u</sub> = ⟨A, Q, q<sub>u</sub>, F, δ⟩ est le même, avec q<sub>u</sub> comme état initial. Pour tout mot v :</p>
<p>v ∈ L(A<sub>u</sub>) ⟺ δ*(q<sub>u</sub>, v) ∈ F ⟺ δ*(q<sub>0</sub>, uv) ∈ F ⟺ uv ∈ L ⟺ v ∈ ${Lu("u")}. Donc ${Lu("u")} est reconnaissable.</p>
<p>(L₁ ∪ L₂)<sub>u</sub> = (L₁)<sub>u</sub> ∪ (L₂)<sub>u</sub> ; (L₁ ∩ L₂)<sub>u</sub> = (L₁)<sub>u</sub> ∩ (L₂)<sub>u</sub> ; le quotient du complémentaire est le complémentaire de ${Lu("u")}.</p>
<p class="muted">Corrigé officiel de janvier 2026. Les autres années, la même preuve avec une autre opération : L<sup>−p</sup> (2023 : départs en δ(q<sub>d</sub>, a) et δ(q<sub>d</sub>, b)), le miroir (janvier 2024 : flèches retournées, départs et arrivées échangés), a⁻¹L (juin 2024), L<sup>−d</sup> (juin 2023 : nouveaux acceptants q tels que δ(q, a) ou δ(q, b) est acceptant). L'entraînement AU6, palier 5, les fait toutes.</p>`},
  ess:`<ul><li>On part d'un automate <b>déterministe</b> A qui reconnaît L, et on dit précisément ce qu'on change : l'état initial, les états acceptants ou le sens des flèches.</li>
<li>Puis une chaîne d'équivalences, chacune justifiée par la définition de δ* ou celle du langage.</li>
<li>La clé du quotient : δ*(q<sub>0</sub>, uv) = δ*(δ*(q<sub>0</sub>, u), v). Lire u, c'est arriver en q<sub>u</sub>.</li></ul>`,
  meth:`<p>La rédaction attendue est dans la réponse ci-dessous. Pour les règles : le quotient passe à travers l'union, l'intersection et le complémentaire. Les sujets de 2 h demandaient aussi l'étoile et le produit, avec deux cas pour le produit (selon que ε ∈ L₁ ou non).</p>`,
  piege:`Pour L<sup>−p</sup> et le miroir, l'automate obtenu a plusieurs états initiaux : il n'est plus déterministe, et c'est permis. Écris-le, au lieu de chercher à le rendre déterministe.`},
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
