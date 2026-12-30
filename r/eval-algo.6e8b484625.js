/* L'évaluation d'Algo (CC3 du 6/01) ; mêmes champs que eval-lin.js. ajout : deux parties de la feuille d'1 h qui ne sont pas dans le parcours du CC3. */
(()=>{const P=s=>window.W.code(s);
(window.EVAL=window.EVAL||{}).algo={ep:"cc3",feuille:[["dicho","essais"],["insertion","selection","bulles"],["preuve"],["fusion","valeurs","cours"],["master"]],
ajout:[{id:"preuve",t:"Prouver une boucle : l'invariant",pts:2,lien:"#/express/algo/cc2/notion/invariant"},{id:"master",t:"Le master theorem",pts:2,lien:"#/express/algo/cc2/notion/master"}],themes:[
{n:"dicho",c:"la recherche dichotomique",av:["cc2/dicho"],rap:"On calcule $mil$, on garde une moitié, et on s'arrête quand $deb > fin$ : même quand $T[mil] = e$, la boucle continue à gauche.",q:[
 {s:"Cours, diapos 88 à 98 ; TD 9",q:`<p>T = [2, 4, 4, 4, 7, 9, 12] et e = 4. Au départ, deb = 0 et fin = 6.</p>${P("tant que deb≤fin faire\n  mil ← (deb+fin) div 2\n  si T[mil]<e alors deb ← mil+1\n  sinon fin ← mil-1\nfin tq;")}<p>Donne le nombre de tours, puis la valeur de deb à la fin.</p>`,r:"3;1",n:["tours","deb"],m:0.8,
  e:"mil = 3, T[3] = 4 : fin = 2. mil = 1, T[1] = 4 : fin = 0. mil = 0, T[0] = 2 : deb = 1. Trois tours, et deb = 1, le plus petit indice de 4."},
 {s:"Cours, diapos 88 à 98 ; TD 9",q:"Dans cette boucle de recherche dichotomique, avec deb et fin, quel entier décroît strictement à chaque tour et prouve qu'elle s'arrête ?",r:0,m:0.3,
  o:["fin − deb + 1","fin + deb","mil","taille(T) − deb"],e:"fin − deb + 1 est le nombre de cases où on cherche encore : deb monte ou fin descend à chaque tour. taille(T) − deb ne change pas quand c'est fin qui bouge."}]},
{n:"insertion",c:"le tri par insertion",rap:"On insère tab[k] parmi les cases d'avant, déjà triées, en décalant les plus grandes d'une case à droite.",q:[
 {s:"TD 10, ex. 43 ; tombé en mai 2023, ex. 4",q:"Tri par insertion de [6, 3, 5, 1, 4]. Donne le tableau après les deux premières insertions (k = 1, puis k = 2).",r:"3;5;6;1;4",n:["tab[0]","tab[1]","tab[2]","tab[3]","tab[4]"],m:0.7,
  e:"k = 1 : 3 passe devant 6, [3, 6, 5, 1, 4]. k = 2 : 5 passe devant 6, [3, 5, 6, 1, 4]."},
 {s:"TD 10, ex. 43 ; tombé en mai 2023, ex. 4",q:"Combien de décalages fait le tri par insertion en tout sur [6, 3, 5, 1, 4] ?",r:"7",m:0.8,
  e:"Un décalage par paire mal rangée : 6 avec 3, 5, 1 et 4 ; 3 avec 1 ; 5 avec 1 et 4. Soit 4 + 1 + 2 = 7."}]},
{n:"fusion",c:"la fusion et le tri fusion",rap:"On trie toute la moitié gauche, puis la droite, puis on fusionne en prenant la plus petite des deux têtes.",q:[
 {s:"Cours, diapos 107 à 113",q:"Tri fusion de [5, 2, 8, 1]. Donne le tableau juste avant la dernière fusion.",r:"2;5;1;8",n:["tab[0]","tab[1]","tab[2]","tab[3]"],m:0.5,
  e:"La moitié gauche est triée, [2, 5], puis la droite, [1, 8]. Le tableau est [2, 5, 1, 8]."},
 {s:"Cours, diapos 107 à 113",q:"Combien de fusions fait le tri fusion sur un tableau de 16 cases ?",r:"15",m:0.5,
  e:"8 fusions pour faire des paquets de 2, puis 4, puis 2, puis 1 : 8 + 4 + 2 + 1 = 15, soit n − 1."}]},
{n:"cours",c:"quel tri choisir",rap:"Peu de valeurs possibles : tri par valeurs, θ(n). Cas général : tri fusion, θ(n log n), pas en place.",q:[
 {s:"Tombé en janvier 2023, ex. 4",q:"On trie un million d'âges, des entiers de 0 à 120. Quel tri choisir, et quelle complexité ?",r:0,m:0.3,
  o:["par valeurs, en θ(n)","fusion, en θ(n log n)","par insertion, en θ(n)","par valeurs, en θ(n log n)"],e:"Il n'y a que 121 valeurs possibles : on les compte, puis on réécrit. θ(n + 121), c'est θ(n)."},
 {s:"Cours, diapo 114",q:"Lequel de ces tris du cours n'est pas en place ?",r:0,m:0.2,o:["le tri fusion","le tri à bulles","le tri par sélection","le tri par insertion"],e:"La fusion recopie les deux moitiés dans deux autres tableaux, T1 et T2."}]},
{n:"selection",c:"le tri par sélection",rap:"À chaque tour, on cherche la plus petite valeur de la fin du tableau et on fait un seul échange.",q:[
 {s:"TD 10, ex. 42",q:"Tri par sélection (du plus petit au plus grand) de [4, 7, 1, 9, 3]. Donne le tableau après deux tours (i = 0, puis i = 1).",r:"1;3;4;9;7",n:["tab[0]","tab[1]","tab[2]","tab[3]","tab[4]"],m:0.7,
  e:"i = 0 : 1 échangé avec 4, [1, 7, 4, 9, 3]. i = 1 : 3 échangé avec 7, [1, 3, 4, 9, 7]."},
 {s:"TD 10, ex. 42 ; cours, diapo 114",q:"Combien de comparaisons fait le tri par sélection sur un tableau de 10 cases déjà trié ?",r:"45",m:0.5,e:"9 + 8 + … + 1 = 10 × 9 / 2 = 45 : il ne voit pas que le tableau est trié."}]},
{n:"bulles",c:"le tri à bulles",rap:"j part de la fin et échange deux voisines mal rangées : la plus petite valeur remonte en tête.",q:[
 {s:"Cours, diapo 105 ; tombé au CC1 de 2024, question 2",q:`<p>T = [4, 2, 5, 1, 3]. Donne T après cette boucle, un tour du tri à bulles.</p>${P("pour j de 4 à 1 par pas de -1 faire\n  si T[j]<T[j-1] alors\n    échanger T[j] et T[j-1]\n  fin si;\nfin pour;")}`,r:"1;4;2;5;3",n:["T[0]","T[1]","T[2]","T[3]","T[4]"],m:0.8,
  e:"j = 4 : 3 et 1 sont bien rangés. j = 3 : 1 passe devant 5, puis devant 2, puis devant 4. T = [1, 4, 2, 5, 3]."}]},
{n:"valeurs",c:"le tri par valeurs",rap:"Cpt[v] compte combien de fois v est dans T, puis on réécrit T dans l'ordre.",q:[
 {s:"Cours, diapos 101 et 102 ; janvier 2023, ex. 4",q:"Tri par valeurs de T = [3, 1, 0, 3, 1, 3], avec des valeurs de 0 à 3. Donne le tableau Cpt.",r:"1;2;0;3",n:["Cpt[0]","Cpt[1]","Cpt[2]","Cpt[3]"],m:0.4,e:"Un 0, deux 1, aucun 2, trois 3 : Cpt = [1, 2, 0, 3]."}]},
{n:"essais",c:"le nombre d'essais",av:["cc2/essais"],rap:"Doubler le nombre de cases n'ajoute qu'un essai.",q:[
 {s:"Tombé au CC1 de 2024, question 3",q:"Il faut au plus 10 essais pour chercher dans 1 000 cases triées. Combien pour 4 000 ?",r:"12",m:0.3,e:"4 000 = 1 000 × 2 × 2 : deux essais de plus, donc 12."},
 {s:"TD 10, ex. 40",q:"On fait $k$ recherches dans un tableau de $n$ cases pas trié. Trier d'abord vaut le coup quand $k$ grandit plus vite que :",r:0,m:0.6,o:["$log n$","$1$","$n$","$n²$"],
  e:"Sans trier : θ(kn). En triant : θ(n log n + k log n). Le premier dépasse le second quand k dépasse log n."}]},
{n:"preuve",c:"l'invariant d'une boucle",av:["cc2/invariant"],rap:"L'invariant dit ce que valent les variables à la fin du tour i ; on le vérifie au premier tour, puis d'un tour au suivant.",q:[
 {s:"Cours sur la validité ; CC1 de 2024, question 5",q:`${P("s ← 0\npour i de 0 à n-1 faire\n  s ← s + T[i]\nfin pour;")}<p>Quel est l'invariant, à la fin du tour i ?</p>`,r:0,m:0.3,
  o:["s = T[0] + … + T[i]","s = T[0] + … + T[i − 1]","s = T[0] + … + T[n − 1]","s = T[i] + … + T[n − 1]"],e:"À la fin du tour i, T[i] vient d'être ajouté. Avec i = n − 1, l'invariant donne la somme entière."}]},
{n:"master",c:"le master theorem",av:["cc2/master"],rap:"On compare $a$ et $b^{d}$ : $a$ appels, une taille divisée par $b$, et $n^{d}$ opérations à côté.",q:[
 {s:"Tombé en janvier 2023, ex. 3",q:"Une fonction fait 4 appels sur $n/2$, plus une boucle simple. Le master theorem donne $O(n^{k})$. Combien vaut $k$ ?",r:"2",l:"$k$",m:0.5,
  e:"$a = 4$, $b = 2$, $d = 1$ : $2^{1} = 2 &lt; 4$, donc $O(n^{log 4 / log 2}) = O(n²)$."},
 {s:"Tombé en janvier 2023, ex. 3",q:"$T(n) = 9T(n/3) + θ(n²)$. Quelle complexité donne le master theorem ?",r:0,m:0.4,o:["$O(n² log n)$","$O(n²)$","$O(n³)$","$O(n log n)$"],e:"$a = 9$, $b = 3$, $d = 2$ : $3² = 9 = a$, le cas d'égalité, donc $O(n² log n)$."}]}
]};})();
