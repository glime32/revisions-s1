/* L'évaluation d'Automates (examen du 7/01), jamais passée en contrôle : des questions plus simples ; mêmes champs que eval-lin.js. */
(()=>{const U=window.GEN.aut,E=s=>U.erH(s);
(window.EVAL=window.EVAL||{}).aut={ep:"exam",nf:1,feuille:[["table"],["table"],["det"],["qfini"],["qtous"]],themes:[
{n:"qfini",c:"le quotient",rap:"Le quotient de L par u : tout ce qu'on peut écrire après u pour obtenir un mot de L.",q:[
 {s:"Tombé en janvier 2026, ex. 4, question 1",q:"L = {ab, abb, ba}. Donne le quotient de L par a : ce qui peut suivre a pour faire un mot de L.",code:1,r:"b, bb",ou:["bb, b","{b, bb}","{bb, b}","b bb","b; bb","b et bb"],f:"mot, mot",m:0.4,e:"ab et abb commencent par a. On efface ce a : il reste b et bb."},
 {s:"Tombé en janvier 2026, ex. 4, question 1",q:`L est formé des mots qui finissent par ab, soit ${E("(a + b)*ab")}. Quel est le quotient de L par a ?`,r:0,m:0.6,o:[E("(a + b)*ab + b"),E("(a + b)*ab"),E("(a + b)*b"),E("b")],
  e:"Après un a, soit on écrit encore un mot qui finit par ab, soit on écrit seulement b : le a est déjà là."}]},
{n:"det",c:"déterminiser",rap:"Un état par groupe : pour chaque lettre, on réunit les endroits où va chaque état du groupe.",q:[
 {s:"Tombé en janvier 2026, ex. 3",q:"Départ : 1. La lettre a mène de 1 à 1 et de 1 à 2. La lettre b mène de 1 à 1 et de 2 à 3. Dans quel groupe d'états est-on après avoir lu ab ?",r:"1;3",ens:1,n:["état","état"],m:0.6,
  e:"Après a : {1, 2}. Avec b, 1 va en 1 et 2 va en 3 : {1, 3}."},
 {s:"Tombé en janvier 2026, ex. 3",q:"Même genre d'automate. Départ : 1. a : 1 → 1, 1 → 2. b : 1 → 1, 2 → 3. Rien ne part de 3. Combien de groupes a l'automate déterminisé ?",r:"3",m:0.9,
  e:"{1}, {1, 2} et {1, 3}. De {1, 3}, a mène à {1, 2} et b à {1} : rien de nouveau."}]},
{n:"qtous",c:"l'automate des quotients",rap:"Un état pour chaque « ce qui manque encore », et ∅ compte aussi.",q:[
 {s:"Tombé en janvier 2026, ex. 4, questions 3 et 4",q:"L = {ab}, un seul mot. On fait l'automate des quotients : un état par quotient différent, ∅ compris. Combien d'états ?",r:"4",m:0.6,e:"{ab}, puis {b} après a, {ε} après ab, et ∅ pour tout le reste : 4."},
 {s:"Tombé en janvier 2026, ex. 4, questions 3 et 4",q:"L est formé des mots sur a et b qui finissent par b. Combien de quotients différents a-t-il ?",r:"2",m:0.7,e:"Après un mot qui finit par b, ε est dans le quotient. Sinon, il n'y est pas. Le reste est pareil : 2 quotients, donc 2 états."}]},
{n:"table",c:"lire un automate",rap:"On part du départ et on suit une flèche par lettre ; le mot est accepté si on finit sur un rond double.",q:[
 {s:"Tombé en janvier 2026, QCM, question 4",q:"Départ q0, un seul rond double, q1. Avec a, on va toujours en q1. Avec b, on va toujours en q0. Quel mot est accepté ?",r:0,m:0.4,o:["abba","aabb","bbab","ab"],e:"Il faut finir en q1, donc finir par a : abba."}]},
{n:"deux",c:"deux conditions à la fois",rap:"Deux automates avancent ensemble : un état est un couple, et « et » demande les deux ronds doubles.",q:[
 {s:"Feuille 3, ex. 5 ; tombé en janvier 2025",q:"On fait avancer deux automates déterministes et complets en même temps. Pour « A et B », quels couples d'états sont acceptants ?",r:0,m:0.3,o:["ceux où les deux sont acceptants","ceux où au moins un est acceptant","ceux où un seul est acceptant","ceux où aucun n'est acceptant"],e:"Le mot doit être accepté par A et par B. « Au moins un », c'est « A ou B »."}]},
{n:"qcmer",c:"les expressions régulières",rap:"Pour écarter une expression, un seul mot suffit : un mot en trop ou un mot qui manque.",q:[
 {s:"Tombé en janvier 2026, QCM, questions 2 et 3",q:`Quel mot n'est <b>pas</b> décrit par ${E("(ab + b)*")} ?`,r:0,m:0.5,o:["baab","bab","abab","bb"],e:"Chaque a est suivi d'un b. Dans baab, le premier a est suivi d'un a."}]},
{n:"preuve",c:"la preuve sur les quotients",rap:"Même automate, seul le départ change : on part de l'état où u nous a amenés.",q:[
 {s:"Tombé en janvier 2026, ex. 4, question 6",q:"A est déterministe et reconnaît L. On veut un automate pour le quotient de L par u. Que change-t-on dans A ?",r:0,m:0.4,o:["le départ : l'état atteint en lisant u","les ronds doubles : l'état atteint en lisant u","le départ : on ajoute un état neuf","les flèches : on retire celles de u"],e:"Lire v après u, c'est lire v depuis l'état où u nous a amenés. Les flèches et les ronds doubles ne bougent pas."}]},
{n:"lang",c:"décrire un langage",rap:"On écrit ce qui est obligatoire, et <span class=\"nf\">(a + b)<sup>∗</sup></span> là où tout est permis.",q:[
 {s:"Tombé en janvier 2026, QCM, question 3",q:"Quelle expression décrit les mots sur a et b qui contiennent au moins un b ?",r:0,m:0.4,o:[E("(a + b)*b(a + b)*"),E("(a + b)*b"),E("a*ba*"),E("a*b*")],e:`Un b quelque part, n'importe quoi avant et après. ${E("(a + b)*b")} oblige à finir par b, ${E("a*ba*")} n'a qu'un seul b, ${E("a*b*")} contient ε.`}]}
]};})();
