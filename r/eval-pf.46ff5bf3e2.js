/* L'évaluation de PF (examen du 6/01) ; mêmes champs que eval-lin.js. code : la réponse est du code, comparée sans les espaces ; ou : ses autres écritures. */
(()=>{const P=s=>window.W.code(s,"ml"),k=s=>"<code>"+window.W.esc(s)+"</code>",FILE="type file = Rien | Puis of int * file";
(window.EVAL=window.EVAL||{}).pf={ep:"ct",nf:1,feuille:[["somme","recursif","valeur"],["auxiliaire","liste-n","puissance"],["chaine"],["exceptions"]],themes:[
{n:"recursif",c:"une fonction sur un type récursif",rap:"Un cas de base pour le constructeur vide, et un cas récursif qui rappelle la fonction sur le reste.",q:[
 {s:"TD, ex. 35 ; tombé en janvier 2024, ex. 3",q:`${P(FILE+"\nlet rec nb x f = match f with\n  | Rien -> 0\n  | Puis (y, r) ->\n    if x = y then … else nb x r")}<p>nb x f compte combien de fois x est dans f. Complète.</p>`,code:1,r:"1 + nb x r",ou:["nb x r + 1","(1 + nb x r)","1 + (nb x r)"],f:"du code OCaml",m:0.6,
  e:`On rappelle sur r, le reste : avec f, le calcul ne s'arrête jamais. Et on continue à compter après avoir trouvé x.`},
 {s:"Comme « union » en janvier 2024, ex. 3",q:`${P(FILE+"\nlet rec ajoute x f = match f with\n  | Rien -> …\n  | Puis (y, r) -> Puis (y, ajoute x r)")}<p>ajoute x f met x tout à la fin de f. Complète la première branche.</p>`,code:1,r:"Puis (x, Rien)",f:"du code OCaml",m:0.6,
  e:`Arrivé au bout, on pose x sur rien : ${k("Puis (x, Rien)")}.`}]},
{n:"auxiliaire",c:"la fonction auxiliaire au rang n",rap:"Trouvé : true. Dépassé : false. Sinon, on essaie le rang suivant.",q:[
 {s:"Tombé en janvier 2022, ex. 1, et en juin 2022, ex. 2",q:`${P("let rec est_rec p n =\n  let c = n * n in\n  if c = p then true\n  else if … then false\n  else est_rec p (n + 1)")}<p>est_rec dit si p est un carré, à partir du rang n. Complète la condition.</p>`,code:1,r:"c > p",ou:["p < c"],f:"une condition",m:0.4,
  e:`Quand le carré a dépassé p, les suivants sont encore plus grands : ${k("c > p")}. Sans elle, la fonction ne s'arrête pas.`},
 {s:"Tombé en janvier 2022, ex. 1, et en juin 2022, ex. 2",q:`${P("let rec est_rec p n =\n  let c = n * n in\n  if c = p then true\n  else if c > p then false\n  else est_rec p (n + 1)")}<p>On lance est_rec 30 2. Combien d'appels en tout, celui-là compris ?</p>`,r:"5",m:0.7,
  e:"Rangs 2, 3, 4, 5, 6 : les carrés 4, 9, 16, 25, puis 36 &gt; 30. Cinq appels."}]},
{n:"somme",c:"lire une fonction sur un type somme",rap:"Une branche par constructeur ; on déroule les appels jusqu'au constructeur vide, puis on remonte.",q:[
 {s:"TD, les arbres binaires (ex. 44)",q:`${P("type arbre = V | N of arbre * int * arbre\nlet rec f a = match a with\n  | V -> 0\n  | N (_, x, d) -> x + f d")}<p>Que vaut ${k("f (N (N (V, 2, V), 5, N (V, 1, V)))")} ?</p>`,r:"6",m:0.7,
  e:"f ne descend qu'à droite : 5 + f (N (V, 1, V)) = 5 + 1 + 0 = 6. Le 2, à gauche, n'est jamais lu."}]},
{n:"exceptions",c:"lever et rattraper une exception",rap:"raise lève, try … with rattrape ; une exception arrête tout le calcul en cours.",q:[
 {s:"TD, ex. 47 ; tombé en janvier 2024, ex. 1",q:`${P("let f x =\n  try if x = 0 then raise Not_found\n      else 10 / x\n  with Not_found -> -1")}<p>Donne la valeur de f 0, puis de f 5.</p>`,r:"-1;2",n:["f 0","f 5"],m:0.5,e:"f 0 lève Not_found, rattrapée : −1. f 5 ne lève rien : 10 / 5 = 2."},
 {s:"Tombé en janvier 2024, ex. 2",q:`Écris l'expression OCaml la plus courte qui lève l'exception ${k('Failure "vide"')}.`,code:1,r:'failwith "vide"',ou:['raise (Failure "vide")','(failwith "vide")'],f:"du code OCaml",m:0.4,e:`${k('failwith "vide"')}, ou en plus long ${k('raise (Failure "vide")')}, avec les parenthèses.`}]},
{n:"liste-n",c:"la liste des n premiers",rap:"Le cas de base donne [], puis un élément devant la liste des précédents.",q:[
 {s:"Tombé en janvier 2022, ex. 1, question 4",q:`${P("let rec l n =\n  if n <= 0 then []\n  else n * n :: l (n - 1)")}<p>Que vaut l 3 ?</p>`,code:1,r:"[9; 4; 1]",f:"une liste OCaml",m:0.4,e:`9 devant l 2, qui vaut ${k("[4; 1]")} : ${k("[9; 4; 1]")}.`},
 {s:"Tombé en janvier 2022 et en juin 2022, question 4",q:`${P("let rec l n =\n  if n <= 0 then []\n  else u (…) :: l (n - 1)")}<p>l n donne les n premiers nombres de la suite u 0, u 1, u 2… Complète.</p>`,code:1,r:"n - 1",ou:["(n-1)","-1+n"],f:"une expression",m:0.5,e:"Les n premiers ont les rangs 0 à n − 1 : le premier posé est u (n − 1)."}]},
{n:"chaine",c:"les chaînes",rap:"String.sub s début longueur : le troisième argument est une longueur, pas une fin.",q:[
 {s:"Tombé en janvier 2022, ex. 2, et en juin 2022, ex. 3",q:`Que vaut ${k('String.sub "bonjour" 2 3')} ?`,code:1,r:'"njo"',ou:["njo"],f:"une chaîne",m:0.4,e:"On part du rang 2, le n (b est au rang 0), et on prend 3 caractères : « njo »."}]},
{n:"valeur",c:"écrire une valeur d'un type somme",rap:"Un constructeur suivi de son contenu ; on emboîte et on finit par le cas vide.",q:[
 {s:"Tombé en janvier 2022, ex. 2",q:`${P("type my_string =\n  | Empty\n  | Cons of char * my_string")}<p>Écris la valeur qui représente « ab ».</p>`,code:1,r:"Cons ('a', Cons ('b', Empty))",f:"une valeur OCaml",m:0.6,e:k("Cons ('a', Cons ('b', Empty))")+" : des apostrophes, car ce sont des caractères."}]},
{n:"puissance",c:"int et float",rap:"** et les opérations avec un point ne prennent que des float.",q:[
 {s:"Cours, les types ; janvier 2022, ex. 1",q:"Quelle écriture OCaml accepte-t-il ?",r:0,m:0.2,o:[k("2. ** 3."),k("2 ** 3"),k("2. ^ 3."),k("2 ** 3.")],e:`${k("**")} prend deux float. ${k("^")} colle deux chaînes.`}]},
{n:"deux-args",c:"filtrer deux listes",rap:"On filtre le couple : les deux listes avancent ensemble.",q:[
 {s:"TD, ex. 31 : deux listes à la fois",q:`${P("let rec f l m = match l, m with\n  | x :: r, y :: s -> (x + y) :: f r s\n  | _ -> []")}<p>Que vaut ${k("f [1; 2; 3] [10; 20]")} ?</p>`,code:1,r:"[11; 22]",f:"une liste OCaml",m:0.5,e:"1 + 10, puis 2 + 20, puis la deuxième liste est vide : on s'arrête."}]},
{n:"terminal",c:"l'accumulateur",rap:"L'accumulateur porte le résultat déjà construit ; l'appel récursif est la dernière chose faite.",q:[
 {s:"Cours, récursion terminale et accumulateurs",q:`${P("let rec g l acc = match l with\n  | [] -> acc\n  | x :: r -> g r (x :: acc)")}<p>Que vaut ${k("g [1; 2; 3] []")} ?</p>`,code:1,r:"[3; 2; 1]",f:"une liste OCaml",m:0.4,e:"Chaque élément passe devant l'accumulateur : la liste est retournée."}]}
]};})();
