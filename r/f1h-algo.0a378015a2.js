/* La feuille d'1 h du CC3 d'Algo (6/01). Programme supposé : recherche et tris (TD 9 et 10), plus les preuves et la complexité d'avant.
   Code et notations du cours ; traces refaites par tools/verif/feuilles-1h/algo.js. */
(function(){
const {pose,toi}=window.F1H,code=s=>`<pre class="code">${s}</pre>`;
pose("algo",{ep:"cc3",t:"Le CC3 d'Algo en 1 h",fin:"Bon CC3.",
carte:"la recherche dichotomique, les trois tris à la main, prouver une boucle, quel tri choisir, le master theorem. Tout est expliqué, avec cinq exercices.",
lead:`<p><b>Mercredi 6 janvier, 13 h, 1 heure</b>, avec ta <a href="#/algo/p/feuille">feuille A5</a>. Le prof n'a pas annoncé le programme : je suppose la recherche, les tris, et ce qui précède. Écris chaque exercice avant d'ouvrir son corrigé.</p>`,
apres:`<a href="#/express/algo/cc3">Le parcours en 1 h</a> reprend les tris avec d'autres tableaux. Pas dans cette feuille : ranger des suites par ordre de grandeur, dans <a href="#/express/algo/cc2">le parcours du CC2</a>.`,
parties:[
{t:"Chercher dans un tableau trié",min:14,info:"TD 9 et CC1 de 2024. Une trace, l'arrêt, la complexité.",h:`
<p>Un tableau T de n cases est numéroté de 0 à n − 1. <b>L'idée</b> : si T est trié, on regarde la case du milieu. Trop petite ? On garde la moitié droite. Sinon, on garde la gauche.</p>
${code(`deb, fin ← 0, taille(T)-1
tant que deb≤fin faire
    mil ← (deb+fin) div 2
    si T[mil]&lt;e alors deb ← mil+1
    sinon fin ← mil-1
fin tq;
Renvoyer cond(
    deb&lt;taille(T) et T[deb]=e,
    deb, -1)`)}
<p>« div 2 » : la moitié, arrondie en dessous. « cond(test, a, b) » vaut a si le test est vrai, b sinon.</p>
<p><b>Exemple</b> : e = 13 dans [1, 3, 6, 8, 10, 13, 17, 20].</p>
<ol><li>deb = 0, fin = 7, mil = 3 : 8 &lt; 13, donc deb = 4.</li><li>mil = 5 : 13 n'est pas &lt; 13, donc fin = 4.</li><li>mil = 4 : 10 &lt; 13, donc deb = 5.</li><li>deb &gt; fin : on sort. T[5] = 13, on renvoie 5.</li></ol>
<p>Au tour 2, la valeur était trouvée, mais la boucle continue : elle cherche <b>le plus petit indice</b>.</p>
<p><b>L'arrêt</b> : fin − deb + 1 est le nombre de cases où l'on cherche encore. C'est un entier, il diminue à chaque tour, et la boucle s'arrête quand il vaut 0 ou moins.</p>
<p><b>La complexité</b> : chaque tour coupe en deux, donc θ(log n). Doubler le tableau ajoute un seul tour. Sans tri, il faut regarder case par case : θ(n).</p>
${toi(5,`<p>1) Faire tourner la recherche de e = 4 dans [2, 4, 4, 7, 9, 11, 15] : deb, fin et mil à chaque tour, puis la valeur renvoyée. 2) Expliquer pourquoi la boucle s'arrête. 3) Une recherche prend 10 tours au plus. Combien si le tableau est deux fois plus grand ?</p>`,
`<ol><li>deb = 0, fin = 6, mil = 3 : 7 n'est pas &lt; 4, fin = 2.<br>mil = 1 : 4 n'est pas &lt; 4, fin = 0.<br>mil = 0 : 2 &lt; 4, deb = 1.<br>deb &gt; fin : on sort. T[1] = 4, elle renvoie <b>1</b>, le premier des deux 4.</li><li>L'entier fin − deb + 1 vaut 7 au début et décroît strictement à chaque tour, car deb augmente ou fin diminue. Le tant que s'arrête quand il est ≤ 0 : le nombre de tours est fini.</li><li><b>11</b> : le premier tour enlève la moitié, puis il reste un tableau de l'ancienne taille.</li></ol>`)}`},

{t:"Les trois tris, à la main",min:15,info:"Mai 2023 (ex. 4), CC1 de 2024 (question 2), TD 10.",h:`
<p><b>Insertion</b> : comme des cartes en main. On prend la valeur suivante, on décale les plus grandes vers la droite, et on la pose.</p>
${code(`pour k de 1 à n-1 faire
    a ← tab[k]
    j ← k-1
    tant que j≥0 et tab[j]&gt;a faire
        tab[j+1] ← tab[j]
        j ← j-1
    fin tq;
    tab[j+1] ← a
fin pour;`)}
<p>Pour finir, tab[j+1] ← a, pas tab[j] : la boucle s'est arrêtée une case avant le trou.</p>
<p><b>Sélection</b> : on cherche la plus petite valeur qui reste et on l'échange avec la première case pas encore triée. Un seul échange par tour.</p>
<p><b>À bulles</b> : on part de la fin. Deux voisines dans le mauvais ordre sont échangées. La plus petite remonte ainsi en tête.</p>
<p><b>Exemple</b> : [3, 5, 1, 4, 2], après chaque tour.</p>
<ul><li>Insertion : [3, 5, 1, 4, 2], [1, 3, 5, 4, 2], [1, 3, 4, 5, 2], [1, 2, 3, 4, 5].</li>
<li>Sélection : [1, 5, 3, 4, 2], [1, 2, 3, 4, 5], puis plus rien ne change.</li>
<li>À bulles : [1, 3, 5, 2, 4], [1, 2, 3, 5, 4], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5].</li></ul>
<p>Reconnaître un tri : le début est trié mais les petites valeurs manquent, c'est l'insertion. Les plus petites sont déjà en tête, c'est la sélection ou les bulles.</p>
<p>Tous les trois sont en θ(n²). L'insertion devient rapide sur un tableau presque trié.</p>
${toi(6,`<p>T = [4, 2, 5, 3, 1]. Donner le tableau après chaque tour de la boucle « pour » : 1) du tri par insertion ; 2) du tri par sélection ; 3) du tri à bulles.</p>`,
`<ol><li>Insertion : [2, 4, 5, 3, 1], [2, 4, 5, 3, 1], [2, 3, 4, 5, 1], <b>[1, 2, 3, 4, 5]</b>.</li><li>Sélection : [1, 2, 5, 3, 4], [1, 2, 5, 3, 4], [1, 2, 3, 5, 4], <b>[1, 2, 3, 4, 5]</b>.</li><li>À bulles : [1, 4, 2, 5, 3], [1, 2, 4, 3, 5], [1, 2, 3, 4, 5], <b>[1, 2, 3, 4, 5]</b>.</li></ol><p><b>Piège</b> : quand un tour ne change rien, recopie quand même le tableau.</p>`)}`},

{t:"Prouver une boucle",min:11,info:"Janvier 2023 (ex. 1), mai 2023 (ex. 6), CC de 2022 (ex. 3).",h:`
<p><b>Un invariant</b> est une phrase vraie avant la boucle et après chaque tour. Il dit où en est le calcul. On le devine sur une trace, puis on le prouve par récurrence.</p>
${code(`s ← 0
pour i de 1 à n faire
    s ← s + i
fin pour;
Renvoyer s`)}
<ol><li><b>Ce que fait le code</b> : s₀ = 0, et sᵢ = sᵢ₋₁ + i. Ici sᵢ est la valeur de s après le tour i.</li>
<li><b>Trace</b> : 0, 1, 3, 6, 10. <b>Invariant</b> : « sᵢ = i(i + 1)/2 ».</li>
<li><b>Départ</b> : s₀ = 0 = 0 × 1/2. <b>Passage</b> : si sᵢ₋₁ = (i − 1)i/2, alors sᵢ = (i − 1)i/2 + i = i(i + 1)/2.</li>
<li><b>Fin</b> : après le dernier tour, i = n. La fonction renvoie n(n + 1)/2.</li></ol>
<p><b>L'arrêt</b> : une boucle « pour » s'arrête toujours. Pour un « tant que », trouve un entier qui décroît strictement et une borne qui arrête la boucle.</p>
${toi(4,`${code(`q ← 0
i ← n
tant que i&gt;0 faire
    q ← q+3
    i ← i-1
fin tq;
Renvoyer q`)}<p>n est un entier positif. 1) Montrer que la boucle s'arrête. 2) Trouver un invariant pour q et i après k tours, et le prouver. 3) Que renvoie la fonction ?</p>`,
`<ol><li>i est un entier. Il vaut n au début et baisse de 1 à chaque tour. La boucle s'arrête quand i ≤ 0 : elle fait n tours.</li><li>Invariant : « après k tours, q = 3k et i = n − k ». Départ : k = 0, q = 0 et i = n. Passage : si c'est vrai après k tours, le tour suivant donne q = 3k + 3 = 3(k + 1) et i = n − k − 1 = n − (k + 1).</li><li>Après n tours, i = 0 et <b>q = 3n</b>.</li></ol><p><b>Piège</b> : oublier de vérifier l'invariant avant le premier tour.</p>`)}`},

{t:"Fusion, valeurs, et quel tri choisir",min:11,info:"Janvier 2023 (ex. 4) et CC1 de 2024 (question 2).",h:`
<p><b>Tri fusion</b> : on coupe en deux, on trie chaque moitié de la même façon, puis on fusionne. Fusionner : on prend toujours la plus petite des deux premières valeurs. Pour n cases : n − 1 fusions, 2n − 1 appels, θ(n log n).</p>
<p><b>Exemple</b> : [6, 3, 8, 1] devient [3, 6, 8, 1], puis [3, 6, 1, 8], puis [1, 3, 6, 8]. On finit toute la gauche avant la droite.</p>
<p><b>Tri par valeurs</b> : pour des entiers de 0 à p − 1. On compte combien de fois chaque valeur est là, puis on réécrit dans l'ordre. θ(n + p), donc θ(n) si p est petit.</p>
<ul><li>Peu de valeurs possibles, comme des chiffres : tri par valeurs.</li><li>Échanger seulement deux voisines : tri à bulles.</li><li>Cas général, avec de la place : tri fusion. Il n'est pas <b>en place</b> : il lui faut d'autres tableaux.</li></ul>
<p><b>Stable</b> : deux valeurs égales restent dans leur ordre de départ. Bulles, insertion et fusion le sont.</p>
<p><b>Les limites</b> : tout tri lit chaque case, donc au moins n opérations. Un tri qui compare fait au moins n log n.</p>
${toi(4,`<p>1) Tri fusion de [7, 2, 9, 4] : le tableau après chaque fusion. 2) T = [2, 0, 3, 0, 2], avec p = 4 : donner Cpt, puis T trié. 3) On trie 10 000 notes entières de 0 à 20. Quel tri, et quelle complexité ? Peut-on faire θ(1) ?</p>`,
`<ol><li>[2, 7, 9, 4], puis [2, 7, 4, 9], puis <b>[2, 4, 7, 9]</b>.</li><li>Cpt = [2, 0, 2, 1] : deux 0, aucun 1, deux 2, un 3. T = <b>[0, 0, 2, 2, 3]</b>.</li><li>Le tri par valeurs : 21 valeurs possibles, donc <b>θ(n)</b>. θ(1) est impossible, car il faut lire chaque note.</li></ol>`)}`},

{t:"Le master theorem",min:9,info:"Janvier 2023 (ex. 3), CC de 2022. Il donne la complexité d'une fonction récursive.",h:`
<p><b>Récursive</b> : une fonction qui s'appelle elle-même, sur plus petit. On écrit T(n) ≤ a·T(n/b) + O(n<sup>d</sup>) : <b>a</b> appels, sur une taille divisée par <b>b</b>, et n<sup>d</sup> opérations à côté.</p>
<p>On calcule b<sup>d</sup> et on le compare à a :</p>
<ul><li>b<sup>d</sup> &gt; a : O(n<sup>d</sup>), le travail à côté domine.</li><li>b<sup>d</sup> = a : O(n<sup>d</sup> log n).</li><li>b<sup>d</sup> &lt; a : O(n<sup>log a / log b</sup>), les appels dominent.</li></ul>
<p><b>Exemples.</b> Tri fusion : 2 appels sur n/2, et une fusion en n. a = 2, b = 2, d = 1 : 2¹ = 2, donc O(n log n). Dichotomie : 1 appel sur n/2 et un test. a = 1, b = 2, d = 0 : 2⁰ = 1, donc O(log n).</p>
<p>À côté des appels : une boucle simple, c'est d = 1 ; rien qu'un test, c'est d = 0 ; deux boucles l'une dans l'autre, d = 2.</p>
${toi(3,`<p>Donner a, b, d et la complexité. 1) Trois appels sur n/3, plus une boucle simple. 2) Quatre appels sur n/2, plus un test. 3) Un appel sur n/2, plus une boucle simple.</p>`,
`<ol><li>a = 3, b = 3, d = 1 : 3¹ = 3 = a, donc <b>O(n log n)</b>.</li><li>a = 4, b = 2, d = 0 : 2⁰ = 1 &lt; 4, donc O(n<sup>log 4 / log 2</sup>) = <b>O(n²)</b>.</li><li>a = 1, b = 2, d = 1 : 2¹ = 2 &gt; 1, donc <b>O(n)</b>.</li></ol>`)}`}]});
})();
