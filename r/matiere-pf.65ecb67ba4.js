/* Programmation fonctionnelle (HAI102I, OCaml) : contrôle écrit du vendredi 13 novembre */
(function(){
window.SUBJ=window.SUBJ||{};
const M=s=>W.code(s,"ml"),hl=s=>`<span class="hl">${s}</span>`,esc=W.esc;
const concepts=[];const add=(ch,o)=>{o.ch=ch;concepts.push(o);};

/* expressions du TD (exercices 1, 3, 22, 36) et du partiel 2021 */
const DRILL=[
 {e:"(3 * (7 - 5))",t:"int",v:"6"},{e:"7.1 +. 2.2",t:"float",v:"9.3"},{e:"7.2 / 2",t:"erreur",why:"/ est la division entière : il faut deux int. Pour des réels, /. avec 2."},
 {e:"7. /. 2.",t:"float",v:"3.5"},{e:"7 / 2",t:"int",v:"3",why:"7 et 2 sont des int, donc / est la division entière : elle ne garde que la partie entière. 7 ÷ 2 = 3,5, donc 7 / 2 vaut 3, de type int. Pour garder la virgule, il faut des float : 7. /. 2. vaut 3.5."},{e:"3 * 4.",t:"erreur",why:"* veut deux int ; 4. est un float."},
 {e:"7. mod 2.",t:"erreur",why:"mod n'existe que pour les int."},{e:"7 mod 2",t:"int",v:"1"},{e:"int_of_float(10.0 /. 2.5)",t:"int",v:"4"},
 {e:"int_of_float(10.0) / int_of_float(2.5)",t:"int",v:"5",why:"10 / 2 = 5 : int_of_float(2.5) tronque à 2."},
 {e:"not (true) && not (false)",t:"bool",v:"false",why:"not s'applique d'abord : false && true."},{e:"(12.0 +. 30. = 42.) && (3 + 4 = 4 + 4)",t:"bool",v:"false"},
 {e:"\"bon\" ^ \"jour\"",t:"string",v:"\"bonjour\""},{e:"not(\"true\")",t:"erreur",why:"not veut un bool, pas une string."},{e:"true = \"true\"",t:"erreur",why:"= compare deux valeurs du même type."},
 {e:"if 1 < 2 then 3+1 else 5/2",t:"int",v:"4"},{e:"if 1 < 3/2 then (if 2 < 3/2 then 1 else 2) else 3",t:"int",v:"3",why:"3/2 = 1, et 1 < 1 est faux."},
 {e:"if 3/2 < 2 then 4.1",t:"erreur",why:"Un if sans else doit être de type unit."},{e:"if 3/2 < 2 then 4 < 5 else 4 + 5",t:"erreur",why:"Les deux branches doivent avoir le même type (bool et int ici)."},
 {e:"let a = 2 and b = 5 in a + 2*b",t:"int",v:"12"},{e:"let a = 1 and b = 1 and c = 2 in a = b = c",t:"erreur",why:"a = b = c se lit (a = b) = c, soit true = 2."},
 {e:"List.hd [4; 2] + 1",t:"int",v:"5"},{e:"(8/3) :: (8 mod 3) :: []",t:"int list",v:"[2; 2]"},{e:"List.hd([\"un\"; \"deux\"]) < \"trois\"",t:"bool",v:"false",why:"Ordre alphabétique : \"un\" vient après \"trois\" (u > t)."},
 {e:"7 :: List.tl [2; 3; 2; 4]",t:"int list",v:"[7; 3; 2; 4]"},{e:"List.hd [\"liste\"; \"entiers\"] :: [\"chaines\"]",t:"string list",v:"[\"liste\"; \"chaines\"]"},
 {e:"3 :: [[1; 2]; [3; 1; 0]]",t:"erreur",why:"La liste contient des int list : on ne peut pas y ajouter l'int 3. [3] :: … marcherait."}];
const CHOICES=["int","float","bool","string","int list","string list","erreur"];

function matchLab(host){
  const cases=[["1","n = 1",n=>n===1,n=>1],["i when i < 0","n < 0",n=>n<0,n=>0],["i when i mod 2 = 0","n pair",n=>n%2===0,n=>Math.trunc(n/2)],["i when i mod 2 = 1","n impair",n=>n%2===1,n=>n+1],["3","n = 3",n=>n===3,n=>0],["_","sinon",n=>true,n=>2]];
  host.innerHTML=`<div class="widget"><div class="w-ctrl"><label>n = <input type="number" value="3" data-n style="width:5em"></label></div><div class="split"><div>${M(`match n with
| 1 -> 1
| i when i < 0 -> 0
| i when i mod 2 = 0 -> n / 2
| i when i mod 2 = 1 -> i + 1
| 3 -> 0
| _ -> 2`)}</div><div class="mcases"></div></div><div class="w-note"></div></div>`;
  const q=s=>host.querySelector(s);
  function draw(){const n=Math.round(+q("[data-n]").value)||0;let hit=-1;cases.forEach((c,i)=>{if(hit<0&&c[2](n))hit=i;});
    q(".mcases").innerHTML=cases.map((c,i)=>`<div class="mc${i===hit?" on":i<hit?" no":""}"><code>| ${esc(c[0])}</code> <span class="muted">${i<hit?"ne correspond pas":i===hit?"premier cas qui correspond":"jamais essayé"}</span></div>`).join("");
    q(".w-note").innerHTML=`<div class="verdict ok">match ${n} vaut <b>${cases[hit][3](n)}</b>. Les cas sont essayés de haut en bas : on prend le premier qui correspond.${n===3?" Le cas « 3 » n'est jamais atteint : « i when i mod 2 = 1 » passe avant.":""}</div>`;}
  host.addEventListener("input",draw);draw();
}

/* ---------- chapitre 1 : expressions et types ---------- */
add(1,{id:"pf-types",type:"def",ref:"Cours, TD ex. 1",t:"Types de base et opérateurs",short:"Types et opérateurs",cc:"3 pts au partiel 2021",
 plain:`En OCaml, ${hl("chaque expression a un type")}, et les opérateurs ne mélangent pas les types : les entiers (int) utilisent + - * / mod, les réels (float) utilisent +. -. *. /. avec un point. Entraîne-toi ci-dessous : choisis le type, puis lis la valeur.`,
 fig:()=>h=>W.drill(h,DRILL,CHOICES),
 figBase:()=>h=>W.drill(h,DRILL.filter(d=>!/^(if|let)\b|List\.|::/.test(d.e)),["int","float","bool","string","erreur"]),
 figListes:()=>h=>W.drill(h,DRILL.filter(d=>/List\.|::/.test(d.e)),["int","bool","int list","string list","erreur"]),
 formal:`<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>Type</th><th>Valeurs</th><th>Opérations</th></tr></thead><tbody>
 <tr><td>int</td><td>3, -7, 0</td><td>+ - * / (division entière) mod</td></tr>
 <tr><td>float</td><td>3.0, 3., 2.5</td><td>+. -. *. /. sqrt</td></tr>
 <tr><td>bool</td><td>true, false</td><td>&& || not</td></tr>
 <tr><td>string</td><td>"bonjour"</td><td>^ (concaténation)</td></tr>
 <tr><td>comparaisons</td><td>= <> < > <= >=</td><td>entre deux valeurs du même type, résultat bool</td></tr></tbody></table></div><p>Conversions : float_of_int, int_of_float (tronque).</p>`,
 use:`<p>Partiel 2021, question 1 (3 points) : « indiquez les types et valeurs des expressions ». Lis chaque opérateur : il impose le type de ses deux côtés.</p>`,
 trap:`7.2 / 2 et 3 * 4. sont des erreurs de type. Et 7 / 2 vaut 3, pas 3.5.`,
 q:"Quel est le type et la valeur de (8/3) :: (8 mod 3) :: [] ? (partiel 2021)",a:"int list, et la valeur est [2; 2].",rel:["pf-if","pf-erreurs"]});

add(1,{id:"pf-if",type:"def",ref:"Cours, TD ex. 1 et 5",t:"if … then … else : une expression",short:"if then else",
 plain:`En OCaml, ${hl("if then else est une expression")} : elle a une valeur et un type. Les deux branches doivent donc avoir ${hl("le même type")}, et la condition doit être un bool.`,
 fig:()=>h=>W.drill(h,DRILL.filter(d=>/^if/.test(d.e)),CHOICES),
 formal:`${M(`if condition then expression1 else expression2
(* condition : bool ; expression1 et expression2 : même type *)`)}<p>Le type de l'expression est celui des branches. Sans else, la branche then doit être de type unit.</p>`,
 use:`<p>Pour trouver un type (TD ex. 5) : « if x then y else 3 » impose x : bool et y : int.</p>`,
 trap:`« if 3/2 < 2 then 4 < 5 else 4 + 5 » est une erreur : bool d'un côté, int de l'autre.`,
 q:"Quel est le type de l'expression if x then y else 3 ? Quels types doivent avoir x et y ?",a:"int. Les deux branches ont le même type, donc y est un int comme 3. La condition x est un bool.",rel:["pf-types","pf-let"]});

add(1,{id:"pf-let",type:"def",ref:"Cours, TD ex. 3",t:"let … in et let … and",
 plain:`${hl("let x = e1 in e2")} donne un nom local à e1, utilisable seulement dans e2. Avec ${hl("and")}, les définitions sont faites en même temps : l'une ne peut pas utiliser l'autre.`,
 fig:()=>h=>W.drill(h,DRILL.filter(d=>/^let/.test(d.e)).concat([{e:"let x = 5 in x * x",t:"int",v:"25"},{e:"let a = 2 and b = true in b && (a > 0)",t:"bool",v:"true"},{e:"let a = 3 and b = 5 in (a < b) && ((a > b) / 2)",t:"erreur",why:"(a > b) est un bool : on ne peut pas le diviser."}]),CHOICES),
 figIfLet:()=>h=>W.drill(h,DRILL.filter(d=>/^(if|let)\b/.test(d.e)).concat([{e:"let x = 5 in x * x",t:"int",v:"25"},{e:"let a = 2 and b = true in b && (a > 0)",t:"bool",v:"true"},{e:"let a = 5 and b = a + 1 in a + 2 * b",t:"erreur",why:"Avec and, b ne voit pas le a défini en même temps."},{e:"let a = 3 and b = 5 in (a < b) && ((a > b) / 2)",t:"erreur",why:"(a > b) est un bool : on ne peut pas le diviser."}]),["int","float","bool","erreur"]),
 formal:`${M(`let x = 5 in x * x                 (* 25 *)
let a = 2 and b = 5 in a + 2 * b   (* 12 *)
let a = 5 and b = a + 1 in …       (* erreur : a n'existe pas encore pour b *)
let a = 5 in let b = a + 1 in …    (* là, ça marche *)`)}`,
 use:`<p>Utile pour éviter de recalculer : « let m = maxListe (List.tl li) in if List.hd li > m then List.hd li else m ».</p>`,
 trap:`Dans « let a = 5 and b = a + 1 », le a de b n'est pas celui défini juste avant : erreur (ou l'ancien a s'il en existait un).`,
 q:"Que vaut let a = 5 and b = a + 1 in a + 2*b (sans a défini avant) ?",a:"Une erreur : dans un let … and, b ne voit pas le a défini en même temps.",rel:["pf-if"]});

/* ---------- chapitre 2 : fonctions ---------- */
add(2,{id:"pf-fonctions",type:"def",ref:"Cours, TD ex. 6, 7, 20",t:"Définir une fonction : n-uplet ou forme curryfiée",short:"Définir une fonction",
 plain:`Deux façons d'écrire une fonction à deux paramètres : avec ${hl("un couple")}, function (x, y) -> …, de type int * int -> int ; ou ${hl("curryfiée")}, fun x y -> …, de type int -> int -> int. La forme curryfiée est demandée à l'examen dès qu'il y a plusieurs arguments.`,
 fig:()=>h=>{h.innerHTML=`<div class="split"><div><p><b>Avec un couple</b></p>${M(`let g = function (x, y) -> x < y *. y
(* g : float * float -> bool *)
g (3.2, 4.4)`)}</div><div><p><b>Curryfiée</b></p>${M(`let gg = fun x y -> x < y *. y
(* gg : float -> float -> bool *)
gg 3.2 4.4
gg 3.2          (* float -> bool *)`)}</div></div>`;},
 formal:`<ul><li><code>let f = function x -> 2 * x + 1</code> ou <code>let f x = 2 * x + 1</code> : int -> int.</li><li>Couple : <code>function (x, y) -> …</code>, type <code>t1 * t2 -> t</code>, appel <code>f (a, b)</code>.</li><li>Curryfiée : <code>fun x y -> …</code> ou <code>let f x y = …</code>, type <code>t1 -> t2 -> t</code>, appel <code>f a b</code>.</li><li>Application partielle : <code>gg 3.2</code> est une fonction float -> bool.</li></ul>`,
 use:`<p>Le partiel 2021 demande de donner la signature de chaque fonction écrite. L'examen 2024 : « dès qu'une fonction prendra plusieurs arguments, vous écrirez la fonction sous sa forme curryfiée ».</p>`,
 trap:`f (a, b) appelle une fonction à un couple ; f a b une fonction curryfiée. Mélanger les deux est une erreur de type.`,
 q:"Quelle est la signature de let f = function (x, y) -> if y then x + 1 else 2 * x ?",a:"int * bool -> int (partiel 2021 et TD ex. 7).",rel:["pf-signature"]});

add(2,{id:"pf-signature",type:"meth",ref:"Partiel 2021, Q1.2",t:"Trouver la signature d'une fonction",short:"Trouver une signature",cc:"Tombé en 2021",
 plain:`On lit le corps de la fonction et on note ce que ${hl("chaque opérateur impose")} : x + 1 force x : int ; if y force y : bool ; List.hd y force y : liste. Ce qui n'est contraint par rien devient 'a (n'importe quel type).`,
 fig:()=>h=>{h.innerHTML=`<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>Fonction</th><th>Raisonnement</th><th>Signature</th></tr></thead><tbody>
 <tr><td><code>function (x, y) -> if y then x+1 else 2*x</code></td><td>if y → y : bool ; x+1 → x : int ; résultat int</td><td><code>int * bool -> int</code></td></tr>
 <tr><td><code>function (x, y) -> x + 2 * List.hd(y)</code></td><td>List.hd y est un int → y : int list</td><td><code>int * int list -> int</code></td></tr>
 <tr><td><code>fun x li -> x + List.hd li</code></td><td>x + … → x : int et List.hd li : int, donc li : int list ; curryfiée</td><td><code>int -> int list -> int</code></td></tr>
 <tr><td><code>function (x, y) -> if x > y then x > y else y > 2*x</code></td><td>2*x → x : int ; x > y → y : int ; résultat bool</td><td><code>int * int -> bool</code></td></tr></tbody></table></div>`;},
 formal:`<p>Signature = types des paramètres → type du résultat. Couple : <code>t1 * t2 -> t</code>. Curryfiée : <code>t1 -> t2 -> t</code>. Liste : <code>t list</code>.</p><p>Dans le cours, la signature s'écrit directement dans la définition : c'est la meilleure façon de ne pas l'oublier sur ta copie.</p>${M(`let rec longueur : int list -> int = function
  li -> if li = [] then 0 else 1 + longueur (List.tl li)

let rec prodDiv : int -> int -> int = fun n i -> ...`)}`,
 use:`<p>Dans chaque question du partiel 2021 (2 à 6), il fallait donner la signature de la fonction écrite : c'est une partie des points à chaque fois.</p>`,
 trap:`Une flèche par paramètre en forme curryfiée (int -> int -> int), une étoile entre les paramètres d'un couple (int * int -> int). Ne mélange pas les deux.`,
 q:"Signature de let h = function (x, y) -> x + 2 * List.hd(y) ?",a:"int * int list -> int : List.hd y est ajouté à un int, donc y est une int list.",rel:["pf-fonctions","pf-listes-rec"]});

/* ---------- chapitre 3 : récursivité ---------- */
add(3,{id:"pf-rec",type:"def",ref:"Cours, TD ex. 12 à 17",t:"Fonctions récursives : let rec",short:"Récursivité (let rec)",
 plain:`Une fonction récursive s'écrit avec ${hl("let rec")}. On écrit d'abord la récurrence sur papier : ${hl("cas de base")} (souvent n = 0) et ${hl("équation de récurrence")} (f(n) en fonction de f(n − 1)), puis on traduit. Déroule le calcul ci-dessous.`,
 fig:()=>h=>W.rewrite(h,{params:[{k:"n",label:"som",min:0,max:8,val:4}],gen:p=>{const n=p.n,L=[`som ${n}`];let acc=[];for(let k=n;k>0;k--){acc.push(k);L.push(acc.join(" + (")+" + som "+(k-1)+")".repeat(acc.length-1));}if(n>0){L.push(acc.join(" + (")+" + 0"+")".repeat(acc.length-1));}L.push(String(n*(n+1)/2));return L;}}),
 formal:`${M(`let rec som n = if n = 0 then 0 else n + som (n - 1)
(* som : int -> int *)

let rec f : int -> int = function       (* la forme du cours, signature comprise *)
  n -> if n = 0 then 5 else 2 * n + f (n - 1)       (* f n = n(n+1) + 5 *)

let rec carre n = if n = 0 then 0 else carre (n - 1) + n + n - 1
(* car (n-1)² = n² - 2n + 1 *)`)}`,
 use:`<p>Méthode des TD : « Cas de base quand n = 0, som(n) = … ; Récurrence quand n > 0, som(n) = … ». Écris ces deux lignes avant le code : c'est la moitié de la réponse.</p>`,
 trap:`Sans rec, la fonction ne peut pas s'appeler elle-même. Et écris f (n - 1) avec parenthèses : f n - 1 se lit (f n) - 1, qui boucle à l'infini.`,
 q:"Écris une fonction récursive som : int -> int qui calcule 0 + 1 + … + n.",a:"let rec som n = if n = 0 then 0 else n + som (n - 1)",rel:["pf-rec-ex","pf-erreurs"]});

add(3,{id:"pf-rec-ex",type:"meth",ref:"Partiel 2021 Q3-Q4, TD ex. 18, 21",t:"Récursivité sur les chiffres et les diviseurs",short:"Chiffres et diviseurs",cc:"7 pts au partiel 2021",
 plain:`Deux schémas reviennent : parcourir ${hl("les chiffres")} d'un entier (n mod 10 est le dernier chiffre, n / 10 enlève le dernier chiffre), et parcourir ${hl("les candidats diviseurs")} i de i jusqu'à 1 avec un paramètre en plus.`,
 fig:()=>h=>W.rewrite(h,{params:[{k:"i",label:"prodDiv 45",min:1,max:9,val:7}],gen:p=>{const n=45;const L=[`prodDiv 45 ${p.i}`];let i=p.i,pre=[];while(i>0){const d=45%i===0;pre.push(d?`${i} * `:"");L.push(pre.join("")+`prodDiv 45 ${i-1}`+(d?"":`   (${i} ne divise pas 45)`));i--;}L.push(pre.join("")+"1");let r=1;for(let k=1;k<=p.i;k++)if(45%k===0)r*=k;L.push(String(r));return L;}}),
 formal:`${M(`(* Partiel 2021, Q3 *)
let rec queDesUn n =
  if n < 10 then n = 1
  else (n mod 10 = 1) && queDesUn (n / 10)
(* queDesUn : int -> bool *)

(* Partiel 2021, Q4 : produit des diviseurs de n inférieurs ou égaux à i *)
let rec prodDiv n i =
  if i = 0 then 1
  else if n mod i = 0 then i * prodDiv n (i - 1)
  else prodDiv n (i - 1)
(* prodDiv : int -> int -> int *)

(* TD ex. 21 *)
let rec nbDiv n i = if i = 0 then 0
  else (if n mod i = 0 then 1 else 0) + nbDiv n (i - 1)
let estPremier n = nbDiv n n = 2`)}`,
 use:`<p>Partiel 2021 : queDesUn (3 points) et prodDiv (4 points). Le paramètre i descend jusqu'à 0 (cas de base) ; à chaque étape on teste si i divise n.</p>`,
 trap:`Pour un produit, le cas de base vaut 1 (pas 0). Pour un compte ou une somme, il vaut 0.`,
 q:"prodDiv n k est le produit des diviseurs de n qui sont inférieurs ou égaux à k (question du partiel 2021). Que vaut prodDiv 12 5 ?",a:"24 : les diviseurs de 12 inférieurs ou égaux à 5 sont 1, 2, 3, 4, et 1 × 2 × 3 × 4 = 24.",rel:["pf-rec"]});

/* ---------- chapitre 4 : listes (TD ex. 22 à 31), écrites comme dans le cours : if li = [] … List.hd … List.tl ---------- */
add(4,{id:"pf-listes",type:"def",ref:"Cours p. 50-52, TD ex. 22 et 23",t:"Les listes : [], ::, List.hd, List.tl",short:"Les listes",
 plain:`Une liste OCaml s'écrit ${hl("[2; 3; 2; 4]")} avec des points-virgules. Tous ses éléments ont le même type. ${hl("x :: li")} ajoute x devant, ${hl("List.hd li")} donne le premier élément (la tête), ${hl("List.tl li")} la liste sans le premier (la queue). Essaie les trois opérations.`,
 fig:()=>h=>W.listlab(h,{ml:true,start:[2,3,2,4]}),
 formal:`<ul><li>[] : liste vide. [2; 3] : int list. ["un"; "deux"] : string list.</li><li><code>x :: li</code> : ajout en tête (x du même type que les éléments).</li><li><code>List.hd li</code> : premier élément ; <code>List.tl li</code> : la liste sans le premier. Sur [] : erreur à l'exécution (exception).</li><li><code>List.tl [7] = []</code> vaut true : c'est le test « la liste n'a qu'un élément ».</li></ul>${M(`(* exemples du cours *)
let deuxieme : int list -> int = function
  li -> List.hd (List.tl li)
let oterDeuxieme : int list -> int list = function
  li -> List.hd li :: List.tl (List.tl li)

(* TD ex. 23 : inverser les deux premiers éléments *)
let inverserElem : int list -> int list = function
  li -> List.hd (List.tl li) :: List.hd li :: List.tl (List.tl li)
(* inverserElem [1; 2; 3] = [2; 1; 3] *)`)}`,
 use:`<p>TD ex. 22 et partiel Q1 : évaluer des expressions avec List.hd, List.tl et ::. Écris les étapes intermédiaires : List.tl (List.tl [2; 3; 2; 4]) = List.tl [3; 2; 4] = [2; 4].</p>`,
 trap:`[2, 3] (avec une virgule) n'est pas [2; 3] : c'est une liste à un seul élément, le couple (2, 3). Et 8 :: 3 est une erreur : à droite de ::, il faut une liste (8 :: [3]).`,
 q:"Que vaut List.hd (List.tl (List.tl [2; 3; 2; 4])) ?",a:"2 : List.tl deux fois donne [2; 4], dont la tête est 2.",rel:["pf-listes-rec","p/recettes"]});

const RW={
 som:{lab:"somElem [6; 9; 5]",L:["somElem [6; 9; 5]",["6 + somElem [9; 5]","la liste n'est pas vide : tête + appel sur la queue"],"6 + (9 + somElem [5])","6 + (9 + (5 + somElem []))",["6 + (9 + (5 + 0))","cas de base : somElem [] = 0"],"20"]},
 lon:{lab:"longueur [4; 3; 8]",L:["longueur [4; 3; 8]","1 + longueur [3; 8]","1 + (1 + longueur [8])","1 + (1 + (1 + longueur []))",["1 + (1 + (1 + 0))","cas de base"],"3"]},
 aj1:{lab:"ajout1 [3; 1; 8]",L:["ajout1 [3; 1; 8]",["(3 + 1) :: ajout1 [1; 8]","on construit la liste avec ::"],"4 :: (2 :: ajout1 [8])","4 :: (2 :: (9 :: ajout1 []))",["4 :: (2 :: (9 :: []))","cas de base : la liste vide"],"[4; 2; 9]"]},
 pref:{lab:"prefLong [3; 2; 4] 2",L:["prefLong [3; 2; 4] 2","3 :: prefLong [2; 4] 1","3 :: (2 :: prefLong [4] 0)",["3 :: (2 :: [])","n = 0 : cas de base"],"[3; 2]"]}};
add(4,{id:"pf-listes-rec",type:"meth",ref:"Cours p. 53-57, partiel 2021 Q5-Q6",t:"Le schéma récursif sur les listes",short:"Le schéma récursif",cc:"7 pts au partiel 2021",
 plain:`Toutes les fonctions sur les listes suivent le même schéma : ${hl("si li = [], la valeur de base")} ; ${hl("sinon, on combine List.hd li avec l'appel sur List.tl li")}. La liste raccourcit à chaque appel, donc on finit toujours par arriver à []. Choisis un exemple et déroule-le.`,
 fig:()=>h=>{h.innerHTML=`<div class="w-ctrl"><select data-r>${Object.entries(RW).map(([k,v])=>`<option value="${k}">${v.lab}</option>`).join("")}</select></div><div class="rwh"></div>`;const go=()=>W.rewrite(h.querySelector(".rwh"),{gen:()=>RW[h.querySelector("[data-r]").value].L});h.addEventListener("change",e=>{if(e.target.matches("[data-r]"))go();});go();},
 formal:`${M(`(* le schéma du cours *)
let rec g : int list -> ... = function
  li -> if li = [] then (valeur pour la liste vide)
        else ... List.hd li ... g (List.tl li) ...

let rec longueur : int list -> int = function
  li -> if li = [] then 0
        else 1 + longueur (List.tl li)

let rec somElem : int list -> int = function       (* partiel 2021, Q5 *)
  li -> if li = [] then 0
        else List.hd li + somElem (List.tl li)

let rec ajout1 : int list -> int list = function
  li -> if li = [] then []
        else (List.hd li + 1) :: ajout1 (List.tl li)

let rec prefLong : int list -> int -> int list = fun li n ->   (* partiel 2021, Q6 *)
  if li = [] || n = 0 then []
  else List.hd li :: prefLong (List.tl li) (n - 1)`)}`,
 gloss:["li = [] : le test « la liste est vide »","List.hd li : la tête","List.tl li : la queue","g (List.tl li) : l'appel récursif, toujours entre parenthèses"],
 use:`<p>Au partiel 2021, somElem valait 3 points et prefLong 4. Écris la signature en premier (let rec f : int list -> int = …), puis le cas de base, puis le cas général. Vérifie sur l'exemple de l'énoncé en déroulant comme ci-dessus.</p>`,
 trap:`somElem List.tl li est faux : OCaml lit (somElem List.tl) li. Écris somElem (List.tl li). Et n'appelle jamais List.hd sur une liste qui peut être vide : le test li = [] passe avant.`,
 q:"Écris une fonction récursive somElem : int list -> int qui calcule la somme des éléments d'une liste, avec List.hd et List.tl (sans match).",a:"let rec somElem : int list -> int = function li -> if li = [] then 0 else List.hd li + somElem (List.tl li)",rel:["pf-listes-construire","pf-listes-tests","p/recettes"]});

const RW2={
 lip:{lab:"liPairs [5; 8; 1; 2]",L:["liPairs [5; 8; 1; 2]",["liPairs [8; 1; 2]","5 est impair : on ne le garde pas"],["8 :: liPairs [1; 2]","8 est pair : on le garde devant"],["8 :: liPairs [2]","1 est impair"],"8 :: (2 :: liPairs [])",["8 :: (2 :: [])","cas de base"],"[8; 2]"]},
 otp:{lab:"oterPairs [5; 8; 1; 2]",L:["oterPairs [5; 8; 1; 2]",["5 :: oterPairs [8; 1; 2]","5 impair : on le garde"],["5 :: oterPairs [1; 2]","8 pair : on l'enlève"],"5 :: (1 :: oterPairs [2])",["5 :: (1 :: oterPairs [])","2 pair : on l'enlève"],"5 :: (1 :: [])","[5; 1]"]},
 lent:{lab:"listeEntiers 3",L:["listeEntiers 3","3 :: listeEntiers 2","3 :: (2 :: listeEntiers 1)","3 :: (2 :: (1 :: listeEntiers 0))",["3 :: (2 :: (1 :: [0]))","cas de base : listeEntiers 0 = [0]"],"[3; 2; 1; 0]"]},
 ldiv:{lab:"liDivInf 20 4",L:["liDivInf 20 4",["4 :: liDivInf 20 3","4 divise 20"],["4 :: liDivInf 20 2","3 ne divise pas 20"],"4 :: (2 :: liDivInf 20 1)","4 :: (2 :: (1 :: liDivInf 20 0))",["4 :: (2 :: (1 :: []))","i = 0 : cas de base"],"[4; 2; 1]"]},
 ajf:{lab:"ajouFin 4 [5; 4; 2]",L:["ajouFin 4 [5; 4; 2]","5 :: ajouFin 4 [4; 2]","5 :: (4 :: ajouFin 4 [2])","5 :: (4 :: (2 :: ajouFin 4 []))",["5 :: (4 :: (2 :: [4]))","cas de base : ajouFin x [] = [x]"],"[5; 4; 2; 4]"]},
 inv:{lab:"inverseLi [1; 4; 2]",L:["inverseLi [1; 4; 2]","ajouFin 1 (inverseLi [4; 2])","ajouFin 1 (ajouFin 4 (inverseLi [2]))","ajouFin 1 (ajouFin 4 (ajouFin 2 (inverseLi [])))",["ajouFin 1 (ajouFin 4 (ajouFin 2 []))","cas de base"],"ajouFin 1 (ajouFin 4 [2])","ajouFin 1 [2; 4]","[2; 4; 1]"]}};
add(4,{id:"pf-listes-construire",type:"code",ref:"TD ex. 24, 27, 28, 29, 30",t:"Fabriquer une liste : garder, enlever, ajouter",short:"Fabriquer une liste",
 plain:`Quand le résultat est une liste, le cas de base renvoie ${hl("[]")} (ou une petite liste), et le cas général ${hl("garde l'élément avec ::")} ou ${hl("le saute")} en rappelant simplement la fonction. Déroule un exemple : regarde quand un élément passe devant avec ::.`,
 fig:()=>h=>{h.innerHTML=`<div class="w-ctrl"><select data-r>${Object.entries(RW2).map(([k,v])=>`<option value="${k}">${v.lab}</option>`).join("")}</select></div><div class="rwh"></div>`;const go=()=>W.rewrite(h.querySelector(".rwh"),{gen:()=>RW2[h.querySelector("[data-r]").value].L});h.addEventListener("change",e=>{if(e.target.matches("[data-r]"))go();});go();},
 formal:`${M(`(* TD ex. 24 : listeEntiers 3 = [3; 2; 1; 0] *)
let rec listeEntiers : int -> int list = function
  n -> if n = 0 then [0]
       else n :: listeEntiers (n - 1)

(* TD ex. 27 : garder ou enlever les nombres pairs *)
let rec liPairs : int list -> int list = function
  li -> if li = [] then []
        else if List.hd li mod 2 = 0 then List.hd li :: liPairs (List.tl li)
        else liPairs (List.tl li)

let rec oterPairs : int list -> int list = function
  li -> if li = [] then []
        else if List.hd li mod 2 = 0 then oterPairs (List.tl li)
        else List.hd li :: oterPairs (List.tl li)

(* TD ex. 28 : diviseurs de n inférieurs ou égaux à i *)
let rec liDivInf : int -> int -> int list = fun n i ->
  if i = 0 then []
  else if n mod i = 0 then i :: liDivInf n (i - 1)
  else liDivInf n (i - 1)
let liDiv : int -> int list = function n -> liDivInf n n

(* TD ex. 29 et 30 *)
let rec ajouFin : int -> int list -> int list = fun x li ->
  if li = [] then [x]
  else List.hd li :: ajouFin x (List.tl li)

let rec inverseLi : int list -> int list = function
  li -> if li = [] then []
        else ajouFin (List.hd li) (inverseLi (List.tl li))`)}`,
 use:`<p>Garder : <code>x :: f (reste)</code>. Enlever : <code>f (reste)</code>. Ajouter à la fin : passe par ajouFin, car :: ajoute seulement devant. liDivInf a la même forme que prodDiv du partiel 2021, mais construit une liste au lieu d'un produit.</p>`,
 trap:`Ne confonds pas x :: li (un élément devant une liste) et li @ [x] (deux listes collées). Et le cas de base d'une liste résultat est [], pas 0.`,
 q:"Écris une fonction récursive liPairs : int list -> int list qui renvoie la liste des éléments pairs, dans le même ordre, avec List.hd, List.tl et :: .",a:"let rec liPairs : int list -> int list = function li -> if li = [] then [] else if List.hd li mod 2 = 0 then List.hd li :: liPairs (List.tl li) else liPairs (List.tl li)",rel:["pf-listes-rec","pf-listes-tests"]});

const RW3={
 tp:{lab:"tousPairs [2; 5; 2]",L:["tousPairs [2; 5; 2]","2 mod 2 = 0 && tousPairs [5; 2]",["true && tousPairs [5; 2]","&& : il faut aussi que la suite soit vraie"],"5 mod 2 = 0 && tousPairs [2]",["false && …","&& s'arrête dès qu'un côté est faux"],"false"]},
 ep:{lab:"exiPairs [3; 2; 5]",L:["exiPairs [3; 2; 5]","3 mod 2 = 0 || exiPairs [2; 5]",["false || exiPairs [2; 5]","|| : on regarde la suite"],"2 mod 2 = 0 || exiPairs [5]",["true || …","|| s'arrête dès qu'un côté est vrai"],"true"]},
 mx:{lab:"maxListe [3; 7; 2]",L:["maxListe [3; 7; 2]","max 3 (maxListe [7; 2])",["max 3 (max 7 (maxListe [2]))","List.tl [2] = [] : cas de base, la liste a un seul élément"],"max 3 (max 7 2)","max 3 7","7"]},
 der:{lab:"derListe [3; 5; 1]",L:["derListe [3; 5; 1]","derListe [5; 1]","derListe [1]",["1","List.tl [1] = [] : on renvoie la tête"]]},
 pre:{lab:"prefixe [3; 2] [3; 2; 4]",L:["prefixe [3; 2] [3; 2; 4]","3 = 3 && prefixe [2] [2; 4]","prefixe [2] [2; 4]","2 = 2 && prefixe [] [4]","prefixe [] [4]",["true","[] est préfixe de toute liste"]]}};
add(4,{id:"pf-listes-tests",type:"code",ref:"TD ex. 25, 26, 27, 31",t:"Tester une liste : tous, il existe, max, dernier",short:"Tester une liste",
 plain:`Pour un test, le résultat est un bool. ${hl("« Tous »")} : base true, et on combine avec &&. ${hl("« Il existe »")} : base false, et on combine avec ||. Pour une liste ${hl("non vide")} (max, dernier), le cas de base est la liste à un seul élément : ${hl("List.tl li = []")}.`,
 fig:()=>h=>{h.innerHTML=`<div class="w-ctrl"><select data-r>${Object.entries(RW3).map(([k,v])=>`<option value="${k}">${v.lab}</option>`).join("")}</select></div><div class="rwh"></div>`;const go=()=>W.rewrite(h.querySelector(".rwh"),{gen:()=>RW3[h.querySelector("[data-r]").value].L});h.addEventListener("change",e=>{if(e.target.matches("[data-r]"))go();});go();},
 formal:`${M(`(* TD ex. 27 *)
let rec tousPairs : int list -> bool = function
  li -> if li = [] then true
        else List.hd li mod 2 = 0 && tousPairs (List.tl li)

let rec exiPairs : int list -> bool = function
  li -> if li = [] then false
        else List.hd li mod 2 = 0 || exiPairs (List.tl li)

(* TD ex. 25 et 26 : listes non vides *)
let rec derListe : int list -> int = function
  li -> if List.tl li = [] then List.hd li
        else derListe (List.tl li)

let rec maxListe : int list -> int = function
  li -> if List.tl li = [] then List.hd li
        else max (List.hd li) (maxListe (List.tl li))

(* TD ex. 31 : deux listes *)
let rec prefixe : int list -> int list -> bool = fun l1 l2 ->
  if l1 = [] then true
  else if l2 = [] then false
  else List.hd l1 = List.hd l2 && prefixe (List.tl l1) (List.tl l2)

let rec suffixe : int list -> int list -> bool = fun l1 l2 ->
  l1 = l2 || (l2 <> [] && suffixe l1 (List.tl l2))

let rec facteur : int list -> int list -> bool = fun l1 l2 ->
  prefixe l1 l2 || (l2 <> [] && facteur l1 (List.tl l2))`)}`,
 use:`<p>« Tous » : tousPairs [] vaut true (aucun contre-exemple). « Il existe » : exiPairs [] vaut false. Pour l'exercice 31, réutilise prefixe : l1 est facteur de l2 s'il en est préfixe, ou facteur de la queue de l2.</p>`,
 trap:`maxListe et derListe n'ont pas de cas li = [] : la liste est supposée non vide. Si tu testes li = [] à la place de List.tl li = [], tu appelles List.hd sur la liste vide.`,
 q:"Une fonction récursive exiPairs teste si une liste contient au moins un élément pair. Que renvoie-t-elle pour la liste vide ? Comment combine-t-elle le test du premier élément avec l'appel récursif ?",a:"false pour la liste vide : elle ne contient aucun élément pair. Ensuite : List.hd li mod 2 = 0 || exiPairs (List.tl li).",rel:["pf-listes-rec","pf-listes-construire"]});

/* ---------- chapitre 5 : à relire avant le contrôle ---------- */
add(5,{id:"pf-erreurs",type:"meth",ref:"Synthèse",t:"Les erreurs classiques à éviter",short:"Erreurs classiques",
 plain:`La plupart des points perdus viennent de ${hl("quelques erreurs de type")} toujours les mêmes. Relis cette liste avant le contrôle : sur papier, personne ne te les signale.`,
 fig:()=>h=>{h.innerHTML=`<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>Faux</th><th>Juste</th><th>Pourquoi</th></tr></thead><tbody>${[["3.5 + 1","3.5 +. 1.","+ est pour les int, +. pour les float"],["7.2 / 2","7.2 /. 2.","pas de mélange int et float"],["let f n = … f (n-1)","let rec f n = …","sans rec, f ne se voit pas elle-même"],["f n - 1","f (n - 1)","l'application passe avant le -"],["somElem List.tl li","somElem (List.tl li)","sans parenthèses, List.tl devient un argument"],["[2, 3]","[2; 3]","la virgule fait un couple"],["x @ li","x :: li","@ colle deux listes, :: ajoute un élément"],["8 :: 3","8 :: [3]","à droite de ::, il faut une liste"],["if c then 1","if c then 1 else 0","un if sans else doit être de type unit"],["a = b = c","a = b && b = c","(a = b) = c compare un bool à un int"],["List.hd li sans test","if li = [] then … else … List.hd li …","List.hd [] provoque une erreur"]].map(r=>`<tr><td><code>${esc(r[0])}</code></td><td><code>${esc(r[1])}</code></td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>`;},
 formal:`<p>Avant de rendre : vérifie le type de chaque branche, la présence de rec, les parenthèses autour des arguments, et donne la signature de chaque fonction.</p>`,
 use:`<p>Au partiel, chaque fonction doit être accompagnée de sa signature : c'est une vérification gratuite de tes types.</p>`,
 trap:`OCaml ne convertit jamais tout seul entre int et float.`,
 q:"Pourquoi f n - 1 ne calcule-t-il pas f (n − 1) ?",a:"L'application de fonction est prioritaire : f n - 1 se lit (f n) - 1. Dans une fonction récursive, cela boucle à l'infini.",rel:["pf-types","pf-rec","p/recettes"]});

/* ---------- chapitre 6 : pas sûr que ça tombe ---------- */
add(7,{id:"pf-match",ex:"ct",type:"def",out:"Pas au CC du 13/11 : le prof l'a écrit le 5/11, le contrôle porte sur tout jusqu'aux listes incluses, « sans le filtrage ». Garde cette fiche pour l'examen de janvier.",ref:"Cours p. 58, TD ex. 32 à 34",t:"Le filtrage : match … with",short:"Le filtrage (match)",
 plain:`match compare une valeur à ${hl("des motifs, de haut en bas")}, et prend le ${hl("premier qui correspond")}. Sur les listes, les deux motifs de base sont [] et x :: r. when ajoute une condition, _ attrape tout.`,
 fig:()=>matchLab,
 formal:`${M(`match e with
| motif1 -> résultat1
| motif2 when condition -> résultat2
| _ -> résultat_par_défaut

(* exiPairs avec match : même fonction que la version avec if *)
let rec exiPairs li = match li with
  | [] -> false
  | x :: r -> x mod 2 = 0 || exiPairs r`)}<ul><li>Tous les résultats ont le même type.</li><li>x :: r donne directement un nom à la tête (x) et à la queue (r) : x remplace List.hd li, r remplace List.tl li.</li><li>OCaml prévient si un cas manque ou ne sert jamais.</li></ul>`,
 use:`<p>TD ex. 32 : évaluer un match pour n = 0, 6, 3. Teste chaque cas dans l'ordre, sans sauter.</p>`,
 trap:`L'ordre des cas compte : un cas placé après « _ » ou après un cas plus général n'est jamais atteint (le « | 3 -> 0 » de l'exercice 32).`,
 q:"On calcule : match n with | 1 -> 1 | i when i &lt; 0 -> 0 | i when i mod 2 = 0 -> n / 2 | i when i mod 2 = 1 -> i + 1 | 3 -> 0 | _ -> 2. Que vaut le résultat pour n = 6 ?",a:"3 : 6 n'est pas 1, n'est pas négatif, et il est pair, donc n / 2 = 3.",rel:["pf-listes-rec"]});

add(6,{id:"pf-lili",type:"meth",ref:"TD ex. 35 et 36",t:"nbOcc et listes de listes",short:"nbOcc, listes de listes",
 plain:`Une liste peut contenir des listes : [[1; 2]; [3; 1; 0]; []; [8]] est une ${hl("int list list")}. On la parcourt comme une liste ordinaire : la tête est une liste, à laquelle on applique une autre fonction.`,
 fig:()=>h=>W.drill(h,[{e:"List.hd [[1;2]; [3;1;0]; []; [8]]",t:"int list",v:"[1; 2]"},{e:"[3] :: List.tl [[1;2]; [3;1;0]; []; [8]]",t:"int list list",v:"[[3]; [3; 1; 0]; []; [8]]"},{e:"3 :: [[1;2]; [8]]",t:"erreur",why:"3 est un int, les éléments sont des int list."},{e:"List.tl [[1;2]; [8]]",t:"int list list",v:"[[8]]"}],["int","int list","int list list","erreur"]),
 formal:`${M(`(* TD ex. 35 : nbOcc 3 [3; 8; 9; 3; 0] = 2 *)
let rec nbOcc : int -> int list -> int = fun x li ->
  if li = [] then 0
  else (if List.hd li = x then 1 else 0) + nbOcc x (List.tl li)

(* TD ex. 36 *)
let rec nbOccLiLi : int -> int list list -> int = fun n lili ->
  if lili = [] then 0
  else nbOcc n (List.hd lili) + nbOccLiLi n (List.tl lili)

let rec liSuff : int list -> int list list = function
  li -> if li = [] then [[]]
        else li :: liSuff (List.tl li)
(* liSuff [1; 2] = [[1; 2]; [2]; []] *)`)}`,
 use:`<p>Réutilise une fonction déjà écrite (nbOcc) sur chaque sous-liste : c'est ce que demande l'exercice 36.</p>`,
 trap:`3 :: li est une erreur si li est une int list list ; il faut [3] :: li.`,
 q:"Quel est le type de [[1; 2]; []; [8]] ?",a:"int list list.",rel:["pf-listes-rec"]});

/* ---------- pas au contrôle ---------- */
add(8,{id:"pf-poly",ex:"ct",type:"def",out:"Le polymorphisme est au programme de l'examen de janvier. Au CC, le site le disait hors programme, à tort : le CC d'octobre 2025 avait déjà des types 'a.",ref:"Cours, TD ex. 37 et suivants",t:"Le polymorphisme : le type 'a",short:"Polymorphisme ('a)",
 plain:`Quand une fonction ne regarde pas vraiment le type des éléments, OCaml lui donne un type ${hl("'a")} (« alpha »), qui veut dire « n'importe quel type, mais le même partout ». Ainsi derListe marche sur des listes d'entiers, de chaînes, etc.`,
 fig:()=>h=>{h.innerHTML=M(`let rec derListe li = if List.tl li = [] then List.hd li else derListe (List.tl li)
(* derListe : 'a list -> 'a *)
derListe [3; 5; 1]        (* 1 *)
derListe ["a"; "b"]       (* "b" *)
max                        (* 'a -> 'a -> 'a *)
List.hd                    (* 'a list -> 'a *)`);},
 formal:`<p>'a, 'b… sont des variables de type. Dans 'a -> 'a list -> bool, les deux 'a sont le même type.</p>`,
 use:`<p>TD : « modifiez la définition pour qu'elle s'applique à tout type de liste ». Il suffit souvent d'enlever l'annotation int list.</p>`,
 trap:`Si tu utilises + ou mod sur les éléments, le type redevient int : ce n'est plus polymorphe.`,
 q:"Quel est le type de List.hd ?",a:"'a list -> 'a.",rel:["pf-signature"]});

/* ---------- TD ---------- */
const td=[
 {id:"1",s:3,t:"Types et valeurs d'expressions",en:`<p>Vérifiez si les expressions suivantes sont correctes et si c'est le cas donnez leur type et leur valeur :</p>${M(`(3 * (7 - 5))
7.1 +. 2.2
7.2 / 2
7. /. 2.
7 / 2
3 * 4
3. *. 4.
3 * 4.
7. mod 2.
7 mod 2
int_of_float(10.0 /. 2.5)
int_of_float(10.0) / int_of_float(2.5)
(true || false)
true && false
not (true && false)
not (true) && not(false)
(1>2) || (1<2)
(12.0 +. 30. = 42.) && (3 + 4 = 4 + 4)
true = false
"bon" ^ "jour"
not("true")
true = "true"
if 1<2 then 3+1 else 5/2
if 1 < 3/2 then if 2 < 3/2 then 1 else 2 else 3
if 3/2 < 2 then 4.1
if 3/2<2 then 4<5 else 4+5`)}`,link:"pf-types",idea:"Regarde ce que chaque opérateur attend : + - * / mod veulent des int ; +. -. *. /. veulent des float ; not, &amp;&amp; et || veulent des bool ; = compare deux valeurs du même type.",sol:`<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>Expression</th><th>Type</th><th>Valeur</th></tr></thead><tbody><tr><td>(3 * (7 - 5))</td><td>int</td><td>6</td></tr><tr><td>7.1 +. 2.2</td><td>float</td><td>9.3</td></tr><tr><td>7.2 / 2</td><td>erreur</td><td>/ veut deux int. Avec des float : 7.2 /. 2.</td></tr><tr><td>7. /. 2.</td><td>float</td><td>3.5</td></tr><tr><td>7 / 2</td><td>int</td><td>3 : division entière</td></tr><tr><td>3 * 4</td><td>int</td><td>12</td></tr><tr><td>3. *. 4.</td><td>float</td><td>12.</td></tr><tr><td>3 * 4.</td><td>erreur</td><td>* veut deux int, et 4. est un float</td></tr><tr><td>7. mod 2.</td><td>erreur</td><td>mod n'existe que pour les int</td></tr><tr><td>7 mod 2</td><td>int</td><td>1</td></tr><tr><td>int_of_float(10.0 /. 2.5)</td><td>int</td><td>4</td></tr><tr><td>int_of_float(10.0) / int_of_float(2.5)</td><td>int</td><td>5 : int_of_float(2.5) vaut 2, et 10 / 2 = 5</td></tr><tr><td>(true || false)</td><td>bool</td><td>true</td></tr><tr><td>true &amp;&amp; false</td><td>bool</td><td>false</td></tr><tr><td>not (true &amp;&amp; false)</td><td>bool</td><td>true</td></tr><tr><td>not (true) &amp;&amp; not(false)</td><td>bool</td><td>false : c'est false &amp;&amp; true</td></tr><tr><td>(1&gt;2) || (1&lt;2)</td><td>bool</td><td>true</td></tr><tr><td>(12.0 +. 30. = 42.) &amp;&amp; (3 + 4 = 4 + 4)</td><td>bool</td><td>false : c'est true &amp;&amp; false</td></tr><tr><td>true = false</td><td>bool</td><td>false</td></tr><tr><td>"bon" ^ "jour"</td><td>string</td><td>"bonjour"</td></tr><tr><td>not("true")</td><td>erreur</td><td>not veut un bool, pas une string</td></tr><tr><td>true = "true"</td><td>erreur</td><td>= compare deux valeurs du même type</td></tr><tr><td>if 1&lt;2 then 3+1 else 5/2</td><td>int</td><td>4</td></tr><tr><td>if 1 &lt; 3/2 then if 2 &lt; 3/2 then 1 else 2 else 3</td><td>int</td><td>3 : 3/2 vaut 1, et 1 &lt; 1 est faux</td></tr><tr><td>if 3/2 &lt; 2 then 4.1</td><td>erreur</td><td>sans else, le then doit être de type unit ; 4.1 est un float</td></tr><tr><td>if 3/2&lt;2 then 4&lt;5 else 4+5</td><td>erreur</td><td>les deux branches n'ont pas le même type : bool et int</td></tr></tbody></table></div><p>Les valeurs ont été vérifiées dans OCaml. Pour t'entraîner à l'écran : la page « Entraînement : types et valeurs ».</p>`},
 {id:"2",s:3,note:"comme la question 1 du partiel",t:"Bien typée ou non ? Avec f : int -> bool et g : int * bool -> int",en:"Soient f : int -> bool et g : int * bool -> int. Dire si chaque expression est bien typée et, si oui, donner son type : 2+f(3) ; f(3)||f(4) ; g(2,f(2)) ; f(g(2,f(2))) ; f(2,g(3)) ; g(2,f(2))+f(2) ; if f(2) then g(1,true) else 3/4 ; if f(2) then f(2) else g(2,f(2)) ; if g(1,true)/2 &gt; 5 then f(2) else 5/3&lt;2.",link:"pf-signature",idea:"Remplace chaque appel par le type de son résultat : f(…) est un bool, g(…, …) est un int. Puis regarde ce que chaque opérateur attend.",
  sol:`<ol><li>2+f(3) : <b>erreur</b>. f(3) est un bool, et + veut deux int.</li><li>f(3)||f(4) : <b>bool</b>.</li><li>g(2,f(2)) : <b>int</b>. g reçoit bien un couple (int, bool).</li><li>f(g(2,f(2))) : <b>bool</b>. g(…) est un int, que f accepte.</li><li>f(2,g(3)) : <b>erreur</b>. g attend un couple, pas un seul int ; et f attend un int, pas un couple.</li><li>g(2,f(2))+f(2) : <b>erreur</b>. On additionne un int et un bool.</li><li>if f(2) then g(1,true) else 3/4 : <b>int</b>. Les deux branches sont des int.</li><li>if f(2) then f(2) else g(2,f(2)) : <b>erreur</b>. Une branche est un bool, l'autre un int.</li><li>if g(1,true)/2 &gt; 5 then f(2) else 5/3&lt;2 : <b>bool</b>. La condition compare deux int ; les deux branches sont des bool.</li></ol><p>Vérifié dans OCaml, avec deux fonctions f et g de ces types.</p>`},
 {id:"3",s:2,t:"let … in et let … and",en:`<p>Calculez les types et valeurs des expressions :</p>${M(`let x=5 in x*x
let a=2 and b=true in b && (a>0)
let a=2 and b=5 in a+2*b
let a=5 and b=a+1 in a+2*b
let a=3 and b=5 in (a<b) && ((a>b)/2)
let a=1 and b=1 and c=2 in a=b=c`)}`,link:"pf-let",
  sol:`<ol><li>int, 25</li><li>bool, true</li><li>int, 12</li><li>erreur : a n'est pas encore défini pour b (ou l'ancien a s'il existe)</li><li>erreur : (a&gt;b) est un bool, on ne peut pas le diviser par 2</li><li>erreur : (a=b)=c compare true à 2</li></ol>`},
 {id:"4",s:2,t:"Une seule racine, trois multiplications",en:"1. Écrire en OCaml l'expression √2,5 / (√2,5 + 1) en n'utilisant qu'une fois la fonction sqrt (racine carrée). 2. Écrire x² + x⁴ + x⁵ en n'utilisant que 3 multiplications ; x est de type entier.",link:"pf-let",idea:"Donne un nom au résultat que tu veux réutiliser, avec let … in.",
  sol:`${M(`let r = sqrt 2.5 in r /. (r +. 1.)

let x2 = x * x in
let x4 = x2 * x2 in
x2 + x4 + x4 * x`)}<p>sqrt est une fonction float -> float : on écrit 2.5, et les opérateurs prennent un point. La première expression vaut environ 0,6126. Dans la seconde, les trois multiplications sont x * x, x2 * x2 et x4 * x.</p>`},
 {id:"5",s:3,note:"comme la question 1 du partiel",t:"Quel type pour x et y ? Quelle signature pour f et g ?",en:"1. De quel type doivent être x et y pour que chaque expression soit bien typée : x+1 ; x||y ; (x+1)||y ; x=y ; (x=y)||(x=y+1) ; if x then y else 3 ; not(x)||((x mod 2)=0). 2. Quelle doit être la signature de f et de g : f(1)+1 ; g(1,true)&amp;&amp;f(1) ; f(f(1)) ; f(true)+.g(2) ; g(1+f(3)) ; f(x) || (f(x)=0).",link:"pf-signature",idea:"Chaque opérateur impose le type de ce qu'il reçoit : + veut des int, || veut des bool, +. veut des float.",
  sol:`<p><b>1.</b></p><ol><li>x+1 : x est un int.</li><li>x||y : x et y sont des bool.</li><li>(x+1)||y : <b>impossible</b>. x+1 est un int, et || veut un bool.</li><li>x=y : x et y du même type, n'importe lequel.</li><li>(x=y)||(x=y+1) : x et y sont des int, à cause de y+1.</li><li>if x then y else 3 : x est un bool, y un int (les deux branches ont le même type).</li><li>not(x)||((x mod 2)=0) : <b>impossible</b>. x devrait être à la fois un bool (not) et un int (mod).</li></ol><p><b>2.</b></p><ol><li>f(1)+1 : f : int -> int.</li><li>g(1,true)&amp;&amp;f(1) : g : int * bool -> bool et f : int -> bool.</li><li>f(f(1)) : f : int -> int (son résultat lui est redonné).</li><li>f(true)+.g(2) : f : bool -> float et g : int -> float.</li><li>g(1+f(3)) : f : int -> int ; g prend un int, et son résultat peut être de n'importe quel type.</li><li>f(x) || (f(x)=0) : <b>impossible</b>. f(x) devrait être à la fois un bool et un int.</li></ol><p>Vérifié dans OCaml.</p>`},
 {id:"6",s:3,note:"comme la question 2 du partiel",t:"Définir f, g et cube",en:"Écrire les définitions OCaml de : f : ℤ → ℤ, x ↦ 2x + 1 ; g : ℝ × ℝ → bool, (x, y) ↦ x &lt; y/2 ; cube : ℝ → ℝ, x ↦ x³.",link:"pf-signature",idea:"ℤ se traduit par int, ℝ par float, et ℝ × ℝ par float * float.",
  sol:`${M(`let f : int -> int = function
  x -> 2 * x + 1

let g : float * float -> bool = function
  (x, y) -> x < y /. 2.

let cube : float -> float = function
  x -> x *. x *. x`)}<p>Sur les float, tous les opérateurs prennent un point, et 2 s'écrit 2. ; la comparaison &lt;, elle, marche sur tous les types.</p>`},
 {id:"7",s:2,t:"Signatures de f1 et f2",en:`<p>Quelle est la signature des fonctions :</p>${M(`let f1 = function (x, y) ->
  if y then x+1 else 2*x

let f2 = function (x, y) ->
  if x > y then x > y else y > 2*x`)}`,link:"pf-signature",idea:"Note ce que chaque opérateur impose au type de x et de y, puis regarde le type des deux branches du if.",sol:`<p><b>f1 : int * bool -> int.</b> « if y » impose y : bool ; x+1 impose x : int ; les deux branches sont des int.</p><p><b>f2 : int * int -> bool.</b> 2*x impose x : int ; y est comparé à 2*x, donc y : int ; les deux branches sont des comparaisons, donc des bool.</p>`},
 {id:"8",s:2,t:"Périmètre d'un cercle, même signe",en:"1. Écrire la fonction qui calcule le périmètre d'un cercle de rayon r, sous forme mathématique puis en OCaml (prendre 3.14 pour π). 2. Même chose pour la fonction qui vérifie si deux entiers sont de même signe.",link:"pf-signature",
  sol:`<p>perimetre : ℝ → ℝ, r ↦ 2πr. memeSigne : ℤ × ℤ → bool, (a, b) ↦ vrai si a et b sont tous deux positifs ou tous deux négatifs.</p>${M(`let perimetre : float -> float = function
  r -> 2. *. 3.14 *. r

let memeSigne : int * int -> bool = function
  (a, b) -> (a >= 0 && b >= 0) || (a < 0 && b < 0)`)}<p>Ici 0 est compté avec les positifs : dis-le dans ta réponse.</p>`},
 {id:"9",s:2,t:"Valeur absolue, maximum, médiane",en:"Définir les fonctions qui calculent : la valeur absolue d'un entier ; le maximum de deux entiers ; le maximum de trois entiers ; la valeur médiane de trois entiers.",link:"pf-if",idea:"Réutilise max2 pour écrire max3. La médiane, c'est la somme des trois moins le plus grand et le plus petit.",
  sol:`${M(`let valAbs : int -> int = function
  x -> if x >= 0 then x else -x

let max2 : int * int -> int = function
  (a, b) -> if a >= b then a else b

let max3 : int * int * int -> int = function
  (a, b, c) -> max2 (a, max2 (b, c))

let min2 : int * int -> int = function
  (a, b) -> if a <= b then a else b

let mediane : int * int * int -> int = function
  (a, b, c) -> a + b + c - max3 (a, b, c) - min2 (a, min2 (b, c))`)}<p>mediane (3, 9, 7) = 19 − 9 − 3 = 7. Les fonctions abs et max existent déjà en OCaml (note du TD).</p>`},
 {id:"10",s:2,t:"Trois réels : triangle équilatéral, triangle",en:"Définir les fonctions qui testent si trois réels sont les mesures : d'un triangle équilatéral ; d'un triangle.",link:"pf-if",idea:"Trois longueurs forment un triangle quand chacune est plus petite que la somme des deux autres.",
  sol:`${M(`let equilateral : float * float * float -> bool = function
  (a, b, c) -> a > 0. && a = b && b = c

let triangle : float * float * float -> bool = function
  (a, b, c) -> a < b +. c && b < a +. c && c < a +. b`)}<p>triangle (3., 4., 5.) vaut true ; triangle (1., 2., 5.) vaut false. Pas besoin de if : la comparaison est déjà un bool.</p>`},
 {id:"11",s:2,t:"L'implication",en:"Définir la fonction implication : elle vaut false seulement quand a est true et b est false. Donner une définition avec if … then … else, et une avec seulement not, || et &amp;&amp;.",link:"pf-if",
  sol:`${M(`let implication : bool * bool -> bool = function
  (a, b) -> if a then b else true

let implication : bool * bool -> bool = function
  (a, b) -> not a || b`)}<p>Si a est vrai, le résultat est b ; si a est faux, le résultat est toujours vrai.</p>`},
 {id:"12",s:2,t:"f(n) = 5 si n = 0, 2n + f(n−1) sinon",en:"Soit la fonction f : ℕ → ℕ, qui à n associe 5 si n = 0, et 2n + f(n − 1) sinon. Calculez f(1), f(2), f(3). De manière générale, combien vaut f(n) ? Écrivez cette fonction en OCaml.",link:"pf-rec",sol:`<p>f(1) = 2 + f(0) = 7 ; f(2) = 4 + f(1) = 11 ; f(3) = 6 + f(2) = 17. En général, f(n) = 5 + 2 × (1 + 2 + … + n) = n(n+1) + 5. En OCaml, 2n s'écrit 2 * n.</p>${M(`let rec f : int -> int = function
  n -> if n = 0 then 5 else 2 * n + f (n - 1)`)}`},
 {id:"13",s:3,t:"som : 0 + 1 + 2 + … + n",en:"Définir par récurrence la fonction som : ℕ → ℕ, n ↦ 0 + 1 + 2 + … + n. Donner le cas de base, la récurrence, puis la traduction en OCaml.",link:"pf-rec",
  sol:`<p>Cas de base : som(0) = 0. Récurrence, pour n &gt; 0 : som(n) = n + som(n − 1).</p>${M(`let rec som : int -> int = function
  n -> if n = 0 then 0 else n + som (n - 1)`)}<p>som 4 = 4 + 3 + 2 + 1 + 0 = 10.</p>`},
 {id:"14",s:2,t:"somInt : la somme des entiers de a à b",en:"Écrire somInt : ℕ × ℕ → ℕ, (a, b) ↦ la somme des entiers de l'intervalle [a ; b].",link:"pf-rec",idea:"On met a de côté, et on demande la somme de a + 1 à b. Quand a dépasse b, l'intervalle est vide : la somme vaut 0.",
  sol:`${M(`let rec somInt : int * int -> int = function
  (a, b) -> if a > b then 0 else a + somInt (a + 1, b)`)}<p>somInt (3, 6) = 3 + 4 + 5 + 6 = 18.</p>`},
 {id:"15",s:2,t:"mul sans multiplication",en:"Écrivez la fonction mul qui calcule le produit de 2 entiers naturels, <b>sans utiliser l'opérateur *</b>, en n'utilisant qu'additions et soustractions. Commencez par définir mul(a, b) par récurrence sur a, puis traduisez en OCaml. Cas de base : quand a = 0, mul(a, b) = … Équation de récurrence : quand a > 0, mul(a, b) = …",link:"pf-rec",sol:`<p>Cas de base : quand a = 0, mul(a, b) = 0. Récurrence : quand a > 0, mul(a, b) = b + mul(a − 1, b), car a × b = b + (a − 1) × b.</p>`+M(`let rec mul : int * int -> int = function
  (a, b) -> if a = 0 then 0 else b + mul (a - 1, b)`)},
 {id:"16",s:2,t:"carre sans multiplication",en:"On cherche un algorithme calculant le carré d'un entier naturel, <b>sans utiliser de multiplication</b> (en n'utilisant qu'additions et soustractions). Appelons carre cette fonction. Pour calculer carre(n) on utilise un schéma récursif. Cas de base : quand n = 0, que vaut carre(n) ? Équation de récurrence : quand n ≠ 0, essayez de définir carre(n) en fonction de carre(n − 1) (pour cela développez l'expression (n − 1)²). Écrivez la fonction carre.",link:"pf-rec",sol:`<p>Cas de base : carre(0) = 0. (n − 1)² = n² − 2n + 1, donc n² = (n − 1)² + 2n − 1 : carre(n) = carre(n − 1) + n + n − 1. On écrit n + n pour ne pas multiplier.</p>${M(`let rec carre : int -> int = function
  n -> if n = 0 then 0 else carre (n - 1) + n + n - 1`)}`},
 {id:"17",s:2,t:"estPair sans division",en:"Écrire la fonction estPair, qui teste si un entier naturel est pair, sans utiliser de division (ni mod, ni /).",link:"pf-rec",idea:"0 est pair, et n est pair quand n − 1 ne l'est pas.",
  sol:`${M(`let rec estPair : int -> bool = function
  n -> if n = 0 then true else not (estPair (n - 1))`)}<p>C'est la solution envoyée par ton chargé de TD (9/11). Autre possibilité : deux cas de base, n = 0 (true) et n = 1 (false), puis estPair (n - 2).</p>`},
 {id:"18",s:3,t:"Puissance de 10",en:"Un entier n ∈ ℕ est une puissance de 10 s'il s'écrit n = 10ᵏ (k ∈ ℕ). Vous devez écrire la définition d'une fonction qui teste si un entier est une puissance de 10, <b>sans utiliser l'opération log</b>. Pour cela posez-vous les questions suivantes : quelle est la plus petite puissance de 10 ? Est-ce que les autres puissances de 10 sont des multiples de 10 ? Est-ce qu'un multiple de 10 est une puissance de 10 ? Quelle condition faut-il ajouter pour obtenir une condition nécessaire et suffisante au fait d'être une puissance de 10 ?",link:"pf-rec-ex",sol:`<p>La plus petite est 1 ; une puissance de 10 plus grande est un multiple de 10 dont le quotient par 10 est encore une puissance de 10.</p>${M(`let rec estPuis10 : int -> bool = function
  n -> n = 1 || (n > 0 && n mod 10 = 0 && estPuis10 (n / 10))`)}`},
 {id:"19",s:2,t:"Répartir n objets dans b boîtes",en:"On cherche à calculer le nombre de façons de répartir n objets dans b boîtes. Les boîtes sont différenciées et peuvent être vides. Par exemple les répartitions de 3 objets dans 2 boîtes sont (0, 3), (1, 2), (2, 1), (3, 0), et donc le nombre de répartitions est 4. On appelle nbrep(n, b) ce nombre. Pour trouver l'équation de récurrence définissant nbrep(n, b) on distingue : les répartitions où la première boîte est vide (dans ce cas il faut répartir l'ensemble des objets dans les autres boîtes) ; les répartitions où la première boîte contient au moins 1 objet (dans ce cas il faut répartir les autres objets dans l'ensemble des boîtes). En déduire l'équation de récurrence puis les cas de base (les nombres de boîtes et d'objets sont des entiers naturels). Définissez la fonction OCaml calculant ce nombre de répartitions. Comment modifier la définition pour ne compter que les répartitions dans des boîtes différenciées non vides ? Il n'y a que 2 façons de répartir 3 objets dans 2 boîtes non vides.",link:"pf-rec-ex",sol:`<p>nbrep(n, b) = nbrep(n, b − 1) + nbrep(n − 1, b). Cas de base : b = 0 → 1 si n = 0, sinon 0 ; n = 0 → 1.</p>${M(`let rec nbrep : int * int -> int = function
  (n, b) -> if b = 0 then (if n = 0 then 1 else 0)
            else if n = 0 then 1
            else nbrep (n, b - 1) + nbrep (n - 1, b)
(* nbrep (3, 2) = 4 *)`)}<p><b>Boîtes non vides.</b> On pose d'abord un objet dans chaque boîte, puis on répartit librement les n − b objets qui restent.</p>${M(`let nbrepNV : int * int -> int = function
  (n, b) -> if n < b then 0 else nbrep (n - b, b)
(* nbrepNV (3, 2) = nbrep (1, 2) = 2 *)`)}<p>Attention : dans le fichier TD_Ocaml.zip de ton chargé de TD (mail du 9/11), la fonction pour les boîtes non vides renvoie 3 pour 3 objets et 2 boîtes, alors que l'énoncé annonce 2. Garde la version ci-dessus (vérifiée dans OCaml).</p>`},
 {id:"20",s:3,note:"la forme curryfiée",t:"De g à gg : la forme curryfiée, min, somInt",en:`<p>1. g : ℝ × ℝ → bool, (x, y) ↦ x &lt; y/2 peut aussi s'écrire comme une fonction à un seul paramètre :</p>${M(`let gg : float -> float -> bool = function
  x -> function
    y -> x < (y /. 2.)`)}<p>Quel est le type de gg 3.2 ? Quelle expression avec gg donne la valeur de g(3.2, 4.4) ?</p><p>2. Définir min, de signature int -> int -> int. 3. Définir somInt (exercice 14) avec la signature int -> int -> int.</p>`,link:"pf-signature",
  sol:`<p>1. gg 3.2 est de type <b>float -> bool</b> : c'est une fonction, qui attend encore y. La valeur de g(3.2, 4.4) s'obtient avec <b>gg 3.2 4.4</b>, qui vaut false (3.2 n'est pas plus petit que 2.2). On écrit plus simplement : let gg : float -> float -> bool = fun x y -> x &lt; (y /. 2.).</p>${M(`let min : int -> int -> int = fun
  x y -> if x > y then y else x

let rec somInt : int -> int -> int = fun
  a b -> if a > b then 0 else a + somInt (a + 1) b`)}<p>Dans l'appel récursif curryfié, chaque argument a ses parenthèses : somInt (a + 1) b.</p>`},
 {id:"21",s:3,t:"nbDiv et estPremier",en:"On cherche à définir une fonction vérifiant si un entier est un nombre premier (nombre ayant exactement 2 diviseurs). Pour cela commencez par définir la fonction <b>récursive</b> nbDiv <b>de signature int -> int -> int</b> telle que, n et i étant 2 entiers avec 1 ≤ i ≤ n, l'évaluation de nbDiv n i donne le nombre de diviseurs de n inférieurs ou égaux à i. Écrivez alors la fonction estPremier qui teste si un nombre est premier.",link:"pf-rec-ex",sol:M(`let rec nbDiv : int -> int -> int = fun n i ->
  if i = 0 then 0
  else (if n mod i = 0 then 1 else 0) + nbDiv n (i - 1)
let estPremier : int -> bool = function n -> nbDiv n n = 2`)+`<p>Attention : dans le fichier TD_Ocaml.zip de ton chargé de TD (mail du 9/11), le cas de base de nbDiv est écrit « if n = 1 ». Avec lui, nbDiv 6 6 finit par diviser par 0 (i descend jusqu'à 0). Le cas de base doit porter sur i, comme ici.</p>`},
 {id:"22",s:3,t:"Évaluer des expressions sur [2; 3; 2; 4]",en:`<p>Évaluez les expressions ci-dessous :</p>${M(`let li = [2;3;2;4]
List.tl (List.tl (li))
List.hd (List.tl (List.tl (li)))
List.hd (List.tl (List.tl (List.tl (List.tl (li)))))
7 :: li
7 :: List.tl (li)
List.hd (li) :: List.tl (li)
List.hd (List.tl (li)) :: List.tl (li)
List.hd ["liste"; "entiers"] :: ["chaines"]`)}`,link:"pf-listes",
  sol:`<p>La première ligne donne un nom à la liste. Pour les huit expressions suivantes :</p><ol><li>[2; 4], de type int list</li><li>2, de type int</li><li>erreur à l'exécution : après quatre List.tl, la liste est vide, et List.hd [] échoue</li><li>[7; 2; 3; 2; 4]</li><li>[7; 3; 2; 4]</li><li>[2; 3; 2; 4] : c'est li</li><li>[3; 3; 2; 4]</li><li>["liste"; "chaines"], de type string list</li></ol>`},
 {id:"23",s:2,t:"inverserElem",en:"Écrivez une fonction qui inverse l'ordre des deux premiers éléments d'une liste d'entiers de longueur au moins deux : let inverserElem : int list -> … Modifiez la définition pour que la fonction s'applique à tout type de liste (ayant au moins deux éléments).",link:"pf-listes",
  hint:"Pas besoin de récursivité : prends le deuxième (List.hd (List.tl li)), puis le premier, puis le reste à partir du troisième.",
  sol:M(`let inverserElem : int list -> int list = function
  li -> List.hd (List.tl li) :: List.hd li :: List.tl (List.tl li)
(* inverserElem [1; 2; 3] = [2; 1; 3] *)`)+`<p>Pour tout type de liste, le corps ne change pas : rien n'y oblige les éléments à être des int. Seule la signature change, int devient 'a :</p>`+M(`let inverserElem : 'a list -> 'a list = function
  li -> List.hd (List.tl li) :: List.hd li :: List.tl (List.tl li)
(* inverserElem ["a"; "b"; "c"] = ["b"; "a"; "c"] *)`)},
 {id:"24",s:3,t:"listeEntiers",en:"Soit la fonction listeEntiers qui, étant donné un entier naturel n, calcule la liste [n; n-1; …; 1; 0]. Complétez la récurrence. Cas de base : quand n = 0, que vaut listeEntiers(0) ? Équation de récurrence : quand n > 0, définissez listeEntiers(n) en fonction de listeEntiers(n-1). Écrivez la définition OCaml de la fonction <b>récursive</b> listeEntiers.",link:"pf-listes-construire",
  hint:"Cas de base : listeEntiers 0 = [0]. Récurrence : listeEntiers n = n :: listeEntiers (n − 1).",
  sol:M(`let rec listeEntiers : int -> int list = function
  n -> if n = 0 then [0]
       else n :: listeEntiers (n - 1)`)},
 {id:"25",s:3,t:"derListe",en:"Définissez la fonction derListe qui calcule la valeur du dernier élément d'une liste d'entiers non vide. Commencez par écrire la récurrence. Cas de base : quand li ne contient qu'un élément, que vaut derListe(li) ? Équation de récurrence : quand li contient plus d'un élément, définissez derListe(li) en fonction de derListe(List.tl(li)). Écrivez la définition OCaml de derListe : let rec derListe : int list -> int = … Modifiez cette définition pour qu'elle s'applique à tout type de liste non vide.",link:"pf-listes-tests",
  hint:"« li n'a qu'un élément » s'écrit List.tl li = [].",
  sol:M(`let rec derListe : int list -> int = function
  li -> if List.tl li = [] then List.hd li
        else derListe (List.tl li)`)+`<p>Pour tout type de liste, on ne change que la signature : la fonction ne fait aucun calcul sur les éléments. Elle prend une liste de 'a et rend un 'a.</p>`+M(`let rec derListe : 'a list -> 'a = function
  li -> if List.tl li = [] then List.hd li
        else derListe (List.tl li)
(* derListe ["un"; "deux"] = "deux" *)`)},
 {id:"26",s:3,t:"maxListe",en:"On cherche à écrire un algorithme maxListe qui, étant donné li, une liste non vide d'entiers, calcule le plus grand de ses éléments. Pour cela complétez la récurrence. Cas de base : quand li ne contient qu'un élément, que vaut maxListe(li) ? Équation de récurrence : quand li contient plus d'un élément, définissez maxListe(li) en fonction de maxListe(List.tl(li)) <b>en utilisant la fonction max</b> calculant le maximum de 2 nombres. Complétez alors la définition : let rec maxListe : int list -> … Modifiez la définition pour que maxListe s'applique aux listes de réels, chaînes de caractères, booléens. Rappelez-vous de la signature de la fonction prédéfinie max : 'a -> 'a -> 'a.",link:"pf-listes-tests",
  hint:"Même cas de base que derListe. Sinon : le max entre la tête et le maxListe de la queue.",
  sol:M(`let rec maxListe : int list -> int = function
  li -> if List.tl li = [] then List.hd li
        else max (List.hd li) (maxListe (List.tl li))`)+`<p>max compare deux valeurs de n'importe quel type ('a -> 'a -> 'a), et rien d'autre ne touche aux éléments : il suffit de changer la signature.</p>`+M(`let rec maxListe : 'a list -> 'a = function
  li -> if List.tl li = [] then List.hd li
        else max (List.hd li) (maxListe (List.tl li))
(* maxListe [2.5; 7.; 1.] = 7. et maxListe ["un"; "deux"] = "un" *)`)},
 {id:"27",s:3,t:"tousPairs, exiPairs, liPairs, oterPairs",en:`<p>Définissez les fonctions :</p><ul><li>tousPairs qui, étant donnée une liste d'entiers, vaut true si tous ses éléments sont pairs, false sinon. Par exemple, tousPairs([2;8;2]) et tousPairs([]) valent true, tandis que tousPairs([2;5;2]) vaut false.</li><li>exiPairs qui teste si une liste d'entiers contient au moins un élément pair. Par exemple, exiPairs([2]) et exiPairs([3;2;5]) valent true ; exiPairs([7;5]) et exiPairs([]) valent false.</li><li>liPairs qui extrait d'une liste d'entiers la liste des nombres pairs. Par exemple liPairs([5;8;1;2]) = [8;2].</li><li>oterPairs qui supprime les nombres pairs d'une liste d'entiers. Par exemple oterPairs([5;8;1;2]) = [5;1].</li></ul>`,link:"pf-listes-tests",
  sol:M(`let rec tousPairs : int list -> bool = function
  li -> if li = [] then true
        else List.hd li mod 2 = 0 && tousPairs (List.tl li)

let rec exiPairs : int list -> bool = function
  li -> if li = [] then false
        else List.hd li mod 2 = 0 || exiPairs (List.tl li)

let rec liPairs : int list -> int list = function
  li -> if li = [] then []
        else if List.hd li mod 2 = 0 then List.hd li :: liPairs (List.tl li)
        else liPairs (List.tl li)

let rec oterPairs : int list -> int list = function
  li -> if li = [] then []
        else if List.hd li mod 2 = 0 then oterPairs (List.tl li)
        else List.hd li :: oterPairs (List.tl li)`)},
 {id:"28",s:3,t:"liDivInf et liDiv",en:"On souhaite définir la fonction liDiv qui calcule la liste des diviseurs d'un entier naturel non nul. Commencez par définir la fonction liDivInf : int -> int -> int list, telle que (liDivInf n i) donne comme résultat la liste des diviseurs de n inférieurs ou égaux à i. Par exemple (liDivInf 20 4) = [4;2;1], (liDivInf 7 5) = [1], (liDivInf 4 4) = [4;2;1]. Définissez liDiv à partir de liDivInf.",link:"pf-listes-construire",
  hint:"Même forme que nbDiv (ex. 21) et prodDiv (partiel 2021), mais le cas de base vaut [] et on ajoute i devant avec ::.",
  sol:M(`let rec liDivInf : int -> int -> int list = fun n i ->
  if i = 0 then []
  else if n mod i = 0 then i :: liDivInf n (i - 1)
  else liDivInf n (i - 1)

let liDiv : int -> int list = function n -> liDivInf n n`)},
 {id:"29",s:2,t:"ajouFin",en:`Définissez la fonction ajouFin qui ajoute un élément à la fin d'une liste. Le type de l'élément doit correspondre au type des éléments de la liste, mais peut être quelconque. Par exemple (ajouFin 4 [5;4;2]) = [5;4;2;4] et (ajouFin "deux" ["un"]) = ["un";"deux"].`,link:"pf-listes-construire",
  sol:M(`let rec ajouFin : int -> int list -> int list = fun x li ->
  if li = [] then [x]
  else List.hd li :: ajouFin x (List.tl li)`)+`<p>L'énoncé demande un type quelconque (ajouFin "deux" ["un"] = ["un"; "deux"]). Le corps ne change pas : la signature devient 'a -> 'a list -> 'a list. C'est la réponse à écrire à l'examen de janvier, où le polymorphisme est au programme.</p>`},
 {id:"30",s:2,t:"inverseLi",en:"Définissez la fonction inverseLi qui inverse l'ordre des éléments d'une liste. Par exemple (inverseLi [1;4;2]) = [2;4;1]. Vous pouvez utiliser la fonction ajouFin de la question précédente… ou pas.",link:"pf-listes-construire",
  hint:"Inverse la queue, puis mets la tête à la fin avec ajouFin.",
  sol:M(`let rec inverseLi : int list -> int list = function
  li -> if li = [] then []
        else ajouFin (List.hd li) (inverseLi (List.tl li))`)},
 {id:"31",s:3,t:"prefixe, suffixe, facteur",en:`<p>Définitions : soient l1 et l2 deux listes.</p><ul><li>l1 est <b>préfixe</b> de l2 si l2 est composée des éléments de l1 dans le même ordre, puis d'éléments en nombre et valeur quelconques.</li><li>l1 est <b>suffixe</b> de l2 si l2 est composée d'éléments quelconques, suivis des éléments de l1 dans le même ordre.</li><li>l1 est <b>facteur</b> de l2 si l2 est composée d'éléments quelconques, suivis des éléments de l1 dans le même ordre, suivis d'éléments quelconques.</li></ul><p>Exemples : [3;2;3] est préfixe et facteur de la liste [3;2;3;4;2]. [3;2;3] est préfixe, suffixe et facteur de la liste [3;2;3]. [] est préfixe, suffixe et facteur de toutes les listes. [3;2;3] est suffixe et facteur de la liste [4;3;2;3]. [3;2;3] est facteur de la liste [4;2;3;2;3;8].</p><p>Définissez les fonctions prefixe, suffixe et facteur.</p>`,link:"pf-listes-tests",
  hint:"prefixe : compare les têtes, puis les queues. suffixe : l1 = l2, ou l1 est suffixe de la queue de l2. facteur : préfixe, ou facteur de la queue de l2.",
  sol:M(`let rec prefixe : int list -> int list -> bool = fun l1 l2 ->
  if l1 = [] then true
  else if l2 = [] then false
  else List.hd l1 = List.hd l2 && prefixe (List.tl l1) (List.tl l2)

let rec suffixe : int list -> int list -> bool = fun l1 l2 ->
  l1 = l2 || (l2 <> [] && suffixe l1 (List.tl l2))

let rec facteur : int list -> int list -> bool = fun l1 l2 ->
  prefixe l1 l2 || (l2 <> [] && facteur l1 (List.tl l2))`)},
 {id:"32",s:2,note:"filtrage",out:"pas au CC du 13/11 (sans filtrage)",t:"Évaluer un match",en:`<p>Quelles sont les valeurs de cette expression pour n = 0, pour n = 6 et pour n = 3 ?</p>${M(`match n with
| 1 -> 1
| i when i < 0 -> 0
| i when i mod 2 = 0 -> n / 2
| i when i mod 2 = 1 -> i + 1
| 3 -> 0
| _ -> 2`)}`,link:"pf-match",hint:"Essaie les cas un par un, de haut en bas, et arrête-toi au premier qui convient.",sol:`<ul><li>n = 0 : ni 1, ni négatif, mais pair. On prend 0 / 2 = <b>0</b>.</li><li>n = 6 : pair. On prend 6 / 2 = <b>3</b>.</li><li>n = 3 : ni 1, ni négatif, ni pair ; impair, donc 3 + 1 = <b>4</b>. Le cas « 3 » vient après : il n'est jamais atteint.</li></ul>`},
 {id:"35",s:2,note:"filtrage",t:"nbOcc",en:"Définissez la fonction nbOcc qui compte le nombre d'occurrences d'une valeur dans une liste. Par exemple (nbOcc 3 [3;8;9;3;0]) = 2 ; (nbOcc 1 []) = 0 ; (nbOcc 1.5 [3.2;1.5;1.5;2.;1.5]) = 3. Quelle est la signature de nbOcc ?",link:"pf-lili",hint:"Un cas pour la liste vide, un cas pour e :: tl. x ne change pas d'un appel à l'autre.",sol:M(`let rec nbOcc x = function
  | [] -> 0
  | e :: tl -> (if e = x then 1 else 0) + nbOcc x tl

(* la même, sans filtrage *)
let rec nbOcc2 x li =
  if li = [] then 0
  else (if List.hd li = x then 1 else 0) + nbOcc2 x (List.tl li)`)+`<p><b>Signature : 'a -> 'a list -> int.</b> Les exemples comptent des int, puis des float : le type des éléments est quelconque. x est comparé aux éléments avec =, il a donc le même type qu'eux.</p>`},
 {id:"36",s:2,note:"filtrage",t:"Listes de listes",en:`<p>Une liste peut contenir des listes : [[1;2]; [3;1;0]; []; [8]] est une liste de listes d'entiers.</p><ol><li>Quels sont les résultats des évaluations des expressions suivantes ?${M(`let li = [[1;2]; [3;1;0]; []; [8]];;
List.hd li;;
List.tl li;;
3 :: li;;
[3] :: List.tl li;;`)}</li><li>Écrivez la fonction nbOccLiLi qui, étant donnés un entier n et une liste de listes d'entiers li, calcule le nombre d'occurrences de n dans les listes de li. <b>Vous utiliserez la fonction nbOcc</b> de l'exercice 35 (nbOcc x l compte les x de la liste l). Par exemple (nbOccLiLi 6 [[6;2;6]; [3;6;0]; []; [6]]) = 4.</li><li>Écrivez la fonction liSuff qui calcule la liste des suffixes d'une liste. Par exemple (liSuff [1;2;3;4]) = [[1; 2; 3; 4]; [2; 3; 4]; [3; 4]; [4]; []].</li></ol>`,link:"pf-lili",hint:"nbOccLiLi : la tête de li est une liste, on lui applique nbOcc. liSuff : la liste entière, puis les suffixes de sa queue.",sol:`<p>List.hd li = [1; 2] ; List.tl li = [[3;1;0]; []; [8]] ; 3 :: li est une erreur (3 est un int, les éléments de li sont des int list) ; [3] :: List.tl li = [[3]; [3;1;0]; []; [8]].</p>${M(`let rec nbOccLiLi : int -> int list list -> int = fun n lili ->
  if lili = [] then 0
  else nbOcc n (List.hd lili) + nbOccLiLi n (List.tl lili)

let rec liSuff : int list -> int list list = function
  li -> if li = [] then [[]]
        else li :: liSuff (List.tl li)`)}`}];

/* ---------- annales : partiel d'octobre 2021 (même format : 1 h, aucun document) ---------- */
const ann=[
 {src:"Partiel octobre 2021 · Q1 · 3 pts",t:"Types, valeurs et signatures",en:`<p>1. Indiquez les types et valeurs des expressions suivantes :</p>${M(`List.hd [4;2] + 1
(8/3) :: (8 mod 3) :: []
List.hd(["un";"deux"]) < "trois"`)}<p>2. Quelle est la signature (types du/des paramètre(s) et résultat) des fonctions :</p>${M(`let f = function (x, y) ->
  if y then x+1 else 2*x

let h = function (x, y) ->
  x + 2 * List.hd(y)

let g = fun x y ->
  x < List.hd(y)`)}`,who:"Mon corrigé",
  sol:`<p>int, 5 ; int list, [2; 2] ; bool, false (« un » vient après « trois »).</p><p>f : int * bool -> int ; h : int * int list -> int ; g : 'a -> 'a list -> bool. Le 'a de g, c'est du polymorphisme : n'importe quel type. Le CC d'octobre 2025 en avait aussi, et il est au programme de l'examen de janvier.</p>`,go:"pf-signature"},
 {src:"Partiel octobre 2021 · Q2 · 3 pts",t:"memeParite",en:"Définissez en OCaml la fonction memeParite : ℕ × ℕ → Bool qui vérifie si deux entiers naturels sont de même parité, c'est-à-dire s'ils sont tous les deux pairs ou tous les deux impairs. Exemples : memeParite(4,6) vaut true ; memeParite(3,7) vaut true ; memeParite(4,3) vaut false. (En tête du sujet : « Pour les questions 2, 3, 4, 5, 6 vous devez dans votre réponse donner la signature de la fonction. »)",who:"Mon corrigé",go:"pf-signature",sol:M(`let memeParite : int * int -> bool = function
  (a, b) -> a mod 2 = b mod 2`)+`<p>Deux entiers ont la même parité quand ils ont le même reste dans la division par 2. L'énoncé écrit memeParite(4,6), avec une virgule : la fonction prend un couple, d'où la signature int * int -> bool.</p>`},
 {src:"Partiel octobre 2021 · Q3 · 3 pts",t:"queDesUn",en:"Définissez la fonction queDesUn : ℕ → Bool qui teste si l'écriture décimale d'un entier naturel n'est composée que du chiffre 1. Exemples : queDesUn(1111) et queDesUn(1) valent true ; queDesUn(110) et queDesUn(8) valent false.",who:"Mon corrigé",go:"pf-rec-ex",sol:M(`let rec queDesUn : int -> bool = function
  n -> if n < 10 then n = 1
       else n mod 10 = 1 && queDesUn (n / 10)`)+`<p>Un seul chiffre (n &lt; 10) : il doit valoir 1. Sinon, le dernier chiffre (n mod 10) vaut 1, et le reste du nombre (n / 10) n'a que des 1.</p>`},
 {src:"Partiel octobre 2021 · Q4 · 4 pts",t:"prodDiv",en:"Définissez en OCaml la fonction prodDiv qui étant donnés deux entiers naturels non nuls n et i, calcule le produit des diviseurs de n inférieurs ou égaux à i. Exemples : (prodDiv 45 7) vaut 15 car les diviseurs de 45, inférieurs ou égaux à 7, sont 1, 3, et 5. (prodDiv 12 1) vaut 1 ; (prodDiv 12 2) vaut 2 ; (prodDiv 12 3) vaut 6 ; (prodDiv 12 5) vaut 24.",who:"Mon corrigé",go:"pf-rec-ex",sol:M(`let rec prodDiv : int -> int -> int = fun n i ->
  if i = 0 then 1
  else if n mod i = 0 then i * prodDiv n (i - 1)
  else prodDiv n (i - 1)`)+`<p>L'énoncé écrit (prodDiv 45 7), sans virgule : la fonction est curryfiée, d'où la signature int -> int -> int. i descend jusqu'à 0 ; le cas de base vaut 1, car c'est un produit.</p>`},
 {src:"Partiel octobre 2021 · Q5 · 3 pts",t:"somElem",en:"Définissez la fonction somElem qui calcule la somme des éléments d'une liste d'entiers. Exemples : somElem [6 ; 9 ; 5] vaut 20 ; somElem [3] vaut 3 ; somElem [ ] vaut 0.",who:"Mon corrigé",go:"pf-listes-rec",sol:M(`let rec somElem : int list -> int = function
  li -> if li = [] then 0
        else List.hd li + somElem (List.tl li)`)},
 {src:"Partiel octobre 2021 · Q6 · 4 pts",t:"prefLong",en:"Définissez en OCaml la fonction prefLong qui étant donnés une liste li et un entier naturel n, calcule le préfixe de longueur n de la liste li. Dans le cas où la longueur de li est inférieure à n le résultat est li. Exemples : (prefLong [3;2;4] 0) vaut [ ] ; (prefLong [3;2;4] 1) vaut [3] ; (prefLong [3;2;4] 2) vaut [3;2] ; (prefLong [3;2;4] 3) vaut [3;2;4] ; (prefLong [3;2;4] 5) vaut [3;2;4].",who:"Mon corrigé",go:"pf-listes-rec",sol:M(`let rec prefLong : int list -> int -> int list = fun li n ->
  if li = [] || n = 0 then []
  else List.hd li :: prefLong (List.tl li) (n - 1)
(* deux cas de base : la liste est finie, ou on a pris assez d'éléments *)`)},
 /* ----- sujet blanc n° 2 : inventé sur le modèle du partiel 2021, corrigé exécuté dans OCaml ----- */
 {src:"Sujet blanc n° 2 (inventé, modèle du partiel 2021) · Q1 · 3 pts",t:"Types, valeurs et signatures",en:`<p>1. Types et valeurs de : List.tl [4; 2] ; (7 mod 3) :: [8 / 3] ; List.hd [3.5; 1.] &gt; 2.</p><p>2. Signatures de :</p>${M(`let f = function (x, y) -> if x then y + 1 else y
let h = fun x y -> x ^ string_of_int (List.hd y)
let g = function (x, y) -> x *. 2. < y`)}<p>(string_of_int : int -> string transforme un entier en texte.)</p>`,go:"pf-signature",who:"Sujet et corrigé écrits par moi (vérifiés dans OCaml)",
  sol:`<p>1. int list, [2] ; int list, [1; 2] ; bool, true (3.5 est plus grand que 2.).</p><p>2. f : bool * int -> int. h : string -> int list -> string (^ impose une string, List.hd y passé à string_of_int impose une liste d'int). g : float * float -> bool.</p>`},
 {src:"Sujet blanc n° 2 (inventé, modèle du partiel 2021) · Q2 · 3 pts",t:"divise",en:"Définir en OCaml la fonction divise : ℕ* × ℕ → bool, qui vérifie si a divise b. Exemples : divise(3, 12) vaut true ; divise(5, 12) vaut false. Donner la signature.",go:"pf-signature",who:"Sujet et corrigé écrits par moi (vérifiés dans OCaml)",
  sol:M(`let divise : int * int -> bool = function
  (a, b) -> b mod a = 0`)},
 {src:"Sujet blanc n° 2 (inventé, modèle du partiel 2021) · Q3 · 3 pts",t:"sommeChiffres",en:"Définir la fonction sommeChiffres : ℕ → ℕ, qui calcule la somme des chiffres de l'écriture décimale d'un entier naturel. Exemples : sommeChiffres(4097) vaut 20 ; sommeChiffres(7) vaut 7. Donner la signature.",go:"pf-rec-ex",who:"Sujet et corrigé écrits par moi (vérifiés dans OCaml)",hint:"Le dernier chiffre est n mod 10 ; le reste du nombre est n / 10. Cas de base : un seul chiffre.",
  sol:M(`let rec sommeChiffres : int -> int = function
  n -> if n < 10 then n
       else n mod 10 + sommeChiffres (n / 10)`)},
 {src:"Sujet blanc n° 2 (inventé, modèle du partiel 2021) · Q4 · 4 pts",t:"sommeDiv",en:"Définir la fonction sommeDiv qui, étant donnés deux entiers naturels non nuls n et i, calcule la somme des diviseurs de n inférieurs ou égaux à i. Exemples : (sommeDiv 12 5) vaut 10 car les diviseurs de 12 inférieurs ou égaux à 5 sont 1, 2, 3 et 4 ; (sommeDiv 45 7) vaut 9. Donner la signature.",go:"pf-rec-ex",who:"Sujet et corrigé écrits par moi (vérifiés dans OCaml)",hint:"Même forme que prodDiv, mais avec une somme : le cas de base vaut 0.",
  sol:M(`let rec sommeDiv : int -> int -> int = fun n i ->
  if i = 0 then 0
  else if n mod i = 0 then i + sommeDiv n (i - 1)
  else sommeDiv n (i - 1)`)},
 {src:"Sujet blanc n° 2 (inventé, modèle du partiel 2021) · Q5 · 3 pts",t:"nbPairs",en:"Définir la fonction nbPairs qui calcule le nombre d'éléments pairs d'une liste d'entiers. Exemples : nbPairs [6; 9; 4] vaut 2 ; nbPairs [3] vaut 0 ; nbPairs [] vaut 0. Donner la signature.",go:"pf-listes-rec",who:"Sujet et corrigé écrits par moi (vérifiés dans OCaml)",
  sol:M(`let rec nbPairs : int list -> int = function
  li -> if li = [] then 0
        else if List.hd li mod 2 = 0 then 1 + nbPairs (List.tl li)
        else nbPairs (List.tl li)`)},
 {src:"Sujet blanc n° 2 (inventé, modèle du partiel 2021) · Q6 · 4 pts",t:"oterPremiers",en:"Définir la fonction oterPremiers qui, étant donnés une liste li et un entier naturel n, calcule la liste li privée de ses n premiers éléments. Si li a moins de n éléments, le résultat est la liste vide. Exemples : (oterPremiers [3;2;4] 0) vaut [3;2;4] ; (oterPremiers [3;2;4] 2) vaut [4] ; (oterPremiers [3;2;4] 5) vaut []. Donner la signature.",go:"pf-listes-rec",who:"Sujet et corrigé écrits par moi (vérifiés dans OCaml)",hint:"Deux cas de base : la liste est vide, ou il n'y a plus rien à enlever. Dans les deux cas, on renvoie li.",
  sol:M(`let rec oterPremiers : int list -> int -> int list = fun li n ->
  if li = [] || n = 0 then li
  else oterPremiers (List.tl li) (n - 1)`)},
 {src:"CC octobre 2025 · Q1 · 3 pts",t:"Types, valeurs et signatures",en:`<p>(En tête du sujet de 2025 : 1 h, aucun document. Cette année, le mail du prof autorise une feuille A4 recto-verso.)</p><p>1. Indiquez les types et valeurs des expressions suivantes :</p>${M(`2 + (List.hd [4;2])
(5/4) :: (4/5) :: 0. :: []
List.hd(["100"]) < "2"`)}<p>2. Quelle est la signature (types du/des paramètre(s) et résultat) des fonctions suivantes ?</p>${M(`let f = function x ->
  if x > 10 then x < 100 else x = 0

let g = function (x, y) ->
  if x then List.hd y
  else List.hd (List.tl y)

let rec h = fun n x ->
  if n = 0 then x
  else h (n - 1) x`)}`,who:"Mon corrigé",go:"pf-signature",
  sol:`<p>1. <b>int, 6</b> : List.hd [4;2] vaut 4. <b>Erreur de type</b> : 5/4 et 4/5 sont des int (1 et 0), 0. est un float, et une liste n'a qu'un seul type. <b>bool, true</b> : les chaînes se comparent lettre par lettre, comme dans un dictionnaire, et "1" vient avant "2".</p><p>2. f : <b>int -> bool</b> (x > 10 force x : int ; les deux branches sont des comparaisons). g : <b>bool * 'a list -> 'a</b> (if x force x : bool ; List.hd y force y à être une liste, mais rien ne dit de quoi, d'où 'a). h : <b>int -> 'a -> 'a</b> (n = 0 force n : int ; x est renvoyé sans calcul, il peut être de n'importe quel type).</p><p>'a se lit « alpha » : n'importe quel type. Le site te disait que ce genre de type ne tomberait pas au CC ; ce sujet de 2025 en avait. Sache au moins le lire.</p>`},
 {src:"CC octobre 2025 · Q2 · 3 pts",t:"parite_opposee",en:"Définir en OCaml la fonction parite_opposee : ℕ × ℕ → Bool qui vérifie si deux entiers naturels ont des parités opposées. Attention : la fonction n'est pas récursive. Exemples : parite_opposee(2,7) vaut true ; parite_opposee(2,10) vaut false. (En tête du sujet : pour les questions 2 à 6, indiquer la signature de la fonction.)",who:"Mon corrigé",go:"pf-signature",
  sol:M(`let parite_opposee : int * int -> bool = function
  (x, y) -> x mod 2 <> y mod 2`)+`<p>Parités opposées : les restes dans la division par 2 sont différents. &lt;&gt; veut dire « différent de ». L'énoncé écrit parite_opposee(2,7), avec une virgule : la fonction prend un couple, d'où int * int -> bool. C'est le memeParite du partiel 2021, avec &lt;&gt; à la place de =.</p>`},
 {src:"CC octobre 2025 · Q3 · 4 pts",t:"mult",en:"Définir en OCaml la fonction récursive mult qui, étant donnés deux entiers naturels n et m, calcule le produit n × m sans utiliser la multiplication * sur les entiers d'OCaml (uniquement l'addition). Cela repose sur l'idée que n × m est égal à m + m + … + m (n fois). Exemples : mult 3 4 vaut 12 ; mult 6 7 vaut 42.",who:"Mon corrigé",go:"pf-rec-ex",
  sol:M(`let rec mult : int -> int -> int = fun n m ->
  if n = 0 then 0
  else m + mult (n - 1) m`)+`<p>n × m, c'est m ajouté n fois. Cas de base : 0 × m = 0. Sinon n × m = m + (n − 1) × m. mult 3 4 = 4 + mult 2 4 = 4 + 4 + mult 1 4 = 4 + 4 + 4 + mult 0 4 = 12. Les exemples écrivent mult 3 4, sans virgule : la fonction est curryfiée, d'où fun n m et int -> int -> int. Garde les parenthèses de mult (n - 1) m.</p>`},
 {src:"CC octobre 2025 · Q4 · 4 pts",t:"points_moyenne",en:"Définir en OCaml la fonction récursive points_moyenne qui, étant donnée une liste non vide de réels (de type float list) représentant des notes entre 0 et 20, calcule le nombre de points total au-dessus de la moyenne (10) sur l'ensemble des notes. Exemples : (points_moyenne [3.5; 8.5; 12.; 0.]) vaut 10.5 ; (points_moyenne [3.5; 10.; 8.]) vaut 0. ; (points_moyenne [13.5; 10.25; 8.]) vaut 0.75.",who:"Mon corrigé",go:"pf-listes-rec",
  sol:M(`let rec points_moyenne : float list -> float = function li ->
  if li = [] then 0.
  else (if List.hd li > 10. then List.hd li -. 10. else 0.)
       +. points_moyenne (List.tl li)`)+`<p>Pour chaque note au-dessus de 10, on compte ce qui dépasse : 12. compte pour 2. Tout est en float : 10. et 0. avec un point, -. et +. avec un point. La liste est non vide, mais le cas [] sert quand même d'arrêt.</p><p><b>Attention : les exemples du sujet ne collent pas avec la phrase.</b> Ce code, exécuté dans OCaml, donne 2. pour [3.5; 8.5; 12.; 0.] et 3.75 pour [13.5; 10.25; 8.], pas 10.5 et 0.75 ; le deuxième exemple, 0., est juste. Je n'ai pas trouvé d'autre lecture qui colle : ni la somme des notes au-dessus de 10 (12. et 23.75), ni les points au-dessus de la moyenne de la liste (8.5 et 2.92). Ce sont sans doute des fautes de frappe : avec 18.5 au lieu de 8.5, et 10.5 au lieu de 13.5, on trouve bien 10.5 et 0.75. Le jour du CC, si un exemple ne colle pas, suis la phrase et écris en une ligne ce que tu as compris.</p>`},
 {src:"CC octobre 2025 · Q5 · 4 pts",t:"supprimer_elem",en:"Définir en OCaml la fonction récursive supprimer_elem qui, étant donnés un élément e et une liste l, calcule la liste l où toutes les occurrences de e ont été supprimées. Exemples : (supprimer_elem 2 [2; 3; 2; 4]) vaut [3; 4] ; (supprimer_elem 2. [1.; 3.; 5.; 7.]) vaut [1.; 3.; 5.; 7.] ; (supprimer_elem 'a' []) vaut [].",who:"Mon corrigé",go:"pf-listes-rec",
  sol:M(`let rec supprimer_elem : 'a -> 'a list -> 'a list = fun e li ->
  if li = [] then []
  else if List.hd li = e then supprimer_elem e (List.tl li)
  else List.hd li :: supprimer_elem e (List.tl li)`)+`<p>Le schéma « garder ou enlever » de ta feuille : si la tête vaut e, on l'enlève (on ne la remet pas devant) ; sinon on la garde. Les exemples utilisent des int, des float et un caractère ('a') : la fonction marche pour tout type, d'où 'a -> 'a list -> 'a list. Si tu bloques sur 'a, écris int -> int list -> int list : le code est le même.</p>`},
 {src:"CC octobre 2025 · Q6 · 4 pts",t:"incr_list",en:"Définir en OCaml la fonction récursive incr_list qui, étant données une liste d'entiers li et une liste de booléens lb de mêmes longueurs, rend la liste li où un élément d'indice k est incrémenté si l'élément d'indice k dans lb est égal à true ; l'élément d'indice k dans li est inchangé dans le cas contraire (à savoir si l'élément d'indice k dans lb est égal à false). Exemples : (incr_list [1; 2; 3; 4; 5] [true; false; false; true; true]) vaut [2; 2; 3; 5; 6].",who:"Mon corrigé",go:"pf-listes-rec",
  sol:M(`let rec incr_list : int list -> bool list -> int list = fun li lb ->
  if li = [] then []
  else (if List.hd lb then List.hd li + 1 else List.hd li)
       :: incr_list (List.tl li) (List.tl lb)`)+`<p>On avance dans les deux listes en même temps : List.hd li va avec List.hd lb, et l'appel récursif reçoit les deux queues. « Incrémenter » veut dire ajouter 1. Les deux listes ont la même longueur, donc tester li = [] suffit.</p>`},
 {src:"Examen janvier 2022 · Ex. 1 · 7 pts sur 21",t:"Nombres de Fermat",en:`<p>(En tête du sujet : une feuille A4 recto-verso autorisée, 2 h. « Vous avez le droit d'utiliser les fonctions des questions précédentes même si vous n'êtes pas parvenu à les écrire. Dès qu'une fonction prendra plusieurs arguments (au moins deux), vous écrirez la fonction <b>sous sa forme curryfiée</b>. »)</p><p>On considère les nombres de Fermat, qui sont des nombres qui peuvent s'écrire sous la forme 2<sup>2<sup>n</sup></sup> + 1, avec n un entier naturel. On notera F<sub>n</sub> le nombre de Fermat de rang n égal à 2<sup>2<sup>n</sup></sup> + 1. Les premiers nombres de Fermat sont F₀ = 3, F₁ = 5, F₂ = 17, F₃ = 257, etc.</p><ol><li>Écrire la fonction pow qui, étant donnés deux entiers x et y, calcule x<sup>y</sup>. Pour ce faire, vous utiliserez la fonction x ** y, qui réalise bien x<sup>y</sup> mais où x et y doivent être des flottants. Il vous faudra également utiliser les fonctions de conversion float_of_int (de int vers float) et int_of_float (de float vers int).</li><li>Écrire la fonction fermat_nbr qui, étant donné un entier n, rend F<sub>n</sub>, c'est-à-dire le nombre de Fermat de rang n.</li><li>Écrire la fonction is_fermat qui, étant donné un entier p, teste si p est un nombre de Fermat, c'est-à-dire s'il existe un entier naturel n tel que p = F<sub>n</sub>. Pour ce faire, vous écrirez, au préalable, la fonction is_fermat_rec qui, étant donnés deux entiers p et n, teste s'il existe un nombre de Fermat égal à p de rang supérieur ou égal à n. Par exemple, (is_fermat_rec 15 2) s'évalue en false car F₂ = 17 > 15.</li><li>Écrire la fonction fermat_list qui, étant donné un entier n, rend la liste des n premiers nombres de Fermat (l'ordre de cette liste est libre et peut être croissant ou décroissant sur les nombres de Fermat).</li></ol>`,who:"Mon corrigé",go:"pf-rec-ex",
  hint:"Pour is_fermat_rec : calcule f = fermat_nbr n avec un let … in. Si f > p, c'est perdu ; sinon f = p, ou on essaie le rang n + 1.",
  sol:M(`let pow : int -> int -> int = fun x y ->
  int_of_float (float_of_int x ** float_of_int y)

let fermat_nbr : int -> int = function
  n -> pow 2 (pow 2 n) + 1

let rec is_fermat_rec : int -> int -> bool = fun p n ->
  let f = fermat_nbr n in
  if f > p then false
  else f = p || is_fermat_rec p (n + 1)

let is_fermat : int -> bool = function p -> is_fermat_rec p 0

let rec fermat_list : int -> int list = function
  n -> if n = 0 then []
       else fermat_nbr (n - 1) :: fermat_list (n - 1)
(* fermat_list 3 = [17; 5; 3] *)`)},
 {src:"Examen janvier 2024 · Ex. 1, questions 1 et 3",t:"Triplets de Pythagore",en:`<p>(En tête du sujet : une feuille A4 recto-verso autorisée, 2 h. « Dès qu'une fonction prendra plusieurs arguments (au moins deux), vous écrirez la fonction <b>sous sa forme curryfiée</b>. Lorsque vous définissez une fonction, il est inutile de donner sa signature, sauf si c'est demandé explicitement. »)</p><p>En arithmétique, un triplet pythagoricien ou triplet de Pythagore est un triplet (x, y, z) d'entiers naturels non nuls vérifiant la relation de Pythagore : x² + y² = z². Le triplet pythagoricien le plus connu est (3, 4, 5).</p><p><b>1.</b> Écrire la fonction est_pytha qui, étant donnés 3 entiers x, y et z, vérifie que le triplet (x, y, z) est un triplet pythagoricien. On ne vérifiera pas que les entiers x, y et z sont des entiers naturels.</p><p><b>2.</b> Voir l'annale « trouve_pytha », plus bas.</p><p><b>3.</b> Proclus de Lycie attribue à Pythagore la découverte de la formule générale (2n + 1, 2n² + 2n, 2n² + 2n + 1), où n est un entier strictement positif, qui permet de générer une infinité de triplets pythagoriciens. Écrire la fonction genere_pytha qui, étant donné un entier m, génère la liste de tous les triplets pythagoriciens (x, y, z) selon la formule précédente tels que x ≤ m, y ≤ m et z ≤ m. Par exemple, pour l'entier 50, la fonction rendra [(3, 4, 5); (5, 12, 13); (7, 24, 25); (9, 40, 41)].</p>`,who:"Mon corrigé, avec la même méthode que le corrigé officiel",go:"pf-listes-construire",
  hint:"Écris une fonction auxiliaire avec un paramètre n en plus, qui commence à 1. z est le plus grand des trois : on s'arrête dès que z > m.",
  sol:M(`let est_pytha : int -> int -> int -> bool = fun x y z ->
  x * x + y * y = z * z

let rec genere_rec : int -> int -> (int * int * int) list = fun n m ->
  let x = 2 * n + 1 and y = 2 * n * n + 2 * n and z = 2 * n * n + 2 * n + 1 in
  if z > m then []
  else (x, y, z) :: genere_rec (n + 1) m

let genere_pytha : int -> (int * int * int) list = function m -> genere_rec 1 m`)}];

/* ---------- quiz ---------- */
const quiz=[
 {q:"Quel est le type de 7 / 2 et sa valeur ?",o:["float, 3.5","int, 3","int, 4","erreur"],a:1,e:"7 et 2 sont des int, donc / est la division entière : elle ne garde que la partie entière. 7 ÷ 2 = 3,5, donc 7 / 2 vaut 3, de type int. Pour garder la virgule, il faut des float : 7. /. 2. vaut 3.5.",link:"pf-types"},
 {q:"Quelle expression est bien typée ?",o:["3 * 4.","7. mod 2.","7. /. 2.","7.2 / 2"],a:2,e:"Les opérateurs float prennent un point.",link:"pf-types"},
 {q:"Pourquoi « if 3/2 < 2 then 4 < 5 else 4 + 5 » est-il refusé ?",o:["3/2 n'est pas un entier","Les deux branches n'ont pas le même type","Il manque des parenthèses","< ne marche pas sur les entiers"],a:1,e:"bool d'un côté, int de l'autre.",link:"pf-if"},
 {q:"Signature de function (x, y) -> if y then x + 1 else 2 * x ?",o:["int -> bool -> int","int * bool -> int","bool * int -> int","'a * 'b -> int"],a:1,e:"Question du partiel 2021. Un seul paramètre : le couple (x, y). x + 1 oblige x à être un int. if y oblige y à être un bool. Les deux branches, x + 1 et 2 * x, sont des int : le résultat est un int. Signature : int * bool -> int.",link:"pf-signature"},
 {q:"Quelle est la signature de fun x y -> x < List.hd(y) ?",o:["int -> int list -> bool","'a -> 'a list -> bool","'a * 'a list -> bool","'a -> 'b -> bool"],a:1,e:"< compare deux valeurs du même type quelconque.",link:"pf-poly"},
 {q:"Dans une fonction récursive sur une liste li, quelle condition repère le plus souvent le cas de base ?",o:["li = 0","li = []","List.hd li = []","List.tl li"],a:1,e:"On teste si la liste est vide : c'est la plus petite liste possible, et List.tl en rapproche à chaque appel.",link:"pf-listes-rec"},
 {q:"somElem li calcule la somme des éléments de la liste li. Que manque-t-il dans « else List.hd li + somElem List.tl li » ?",o:["Rien : OCaml applique List.tl à li, puis somElem au résultat","Des parenthèses : somElem (List.tl li)","Un match : List.hd ne s'utilise que dans un filtrage","Un ;; à la fin de la ligne"],a:1,e:"Sinon OCaml passe List.tl comme argument à somElem.",link:"pf-listes-rec"},
 {q:"tousPairs li teste si tous les éléments de la liste li sont pairs. Que vaut tousPairs [] ?",o:["false","true","0","[]"],a:1,e:"« Tous » sur la liste vide : vrai, et on combine avec &&.",link:"pf-listes-tests"},
 {q:"On écrit une fonction récursive maxListe li, qui renvoie le plus grand élément d'une liste non vide. Quelle condition repère le cas de base, celui où on répond sans appel récursif ?",o:["li = [] : la liste est vide","List.tl li = [] : la liste n'a qu'un élément","List.hd li = 0 : le premier élément vaut 0","max li"],a:1,e:"La liste n'est jamais vide : le cas le plus simple est donc la liste à un seul élément, dont le plus grand élément est List.hd li. On la reconnaît à List.tl li = [].",link:"pf-listes-tests"},
 {q:"liPairs li renvoie la liste des éléments pairs de li. Dans sa définition récursive, que renvoie-t-on quand le premier élément, List.hd li, est pair ?",o:["liPairs (List.tl li)","List.hd li :: liPairs (List.tl li)","List.hd li + liPairs (List.tl li)","[List.hd li]"],a:1,e:"On garde le premier élément : on le place devant, avec ::, la liste des éléments pairs du reste.",link:"pf-listes-construire"},
 {q:"En OCaml, que vaut 8 :: 3 ?",o:["[8; 3]","erreur de type","[8]","(8, 3)"],a:1,e:"À droite de ::, il faut une liste : 8 :: [3].",link:"pf-listes"},
 {q:"Quel est le type d'une fonction curryfiée qui prend deux entiers et renvoie un entier ?",o:["int * int -> int","int -> int -> int","(int, int) -> int","int list -> int"],a:1,e:"Curryfiée : les paramètres l'un après l'autre, une flèche par paramètre. On l'appelle par f a b. Le type int * int -> int est celui d'une fonction qui prend un couple.",link:"pf-fonctions"},
 {q:"Que vaut (8/3) :: (8 mod 3) :: [] ?",o:["[2.66; 2]","[2; 2]","[2; 3]","erreur"],a:1,e:"8 / 3 = 2 : la division entière coupe la virgule (8 ÷ 3 = 2,66…). 8 mod 3 = 2 : le reste, car 8 = 3 × 2 + 2. Les :: placent 2, puis 2, devant la liste vide : [2; 2], une int list.",link:"pf-listes"},
 {q:"Que vaut List.hd [\"un\"; \"deux\"] < \"trois\" ?",o:["true","false","erreur","\"un\""],a:1,e:"Ordre alphabétique : u après t.",link:"pf-types"},
 {q:"Que manque-t-il dans « let f n = if n = 0 then 0 else n + f (n - 1) » ?",o:["Un else","Le mot rec","Un match","Rien"],a:1,e:"Sans rec, f ne se connaît pas.",link:"pf-rec"},
 {q:"Pour une fonction récursive qui calcule un produit, le cas de base renvoie…",o:["0","1","n","[]"],a:1,e:"Élément neutre de la multiplication.",link:"pf-rec-ex"},
 {q:"Le cas de base d'une fonction qui fabrique une liste renvoie le plus souvent…",o:["0","[]","true","1"],a:1,e:"Une liste vide, à laquelle on ajoute les éléments avec ::.",link:"pf-listes-construire"},
 {q:"Dans un match, quel cas est choisi ?",o:["Le dernier qui correspond","Le premier qui correspond, de haut en bas","Le plus précis","Tous ceux qui correspondent"],a:1,e:"Le match essaie les cas dans l'ordre, de haut en bas, et prend le premier qui correspond ; les suivants sont ignorés. Un cas général (comme _ ou x) placé en premier cache donc tous ceux d'en dessous : mets les cas particuliers avant les cas généraux.",link:"pf-match"},
 {q:"Quel est le type de [[1; 2]; []; [8]] ?",o:["int list","int list list","'a list","erreur"],a:1,e:"Une liste de listes d'entiers.",link:"pf-lili"},
 {q:"En OCaml, que fait x :: li ?",o:["Ajoute x à la fin","Ajoute x au début","Colle deux listes","Supprime x"],a:1,e:"x est ajouté devant : 7 :: [2; 3] vaut [7; 2; 3].",link:"pf-listes"},
 {q:"Quel est le type de List.hd ?",o:["int list -> int","'a list -> 'a","'a -> 'a list","'a list -> 'a list"],a:1,e:"List.hd marche pour une liste de n'importe quel type 'a, et rend un élément de ce type : elle est polymorphe.",link:"pf-poly"},
 {q:"Que vaut let a = 1 and b = 1 and c = 2 in a = b = c ?",o:["true","false","erreur de type","1"],a:2,e:"(a = b) = c compare un bool à un int.",link:"pf-let"},
 {q:"On écrit une fonction récursive queDesUn n : elle renvoie true si tous les chiffres de l'entier n sont des 1 (comme 111), false sinon (comme 2312). Elle regarde le dernier chiffre, n mod 10, puis se rappelle sur n / 10. Quel est le cas de base ?",o:["n = 0 : renvoyer true","n < 10 : renvoyer n = 1","n = 1 : renvoyer true, et rien d'autre","n mod 10 = 1 : renvoyer true"],a:1,e:"Quand n < 10, il ne reste qu'un chiffre : la réponse est true s'il vaut 1 et false sinon, c'est-à-dire la valeur de n = 1. Avec « n mod 10 = 1 : renvoyer true », 21 serait accepté alors qu'il contient un 2.",link:"pf-rec-ex"}];

const recettes=({sec})=>`<div class="title-row"><h1>Recettes pas à pas</h1></div><details class="aide"><summary aria-label="Aide" title="Aide"></summary><p class="lead">Le contrôle est sur papier : pas d'OCaml pour te signaler une erreur. Applique ces étapes dans l'ordre, pour chaque fonction.</p></details>
 ${sec(1,"Écrire une fonction récursive en 5 étapes",`<div class="recipe"><ol>
  <li><b>La signature d'abord.</b> Quels paramètres, de quels types, et quel résultat ? Écris-la dans la définition, comme dans le cours : <code>let rec somElem : int list -> int = function li -></code>. Plusieurs paramètres : forme curryfiée, <code>fun n i -></code>.</li>
  <li><b>Le cas de base.</b> Que vaut la fonction pour la liste vide (ou pour n = 0, i = 0) ? Sers-toi d'un exemple de l'énoncé : somElem [] = 0.</li>
  <li><b>Le cas général.</b> Suppose que l'appel sur List.tl li (ou n − 1) donne la bonne réponse. Comment obtenir la réponse pour li à partir de List.hd li ? somElem [6; 9; 5] = 6 + somElem [9; 5].</li>
  <li><b>Traduis</b> : <code>if li = [] then (cas de base) else (… List.hd li … f (List.tl li) …)</code>.</li>
  <li><b>Déroule un exemple</b> de l'énoncé à la main, comme dans les fiches. Si tu ne retombes pas sur le résultat attendu, c'est le cas de base ou le cas général qui est faux.</li></ol></div>`)}
 ${sec(2,"Ce que dit l'énoncé, ce que tu écris",`<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>L'énoncé demande</th><th>Cas de base</th><th>Cas général</th></tr></thead><tbody>
  <tr><td>une somme, une longueur, un nombre de…</td><td><code>0</code></td><td><code>… + f (List.tl li)</code></td></tr>
  <tr><td>un produit</td><td><code>1</code></td><td><code>… * f (List.tl li)</code></td></tr>
  <tr><td>« tous les éléments vérifient… »</td><td><code>true</code></td><td><code>(test sur List.hd li) && f (List.tl li)</code></td></tr>
  <tr><td>« il existe un élément qui… »</td><td><code>false</code></td><td><code>(test sur List.hd li) || f (List.tl li)</code></td></tr>
  <tr><td>une liste : garder certains éléments</td><td><code>[]</code></td><td><code>if (test) then List.hd li :: f (List.tl li) else f (List.tl li)</code></td></tr>
  <tr><td>une liste : transformer chaque élément</td><td><code>[]</code></td><td><code>(calcul sur List.hd li) :: f (List.tl li)</code></td></tr>
  <tr><td>une liste non vide (max, dernier)</td><td><code>if List.tl li = [] then List.hd li</code></td><td><code>… f (List.tl li) …</code></td></tr>
  <tr><td>les chiffres d'un entier</td><td><code>if n &lt; 10 then …</code></td><td><code>… n mod 10 … f (n / 10)</code></td></tr>
  <tr><td>les diviseurs de n jusqu'à i</td><td><code>if i = 0 then …</code></td><td><code>if n mod i = 0 then … f n (i - 1) else f n (i - 1)</code></td></tr></tbody></table></div>`)}
 ${sec(3,"Trouver un type ou une valeur",`<div class="recipe"><ol><li>Regarde les opérateurs : + - * / mod veulent des int, +. -. *. /. des float, && || not des bool, ^ des string.</li><li>Les deux branches d'un if ont le même type ; la condition est un bool.</li><li>À droite de ::, une liste ; à gauche, un élément du même type que ceux de la liste.</li><li>Calcule la valeur étape par étape, en écrivant chaque résultat intermédiaire.</li></ol><p>Entraîne-toi avec <a href="#/p/types">l'entraînement types et valeurs</a>.</p></div>`)}
 ${sec(4,"Avant de rendre ta copie",`<div class="paper"><b>Pour chaque fonction, vérifie :</b><ul><li>le mot <code>rec</code> si la fonction s'appelle elle-même ;</li><li>la signature écrite (et cohérente : int list, pas int) ;</li><li>la forme curryfiée dès qu'il y a deux paramètres ;</li><li>des parenthèses autour de chaque argument calculé : <code>f (List.tl li)</code>, <code>f (n - 1)</code> ;</li><li>un <code>else</code> pour chaque <code>if</code>, et le même type dans les deux branches ;</li><li>pas de List.hd sans avoir testé que la liste n'est pas vide ;</li><li>les opérateurs à point pour les float : <code>+.</code>, <code>*.</code>.</li></ul></div>`)}`;
const feuille=({sec})=>`<div class="title-row"><h1>Ma feuille à recopier</h1></div>
<details class="aide"><summary aria-label="Aide" title="Aide"></summary><p class="lead">Pas d'imprimante : cette feuille est faite pour être recopiée à la main, en écrivant gros. Chaque ligne du modèle est une ligne de ta feuille. Ce que veut dire chaque ligne, avec des exemples : <a href="#/pf/p/feuille2">Ma feuille expliquée</a>.</p></details>
${sec(1,"Quel format",`<p>Le mail du prof (5 novembre) le dit : « Le seul document autorisé est une feuille A4 recto-verso. » Donc une feuille <b>A4</b>, écrite des deux côtés, tenue en hauteur. Ce n'est pas A5 : tu as deux fois plus de place qu'en algo.</p>`)}
${sec(2,"Recto : les règles (36 lignes)",W.code(`TYPES
int: + - * / mod      7/2 = 3
float: +. -. *. /.    2. et 3.5
jamais int et float mélangés
float_of_int 3 = 3.   int_of_float 2.9 = 2
bool: && || not     = <> < > <= >=
string: "ab" ^ "c"
if c then a else b : c bool, a b même type
let a = 1 and b = 2 in ..  (b ne voit pas a)
FONCTIONS
function x -> ..   1 paramètre ou 1 couple
fun x y -> ..      plusieurs paramètres
let f : int -> int = function n -> 2*n + 1
let g : int * int -> bool =
  function (x, y) -> x < y       g (2, 3)
let h : int -> int -> int =
  fun a b -> a + b               h 2 3
signature: types paramètres -> résultat
RÉCURSIVITÉ  (let rec)
let rec f : int -> int = function n ->
  if n = 0 then base else .. f (n - 1) ..
f (n - 1) avec parenthèses
base: somme 0, produit 1, liste [],
  tous true, existe false
chiffres: n mod 10 dernier chiffre,
  n / 10 le reste, base n < 10
LISTES  [2; 3; 5]   [] vide
x :: li devant    li @ [x] à la fin
List.hd li premier   List.tl li le reste
let rec g : int list -> int = function li ->
  if li = [] then base
  else .. List.hd li .. g (List.tl li) ..
garder: List.hd li :: g (List.tl li)
enlever: g (List.tl li)
tous: test && g (..)  existe: test || g (..)
liste non vide: base List.tl li = []`,"txt"))}
${sec(3,"Verso : des modèles complets (42 lignes)",W.code(`MODÈLES (partiel 2021)
let memeParite : int * int -> bool =
  function (a, b) -> a mod 2 = b mod 2
let rec queDesUn : int -> bool = function n ->
  if n < 10 then n = 1
  else n mod 10 = 1 && queDesUn (n / 10)
(* produit des diviseurs de n qui sont <= i *)
let rec prodDiv : int -> int -> int = fun n i ->
  if i = 0 then 1
  else if n mod i = 0 then i * prodDiv n (i - 1)
  else prodDiv n (i - 1)
let rec somElem : int list -> int =
  function li -> if li = [] then 0
  else List.hd li + somElem (List.tl li)
let rec liPairs : int list -> int list =
  function li -> if li = [] then []
  else if List.hd li mod 2 = 0
  then List.hd li :: liPairs (List.tl li)
  else liPairs (List.tl li)
(* les n premiers éléments de li *)
let rec prefLong : int list -> int -> int list =
  fun li n -> if li = [] || n = 0 then []
  else List.hd li ::
       prefLong (List.tl li) (n - 1)
TYPE ET VALEUR
(8/3) :: (8 mod 3) :: []    int list  [2; 2]
List.hd [3.5; 1.] > 2.      bool  true
3 * 4.     erreur: int et float
if x then y else 3 : int (x bool, y int)
function (x, y) -> if y then x+1 else 2*x
     int * bool -> int
"100" < "2"   bool  true (lettre par lettre)
[1; 2.]    erreur: un seul type par liste
AU CAS OÙ  'a = n'importe quel type
List.hd : 'a list -> 'a
fun n x -> .. x renvoyé sans calcul
     int -> 'a -> 'a
PIÈGES
oublier rec ; f n - 1 sans parenthèses
[2, 3] = un seul élément (un couple)
if sans else ; = pour comparer (pas ==)
2 paramètres ou plus : curryfiée (fun)`,"txt"))}
${sec(4,"Comment la lire",`<p>« .. » remplace ce que tu écris toi-même, « base » la valeur du cas de base. Les modèles du verso sont les fonctions du partiel de 2021, avec mes corrigés : le jour du contrôle, cherche celui qui ressemble le plus à la question (un test sur les chiffres : queDesUn ; un calcul sur les diviseurs : prodDiv ; une somme sur une liste : somElem ; une liste à fabriquer : liPairs ou prefLong) et adapte-le.</p>`)}`;
const F2T=(head,rows,cc=[0,1])=>`<div style="overflow-x:auto"><table class="tbl"><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td>${cc.includes(i)?`<code>${esc(c)}</code>`:c.replace(/<(?![a-z\/])/g,"&lt;")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const F2V=(head,rows)=>F2T(head,rows,[0,1]);
const F2Q=(q,code,ok,ex)=>`<div class="qbox mq" data-code data-ok="${esc(ok.join("§")).replace(/"/g,"&quot;")}"><p class="qtxt">${q}</p>${code?M(code):""}<div class="mq-row"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse" aria-label="Ta réponse"><button type="button" class="btn pri" data-mq="ok">Valider</button><button type="button" class="btn" data-mq="voir">Voir la réponse</button></div><div class="verdict" hidden></div><div class="expl" hidden><b>La réponse : <code>${esc(ok[0])}</code></b><br>${ex}</div></div>`;
const F2E=(titre,ligne,sens,corps)=>`<h3>${titre}</h3><p class="muted">Sur ta feuille :</p>${M(ligne)}<p><b>Ce que ça veut dire.</b> ${sens}</p>${corps}`;
const F2Z=(...q)=>`<p><b>Mini-quiz.</b> Écris ta réponse, puis « Valider ».</p><div style="display:grid;gap:12px;grid-template-columns:minmax(0,1fr)">${q.join("")}</div>`;
const feuille2=({sec})=>[
`<div class="title-row"><h1>Ma feuille expliquée</h1></div>
<details class="aide"><summary aria-label="Aide" title="Aide"></summary><p class="lead">Ta feuille A4, morceau par morceau. Pour chaque morceau : la ligne de ta feuille, ce qu'elle veut dire, beaucoup d'exemples, le piège, puis un mini-quiz pour vérifier que tu as compris. Cette page n'est pas à recopier : tu recopies <a href="#/pf/p/feuille">Ma feuille à recopier</a>.</p></details>
<p>Dans les quiz, écris la réponse comme OCaml l'écrirait : <code>[1; 2]</code> pour une liste, <code>3.</code> pour un float, <code>int -> bool</code> pour une signature. Les espaces ne comptent pas.</p>`,

sec(1,"Les règles d'OCaml à connaître avant tout",`<ol>
<li><b>OCaml calcule des expressions.</b> Une expression, c'est un calcul. Elle a une <b>valeur</b> (le résultat) et un <b>type</b> (la sorte de résultat).</li>
<li><b>Chaque chose a un seul type, et OCaml ne mélange jamais les types.</b> La plupart des erreurs du CC viennent de là.</li>
<li><b>let donne un nom, pour toujours.</b> Il n'y a pas de variable qui change, pas de boucle pour, pas de tant que.</li>
<li><b>Pour répéter, on utilise la récursivité</b> : une fonction qui s'appelle elle-même (let rec).</li>
<li><b>Pour appeler une fonction : son nom, un espace, l'argument.</b> Les parenthèses servent seulement à regrouper un calcul.</li>
<li><b>= compare.</b> Il pose une question et répond true ou false.</li></ol>
<p><b>Les types que tu vas croiser :</b></p>`+
F2T(["Tu écris","Ça vaut","Type","Ce que c'est"],[
["3 + 4","7","int","un entier"],
["2.5 +. 1.","3.5","float","un nombre à virgule"],
["3 < 5","true","bool","vrai ou faux"],
['"ab" ^ "c"','"abc"',"string","du texte"],
["[1; 2]","[1; 2]","int list","une liste d'entiers"],
["(2, true)","(2, true)","int * bool","un couple"]],[0,1,2])+
`<p><b>Appeler une fonction :</b></p>`+F2T(["Tu écris","Ce que ça fait"],[
["f 3","appelle f avec 3"],
["f (n - 1)","appelle f avec n − 1"],
["f n - 1","appelle f avec n, puis enlève 1 au résultat (le piège)"],
["g (2, 3)","appelle g avec le couple (2, 3)"],
["h 2 3","appelle h avec 2, puis avec 3"]],[0])+
F2Z(F2Q("Quel est le type de cette expression ?","10 > 3",["bool"],"Une comparaison répond vrai ou faux : son type est bool. Sa valeur est true."),
F2Q("Que vaut cette expression ?","4 * 5 - 2",["18"],"La multiplication passe avant la soustraction : 4 * 5 = 20, puis 20 − 2 = 18."),
F2Q("Quel est le type de cette expression ?",'"bonjour"',["string"],"Du texte entre guillemets : c'est un string."))),

sec(2,"Recto : les types",
F2E("Les entiers : int","int: + - * / mod      7/2 = 3","Les int sont les nombres sans virgule. <b>/ coupe la virgule</b> (on garde seulement la partie entière). <b>mod donne le reste</b> de la division.",
F2V(["Tu écris","Ça vaut","Pourquoi"],[
["7 / 2","3","7 ÷ 2 = 3,5, on coupe la virgule"],
["2 / 5","0","2 ÷ 5 = 0,4, on coupe : 0"],
["10 / 3","3","10 ÷ 3 = 3,33…"],
["7 mod 2","1","7 = 2 × 3 + 1 : il reste 1"],
["10 mod 3","1","10 = 3 × 3 + 1"],
["12 mod 4","0","12 = 4 × 3 : il ne reste rien"],
["4725 mod 10","5","le reste par 10, c'est le dernier chiffre"],
["4725 / 10","472","on enlève le dernier chiffre"]])+
`<p><b>À quoi sert mod :</b></p>`+F2T(["Tu écris","Ça veut dire"],[
["n mod 2 = 0","n est pair"],
["n mod 2 = 1","n est impair"],
["n mod 3 = 0","n est divisible par 3"],
["n mod 10","le dernier chiffre de n"]],[0])+
`<p><b>Le piège.</b> Avec des int, 7 / 2 ne vaut pas 3,5. C'est 3.</p>`+
F2Z(F2Q("Que vaut cette expression ?","17 / 5",["3"],"17 ÷ 5 = 3,4. Avec des int, on coupe la virgule : 3."),
F2Q("Que vaut cette expression ?","17 mod 5",["2"],"17 = 5 × 3 + 2 : il reste 2."),
F2Q("Que vaut cette expression ?","9 mod 2",["1"],"9 = 2 × 4 + 1 : il reste 1. C'est normal, 9 est impair.")))+

F2E("Les nombres à virgule : float","float: +. -. *. /.    2. et 3.5","Un float s'écrit <b>toujours avec un point</b> : 2. ou 3.5. Ses opérations ont aussi un point : +. -. *. /.",
F2V(["Tu écris","Ça vaut","Pourquoi"],[
["2.5 +. 1.","3.5","addition de float : +. avec un point"],
["3. *. 2.","6.","le résultat est un float, il garde son point"],
["7. /. 2.","3.5","avec des float, la division garde la virgule"],
["10. -. 0.5","9.5",""],
["3.5 > 2.","true","les comparaisons n'ont pas de point"]])+
`<p><b>Le piège.</b> 2 et 2. ne sont pas la même chose : 2 est un int, 2. est un float.</p>`+
F2Z(F2Q("Que vaut cette expression ?","7. /. 2.",["3.5"],"Ce sont des float : la division garde la virgule. 3.5."),
F2Q("Que vaut cette expression ?","1.5 +. 1.5",["3.","3.0"],"1,5 + 1,5 = 3. Le résultat est un float, donc il s'écrit 3. avec un point.")))+

F2E("Ne jamais mélanger int et float","jamais int et float mélangés","Un calcul avec un int et un float est une <b>erreur</b>. Il faut deux int avec + - * /, ou deux float avec +. -. *. /.",
F2V(["Tu écris","Ça vaut","Pourquoi"],[
["3 + 2","5","deux int, opération des int : bon"],
["3. +. 2.5","5.5","deux float, opération des float : bon"],
["3 + 2.5","erreur","2.5 n'est pas un int"],
["3 +. 2.5","erreur","3 n'est pas un float"],
["2 * 3.","erreur","3. n'est pas un int"]])+
`<p><b>Le piège.</b> Au CC, une question « type et valeur » cache souvent ce piège. La bonne réponse est alors « erreur de type ».</p>`+
F2Z(F2Q("Que vaut cette expression ?","4 + 1.",["erreur","~erreur"],"4 est un int, 1. est un float : on ne peut pas les additionner. C'est une erreur de type."),
F2Q("Que vaut cette expression ?","4. +. 1.",["5.","5.0"],"Deux float avec +. : le résultat est le float 5.")))+

F2E("Passer de l'un à l'autre","float_of_int 3 = 3.   int_of_float 2.9 = 2","float_of_int transforme un int en float. int_of_float transforme un float en int, <b>en coupant</b> la virgule (sans arrondir).",
F2V(["Tu écris","Ça vaut","Pourquoi"],[
["float_of_int 3","3.","le même nombre, en float"],
["int_of_float 2.9","2","on coupe : 2,9 devient 2, pas 3"],
["int_of_float 7.5","7",""],
["float_of_int 7 /. 2.","3.5","on transforme 7 en 7., puis division de float"]])+
F2Z(F2Q("Que vaut cette expression ?","int_of_float 9.99",["9"],"int_of_float coupe la virgule, il n'arrondit pas : 9."),
F2Q("Que vaut cette expression ?","float_of_int 5",["5.","5.0"],"Le même nombre, transformé en float : 5. avec un point.")))+

F2E("Vrai ou faux : bool","bool: && || not     = <> < > <= >=","Un bool vaut true (vrai) ou false (faux). <b>&amp;&amp;</b> veut dire « et » : il faut que les deux soient vrais. <b>||</b> veut dire « ou » : il suffit qu'un des deux soit vrai. <b>not</b> inverse.",
F2V(["Tu écris","Ça vaut","Pourquoi"],[
["true && false","false","« et » : il faut les deux"],
["true || false","true","« ou » : un seul suffit"],
["not true","false","not inverse"],
["3 <> 4","true","<> veut dire « différent de »"],
["3 <= 3","true","<= veut dire « plus petit ou égal »"],
["5 > 2 && 1 > 4","false","5 > 2 est vrai, mais 1 > 4 est faux"],
["5 > 2 || 1 > 4","true","5 > 2 est vrai, ça suffit"]])+
F2Z(F2Q("Que vaut cette expression ?","2 < 3 || 5 < 1",["true"],"2 < 3 est vrai. Avec || (ou), un seul vrai suffit : true."),
F2Q("Que vaut cette expression ?","not (4 = 4)",["false"],"4 = 4 est vrai, et not inverse : false."),
F2Q("Que vaut cette expression ?","6 <> 6",["false"],"<> veut dire « différent de ». 6 n'est pas différent de 6 : false.")))+

F2E("Le texte : string",'string: "ab" ^ "c"',"Un string est du texte entre guillemets. <b>^ colle</b> deux textes l'un après l'autre. Deux textes se comparent <b>lettre par lettre</b>, comme dans un dictionnaire.",
F2V(["Tu écris","Ça vaut","Pourquoi"],[
['"ab" ^ "c"','"abc"',"on colle"],
['"bon" ^ "jour"','"bonjour"',""],
['"12" ^ "3"','"123"',"ce sont des textes : on colle, on n'additionne pas"],
['"100" < "2"',"true","1re lettre : 1 vient avant 2, c'est fini"],
['"chat" < "chien"',"true","c = c, h = h, puis a vient avant i"]])+
F2Z(F2Q("Que vaut cette expression ?",'"ab" ^ "ab"',['"abab"'],"^ colle les deux textes : \"abab\"."),
F2Q("Que vaut cette expression ?",'"9" < "10"',["false"],"Lettre par lettre : on compare d'abord \"9\" et \"1\". 9 vient après 1, donc \"9\" n'est pas plus petit : false. Ce sont des textes, pas des nombres.")))+

F2E("if … then … else","if c then a else b : c bool, a b même type","if pose une question c (un bool). Si la réponse est vraie, le if vaut a ; sinon il vaut b. Le else est <b>obligatoire</b>, et a et b ont <b>le même type</b>.",
F2V(["Tu écris","Ça vaut","Pourquoi"],[
['if 5 > 3 then "oui" else "non"','"oui"',"5 > 3 est vrai : on prend la partie then"],
["if 2 > 3 then 10 else 20","20","2 > 3 est faux : on prend la partie else"],
["if true then 1 else 2.5","erreur","un int d'un côté, un float de l'autre"],
["if 3 then 1 else 2","erreur","3 n'est pas un bool : on ne peut pas poser la question"]])+
F2Z(F2Q("Que vaut cette expression ?",'if 4 mod 2 = 0 then "pair" else "impair"',['"pair"'],"4 mod 2 = 0 est vrai (4 est pair), donc on prend la partie then : \"pair\"."),
F2Q("Quel est le type de cette expression ?","if 1 < 2 then 3. else 4.",["float"],"Les deux branches sont des float (3. et 4.) : le if tout entier est un float.")))+

F2E("let … in","let a = 1 and b = 2 in ..  (b ne voit pas a)","let … in donne un nom à une valeur, pour le calcul qui suit le in. Avec and, on définit plusieurs noms en même temps.",
F2V(["Tu écris","Ça vaut","Pourquoi"],[
["let a = 1 in a + 2","3","a vaut 1, donc a + 2 = 3"],
["let a = 2 and b = 5 in a * b","10","a vaut 2, b vaut 5"],
["let a = 1 in let b = a + 1 in a + b","3","b = 1 + 1 = 2, puis 1 + 2 = 3"],
["let a = 1 and b = a + 1 in b","erreur","avec and, b ne connaît pas encore a"]])+
`<p><b>Le piège.</b> Si b a besoin de a, n'utilise pas and : enchaîne deux let … in.</p>`+
F2Z(F2Q("Que vaut cette expression ?","let x = 4 in x * x",["16"],"x vaut 4, donc x * x = 16."),
F2Q("Que vaut cette expression ?","let a = 3 in let b = a * 2 in a + b",["9"],"a = 3, puis b = 3 × 2 = 6, puis a + b = 9.")))),

sec(3,"Recto : les fonctions",
F2E("function : un seul paramètre, ou un couple","function x -> ..   1 paramètre ou 1 couple","function x -> … fabrique une fonction : « je reçois x, je rends … ». Elle n'accepte qu'<b>un</b> paramètre. Pour lui en donner deux, on les met dans un <b>couple</b> : (x, y), avec une virgule.",
M(`let double = function x -> 2 * x
double 5        (* vaut 10 *)
double 0        (* vaut 0 *)

let somme2 = function (x, y) -> x + y
somme2 (3, 4)   (* vaut 7 *)
somme2 (10, 1)  (* vaut 11 *)`)+
`<p>(* … *) est un commentaire : OCaml ne le lit pas.</p>`+
F2Z(F2Q("Que vaut triple 4 ?","let triple = function x -> 3 * x",["12"],"triple reçoit 4 et rend 3 × 4 = 12."),
F2Q("Que vaut f (10, 3) ?","let f = function (a, b) -> a - b",["7"],"f reçoit le couple (10, 3) : a = 10, b = 3. Elle rend 10 − 3 = 7.")))+

F2E("fun : plusieurs paramètres","fun x y -> ..      plusieurs paramètres","fun accepte plusieurs paramètres, séparés par des espaces. On l'appelle aussi avec des espaces, sans virgule. On dit que la fonction est « curryfiée ».",
M(`let plus = fun a b -> a + b
plus 2 3        (* vaut 5 *)

let moins = fun a b -> a - b
moins 10 4      (* vaut 6 *)`)+
`<p><b>Comment choisir au CC : regarde les exemples de l'énoncé.</b></p>`+F2T(["L'énoncé écrit","Donc","Tu écris"],[
["parite(2,7)","une virgule : un couple","function (x, y) -> …"],
["mult 3 4","des espaces : deux paramètres","fun n m -> …"]],[0,2])+
F2Z(F2Q("L'énoncé dit : « plusGrand(4, 9) vaut 9 ». Tu écris function (a, b) ou fun a b ?","",["function (a, b)","function","function (x, y)","couple"],"Il y a une virgule entre 4 et 9 : c'est un couple. Donc function (a, b) -> …"),
F2Q("L'énoncé dit : « puissance 2 3 vaut 8 ». Tu écris function (a, b) ou fun a b ?","",["fun a b","fun","fun x y","fun n m"],"Il n'y a pas de virgule : deux paramètres séparés par un espace. Donc fun a b -> …")))+

F2E("Lire une signature","let f : int -> int = function n -> 2*n + 1","La partie « : int -> int » est la <b>signature</b>. Elle dit ce que la fonction reçoit et ce qu'elle rend. Les types avant les flèches sont les paramètres ; le <b>dernier</b> est le résultat. Les sujets demandent de l'écrire : mets-la toujours.",
F2T(["Signature","Se lit"],[
["int -> int","reçoit un int, rend un int"],
["int -> bool","reçoit un int, rend un bool"],
["int * int -> bool","reçoit un couple de deux int, rend un bool (ici * veut dire « et »)"],
["int -> int -> int","reçoit un int, puis un int, rend un int"],
["int list -> int","reçoit une liste d'int, rend un int"],
["float list -> float","reçoit une liste de float, rend un float"]],[0])+
M(`let g : int * int -> bool =
  function (x, y) -> x < y
g (2, 3)        (* vaut true *)

let h : int -> int -> int =
  fun a b -> a + b
h 2 3           (* vaut 5 *)`)+
F2Z(F2Q("Quelle est la signature de cette fonction ?","function n -> n mod 2 = 0",["int -> bool"],"n mod 2 : n est un int. On rend une comparaison (= 0), donc un bool. Signature : int -> bool."),
F2Q("Quelle est la signature de cette fonction ?","fun a b -> a + b",["int -> int -> int"],"Deux paramètres (fun a b). a + b avec + : a et b sont des int, et le résultat aussi. Signature : int -> int -> int."),
F2Q("Quelle est la signature de cette fonction ?","function (x, y) -> x *. y",["float * float -> float"],"Un couple. *. avec un point : x et y sont des float, le résultat aussi. Signature : float * float -> float.")))+

F2E("Trouver une signature : la méthode","signature: types paramètres -> résultat","Trois questions, dans l'ordre.",
`<ol><li><b>Combien de paramètres, et sous quelle forme ?</b> function (x, y) : un couple. fun a b : plusieurs.</li><li><b>Le type de chaque paramètre</b> : regarde ce qu'on en fait.</li><li><b>Le type du résultat</b> : celui de ce que la fonction rend.</li></ol>`+
F2T(["Ce qu'on fait avec x","Donc x est"],[
["x + 1, x * 2, x mod 2","int"],
["x +. 1., x *. 2.","float"],
["if x then …, x && …","bool"],
["List.hd x, List.tl x","une liste"],
['x ^ "a"',"string"]],[0])+
`<p><b>Exemple, en entier.</b></p>`+M(`function (x, y) -> x * 2 < List.hd y`)+
`<ol><li>Un couple (x, y).</li><li>x * 2 : x est un int. List.hd y est comparé à x * 2, un int : y est une liste d'int, int list.</li><li>On rend une comparaison : un bool.</li></ol><p>Signature : <code>int * int list -> bool</code>.</p>`+
F2Z(F2Q("Quelle est la signature de cette fonction ?","function (a, b) -> if a > 0 then b else b +. 1.",["int * float -> float"],"Un couple. a > 0 : a est un int. b +. 1. : b est un float. On rend b ou b +. 1., des float. Signature : int * float -> float."),
F2Q("Quelle est la signature de cette fonction ?","fun li x -> List.hd li + x",["int list -> int -> int"],"Deux paramètres. List.hd li : li est une liste. List.hd li + x avec + : tout est int, donc li est une int list et x un int. On rend un int. Signature : int list -> int -> int.")))),

sec(4,"Recto : la récursivité",
F2E("let rec et le squelette","let rec f : int -> int = function n ->\n  if n = 0 then base else .. f (n - 1) ..","Une fonction récursive s'appelle elle-même. Il faut écrire <b>let rec</b>. Deux cas : quand n = 0, on donne la réponse directement (la « base ») ; sinon, on fait confiance à f (n - 1) et on s'en sert pour fabriquer la réponse pour n.",
`<p><b>Exemple 1 : la somme 1 + 2 + … + n.</b></p>`+M(`let rec somme : int -> int = function n ->
  if n = 0 then 0
  else n + somme (n - 1)`)+`<p>Ce que calcule somme 3, ligne par ligne :</p>`+M(`somme 3
= 3 + somme 2
= 3 + 2 + somme 1
= 3 + 2 + 1 + somme 0
= 3 + 2 + 1 + 0
= 6`)+
`<p><b>Exemple 2 : le produit 1 × 2 × … × n</b> (on l'appelle factorielle).</p>`+M(`let rec fact : int -> int = function n ->
  if n = 0 then 1
  else n * fact (n - 1)`)+M(`fact 4
= 4 * fact 3
= 4 * 3 * fact 2
= 4 * 3 * 2 * fact 1
= 4 * 3 * 2 * 1 * fact 0
= 4 * 3 * 2 * 1 * 1
= 24`)+
`<p><b>Le piège.</b> Sans rec, OCaml ne connaît pas encore le nom de la fonction quand il lit son corps : il répond « Unbound value ».</p>`+
F2Z(F2Q("Que vaut f 3 ?","let rec f = function n ->\n  if n = 0 then 0 else 2 + f (n - 1)",["6"],"f 3 = 2 + f 2 = 2 + 2 + f 1 = 2 + 2 + 2 + f 0 = 2 + 2 + 2 + 0 = 6."),
F2Q("Que vaut g 2 ?","let rec g = function n ->\n  if n = 0 then 1 else 3 * g (n - 1)",["9"],"g 2 = 3 * g 1 = 3 * 3 * g 0 = 3 * 3 * 1 = 9.")))+

F2E("Les parenthèses de f (n - 1)","f (n - 1) avec parenthèses","Un appel de fonction passe toujours avant les calculs autour. Sans parenthèses, f n - 1 se lit (f n) - 1.",
F2T(["Tu écris","OCaml comprend","Résultat"],[
["f (n - 1)","appelle f avec n − 1","bon"],
["f n - 1","appelle f avec n, puis enlève 1","f se rappelle avec n, encore et encore : ne s'arrête jamais"]],[0])+
F2Z(F2Q("Que se passe-t-il quand on calcule f 2 ?","let rec f = function n ->\n  if n = 0 then 0 else 1 + f n - 1",["ça ne s'arrête jamais","~boucle","~infini","~jamais","~arrêtepas","~arretepas"],"f n - 1 se lit (f n) - 1. Donc f 2 appelle f 2, qui appelle f 2… La fonction ne s'arrête jamais. Il fallait écrire f (n - 1).")))+

F2E("Que rendre dans le cas de base ?","base: somme 0, produit 1, liste [],\n  tous true, existe false","La base est la valeur qui ne change rien au calcul.",
F2T(["Ce qu'on calcule","Base","Pourquoi"],[
["une somme","0","ajouter 0 ne change rien"],
["un produit","1","multiplier par 1 ne change rien (avec 0, tout vaudrait 0)"],
["un nombre d'éléments","0","une liste vide a 0 élément"],
["une liste qu'on fabrique","[]","on part de la liste vide"],
["« tous vérifient … »","true","dans une liste vide, personne ne contredit"],
["« il en existe un qui … »","false","dans une liste vide, on n'a trouvé personne"]],[1])+
F2Z(F2Q("Une fonction calcule le produit des éléments d'une liste. Que rend-elle pour la liste vide [] ?","",["1"],"Un produit part de 1 : multiplier par 1 ne change rien. Avec 0, le produit vaudrait toujours 0."),
F2Q("Une fonction répond à « Y a-t-il un nombre négatif dans la liste ? ». Que rend-elle pour [] ?","",["false"],"C'est un « il existe ». Dans une liste vide, il n'y a aucun nombre, donc aucun négatif : false.")))+

F2E("Les chiffres d'un nombre","chiffres: n mod 10 dernier chiffre,\n  n / 10 le reste, base n < 10","Pour travailler sur les chiffres : n mod 10 donne le dernier chiffre, n / 10 enlève le dernier chiffre. On s'arrête quand il ne reste qu'un chiffre : n &lt; 10.",
F2V(["Tu écris","Ça vaut","Pourquoi"],[
["4725 mod 10","5","le dernier chiffre"],
["4725 / 10","472","le nombre sans son dernier chiffre"],
["472 mod 10","2",""],
["7 < 10","true","7 n'a qu'un chiffre : c'est la base"]])+
`<p><b>Exemple : la somme des chiffres.</b></p>`+M(`let rec sommeChiffres : int -> int = function n ->
  if n < 10 then n
  else n mod 10 + sommeChiffres (n / 10)`)+M(`sommeChiffres 472
= 2 + sommeChiffres 47
= 2 + 7 + sommeChiffres 4
= 2 + 7 + 4
= 13`)+
F2Z(F2Q("Que vaut cette expression ?","368 mod 10",["8"],"Le reste par 10 : le dernier chiffre, 8."),
F2Q("Que vaut cette expression ?","368 / 10",["36"],"On enlève le dernier chiffre : 36."),
F2Q("Avec la fonction sommeChiffres ci-dessus, que vaut sommeChiffres 205 ?","",["7"],"sommeChiffres 205 = 5 + sommeChiffres 20 = 5 + 0 + sommeChiffres 2 = 5 + 0 + 2 = 7.")))),

sec(5,"Recto : les listes",
F2E("Écrire une liste","LISTES  [2; 3; 5]   [] vide","Une liste s'écrit entre crochets, avec des <b>points-virgules</b>. [] est la liste vide. Tous les éléments ont le même type.",
F2V(["Tu écris","Type","Pourquoi"],[
["[2; 3; 5]","int list","une liste d'int"],
["[]","liste vide",""],
["[1.5; 2.]","float list",""],
['["a"; "b"]',"string list",""],
["[1; 2.]","erreur","un int et un float dans la même liste"],
["[2, 3]","(int * int) list","une virgule fait un couple : une liste d'un seul élément, le couple (2, 3)"]])+
F2Z(F2Q("Quel est le type de cette liste ?","[true; false]",["bool list"],"Ses éléments sont des bool : c'est une bool list."),
F2Q("Combien d'éléments a cette liste ?","[4, 5]",["1"],"La virgule fabrique un couple : [4, 5] contient un seul élément, le couple (4, 5). Pour deux éléments, il faut [4; 5].")))+

F2E("Ajouter devant, coller à la fin","x :: li devant    li @ [x] à la fin",":: ajoute <b>un élément devant</b> une liste. @ <b>colle deux listes</b>. Pour ajouter un élément à la fin, il faut le mettre entre crochets.",
F2V(["Tu écris","Ça vaut","Pourquoi"],[
["1 :: [2; 3]","[1; 2; 3]","1 se met devant"],
["1 :: []","[1]","devant la liste vide"],
["1 :: 2 :: []","[1; 2]","on lit de droite à gauche : 2 devant [], puis 1 devant"],
["[1; 2] @ [3]","[1; 2; 3]","on colle deux listes"],
["[1] @ [2; 3]","[1; 2; 3]",""],
["[1; 2] @ 3","erreur","3 n'est pas une liste : il faut [3]"]])+
F2Z(F2Q("Que vaut cette expression ?","5 :: [6; 7]",["[5; 6; 7]"],"5 se met devant : [5; 6; 7]."),
F2Q("Que vaut cette expression ?","[5; 6] @ [7]",["[5; 6; 7]"],"@ colle les deux listes : [5; 6; 7]."),
F2Q("Que vaut cette expression ?","0 :: 1 :: []",["[0; 1]"],"D'abord 1 :: [] = [1], puis 0 devant : [0; 1].")))+

F2E("Le premier, et le reste","List.hd li premier   List.tl li le reste","List.hd donne le <b>premier élément</b> (un élément). List.tl donne la <b>liste sans le premier</b> (une liste). Les deux font une erreur sur la liste vide.",
F2V(["Tu écris","Ça vaut","Pourquoi"],[
["List.hd [7; 1; 5]","7","le premier élément, un int"],
["List.tl [7; 1; 5]","[1; 5]","le reste, une int list"],
["List.tl [5]","[]","une liste d'un élément : il ne reste rien"],
["List.hd []","erreur","une liste vide n'a pas de premier élément"],
["List.hd (List.tl [7; 1; 5])","1","le reste est [1; 5], son premier est 1"]])+
F2Z(F2Q("Que vaut cette expression ?","List.hd [9; 4; 2]",["9"],"Le premier élément : 9."),
F2Q("Que vaut cette expression ?","List.tl [9; 4; 2]",["[4; 2]"],"La liste sans son premier élément : [4; 2]."),
F2Q("Que vaut cette expression ?","List.hd (List.tl [9; 4; 2])",["4"],"List.tl [9; 4; 2] = [4; 2], puis son premier élément : 4.")))+

F2E("Le squelette pour une liste","let rec g : int list -> int = function li ->\n  if li = [] then base\n  else .. List.hd li .. g (List.tl li) ..","Même idée que pour un entier : la liste vide joue le rôle de 0, et List.tl li celui de n − 1. On s'occupe du premier élément ; la fonction s'occupe du reste.",
`<p><b>Exemple : la longueur d'une liste.</b></p>`+M(`let rec longueur : int list -> int = function li ->
  if li = [] then 0
  else 1 + longueur (List.tl li)`)+M(`longueur [7; 1; 5]
= 1 + longueur [1; 5]
= 1 + 1 + longueur [5]
= 1 + 1 + 1 + longueur []
= 1 + 1 + 1 + 0
= 3`)+
F2Z(F2Q("Que vaut f [3; 4; 5] ?","let rec f = function li ->\n  if li = [] then 0\n  else List.hd li + f (List.tl li)",["12"],"f [3; 4; 5] = 3 + f [4; 5] = 3 + 4 + f [5] = 3 + 4 + 5 + f [] = 3 + 4 + 5 + 0 = 12. C'est la somme des éléments."),
F2Q("Que vaut g [8; 8; 8; 8] ?","let rec g = function li ->\n  if li = [] then 0\n  else 1 + g (List.tl li)",["4"],"g ajoute 1 pour chaque élément, sans regarder sa valeur : c'est la longueur. 4.")))+

F2E("Garder ou enlever des éléments","garder: List.hd li :: g (List.tl li)\nenlever: g (List.tl li)","Pour fabriquer une liste. Garder le premier élément : on le remet devant le résultat du reste. L'enlever : on rend seulement le résultat du reste.",
`<p><b>Exemple : garder les nombres plus grands que 0.</b></p>`+M(`let rec positifs : int list -> int list = function li ->
  if li = [] then []
  else if List.hd li > 0 then List.hd li :: positifs (List.tl li)
  else positifs (List.tl li)`)+M(`positifs [3; -1; 4]
= 3 :: positifs [-1; 4]      (3 > 0 : on garde)
= 3 :: positifs [4]          (-1 : on enlève)
= 3 :: 4 :: positifs []      (4 > 0 : on garde)
= 3 :: 4 :: []
= [3; 4]`)+
F2Z(F2Q("Avec la fonction positifs ci-dessus, que vaut positifs [-2; 5; 0; 7] ?","",["[5; 7]"],"−2 : enlevé. 5 : gardé. 0 : enlevé, car 0 > 0 est faux. 7 : gardé. Résultat : [5; 7].")))+

F2E("« Tous » et « il existe »","tous: test && g (..)  existe: test || g (..)","« Tous vérifient » : le premier vérifie <b>et</b> tous les autres aussi (&amp;&amp;, base true). « Il en existe un » : le premier vérifie <b>ou</b> il y en a un dans le reste (||, base false).",
M(`let rec tousPositifs : int list -> bool = function li ->
  if li = [] then true
  else List.hd li > 0 && tousPositifs (List.tl li)

let rec contientZero : int list -> bool = function li ->
  if li = [] then false
  else List.hd li = 0 || contientZero (List.tl li)`)+M(`tousPositifs [2; 5]
= 2 > 0 && tousPositifs [5]
= true && 5 > 0 && tousPositifs []
= true && true && true
= true`)+
F2Z(F2Q("Que vaut tousPositifs [4; -1; 6] ?","",["false"],"4 > 0 est vrai, mais −1 > 0 est faux. Avec &amp;&amp;, un seul faux suffit : false."),
F2Q("Que vaut contientZero [3; 0; 2] ?","",["true"],"3 = 0 est faux, mais 0 = 0 est vrai. Avec ||, un seul vrai suffit : true.")))+

F2E("Une liste non vide","liste non vide: base List.tl li = []","Quand l'énoncé dit « liste non vide », c'est souvent que la liste vide n'a pas de réponse (son plus grand élément, son dernier…). La base est alors une liste d'<b>un seul</b> élément : List.tl li = [].",
`<p><b>Exemple : le plus grand élément.</b></p>`+M(`let rec maxi : int list -> int = function li ->
  if List.tl li = [] then List.hd li
  else let m = maxi (List.tl li) in
       if List.hd li > m then List.hd li else m`)+M(`maxi [3; 9; 4]
   maxi [4] = 4                 (un seul élément)
   maxi [9; 4] : 9 > 4, donc 9
maxi [3; 9; 4] : 3 > 9 ? non, donc 9`)+
F2Z(F2Q("Que vaut maxi [2; 8; 5] ?","",["8"],"maxi [5] = 5 ; maxi [8; 5] : 8 > 5, donc 8 ; maxi [2; 8; 5] : 2 > 8 ? non, donc 8.")))),

sec(6,"Verso : les six modèles",`<p>Six fonctions complètes et corrigées, celles du partiel 2021. Le jour du CC, cherche celle qui ressemble le plus à la question, et adapte-la.</p>`+
F2E("memeParite","let memeParite : int * int -> bool =\n  function (a, b) -> a mod 2 = b mod 2","Vrai si deux entiers ont la même parité (tous les deux pairs, ou tous les deux impairs) : ils ont le même reste dans la division par 2. Elle n'est pas récursive. <b>Sert pour</b> un test simple sur un couple.",
M(`memeParite (4, 6)
= 4 mod 2 = 6 mod 2
= 0 = 0
= true

memeParite (4, 3)
= 0 = 1
= false`)+`<p>Pour « parités opposées », remplace = par &lt;>.</p>`+
F2Z(F2Q("Que vaut memeParite (7, 2) ?","",["false"],"7 mod 2 = 1 et 2 mod 2 = 0. 1 = 0 est faux : false.")))+
F2E("queDesUn","let rec queDesUn : int -> bool = function n ->\n  if n < 10 then n = 1\n  else n mod 10 = 1 && queDesUn (n / 10)","Vrai si n ne s'écrit qu'avec des 1 (1, 11, 111…). Base : un seul chiffre, qui doit valoir 1. Sinon : le dernier chiffre vaut 1, <b>et</b> le reste n'a que des 1. <b>Sert pour</b> « tous les chiffres vérifient … ».",
M(`queDesUn 111
= 111 mod 10 = 1 && queDesUn 11
= true && (11 mod 10 = 1 && queDesUn 1)
= true && true && (1 = 1)
= true`)+
F2Z(F2Q("Que vaut queDesUn 101 ?","",["false"],"101 mod 10 = 1 : bon. Puis queDesUn 10 : 10 mod 10 = 0, ce n'est pas 1. Donc false.")))+
F2E("prodDiv","let rec prodDiv : int -> int -> int = fun n i ->\n  if i = 0 then 1\n  else if n mod i = 0 then i * prodDiv n (i - 1)\n  else prodDiv n (i - 1)","Multiplie les diviseurs de n qui sont plus petits que i, ou égaux. n ne bouge pas ; i descend jusqu'à 0. Si i divise n (n mod i = 0), on le multiplie ; sinon on passe. Base 1, car c'est un produit. <b>Sert pour</b> parcourir les nombres de i jusqu'à 1 : diviseurs, sommes, comptages.",
M(`prodDiv 6 3
= 3 * prodDiv 6 2        (6 mod 3 = 0 : 3 divise 6)
= 3 * 2 * prodDiv 6 1    (6 mod 2 = 0)
= 3 * 2 * 1 * prodDiv 6 0
= 3 * 2 * 1 * 1
= 6`)+`<p>Pour tous les diviseurs de n, on appelle prodDiv n n.</p>`+
F2Z(F2Q("Que vaut prodDiv 10 10 ?","",["100"],"Les diviseurs de 10 sont 1, 2, 5 et 10. Leur produit : 1 × 2 × 5 × 10 = 100.")))+
F2E("somElem","let rec somElem : int list -> int =\n  function li -> if li = [] then 0\n  else List.hd li + somElem (List.tl li)","La somme des éléments : le premier, plus la somme du reste. Base 0. <b>Sert pour</b> les sommes ; pour compter les éléments, remplace List.hd li par 1.",
F2Z(F2Q("Que vaut somElem [1; 2; 3; 4] ?","",["10"],"1 + 2 + 3 + 4 + 0 = 10.")))+
F2E("liPairs","let rec liPairs : int list -> int list =\n  function li -> if li = [] then []\n  else if List.hd li mod 2 = 0\n  then List.hd li :: liPairs (List.tl li)\n  else liPairs (List.tl li)","Garde les éléments pairs, dans le même ordre. <b>Sert pour</b> toutes les questions « la liste des éléments qui … » ou « supprimer les … ».",
M(`liPairs [1; 4; 6; 7]
= liPairs [4; 6; 7]            (1 impair : enlevé)
= 4 :: liPairs [6; 7]          (4 pair : gardé)
= 4 :: 6 :: liPairs [7]
= 4 :: 6 :: liPairs []         (7 impair : enlevé)
= [4; 6]`)+
F2Z(F2Q("Que vaut liPairs [2; 3; 8] ?","",["[2; 8]"],"2 pair : gardé. 3 impair : enlevé. 8 pair : gardé. [2; 8].")))+
F2E("prefLong","let rec prefLong : int list -> int -> int list =\n  fun li n -> if li = [] || n = 0 then []\n  else List.hd li ::\n       prefLong (List.tl li) (n - 1)","Les n premiers éléments de li. On s'arrête quand la liste est vide, ou quand on en a pris assez (n = 0). Sinon, on garde le premier et on demande les n − 1 suivants. <b>Sert pour</b> les exercices avec une liste et un compteur.",
M(`prefLong [4; 7; 1; 9] 2
= 4 :: prefLong [7; 1; 9] 1
= 4 :: 7 :: prefLong [1; 9] 0
= 4 :: 7 :: []
= [4; 7]`)+
F2Z(F2Q("Que vaut prefLong [5; 6; 7] 5 ?","",["[5; 6; 7]"],"On demande 5 éléments, mais la liste n'en a que 3 : on s'arrête quand elle est vide. [5; 6; 7].")))),

sec(7,"Verso : type et valeur",`<p>Les lignes du verso, expliquées. La méthode pour une question « type et valeur » : calcule pas à pas, de l'intérieur vers l'extérieur, et à chaque étape vérifie que les types vont ensemble.</p>`+
F2V(["Tu écris","Type et valeur","Pourquoi"],[
["(8/3) :: (8 mod 3) :: []","int list, [2; 2]","8/3 = 2, 8 mod 3 = 2, puis :: les met devant []"],
["List.hd [3.5; 1.] > 2.","bool, true","List.hd donne 3.5 ; 3.5 > 2. est une comparaison vraie"],
["3 * 4.","erreur","un int et un float"],
["if x then y else 3","int","x doit être un bool ; le else rend un int, donc y aussi"],
['"100" < "2"',"bool, true","lettre par lettre : 1 avant 2"],
["[1; 2.]","erreur","un seul type par liste"]])+
`<p><b>Au cas où : le type 'a.</b> 'a se lit « alpha ». On l'écrit quand rien n'oblige une valeur à avoir un type précis : elle peut être de n'importe quel type.</p>`+
F2V(["Tu écris","Type","Pourquoi"],[
["List.hd [1; 2]","int","sur une int list, List.hd rend un int"],
['List.hd ["a"]',"string","sur une string list, un string"],
["List.hd","'a list -> 'a","marche sur toutes les listes"],
["fun x -> x","'a -> 'a","x n'est utilisé dans aucun calcul : n'importe quel type"],
["fun n x -> if n = 0 then x else x","int -> 'a -> 'a","n est comparé à 0 (int) ; x est seulement rendu"]])+
F2Z(F2Q("Que vaut cette expression ?","(9/2) :: (9 mod 2) :: []",["[4; 1]"],"9/2 = 4 (on coupe la virgule), 9 mod 2 = 1. Puis :: les met devant [] : [4; 1], une int list."),
F2Q("Quel est le type de cette expression ?","List.hd [2.5; 1.] < 3.",["bool"],"List.hd donne 2.5, puis 2.5 &lt; 3. est une comparaison : bool (elle vaut true)."),
F2Q("Quelle est la signature de cette fonction ?","function (x, y) -> if y then x + 1 else 2 * x",["int * bool -> int"],"Un couple. x + 1 : x est un int. if y : y est un bool. On rend x + 1 ou 2 * x : un int. Signature : int * bool -> int."))),

sec(8,"Verso : les pièges",F2T(["Faux","Juste","Pourquoi"],[
["let f = function n -> .. f (n - 1) ..","let rec f = function n -> ..","sans rec, f ne se connaît pas : « Unbound value »"],
["f n - 1","f (n - 1)","sinon (f n) - 1 : ne s'arrête jamais"],
["[2, 3]","[2; 3]","la virgule fait un couple : un seul élément"],
["if x > 0 then 1","if x > 0 then 1 else 0","toujours un else"],
["x == 3","x = 3","pour comparer, un seul ="],
["mult (3, 4) si l'énoncé écrit mult 3 4","fun n m -> …","sans virgule dans l'énoncé : fonction curryfiée"]],[0,1])),

sec(9,"Au CC : écrire une fonction en 5 étapes",`<ol><li><b>Lis les exemples de l'énoncé</b> : une virgule (f(2,7)) veut dire un couple, function (x, y) ; des espaces (f 3 4) veulent dire fun a b.</li><li><b>Écris la signature</b> : le type de chaque paramètre, puis celui du résultat.</li><li><b>Récursive ?</b> L'énoncé le dit souvent. Si oui : let rec.</li><li><b>Le cas de base</b> : n = 0, n &lt; 10, li = [], ou List.tl li = [] si la liste est non vide.</li><li><b>Le cas général</b>, puis <b>teste</b> à la main sur l'exemple de l'énoncé.</li></ol>
<p><b>Exemple complet.</b> Énoncé : « Écrire la fonction récursive nbGrands qui compte les éléments plus grands que 10 d'une liste d'entiers. Exemple : nbGrands [3; 15; 12] vaut 2. »</p>
<ol><li>nbGrands [3; 15; 12] : un seul paramètre, une liste.</li><li>Une liste d'entiers, et on rend un nombre : <code>int list -> int</code>.</li><li>« récursive » : let rec.</li><li>Base : une liste vide n'a aucun élément plus grand que 10 : 0.</li><li>Si le premier est plus grand que 10, on compte 1 de plus ; sinon, on ne compte rien.</li></ol>`+M(`let rec nbGrands : int list -> int = function li ->
  if li = [] then 0
  else if List.hd li > 10 then 1 + nbGrands (List.tl li)
  else nbGrands (List.tl li)`)+`<p>Le test, à la main :</p>`+M(`nbGrands [3; 15; 12]
= nbGrands [15; 12]          (3 n'est pas > 10)
= 1 + nbGrands [12]          (15 > 10)
= 1 + 1 + nbGrands []        (12 > 10)
= 1 + 1 + 0
= 2`)+`<p>On trouve 2, comme l'énoncé. La fonction est bonne.</p>`)
].join("\n");
const types=({sec})=>`<div class="title-row"><h1>Entraînement : types et valeurs</h1></div><details class="aide"><summary aria-label="Aide" title="Aide"></summary><p class="lead">27 expressions tirées du TD et du partiel. Choisis le type, lis la valeur et l'explication. Refais-le jusqu'à ne plus te tromper : c'est 3 points faciles au contrôle.</p></details><div id="drill"></div>`;
const infos=({sec})=>`<div class="title-row"><h1>Le contrôle de programmation fonctionnelle en bref</h1></div>
 ${sec(1,"Quand et où",`<p>Vendredi 13 novembre à 9h45, d'après le mail de David Delahaye du 5 novembre. Amphi 5.01 si ton nom de famille commence par une lettre de A à M, amphi 5.03 de N à Z. L'épreuve dure 1 h (1 h 20 avec un tiers-temps).</p>`)}
 ${sec(2,"Le poids",`<p>Note finale = 0,30 × contrôle écrit + 0,03 × TP noté + 0,67 × examen de janvier. Coefficient 5 dans le semestre.</p>`)}
 ${sec(3,"À quoi ressemble le sujet",`<ul><li>1 h, sur papier. Le seul document autorisé est une feuille A4 recto-verso, écrite comme tu veux : prépare-la avec la page « Ma feuille à recopier ».</li><li>Types et valeurs d'expressions, signatures de fonctions.</li><li>4 à 5 fonctions à écrire en OCaml (entiers, chiffres, diviseurs, listes), avec leur signature.</li><li>Programme (mail du prof du 5/11) : tout ce qui a été vu jusqu'aux listes incluses, <b>sans le filtrage</b> (TD ex. 1 à 31). Le mail ne parlait pas du polymorphisme, mais le CC d'octobre 2025 avait des types 'a : sache les lire.</li><li>Sur papier : pas d'ordinateur pour vérifier tes types. Écris les fonctions sur les listes avec la forme du cours <code>if li = [] then … else … List.hd li … List.tl li</code>, comme partout sur le site.</li></ul>`)}
 ${sec(4,"Documents",`<p style="display:flex;gap:8px;flex-wrap:wrap">${[["pf/cours.pdf","Cours complet"],["pf/td.pdf","Feuille de TD"],["pf/partiel_oct2021.pdf","Partiel 2021"],["pf/exam_jan2024_sujet.pdf","Examen 2024"]].map(f=>`<a class="btn" href="../Moodle-S1/${f[0]}" target="_blank" rel="noopener">${f[1]}</a>`).join("")}</p>`)}`;

/* ================== examen de janvier (CT, 67 % de la note, 2 h, une feuille A4 recto-verso) ==================
   Programme : tout le cours (plan du PDF : expressions, fonctions, listes et filtrage, typage avancé — polymorphisme,
   types sommes, enregistrements, abréviations —, exceptions, récursivité terminale), sauf l'ordre supérieur et les itérateurs :
   mail du responsable du 28/12. Ce qui en parle porte ex:"hors" et se lit sur la page « Hors programme cette année ».
   L'application partielle reste : elle est déjà au chapitre 2 (cours p. 46).
   Annales : janvier 2022, juin 2022 (session 2), janvier 2024 (corrigé officiel en .ml sur Moodle).
   Le code est écrit comme le corrigé officiel de 2024 : fonctions curryfiées, function / match, sans signature. */
const ML=(s,...v)=>W.code(String.raw(s,...v),"ml");
const kc=(s,...v)=>`<code>${esc(String.raw(s,...v))}</code>`;
const CT=o=>Object.assign(o,{ex:"ct"});
const horsP=h=>`<div class="hors-prog"><p><b>Hors programme cette année</b>, avec un itérateur :</p>${h}</div>`;

/* ---------- 7. filtrage ---------- */
add(7,CT({id:"pf-match-ecrire",type:"code",ref:"Cours p. 58 à 67 ; TD ex. 33 à 36 ; tous les examens de janvier",t:"Écrire une fonction avec le filtrage",short:"function | [] -> … | e :: tl -> …",
 plain:`Avec le filtrage, on écrit ${hl("un cas par forme possible")} de la donnée : la liste vide, puis une liste « tête :: queue ». ${kc`function`} filtre directement le dernier paramètre.`,
 formal:`${ML`let rec longueur = function
  | [] -> 0
  | _ :: tl -> 1 + longueur tl

(* deux paramètres : le dernier est filtré par function *)
let rec appartient x = function
  | [] -> false
  | e :: tl -> e = x || appartient x tl

(* filtrer deux valeurs à la fois *)
let rec fusion l1 l2 = match l1, l2 with
  | [], l | l, [] -> l
  | e1 :: t1, e2 :: t2 ->
     if e1 <= e2 then e1 :: fusion t1 l2
     else e2 :: fusion l1 t2`}<ul><li>Motifs : constantes (${kc`0`}, ${kc`true`}), noms (${kc`x`}), ${kc`_`}, couples ${kc`(a, b)`}, listes ${kc`[]`}, ${kc`e :: tl`}, ${kc`[x]`}, ${kc`x :: y :: tl`}.</li><li>${kc`when`} ajoute une condition : ${kc`| e :: tl when e mod 2 = 0 -> …`}.</li><li>${kc`as`} nomme le tout : ${kc`| e :: tl as l -> …`}.</li><li>Les cas sont testés de haut en bas : le cas général en dernier.</li></ul>`,
 use:`<p>Écris toujours d'abord le cas ${kc`[]`}, puis ${kc`e :: tl`} avec l'appel récursif sur ${kc`tl`}.</p>`,
 trap:`Un même nom ne peut pas apparaître deux fois dans un motif : ${kc`| (x, x) -> …`} est refusé ; écris ${kc`| (x, y) when x = y -> …`}.`,
 q:"Écris par filtrage une fonction récursive nbOcc x l, qui compte le nombre de fois que x apparaît dans la liste l.",a:"let rec nbOcc x = function [] -> 0 | e :: tl -> (if e = x then 1 else 0) + nbOcc x tl",rel:["pf-match","pf-listes-rec"]}));

/* ---------- 8. polymorphisme et types ---------- */
add(8,CT({id:"pf-curry",type:"def",ref:"Cours p. 45 à 47 (arité des fonctions) ; consigne de tous les examens",t:"Fonctions curryfiées et application partielle",short:"f x y, add 1",
 plain:`Les sujets l'exigent : ${hl("une fonction à plusieurs arguments s'écrit curryfiée")}, ${kc`let f x y = …`}, et s'appelle ${kc`f 3 4`}, pas ${kc`f (3, 4)`}. On peut ne donner que le premier argument : on obtient une fonction.`,
 formal:`${ML`let add x y = x + y        (* int -> int -> int *)
let succ = add 1             (* int -> int : application partielle *)
let add_c (x, y) = x + y     (* int * int -> int : PAS curryfiée *)`}<ul><li>${kc`fun x -> …`} : une fonction sans nom.</li><li>${kc`let f x y = e`} est une écriture courte de ${kc`let f = fun x y -> e`}.</li><li>Le type ${kc`int -> int -> int`} se lit ${kc`int -> (int -> int)`}.</li></ul>`,
 use:`<p>Pour lire un type de fonction : tout ce qui est avant la dernière flèche, ce sont les arguments, dans l'ordre ; après, le résultat.</p>`,
 trap:`Le corrigé officiel de 2024 écrit ${kc`add_rat (Rat (1, 2), Rat (3, 4))`} avec un couple : la consigne demande pourtant la forme curryfiée. Écris ${kc`add_rat a b`}.`,
 q:"Quel est le type de la fonction définie par let add x y = x + y ? Et celui de add 1 ?",a:"int -> int -> int ; add 1 est de type int -> int.",rel:["pf-fonctions"]}));

add(8,CT({id:"pf-somme",type:"def",ref:"Cours p. 78 à 89 ; TD ex. 41 et 42 ; examen de janvier 2024, ex. 2",t:"Types somme : définir, construire, filtrer",short:"type t = A | B of int",cc:"un exercice à chaque examen de janvier",
 plain:`Un type somme liste ${hl("les formes possibles")} d'une valeur. Chaque forme a un ${hl("constructeur")} (avec une majuscule), qui porte éventuellement une donnée. On le lit avec un ${kc`match`}.`,
 formal:`${ML`type couleur = Bleu | Blanc | Rouge          (* type énuméré *)
type nombre =
  | Ent of int
  | Rat of (int * int)

let x = Rat (1, 2)                           (* construire *)

let est_nul = function                       (* filtrer *)
  | Ent 0 -> true
  | Rat (0, _) -> true
  | _ -> false

let add_number n1 n2 = match n1, n2 with     (* deux valeurs *)
  | Ent a, Ent b -> Ent (a + b)
  | Rat (a, b), Rat (c, d) -> Rat (a * d + c * b, b * d)
  | Ent a, Rat (c, d) | Rat (c, d), Ent a -> Rat (a * d + c, d)`}<ul><li>Les motifs s'imbriquent : ${kc`Carte (Pique, _) :: tl`} filtre une liste, puis une carte, puis une enseigne.</li></ul>`,
 use:`<p>Un cas du ${kc`match`} par constructeur. Pour une liste de valeurs du type : ${kc`| [] -> …`}, ${kc`| Ent e :: tl -> …`}, ${kc`| Rat (x, y) :: tl -> …`}.</p>`,
 trap:`Un constructeur s'écrit avec une majuscule, et ses données entre parenthèses : ${kc`Rat (1, 2)`}, ${kc`Ent 3`}.`,
 q:"Avec type nombre = Ent of int | Rat of (int * int), écris inverse : nombre -> nombre, qui rend 1/x et lève Failure si x est nul.",a:"let inverse = function | Ent 0 | Rat (0, _) -> failwith \"inverse\" | Ent e -> Rat (1, e) | Rat (a, b) -> Rat (b, a)",rel:["pf-rectype","pf-match-ecrire"]}));

add(8,CT({id:"pf-rectype",type:"meth",ref:"Cours p. 86 à 89 ; TD ex. 43 et 44 ; examens 2022 (my_string, chaine) et 2024 ('a set)",t:"Types somme récursifs : entiers de Peano, chaînes maison, ensembles, arbres",short:"type 'a tree = Empty | Node of …",cc:"7 à 8 points en 2022 et 6 en 2024",
 plain:`Un type somme peut ${hl("se contenir lui-même")} : c'est une liste maison. Les fonctions dessus sont ${hl("récursives, avec un cas par constructeur")}, exactement comme sur les listes.`,
 formal:`${ML`type nat = O | S of nat                         (* 2 = S (S O) *)
let rec add_nat n = function
  | O -> n
  | S p -> S (add_nat n p)

type 'a set = Empty | Add of 'a * 'a set
let rec mem x = function                        (* janvier 2024 *)
  | Empty -> false
  | Add (e, tl) -> e = x || mem x tl

type 'a tree = Empty | Node of 'a * 'a tree * 'a tree
let rec height = function                       (* TD ex. 44 *)
  | Empty -> 0
  | Node (_, g, d) -> 1 + max (height g) (height d)`}<p>Deux types qui ont un constructeur ${kc`Empty`} : c'est le dernier défini qui compte pour la suite. Dans un sujet, un seul est défini à la fois.</p>`,
 use:`<p>Le cas de base est le constructeur sans argument (${kc`O`}, ${kc`Empty`}, ${kc`Vide`}) ; dans le cas récursif, on rappelle la fonction sur la partie du même type.</p>`,
 trap:`${kc`type 'a tree = …`} : la variable de type ${kc`'a`} s'écrit avant le nom du type, avec une apostrophe.`,
 q:"Avec type my_string = Empty | Cons of char * my_string, écris my_length, qui rend le nombre de caractères d'une my_string.",a:"let rec my_length = function Empty -> 0 | Cons (_, r) -> 1 + my_length r",rel:["pf-somme","pf-match-ecrire"]}));

add(8,CT({id:"pf-record",type:"def",ref:"Cours p. 90 à 98 ; TD ex. 46",t:"Enregistrements et abréviations de types",short:"{nom : string; age : int}",
 plain:`Un enregistrement regroupe des données ${hl("nommées par des champs")}. On lit un champ avec un point : ${kc`p.age`}.`,
 formal:`${ML`type personne = {nom : string; prenom : string; age : int}

let p = {nom = "Church"; prenom = "Alonzo"; age = 92}
let nom_complet p = p.prenom ^ " " ^ p.nom
let vieillir p = {p with age = p.age + 1}    (* copie modifiée *)
let nom2 = function {nom = n; prenom = pr} -> pr ^ " " ^ n

type entier = int                             (* abréviation *)
type prod = int * int`}`,
 use:`<p>${kc`{p with champ = …}`} fabrique un nouvel enregistrement : rien n'est modifié sur place.</p>`,
 trap:`Les champs s'écrivent avec ${kc`=`} à la construction et ${kc`:`} dans la définition du type.`,
 q:"p1 et p2 sont deux enregistrements qui ont un champ age. Écris plus_age p1 p2, qui dit si p1 est plus âgée que p2.",a:"let plus_age p1 p2 = p1.age > p2.age",rel:["pf-somme"]}));

/* ---------- 9. exceptions ---------- */
add(9,CT({id:"pf-exc",type:"meth",ref:"Cours p. 99 à 117 ; TD ex. 47 à 51 ; tous les examens de janvier",t:"Exceptions : lever, définir, rattraper",short:"raise, failwith, try … with",cc:"dans chaque examen de janvier",
 plain:`Une exception ${hl("interrompt le calcul")}. On la ${hl("lève")} avec ${kc`raise`} (ou ${kc`failwith "message"`}), on la ${hl("rattrape")} avec ${kc`try … with`}.`,
 formal:`${ML`exception Impossible                   (* sans argument *)
exception Inversion of nombre          (* avec un argument *)

let tete = function
  | [] -> failwith "tete"              (* = raise (Failure "tete") *)
  | e :: _ -> e

let rec maxListe = function
  | [] -> invalid_arg "maxListe"       (* = raise (Invalid_argument …) *)
  | [x] -> x
  | x :: tl -> max x (maxListe tl)

let my_tl l = try List.tl l with Failure _ -> []`}<ul><li>Prédéfinies : ${kc`Failure of string`}, ${kc`Invalid_argument of string`}, ${kc`Not_found`}, ${kc`Division_by_zero`}, ${kc`Match_failure`}.</li><li>${kc`try e with | E1 -> e1 | E2 x -> e2`} : si ${kc`e`} lève une exception, on la filtre ; sinon le résultat est celui de ${kc`e`}. Une exception non filtrée continue de remonter.</li><li>${kc`raise`} a le type ${kc`exn -> 'a`} : il convient à n'importe quel type de résultat.</li></ul>`,
 use:`<p>Pour arrêter un parcours dès qu'on a trouvé : ${kc`raise (Found e)`}, et ${kc`try … with Found e -> e`} autour de l'appel (TD ex. 51).</p>`,
 trap:`${kc`try g n with Failure _ -> 0`} ne rattrape pas ${kc`Invalid_argument`} : l'exception passe à travers (TD ex. 47).`,
 q:"Comment lève-t-on l'exception Not_found ? Comment définit-on une exception Trouve qui porte un int ?",a:"raise Not_found ; exception Trouve of int (puis raise (Trouve 3)).",rel:["pf-erreurs","pf-somme"]}));

/* ---------- 10. ordre supérieur ---------- */
add(10,CT({id:"pf-ordre-sup",type:"code",ref:"Cours p. 118 à 128 ; TD ex. 52 et 53 ; examens de janvier 2022 et juin 2022, ex. 3 et 1",t:"Fonctions d'ordre supérieur : map, filter, fold à la main",short:"f en paramètre",cc:"un exercice en 2022 (7 points)",
 plain:`Une fonction peut ${hl("prendre une fonction en paramètre")}. On écrit alors une seule fois le parcours de liste, et la fonction décide du traitement de chaque élément.`,
 formal:`${ML`let rec my_map f = function
  | [] -> []
  | e :: tl -> f e :: my_map f tl
(* ('a -> 'b) -> 'a list -> 'b list *)

let rec my_filter p = function
  | [] -> []
  | e :: tl -> if p e then e :: my_filter p tl else my_filter p tl

let rec my_fold_right f l init = match l with
  | [] -> init
  | e :: tl -> f e (my_fold_right f tl init)

(* janvier 2022 : (f a1) + … + (f an), avec List.hd et List.tl *)
let rec map_sum f l =
  if l = [] then 0 else f (List.hd l) + map_sum f (List.tl l)
(* ('a -> int) -> 'a list -> int *)

(* composer deux fonctions (cours p. 122) *)
let comp f g x = f (g x)
(* ('a -> 'b) -> ('c -> 'a) -> 'c -> 'b *)
let carre_succ = comp (fun x -> x * x) succ   (* carre_succ 1 = 4 *)`}`,
 use:`<p>Pour donner le type : regarde comment chaque paramètre est utilisé. ${kc`f e`} avec ${kc`e : 'a`} donne ${kc`f : 'a -> 'b`}.</p>`,
 trap:`Dans ${kc`map_sum`}, le ${kc`+`} force le résultat de ${kc`f`} à être un ${kc`int`} : le type est ${kc`('a -> int) -> 'a list -> int`}, pas ${kc`('a -> 'b)`}.`,
 q:"Quel est le type de la fonction définie par let f g x = g x ?",a:"('a -> 'b) -> 'a -> 'b",rel:["pf-iter","pf-curry"]}));

add(10,CT({id:"pf-iter",type:"code",ref:"Cours p. 127 à 139 ; TD ex. 57 à 59 ; examens 2022 et 2024",t:"Les itérateurs de List",short:"List.map, filter, fold_left, fold_right",cc:"imposé dans chaque examen",
 plain:`Les itérateurs de ${kc`List`} font le parcours à ta place. Le plus demandé : ${hl("List.fold_right")} et ${hl("List.fold_left")}, qui accumulent un résultat.`,
 formal:`${ML`List.map (fun e -> e + 1) [1; 2; 3]              (* [2; 3; 4] *)
List.filter (fun e -> e >= 0) [1; -2; 3]        (* [1; 3] *)
List.for_all (fun e -> e > 0) [1; 2]            (* true *)
List.exists (fun e -> e < 0) [1; 2]             (* false *)
List.fold_left (fun a e -> a + e) 0 [1; 2; 3]   (* ((0 + 1) + 2) + 3 *)
List.fold_right (fun e a -> e :: a) [1; 2] []   (* 1 :: (2 :: []) *)

(* janvier 2022 : map_sum avec fold_left *)
let map_sum f l = List.fold_left (fun a e -> a + f e) 0 l
(* juin 2022 : prodFonc avec fold_right *)
let prodFonc f l = List.fold_right (fun e a -> f e * a) l 1`}<ul><li>${kc`List.fold_left f init l`} : la fonction reçoit ${hl("(accumulateur, élément)")}.</li><li>${kc`List.fold_right f l init`} : la fonction reçoit ${hl("(élément, accumulateur)")}, et la liste vient avant ${kc`init`}.</li></ul>`,
 use:`<p>Pour fold, demande-toi : que vaut le résultat pour la liste vide (c'est ${kc`init`}) ? Comment l'élément suivant modifie-t-il l'accumulateur (c'est la fonction) ?</p>`,
 trap:`L'ordre des arguments diffère : ${kc`List.fold_left f init l`} mais ${kc`List.fold_right f l init`}.`,
 q:"Écris avec List.fold_left une fonction qui calcule la somme des entiers pairs d'une liste.",a:"let somme_pairs l = List.fold_left (fun a e -> if e mod 2 = 0 then a + e else a) 0 l",rel:["pf-ordre-sup"]}));

/* ---------- 11. récursivité terminale ---------- */
add(11,CT({id:"pf-terminal",type:"meth",ref:"Cours p. 68 à 70 du chapitre « Types » et p. 140 à 162",t:"Récursivité terminale et accumulateurs",short:"Appel terminal, accumulateur",
 plain:`Un appel est ${hl("terminal")} s'il est la toute dernière opération de la fonction. Pour rendre une fonction terminale, on ajoute un ${hl("accumulateur")} qui porte le résultat partiel.`,
 formal:`${ML`let rec fact1 n = if n = 0 then 1 else n * fact1 (n - 1)
(* pas terminale : il reste « n * … » à faire après l'appel *)

let rec factI n a = if n = 0 then a else factI (n - 1) (n * a)
let fact2 n = factI n 1                 (* terminale *)

let inv l =                             (* inverser une liste *)
  let rec aux l acc = match l with
    | [] -> acc
    | t :: q -> aux q (t :: acc)
  in aux l []`}<p>Une fonction terminale ne garde pas de calculs en attente sur la pile : (fact2 n) n'utilise qu'une trame, quand (fact1 n) en empile n + 1.</p>`,
 use:`<p>L'accumulateur part de la valeur du cas de base (1 pour un produit, 0 pour une somme, [] pour une liste).</p>`,
 trap:`Une version avec accumulateur sur une liste rend souvent les éléments ${hl("à l'envers")} : c'est voulu pour ${kc`inv`}, à corriger sinon.`,
 q:"Écris une version récursive terminale de la somme 1 + 2 + … + n, avec un accumulateur.",a:"let rec somI n a = if n = 0 then a else somI (n - 1) (a + n) ; let som n = somI n 0",rel:["pf-rec"]}));

add(11,CT({id:"pf-sujets",type:"def",ref:"Examens de janvier 2022, juin 2022 et janvier 2024",t:"Les fonctions données dans les sujets",short:"String.sub, Char.escaped, **",
 plain:`Les sujets rappellent les fonctions utiles, mais il faut ${hl("savoir les combiner")} : conversions int ↔ float, découpage de chaînes, caractère vers chaîne.`,
 formal:`${ML`2. ** 3.                       (* 8. : puissance de flottants *)
int_of_float (2. ** float_of_int n)   (* 2 puissance n, en int *)
String.length "L1"             (* 2 *)
String.get "L1" 0              (* 'L' *)
String.sub "L1" 1 1            (* "1" : à partir de 1, longueur 1 *)
Char.escaped 'L'               (* "L" *)
"un" ^ "deux"                  (* "undeux" *)
string_of_int 42               (* "42" *)
[1; 2] @ [3]                   (* [1; 2; 3] *)
fst (1, 'a'), snd (1, 'a')     (* 1 et 'a' *)
List.nth [5; 6; 7] 1           (* 6 *)`}`,
 use:`<p>Le reste d'une chaîne s sans son premier caractère : ${kc`String.sub s 1 (String.length s - 1)`}.</p>`,
 trap:`${kc`2 ** 3`} est une erreur de type : ${kc`**`} ne prend que des ${kc`float`}.`,
 q:"Avec String.sub et String.length, comment obtenir la chaîne s privée de son premier caractère ?",a:"String.sub s 1 (String.length s - 1)",rel:["pf-rectype"]}));

/* ---------- exercices de TD 33 à 59 (corrigés écrits pour le site) ---------- */
td.push(
 CT({id:"33",s:1,note:"filtrage",t:"z1, z2, z3",en:"Comparer : let z1 = function x -> if x = 0 then true else false ; let z2 = function x -> match x with 0 -> true | _ -> false ; let z3 = function 0 -> true | _ -> false.",link:"pf-match",sol:`<p>Les trois sont la même fonction ${kc`int -> bool`} : true pour 0, false sinon. z3 est l'écriture la plus courte : ${kc`function`} filtre directement le paramètre, sans le nommer.</p>`}),
 CT({id:"34",s:2,note:"filtrage",t:"implication, f, exiPairs, liPairs avec le filtrage",en:`<p>En utilisant le filtrage, redéfinissez les fonctions implication et f vues aux exercices 11 et 12, ainsi que les fonctions exiPairs et liPairs de l'exercice 27.</p><p>Rappels : implication a b vaut false seulement pour a = true et b = false. f(n) = 5 si n = 0, 2n + f(n − 1) sinon. exiPairs teste si une liste d'entiers contient au moins un élément pair ; liPairs extrait d'une liste d'entiers la liste des nombres pairs (liPairs [5;8;1;2] = [8;2]).</p>`,link:"pf-match-ecrire",hint:"implication : filtre le couple (a, b), un seul cas donne false. Listes : un cas [] et un cas e :: tl ; pour liPairs, une garde when e mod 2 = 0.",sol:`${ML`let implication a b =
  match a, b with
  | true, false -> false
  | _ -> true

let rec f = function
  | 0 -> 5
  | n -> 2 * n + f (n - 1)

let rec exiPairs = function
  | [] -> false
  | e :: tl -> e mod 2 = 0 || exiPairs tl

let rec liPairs = function
  | [] -> []
  | e :: tl when e mod 2 = 0 -> e :: liPairs tl
  | _ :: tl -> liPairs tl`}<p>Les quatre fonctions ont été essayées (f 3 = 17, liPairs [5;8;1;2] = [8;2]…). Pour implication, le motif ${kc`_`} attrape les trois autres cas. Pour f, le motif ${kc`n`} attrape tout entier non nul : l'ordre des cas compte, 0 doit venir avant.</p>`}),
 CT({id:"37",s:2,note:"polymorphisme",t:"Inférer des types",en:`<p>Inférer (deviner) le type des fonctions suivantes :</p>${ML`let id x = x

let f e l = e :: l

let g c x l =
  if (fst c) then (snd c) :: l
  else [x]

let h c x y = function
  | [] -> []
  | e :: tl as l ->
    if c then (x, y) :: l
    else e :: (x, y) :: tl

let rec j x = j x

let rec k a = function
  | [] -> a
  | e :: tl ->
    if (e mod 2 = 0) then k a tl
    else failwith "stop"`}`,link:"pf-poly",hint:"Un type inconnu par paramètre, puis note ce que chaque opération impose. fst et snd s'appliquent à un couple ; une condition est un bool.",sol:`${ML`id : 'a -> 'a
f : 'a -> 'a list -> 'a list
g : bool * 'a -> 'a -> 'a list -> 'a list
h : bool -> 'a -> 'b -> ('a * 'b) list -> ('a * 'b) list
j : 'a -> 'b
k : 'a -> int list -> 'a`}<p>Pour g : ${kc`fst c`} sert de condition, donc c est un couple dont la 1re composante est un bool ; ${kc`snd c :: l`} et ${kc`[x]`} ont le même type. Pour h : c est une condition, donc un bool ; on range le couple ${kc`(x, y)`} dans la liste, donc ses éléments sont des couples ${kc`'a * 'b`}. Pour j : la fonction se rappelle sans fin et ne rend jamais rien, donc rien n'impose le type de son résultat : c'est un ${kc`'b`} libre. Pour k : ${kc`e mod 2`} force des int dans la liste ; a est rendu tel quel.</p>`}),
 CT({id:"38",s:1,note:"polymorphisme",t:"make_couple, proj1, proj2",en:"<p>Écrire la fonction make_couple qui, étant donnés deux paramètres x et y, rend le couple (x, y).</p><p>Écrire la fonction proj1 qui, étant donné un couple c passé en paramètre, rend la première composante de c. Écrire la fonction proj2 qui rend la deuxième composante de c.</p><p>Quels sont les types des fonctions make_couple, proj1 et proj2 ?</p>",link:"pf-poly",sol:`${ML`let make_couple x y = (x, y)      (* 'a -> 'b -> 'a * 'b *)
let proj1 (a, _) = a               (* 'a * 'b -> 'a *)
let proj2 (_, b) = b               (* 'a * 'b -> 'b *)`}`}),
 CT({id:"39",s:3,note:"polymorphisme",t:"mem_assoc",en:"<p>Écrire la fonction mem_assoc (<b>sans utiliser celle prédéfinie</b> de la bibliothèque List) qui, étant données une clé a et une liste de couples l, rend true s'il existe un couple (a, b), où b est une valeur quelconque, dans la liste l, et false sinon. Exemples d'exécution :</p><ul><li>(mem_assoc 2 [(1, 'a'); (2, 'b'); (3, 'c')]) s'évalue en true ;</li><li>(mem_assoc 4 [(1, 'a'); (2, 'b'); (3, 'c')]) s'évalue en false ;</li><li>(mem_assoc 2 []) s'évalue en false.</li></ul><p>Quel est le type de cette fonction ?</p>",hint:"Le motif (k, _) :: tl découpe le premier couple : k est sa clé.",link:"pf-match-ecrire",sol:`${ML`let rec mem_assoc a = function
  | [] -> false
  | (k, _) :: tl -> k = a || mem_assoc a tl
(* 'a -> ('a * 'b) list -> bool *)`}`}),
 CT({id:"40",s:2,note:"polymorphisme",t:"dup_list",en:"<p>Écrire une fonction dup_list qui, étant donnés un entier n et une liste l, rend une nouvelle liste où chaque élément est dupliqué n fois. Si n est nul ou si la liste l est vide, alors la fonction rend une liste vide. Exemples d'exécution :</p><ul><li>(dup_list 2 [1;2;3]) s'évalue en [1;1;2;2;3;3] ;</li><li>(dup_list 3 [1;2;3]) s'évalue en [1;1;1;2;2;2;3;3;3] ;</li><li>(dup_list 2 []) et (dup_list 0 [1;2;3]) s'évaluent en [].</li></ul><p>Quel est le type de cette fonction ? Quel est le résultat de l'évaluation de (dup_list 2 [1;2;3;4;5]) ? Et de (dup_list 3 ['a';'b';'c']) ?</p>",hint:"Écris d'abord une fonction auxiliaire repete n x, qui rend la liste [x; x; …; x] de longueur n.",link:"pf-match-ecrire",sol:`${ML`let rec repete n x = if n <= 0 then [] else x :: repete (n - 1) x

let rec dup_list n = function
  | [] -> []
  | e :: tl -> repete n e @ dup_list n tl
(* int -> 'a list -> 'a list *)`}<p>[1;1;2;2;3;3;4;4;5;5] et ['a';'a';'a';'b';'b';'b';'c';'c';'c']. Si n = 0, repete rend [] : la liste résultat est vide.</p>`}),
 CT({id:"41",s:3,note:"types sommes",t:"split_number_list",en:`<p>On considère le type somme number, vu en cours et défini de la façon suivante :</p>${ML`type number =
  | Int of int
  | Float of float`}<p>Écrire la fonction split_number_list qui, étant donnée une liste d'éléments de type number, rend la liste des éléments entiers (de la forme Int …) et la liste des éléments flottants (de la forme Float …). La fonction rend donc un couple de résultats.</p><p>Écrire la fonction sum_split_number_list qui, étant donnée une liste d'éléments de type number, rend la somme des éléments entiers et la somme des éléments flottants (la fonction rend à nouveau un couple de résultats).</p>`,hint:"Récupère les deux morceaux du résultat récursif avec let (li, lf) = split_number_list tl in …",link:"pf-somme",sol:`${ML`let rec split_number_list = function
  | [] -> ([], [])
  | Int i :: tl ->
     let (li, lf) = split_number_list tl in (Int i :: li, lf)
  | Float f :: tl ->
     let (li, lf) = split_number_list tl in (li, Float f :: lf)

let rec sum_split_number_list = function
  | [] -> (0, 0.)
  | Int i :: tl ->
     let (si, sf) = sum_split_number_list tl in (si + i, sf)
  | Float f :: tl ->
     let (si, sf) = sum_split_number_list tl in (si, sf +. f)`}<p>${kc`let (a, b) = … in`} récupère les deux morceaux du résultat récursif.</p>`}),
 CT({id:"42",s:2,note:"types sommes",t:"Mains de poker",en:`<p>On considère le type somme carte, vu en cours et défini de la façon suivante :</p>${ML`type enseigne = Trefle | Carreau | Coeur | Pique
type valeur = As | Deux | Trois | Quatre | Cinq
            | Six | Sept | Huit | Neuf | Dix
            | Valet | Dame | Roi
type carte = Carte of enseigne * valeur`}<p>On se place dans le cadre d'un jeu de poker : une main est une liste de 5 cartes. Pour simplifier, on ne testera pas la longueur des listes (on suppose qu'elles contiennent bien 5 cartes).</p><ol><li>Écrire une fonction qui teste si une main contient au moins un as.</li><li>Écrire une fonction qui teste si une main contient au moins une carte d'une valeur donnée.</li><li>Écrire une fonction qui teste si une main contient au moins deux as.</li><li>Écrire une fonction qui teste si une main contient au moins une paire.</li><li>Écrire une fonction qui teste si une main est une couleur (5 cartes de la même enseigne).</li></ol>`,hint:"Commence par la question 2 : la question 1 en est un cas particulier. Une paire : la valeur de la première carte se retrouve plus loin, ou il y a une paire dans le reste.",link:"pf-somme",sol:`${ML`let rec contient v = function
  | [] -> false
  | Carte (_, w) :: tl -> w = v || contient v tl

let a_un_as main = contient As main

let rec nb_valeur v = function
  | [] -> 0
  | Carte (_, w) :: tl -> (if w = v then 1 else 0) + nb_valeur v tl

let deux_as main = nb_valeur As main >= 2

let rec a_une_paire = function
  | [] -> false
  | Carte (_, v) :: tl -> contient v tl || a_une_paire tl

let rec meme_enseigne e = function
  | [] -> true
  | Carte (e2, _) :: tl -> e2 = e && meme_enseigne e tl

let couleur = function
  | [] -> true
  | Carte (e, _) :: tl -> meme_enseigne e tl`}`}),
 CT({id:"43",s:2,note:"types sommes",t:"Entiers de Peano",en:`<p>On considère le type somme nat des entiers de Peano, vu en cours : ${kc`type nat = O | S of nat`}. O est zéro (la lettre O), et S n est l'entier qui suit n : 2 s'écrit S (S O).</p><p>Écrire la fonction to_dec qui, étant donné un entier de Peano, rend un entier décimal (de type int). Écrire la fonction from_dec qui, étant donné un entier décimal, rend l'entier de Peano correspondant.</p><p>Écrire la fonction mul_nat, qui réalise la multiplication de deux entiers de Peano. On utilisera les deux équations suivantes : (mul_nat x O) = O ; (mul_nat x (S y)) = (add_nat (mul_nat x y) x), où add_nat est la fonction d'addition vue en cours (rappelée dans le corrigé).</p>`,hint:"Un cas pour O, un cas pour S n. Pour mul_nat, recopie les deux équations : ce sont les deux cas du filtrage.",link:"pf-rectype",sol:`${ML`let rec to_dec = function
  | O -> 0
  | S n -> 1 + to_dec n

let rec from_dec n = if n <= 0 then O else S (from_dec (n - 1))

let rec add_nat n = function
  | O -> n
  | S p -> S (add_nat n p)

let rec mul_nat x = function
  | O -> O
  | S y -> add_nat (mul_nat x y) x`}`}),
 CT({id:"44",s:3,note:"types sommes",t:"Hauteur et équilibre d'un arbre",en:`<p>On considère le type somme tree des arbres binaires, vu en cours et défini de la façon suivante :</p>${ML`type 'a tree =
  | Empty
  | Node of 'a * 'a tree * 'a tree`}<p>Écrire la fonction height qui, étant donné un arbre, rend sa hauteur. On considérera que la hauteur d'un arbre binaire est le plus grand nombre de nœuds des chemins de la racine vers les feuilles. La hauteur de l'arbre vide est 0.</p><p>Écrire la fonction is_balanced qui, étant donné un arbre, teste si l'arbre est équilibré ou non. Un arbre est équilibré si, <b>pour tout nœud</b>, le fils gauche et le fils droit ont la même hauteur. L'arbre vide est équilibré.</p>`,hint:"Deux appels récursifs par nœud : un sur chaque fils. Pour is_balanced, trois conditions reliées par &&.",link:"pf-rectype",sol:`${ML`let rec height = function
  | Empty -> 0
  | Node (_, g, d) -> 1 + max (height g) (height d)

let rec is_balanced = function
  | Empty -> true
  | Node (_, g, d) ->
     height g = height d && is_balanced g && is_balanced d`}`}),
 CT({id:"45",s:2,note:"types sommes",t:"Un petit langage d'expressions : syntaxe abstraite et eval_expr",en:`<p>On considère un petit langage des expressions arithmétiques et booléennes avec variables, défini par la grammaire (BNF) :</p>${ML`k   ::= n | true | false                    (constantes)
uop ::= - | not                             (opérateurs unaires)
bop ::= + | - | × | / | and | or
      | < | ≤ | = | ≠ | ≥ | >               (opérateurs binaires)
e   ::= k | x | uop e | e bop e             (expressions)`}<ol><li>Écrire la syntaxe abstraite correspondant à cette grammaire en utilisant uniquement les types sommes et les types primitifs (entiers, chaînes de caractères, produit cartésien, etc.). On utilisera un type somme par entrée de la grammaire.</li><li>Les environnements d'évaluation sont des listes de couples (nom de variable, valeur). L'évaluation peut échouer (opérateur arithmétique appliqué à des booléens et inversement, variable non définie dans l'environnement, etc.). Écrire le type (somme) des valeurs des expressions.</li><li>Écrire la fonction eval_expr qui, étant donnés un environnement d'évaluation et une expression, rend le résultat de l'évaluation de cette expression dans l'environnement.</li><li>Donner quelques exemples d'utilisation de eval_expr.</li></ol>`,link:"pf-somme",hint:"Quatre types : constante, unop, binop, expr. Dans eval_expr, évalue d'abord les sous-expressions, puis filtre le triplet (opérateur, valeur 1, valeur 2) ; un dernier cas _ lève l'erreur.",sol:`<p><b>1. Syntaxe abstraite</b> (un type par entrée de la grammaire) :</p>${ML`type constante = Int of int | Bool of bool
type unop = Neg | Not
type binop = Add | Sub | Mul | Div | And | Or | Lt | Le | Eq | Neq | Ge | Gt
type expr =
  | Const of constante
  | Var of string
  | Unop of unop * expr
  | Binop of expr * binop * expr`}<p><b>2. Valeurs</b> : un résultat est un entier ou un booléen.</p>${ML`type valeur = VInt of int | VBool of bool`}<p><b>3. Évaluation.</b> L'environnement a le type ${kc`(string * valeur) list`} ; ${kc`List.assoc`} y cherche une variable et lève ${kc`Not_found`} si elle n'y est pas. Les erreurs lèvent ${kc`Failure`}.</p>${ML`let rec eval_expr env = function
  | Const (Int n) -> VInt n
  | Const (Bool b) -> VBool b
  | Var x ->
     (try List.assoc x env
      with Not_found -> failwith ("variable non définie : " ^ x))
  | Unop (op, e) ->
     (match op, eval_expr env e with
      | Neg, VInt n -> VInt (- n)
      | Not, VBool b -> VBool (not b)
      | _ -> failwith "opérateur unaire mal employé")
  | Binop (e1, op, e2) ->
     (match op, eval_expr env e1, eval_expr env e2 with
      | Add, VInt a, VInt b -> VInt (a + b)
      | Sub, VInt a, VInt b -> VInt (a - b)
      | Mul, VInt a, VInt b -> VInt (a * b)
      | Div, VInt _, VInt 0 -> failwith "division par zéro"
      | Div, VInt a, VInt b -> VInt (a / b)
      | And, VBool a, VBool b -> VBool (a && b)
      | Or, VBool a, VBool b -> VBool (a || b)
      | Lt, VInt a, VInt b -> VBool (a < b)
      | Le, VInt a, VInt b -> VBool (a <= b)
      | Ge, VInt a, VInt b -> VBool (a >= b)
      | Gt, VInt a, VInt b -> VBool (a > b)
      | Eq, a, b -> VBool (a = b)
      | Neq, a, b -> VBool (a <> b)
      | _ -> failwith "opérateur binaire mal employé")`}<p>Son type : ${kc`(string * valeur) list -> expr -> valeur`}. Choix fait ici : = et ≠ comparent deux entiers ou deux booléens ; les autres comparaisons ne prennent que des entiers.</p><p><b>4. Exemples</b>, avec ${kc`let env = [("x", VInt 3); ("b", VBool true)]`} :</p><ul><li>${kc`eval_expr env (Binop (Var "x", Mul, Const (Int 2)))`} vaut ${kc`VInt 6`} (x × 2) ;</li><li>${kc`eval_expr env (Binop (Binop (Var "x", Add, Const (Int 1)), Le, Const (Int 4)))`} vaut ${kc`VBool true`} (x + 1 ≤ 4) ;</li><li>${kc`eval_expr env (Unop (Not, Binop (Var "b", And, Const (Bool false))))`} vaut ${kc`VBool true`} ;</li><li>${kc`eval_expr env (Binop (Var "x", Add, Var "b"))`} lève ${kc`Failure "opérateur binaire mal employé"`} ;</li><li>${kc`eval_expr env (Var "y")`} lève ${kc`Failure "variable non définie : y"`}.</li></ul><p>Code et exemples essayés avec OCaml.</p>`}),
 CT({id:"46",s:1,note:"enregistrements",t:"Le type personne",en:`<p>On considère le type enregistrement personne, vu en cours et défini de la façon suivante :</p>${ML`type personne = {nom : string; prenom : string; age : int}`}<ol><li>Écrire la fonction afficher_personne qui, étant donnée une personne, affiche ses informations selon la forme « &lt;Prénom&gt; &lt;Nom&gt; a &lt;Age&gt; ans ». Exemple : (afficher_personne {nom = "Church"; prenom = "Alonzo"; age = 92}) affichera : Alonzo Church a 92 ans.</li><li>Écrire la fonction changer_nom qui, étant donnés un nom et une personne, crée une nouvelle personne avec ce nouveau nom (le reste des champs est inchangé).</li><li>Écrire la fonction plus_age qui, étant données deux personnes p1 et p2, teste si p1 est plus âgée que p2 ou non. Cette fonction rendra false si p1 et p2 ont le même âge.</li><li>Définir le type personne2, qui ajoute une information concernant le sexe de la personne (masculin ou féminin). Le type de cette information sera modélisé par un type somme (à définir au préalable).</li><li>Écrire les fonctions de conversion p_vers_p2 et p2_vers_p, qui permettent respectivement de traduire une valeur de type personne en personne2 et inversement. Donner des exemples d'évaluation de ces fonctions.</li></ol>`,hint:"Pour afficher : print_endline affiche une string et va à la ligne ; string_of_int transforme l'âge en string ; ^ colle les morceaux.",link:"pf-record",sol:`${ML`let afficher_personne p =
  print_endline (p.prenom ^ " " ^ p.nom ^ " a "
                 ^ string_of_int p.age ^ " ans")

let changer_nom n p = {p with nom = n}
let plus_age p1 p2 = p1.age > p2.age

type sexe = Masculin | Feminin
type personne2 = {nom2 : string; prenom2 : string; age2 : int; sexe : sexe}

let p_vers_p2 s p = {nom2 = p.nom; prenom2 = p.prenom; age2 = p.age; sexe = s}
let p2_vers_p p = {nom = p.nom2; prenom = p.prenom2; age = p.age2}`}<p>Des noms de champs différents (nom2…) évitent qu'OCaml confonde les deux types. p_vers_p2 a besoin du sexe en paramètre : personne ne le contient pas.</p><p><b>Exemples.</b> Avec ${kc`let c = {nom = "Church"; prenom = "Alonzo"; age = 92}`} : ${kc`p_vers_p2 Masculin c`} vaut ${kc`{nom2 = "Church"; prenom2 = "Alonzo"; age2 = 92; sexe = Masculin}`}, et ${kc`p2_vers_p (p_vers_p2 Masculin c)`} redonne c.</p>`}),
 CT({id:"47",s:3,note:"exceptions",t:"Que rend f ?",en:`<p>Soient les fonctions f et g suivantes :</p>${ML`let g n =
  if n = -1 then failwith "-1"
  else if n > -10 then n
  else raise (Invalid_argument (string_of_int n));;

let f n =
  match n with
  | i when i >= 0 -> 1 / i
  | i when i >= -10 && i <= -1 ->
    (try g n with
     | Failure _ -> 0)`}<p>Que rend l'évaluation de f appliquée à : 2, 0, -1, -5, -10 et -11 ?</p>`,hint:"Pour chaque valeur : quel cas du match ? Puis, si g est appelée, que rend-elle ou que lève-t-elle ? Le with ne rattrape que Failure.",link:"pf-exc",sol:`<ul><li>f 2 = 1 / 2 = 0 (division entière).</li><li>f 0 : 1 / 0 lève Division_by_zero, non rattrapée.</li><li>f (-1) : g lève Failure "-1", rattrapée : 0.</li><li>f (-5) : g rend -5.</li><li>f (-10) : g lève Invalid_argument "-10" ; le with ne filtre que Failure : l'exception remonte.</li><li>f (-11) : aucun cas du match ne correspond : Match_failure.</li></ul>`}),
 CT({id:"48",s:2,note:"exceptions",t:"som et maxListe qui lèvent des exceptions",en:"<p>Écrire la fonction som qui, étant donné un entier n, calcule la somme 0 + 1 + … + n (exercice 13). Cette fonction n'est pas définie pour les entiers négatifs : on veillera à <b>lever l'exception Failure</b> avec un message d'erreur approprié lorsque l'entier donné en argument est négatif.</p><p>Écrire la fonction maxListe qui, étant donnée une liste non vide, calcule le plus grand de ses éléments. Comme cette fonction n'est pas définie pour la liste vide, on veillera à <b>lever l'exception Invalid_argument</b> avec un message d'erreur approprié lorsque la liste donnée en argument est vide. Quel est le type de cette fonction ?</p>",hint:"failwith \"…\" lève Failure ; invalid_arg \"…\" lève Invalid_argument. Pour maxListe, il faut trois cas : [], [x] et x :: tl.",link:"pf-exc",sol:`${ML`let rec som n =
  if n < 0 then failwith "som : entier négatif"
  else if n = 0 then 0
  else n + som (n - 1)

let rec maxListe = function
  | [] -> invalid_arg "maxListe : liste vide"
  | [x] -> x
  | x :: tl -> max x (maxListe tl)
(* 'a list -> 'a *)`}`}),
 CT({id:"49",s:2,note:"exceptions",t:"my_tl et my_nth",en:"<p>Écrire la fonction my_tl qui, étant donnée une liste l, rend la queue de la liste. Si la liste l est vide, la fonction rendra une liste vide (contrairement à List.tl). <b>On utilisera la fonction List.tl et on rattrapera l'exception Failure</b> quand la liste donnée en argument est vide.</p><p>Écrire la fonction my_nth qui, étant donnés une liste l et un entier n, rend l'élément d'indice n dans la liste (le premier élément est à l'indice 0). Si n est plus grand que la position du dernier élément, on rendra le dernier élément de la liste. Si n est négatif, on rendra le premier. <b>On utilisera la fonction prédéfinie List.nth</b>, qui lève l'exception Failure si la position est trop grande et l'exception Invalid_argument si elle est négative.</p>",hint:"my_nth : un seul try List.nth l n with, et deux cas, un par exception. L'indice du dernier élément est List.length l - 1.",link:"pf-exc",sol:`${ML`let my_tl l = try List.tl l with Failure _ -> []

let my_nth l n =
  try List.nth l n with
  | Failure _ -> List.nth l (List.length l - 1)
  | Invalid_argument _ -> List.hd l`}`}),
 CT({id:"50",s:2,note:"exceptions",t:"somme_sous_liste (essais successifs)",en:"<p>Écrire la fonction somme_sous_liste qui, étant donnés un entier s et une liste d'entiers l, rend une sous-liste de l dont la somme des éléments est égale à s. On définira, au préalable, <b>une exception nommée Impossible</b>, à lever quand le problème n'a pas de solution. L'algorithme procède par essais successifs :</p><ul><li>si la liste est vide : si la somme est nulle, la solution est la liste vide, sinon il n'y a pas de solution ;</li><li>si la liste est de la forme e :: tl, deux choix : essayer une solution composée de e et d'une sous-liste de tl dont la somme fasse s - e ; ou ne choisir les éléments de la solution que parmi ceux de tl.</li></ul>",hint:"Essaie d'abord avec e, dans un try. Si Impossible est levée, recommence sans e.",link:"pf-exc",sol:`${ML`exception Impossible

let rec somme_sous_liste s = function
  | [] -> if s = 0 then [] else raise Impossible
  | e :: tl ->
     try e :: somme_sous_liste (s - e) tl
     with Impossible -> somme_sous_liste s tl`}`}),
 CT({id:"51",s:3,note:"exceptions",t:"plus_petit_que avec l'exception Found",en:"<p>Écrire la fonction plus_petit_que qui, étant donnés un entier n et une liste d'entiers l, rend le premier entier de la liste l plus petit (strictement) que n, ou lève l'exception Not_found (prédéfinie) s'il n'y en a aucun.</p><p>Pour ce faire, on définira, au préalable, <b>l'exception Found qui prend un entier en argument</b>. Puis on écrira la fonction plus_petit_que_exc qui lève l'exception Found avec le premier entier de l plus petit que n, ou lève Not_found s'il n'y en a aucun. <b>La fonction plus_petit_que devra utiliser plus_petit_que_exc.</b></p><p>Modifier le code afin que plus_petit_que rende non seulement cet entier, mais aussi sa position dans la liste (les positions commencent à 0).</p>",hint:"plus_petit_que_exc ne rend jamais de valeur : elle lève toujours une exception. plus_petit_que rattrape Found e et rend e.",link:"pf-exc",sol:`${ML`exception Found of int

let rec plus_petit_que_exc n = function
  | [] -> raise Not_found
  | e :: tl -> if e < n then raise (Found e) else plus_petit_que_exc n tl

let plus_petit_que n l = try plus_petit_que_exc n l with Found e -> e

exception Found_pos of int * int

let rec ppq_pos n i = function
  | [] -> raise Not_found
  | e :: tl -> if e < n then raise (Found_pos (e, i)) else ppq_pos n (i + 1) tl

let plus_petit_que2 n l = try ppq_pos n 0 l with Found_pos (e, i) -> (e, i)`}<p>Not_found n'est pas rattrapée : elle remonte, comme demandé.</p>`}),
 CT({id:"52",s:2,note:"ordre supérieur",t:"Types de fonctions d'ordre supérieur",en:`<p>Inférer le type des fonctions suivantes :</p>${ML`let f g x = g x
let g f x y = f (x, y)
let h f (x, y) = f x y`}<p>Que font les fonctions f, g et h ? Donner des exemples d'application de ces fonctions.</p>`,hint:"Pour g : f reçoit un couple. Pour h : f reçoit x, puis y.",link:"pf-ordre-sup",sol:`${ML`f : ('a -> 'b) -> 'a -> 'b          (* applique g à x *)
g : ('a * 'b -> 'c) -> 'a -> 'b -> 'c  (* curryfie f *)
h : ('a -> 'b -> 'c) -> 'a * 'b -> 'c  (* décurryfie f *)`}<p>Exemples : f succ 1 = 2 ; g fst 1 2 = 1 ; h (+) (1, 2) = 3.</p>`}),
 CT({id:"53",s:3,note:"ordre supérieur",t:"my_map, my_filter, my_fold_right",en:"<p>Écrire la fonction my_map qui, étant données une fonction f et une liste d'éléments l, rend la liste des applications de f aux éléments de l, <b>sans utiliser List.map</b> : my_map f [a1; …; an] rendra la liste [f a1; …; f an].</p><p>Écrire la fonction my_filter qui, étant donnés un prédicat f et une liste l, rend la liste des éléments de l vérifiant f, dans le même ordre, <b>sans utiliser List.filter</b>. (Un prédicat est une fonction qui rend un bool.)</p><p>Écrire la fonction my_fold_right qui, étant donnés une fonction f, une liste [a1; …; an] et un élément init, rend f a1 (f a2 (… (f an init) …)), <b>sans utiliser List.fold_right</b>.</p>",hint:"Le même parcours pour les trois : un cas [], un cas e :: tl. Pour my_fold_right, la liste vide rend init.",link:"pf-ordre-sup",sol:`${ML`let rec my_map f = function
  | [] -> []
  | e :: tl -> f e :: my_map f tl

let rec my_filter p = function
  | [] -> []
  | e :: tl -> if p e then e :: my_filter p tl else my_filter p tl

let rec my_fold_right f l init = match l with
  | [] -> init
  | e :: tl -> f e (my_fold_right f tl init)`}`}),
 CT({id:"54",s:2,note:"ordre supérieur",t:"Le type option",en:`<p>Une façon d'écrire les fonctions partielles (qui n'ont pas toujours de résultat) est le type option :</p>${ML`type 'a option =
  | None
  | Some of 'a`}<p>Là où elle est définie, la fonction rend (Some v), où v est sa valeur ; lorsqu'elle n'est pas définie, elle rend None (au lieu de lever une exception). Soit la fonction factorielle :</p>${ML`let rec fact n =
  if n < 0 then failwith "Pas d'entiers négatifs !"
  else if n = 0 then 1
  else n * (fact (n - 1));;`}<ol><li>Écrire la fonction fact_securisee qui <b>utilise la fonction fact</b>, mais qui rend une valeur de type option : None lorsque la fonction n'est pas définie.</li><li>Écrire la fonction securiser_fonction qui transforme une fonction d'arité 1 (à un seul argument) en une fonction qui rend un type option selon la même idée (on rattrapera toutes les exceptions). Quel est son type ?</li><li>Réécrire fact_securisee en utilisant securiser_fonction.</li><li>Peut-on généraliser cette approche à une fonction d'arité quelconque ? Si oui, donner le code, sinon expliquer pourquoi.</li></ol>`,hint:"try Some (…) with … -> None. Pour rattraper toutes les exceptions : with _ -> None.",link:"pf-exc",sol:`${ML`let fact_securisee n = try Some (fact n) with Failure _ -> None

let securiser_fonction f = fun x -> try Some (f x) with _ -> None
(* ('a -> 'b) -> 'a -> 'b option *)

let fact_securisee2 = securiser_fonction fact`}<p>Pas pour une arité quelconque en une seule fonction : le nombre d'arguments fait partie du type. On écrit une version par arité, ou on regroupe les arguments dans un tuple pour revenir à l'arité 1.</p>`}),
 CT({id:"55",s:1,note:"ordre supérieur (approfondissement)",t:"Les itérateurs de Church",en:`<p>Dans le λ-calcul pur (uniquement des fonctions), Alonzo Church encode l'entier n par une fonction qui applique n fois une certaine fonction :</p><ul><li>0 ≡ ${kc`fun f x -> x`}</li><li>1 ≡ ${kc`fun f x -> f x`}</li><li>2 ≡ ${kc`fun f x -> f (f x)`}</li><li>n ≡ ${kc`fun f x -> f (f (… (f x)))`}, avec f appliquée n fois.</li></ul><ol><li>Écrire la fonction make_church qui, étant donné un entier n, rend l'itérateur de Church correspondant à n.</li><li>Écrire la fonction succ qui, étant donné un itérateur de Church n, rend l'itérateur de Church de n + 1. Donner les deux solutions : ajouter une application de f en tête, ou en queue.</li></ol>`,link:"pf-ordre-sup",hint:"make_church : récursion sur n ; pour n non nul, applique f au résultat de make_church (n − 1) f x. succ : f (n f x) en tête, n f (f x) en queue.",sol:`${ML`let rec make_church n =
  if n = 0 then (fun f x -> x)
  else (fun f x -> f (make_church (n - 1) f x))

let succ_tete n = fun f x -> f (n f x)
let succ_queue n = fun f x -> n f (f x)`}<p>${kc`make_church : int -> ('a -> 'a) -> 'a -> 'a`}. En tête : on applique n fois f, puis encore une fois. En queue : on applique f une première fois à x, puis n fois. Les deux donnent f appliquée n + 1 fois.</p><p>Pour vérifier, on retrouve l'entier en itérant « + 1 » à partir de 0 : ${kc`let vers_int c = c (fun k -> k + 1) 0`}. Alors ${kc`vers_int (make_church 4)`} vaut 4 et ${kc`vers_int (succ_tete (make_church 4))`} vaut 5. (Essayé avec OCaml pour n de 0 à 20 ; on a évité le nom succ, qui existe déjà en OCaml : ${kc`succ : int -> int`}.)</p>`}),
 CT({id:"56",s:1,note:"ordre supérieur (approfondissement)",t:"Le combinateur de point fixe fix",en:`<p>Le code suivant permet d'écrire des fonctions récursives sans ${kc`let rec`}, avec un combinateur de point fixe :</p>${ML`type 'a mu = Roll of ('a mu -> 'a)
let unroll (Roll x) = x
let fix f = (fun x a -> f (unroll x x) a) (Roll (fun x a -> f (unroll x x) a))`}<p>Pour l'appliquer, on écrit la fonctionnelle de la fonction récursive, paramétrée par une fonction qui représente les appels récursifs. Pour la factorielle :</p>${ML`let fact f n =
  if n = 0 then 1
  else n * f (n - 1);;`}<ol><li>Quels sont les types des fonctions unroll, fix et fact ?</li><li>Quel est le résultat de l'évaluation de ${kc`fix fact 3`} ?</li></ol>`,link:"pf-ordre-sup",hint:"Pour fact : f reçoit n − 1 et son résultat est multiplié par n. Pour fix fact : montre que fix fact a = fact (fix fact) a.",sol:`<p><b>1. Types</b> (donnés par OCaml) :</p>${ML`unroll : 'a mu -> 'a mu -> 'a
fix : (('a -> 'b) -> 'a -> 'b) -> 'a -> 'b
fact : (int -> int) -> int -> int`}<p>unroll rend la fonction rangée dans ${kc`Roll`}, qui prend un ${kc`'a mu`}. fact prend la fonction des appels récursifs (int → int) puis n.</p><p><b>2. fix fact 3 vaut 6.</b> Notons R = ${kc`Roll (fun x a -> fact (unroll x x) a)`}. Alors ${kc`fix fact a`} = ${kc`fact (unroll R R) a`}, et ${kc`unroll R R`} = ${kc`fun a -> fact (unroll R R) a`}, c'est-à-dire ${kc`fix fact`} lui-même. Donc ${kc`fix fact = fact (fix fact)`} : fix fact est un point fixe de fact. D'où fix fact 3 = 3 × fix fact 2 = 3 × 2 × fix fact 1 = 3 × 2 × 1 × fix fact 0 = 3 × 2 × 1 × 1 = <b>6</b>. (Essayé avec OCaml : fix fact 5 vaut 120.)</p>`}),
 CT({id:"57",s:3,note:"itérateurs",t:"Que font ces fonctions ?",en:`<p>Que font les fonctions suivantes (vous donnerez leurs types, ainsi que des exemples d'exécution) ?</p>${ML`let f l =
  List.fold_left (fun a e -> a ^ (Char.escaped e)) "" l

let g l = List.fold_right (fun e a -> e :: a) l []

let h l =
  List.for_all (fun e -> e)
    (List.map (fun e -> e >= 0) l)

let i e l =
  List.length (List.filter (fun x -> x = e) l)

let j l =
  let l1, l2 = List.partition (fun e -> e >= 0) l in
  List.length l1 >= List.length l2`}<p>(List.partition p l rend un couple de listes : les éléments de l qui vérifient p, puis les autres.)</p>`,hint:"Essaie chaque fonction sur une liste de deux ou trois éléments, puis dis en une phrase ce qu'elle fait.",link:"pf-iter",sol:`<ul><li>f : ${kc`char list -> string`}, colle les caractères : f ['a'; 'b'] = "ab".</li><li>g : ${kc`'a list -> 'a list`}, recopie la liste à l'identique.</li><li>h : ${kc`int list -> bool`}, tous les éléments sont-ils ≥ 0 ?</li><li>i : ${kc`'a -> 'a list -> int`}, le nombre d'occurrences de e (c'est nbOcc).</li><li>j : ${kc`int list -> bool`}, au moins autant d'éléments ≥ 0 que d'éléments négatifs ?</li></ul>`}),
 CT({id:"58",s:2,note:"itérateurs",t:"tousPairs, exiPairs, liPairs, oterPairs avec des itérateurs",en:"<p>Réécrire toutes les fonctions tousPairs, exiPairs, liPairs et oterPairs de l'exercice 27 en utilisant <b>uniquement des itérateurs</b> sur les listes.</p><p>Rappel : tousPairs teste si tous les éléments d'une liste d'entiers sont pairs ; exiPairs, s'il y en a au moins un ; liPairs garde les nombres pairs ; oterPairs les enlève.</p>",hint:"Un itérateur par fonction : for_all, exists, filter, filter.",link:"pf-iter",sol:`${ML`let tousPairs l = List.for_all (fun x -> x mod 2 = 0) l
let exiPairs l = List.exists (fun x -> x mod 2 = 0) l
let liPairs l = List.filter (fun x -> x mod 2 = 0) l
let oterPairs l = List.filter (fun x -> x mod 2 <> 0) l`}`}),
 CT({id:"59",s:3,note:"itérateurs",t:"somme_pairs, union, est_triee",en:"<p>Tout s'écrit <b>uniquement avec des itérateurs</b> sur les listes.</p><ol><li>Écrire la fonction somme_pairs qui, étant donnée une liste d'entiers l, réalise la somme des entiers pairs de la liste.</li><li>Écrire la fonction union qui, étant données deux listes sans doublons l1 et l2, concatène les deux listes en une liste sans doublons également. L'idée est d'utiliser List.fold_left (ou List.fold_right) sur l1 pour supprimer tous les éléments de l1 dans l2, en filtrant avec List.filter ; la liste l2 filtrée peut être concaténée directement à l1.</li><li>Écrire la fonction est_triee qui, étant donnée une liste d'éléments l, teste si la liste est triée ou non. L'idée est d'utiliser List.fold_left en mémorisant à la fois la réponse et le dernier élément traité (la base est donc un couple). Attention à bien traiter le cas de la liste vide à part.</li></ol>",hint:"est_triee : pour e :: tl, l'accumulateur part de (true, e). À chaque élément x, il devient (ok && prec <= x, x).",link:"pf-iter",sol:`${ML`let somme_pairs l =
  List.fold_left (fun a e -> if e mod 2 = 0 then a + e else a) 0 l

let union l1 l2 =
  l1 @ List.fold_left (fun acc e -> List.filter (fun x -> x <> e) acc) l2 l1

let est_triee = function
  | [] -> true
  | e :: tl ->
     fst (List.fold_left (fun (ok, prec) x -> (ok && prec <= x, x)) (true, e) tl)`}<p>union : on retire de l2 chaque élément de l1, puis on colle. est_triee : l'accumulateur garde la réponse et le dernier élément vu.</p>`}));

/* exercices en plus, N1 à N46 : pour chaque leçon, ce qui manquait entre facile, comme en TD et comme à l'examen.
   Chaque corrigé est exécuté par tools/verif-exos-pf.js. */
const plus=(id,niv,link,t,en,hint,sol,err)=>td.push(CT({id,plus:true,s:niv,note:["facile","comme en TD","comme à l'examen"][niv-1],t,en,link,hint,paper:true,sol:sol+`<p><b>Erreur fréquente.</b> ${err}</p>`}));
const lignes=(...r)=>`<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>Expression</th><th>Type</th><th>Valeur</th></tr></thead><tbody>${r.map(l=>`<tr><td><code>${esc(l[0])}</code></td><td>${l[1]}</td><td>${l[2]}</td></tr>`).join("")}</tbody></table></div>`;

plus("N1",1,"pf-types","Convertir avant ou après la division",`<p>Donne le type et la valeur de chaque expression, ou écris « erreur ».</p>${ML`10 / 4
10. /. 4.
float_of_int (10 / 4)
float_of_int 10 /. float_of_int 4
int_of_float 2.5 *. 2.`}`,"Calcule d'abord ce qui est entre parenthèses. Une fonction s'applique avant les opérations.",
lignes(["10 / 4","int","2"],["10. /. 4.","float","2.5"],["float_of_int (10 / 4)","float","2. : la division entière donne 2, puis 2 devient 2."],["float_of_int 10 /. float_of_int 4","float","2.5"],["int_of_float 2.5 *. 2.","erreur","int_of_float 2.5 est un int, et *. veut deux float"]),
`Convertir trop tard. Dans ${kc`float_of_int (10 / 4)`}, la virgule est déjà perdue. Pour une vraie division de deux entiers, on convertit chaque nombre avant.`);

plus("N2",3,"pf-sujets","Tester si un entier est un carré parfait",`<p>Un carré parfait est un entier qui s'écrit r², avec r entier naturel : 0, 1, 4, 9, 16… Écrire la fonction est_carre qui, étant donné un entier naturel n, teste si n est un carré parfait. <b>La fonction n'est pas récursive</b> : utiliser sqrt (racine carrée, de float vers float) et les conversions float_of_int et int_of_float.</p><p>(est_carre 49) vaut true ; (est_carre 50) vaut false.</p>`,"Calcule r, la racine de n coupée à l'entier, avec un let … in. Puis vérifie en recalculant r × r.",
`${ML`let est_carre n =
  let r = int_of_float (sqrt (float_of_int n)) in
  r * r = n
(* int -> bool *)`}<p>Pour 50 : sqrt 50. vaut environ 7,07, coupé à 7, et 7 × 7 = 49, différent de 50. Pas besoin de if : ${kc`r * r = n`} est déjà un bool.</p>`,
`Écrire ${kc`sqrt n`} : n est un int, et sqrt veut un float. C'est la même gymnastique que pour ${kc`**`} dans les sujets de 2022.`);

plus("N3",1,"pf-let","Des let emboîtés",`<p>Donne le type et la valeur de chaque expression, ou écris « erreur ».</p>${ML`let x = 3 in let y = x * x in if y > 8 then y - x else x

let x = 2 in let x = x + 5 in x * 10

let a = 4 in (let a = 1 in a + 1) + a

let b = 1 < 2 in if b then "oui" else 0`}`,"Un nom vaut ce que dit le let le plus proche qui le contient. Après la parenthèse fermante, le let de la parenthèse est oublié.",
`<ol><li><b>int, 6</b> : x = 3, y = 9, et 9 > 8, donc 9 − 3.</li><li><b>int, 70</b> : le deuxième x vaut 2 + 5 = 7, et c'est lui qu'on lit.</li><li><b>int, 6</b> : dans la parenthèse, a vaut 1, donc 1 + 1 = 2. Après elle, a vaut de nouveau 4 : 2 + 4 = 6.</li><li><b>erreur</b> : une branche est une string, l'autre un int.</li></ol>`,
`Garder a = 1 après la parenthèse dans la troisième (on trouverait 3). Un ${kc`let … in`} ne compte que dans son ${kc`in`}.`);

plus("N4",3,"pf-let","Compter les racines d'un trinôme",`<p>On considère l'équation ax² + bx + c = 0, avec a, b et c entiers et a non nul. Écrire la fonction nb_racines qui, étant donnés a, b et c, rend le nombre de solutions réelles de l'équation : 0, 1 ou 2. <b>Le discriminant b² − 4ac ne sera calculé qu'une seule fois.</b> Quelle est la signature de cette fonction ?</p><p>(nb_racines 1 (-3) 2) vaut 2 ; (nb_racines 1 2 1) vaut 1 ; (nb_racines 1 0 1) vaut 0.</p>`,"Range le discriminant dans d avec un let … in, puis deux if emboîtés : d > 0, d = 0, sinon.",
`${ML`let nb_racines a b c =
  let d = b * b - 4 * a * c in
  if d > 0 then 2
  else if d = 0 then 1
  else 0
(* int -> int -> int -> int *)`}<p>Pour 1, −3, 2 : d = 9 − 8 = 1 > 0, donc deux racines. Tout reste en int : aucune racine carrée n'est calculée.</p>`,
`Écrire ${kc`nb_racines 1 -3 2`} : OCaml lit une soustraction, nb_racines 1 moins autre chose. Un argument négatif se met entre parenthèses.`);

plus("N5",1,"pf-fonctions","Des degrés Celsius aux degrés Fahrenheit",`<p>Une température de c degrés Celsius vaut 1,8 × c + 32 degrés Fahrenheit. Écrire la fonction fahrenheit, <b>avec sa signature</b>, qui fait cette conversion pour un réel c.</p><p>(fahrenheit 100.) vaut 212. ; (fahrenheit 0.) vaut 32.</p>`,"Tout est réel : float partout, et des opérateurs avec un point.",
`${ML`let fahrenheit : float -> float = function
  c -> 1.8 *. c +. 32.`}<p>${kc`*.`} passe avant ${kc`+.`}, comme en maths : pas besoin de parenthèses.</p>`,
`Écrire 32 sans point : ${kc`1.8 *. c +. 32`} est une erreur de type, 32 est un int.`);

plus("N6",2,"pf-fonctions","Une fonction garde les valeurs de sa définition",`<p>On tape ces lignes l'une après l'autre dans OCaml (exemple du cours, « Liaison statique », p. 42). Que vaut le premier f (1) ? Et le second ?</p>${ML`let z = 2;;
let h : int -> int = function x -> x + 1;;
let f : int -> int = function
  x -> let y = 5 in h (x) + y + z;;
f (1);;
let h : int -> int = function x -> x + 2;;
let z = 9;;
f (1);;`}`,"Quand f est définie, OCaml retient h et z tels qu'ils sont à ce moment-là.",
`<p><b>9 et 9.</b></p><ol><li>Premier appel : h (1) = 1 + 1 = 2, y = 5, z = 2. Total : 2 + 5 + 2 = 9.</li><li>Ensuite, on crée un <b>nouveau</b> h et un <b>nouveau</b> z. f, elle, a été définie avant : elle garde l'ancien h et l'ancien z.</li><li>Second appel : le même calcul, 9.</li></ol><p>Le cours dit que la liaison est <b>statique</b> : elle est faite à la définition de la fonction, et non lors de son application.</p>`,
`Répondre 17 au second appel (3 + 5 + 9), comme si f relisait les nouvelles valeurs. En OCaml, un let ne modifie jamais un ancien nom : il en crée un autre.`);

plus("N7",3,"pf-fonctions","Un triangle rectangle, dans n'importe quel ordre",`<p>Un triangle est rectangle quand le carré d'un de ses côtés est égal à la somme des carrés des deux autres. Les fonctions s'écrivent <b>sous forme curryfiée</b>.</p><ol><li>Écrire la fonction est_pytha qui, étant donnés 3 entiers x, y et z, teste si x² + y² = z².</li><li>En se servant de est_pytha, écrire la fonction est_rectangle qui, étant données trois longueurs entières <b>dans un ordre quelconque</b>, teste si ce sont les côtés d'un triangle rectangle. (est_rectangle 5 3 4) vaut true ; (est_rectangle 2 3 4) vaut false.</li></ol>`,"Le grand côté est a, ou b, ou c : trois essais reliés par ||.",
`${ML`let est_pytha x y z = x * x + y * y = z * z

let est_rectangle a b c =
  est_pytha a b c || est_pytha b c a || est_pytha a c b
(* int -> int -> int -> bool *)`}<p>Pour 5, 3, 4 : 25 + 9 = 16 est faux, puis 9 + 16 = 25 est vrai, donc true.</p>`,
`Appeler ${kc`est_pytha (a, b, c)`} : c'est un seul argument, un triplet. Une fonction curryfiée reçoit ses arguments séparés par des espaces.`);

plus("N8",1,"pf-rec","La somme des n premiers nombres impairs",`<p>Écrire la fonction <b>récursive</b> somme_impairs qui, étant donné un entier naturel n, calcule la somme des n premiers nombres impairs : (somme_impairs 3) = 1 + 3 + 5 = 9 et (somme_impairs 0) = 0. Le n-ième nombre impair est 2n − 1.</p>`,"Cas de base : aucun nombre à additionner. Sinon, le n-ième impair, plus la somme des n − 1 premiers.",
`<p>Cas de base : somme_impairs 0 = 0. Récurrence, pour n > 0 : somme_impairs n = (2n − 1) + somme_impairs (n − 1).</p>${ML`let rec somme_impairs n =
  if n = 0 then 0
  else 2 * n - 1 + somme_impairs (n - 1)`}<p>somme_impairs 3 = 5 + somme_impairs 2 = 5 + 3 + somme_impairs 1 = 5 + 3 + 1 + 0 = 9. On retrouve toujours n².</p>`,
`Ajouter n au lieu de 2n − 1 : on calcule alors 1 + 2 + 3. n est le rang du nombre, pas le nombre.`);

plus("N9",3,"pf-rec-ex","Les nombres triangulaires",`<p>Les nombres triangulaires sont T₁ = 1, T₂ = 1 + 2 = 3, T₃ = 1 + 2 + 3 = 6, T₄ = 10… Pour tout entier n ≥ 1, T<sub>n</sub> = n(n + 1)/2.</p><ol><li>Écrire la fonction triangle qui, étant donné un entier n, rend T<sub>n</sub>.</li><li>Écrire la fonction est_triangle qui teste si un entier p est un nombre triangulaire. Pour ce faire, vous écrirez, au préalable, la fonction est_triangle_rec qui, étant donnés deux entiers p et n, teste s'il existe un nombre triangulaire égal à p de rang supérieur ou égal à n. (est_triangle_rec 10 2) vaut true ; (est_triangle_rec 10 5) vaut false car T₅ = 15 > 10.</li><li>Écrire la fonction liste_triangles qui, étant donné un entier m, rend la liste des nombres triangulaires inférieurs ou égaux à m. (liste_triangles 20) vaut [1; 3; 6; 10; 15].</li></ol>`,"C'est le plan des sujets de 2022 et 2024 : la formule, une fonction auxiliaire « à partir du rang n », puis une liste. Pour la question 3, l'auxiliaire a aussi un rang n qui monte.",
`${ML`let triangle n = n * (n + 1) / 2

let rec est_triangle_rec p n =
  let t = triangle n in
  if t > p then false
  else t = p || est_triangle_rec p (n + 1)

let est_triangle p = est_triangle_rec p 1

let rec triangles_rec m n =
  let t = triangle n in
  if t > m then []
  else t :: triangles_rec m (n + 1)

let liste_triangles m = triangles_rec m 1`}<ol><li>Le produit de deux entiers qui se suivent est pair : la division par 2 tombe juste.</li><li>Trois cas : T<sub>n</sub> dépasse p, c'est perdu (les suivants sont plus grands) ; T<sub>n</sub> = p, c'est gagné ; sinon on essaie le rang suivant.</li><li>La fonction demandée n'a qu'un argument : elle appelle l'auxiliaire au rang 1.</li></ol>`,
`Écrire ${kc`n / 2 * (n + 1)`} : la division entière passe la première. Pour n = 3, 3 / 2 = 1 et on trouve 4 au lieu de 6.`);

plus("N10",1,"pf-rec-ex","Le produit des chiffres",`<p>Écrire la fonction <b>récursive</b> produit_chiffres qui calcule le produit des chiffres d'un entier naturel : (produit_chiffres 234) = 2 × 3 × 4 = 24 ; (produit_chiffres 7) = 7 ; (produit_chiffres 105) = 0.</p>`,"Un seul chiffre quand n < 10. Sinon : le dernier chiffre, n mod 10, et le reste du nombre, n / 10.",
`${ML`let rec produit_chiffres n =
  if n < 10 then n
  else (n mod 10) * produit_chiffres (n / 10)`}<p>produit_chiffres 234 = 4 × produit_chiffres 23 = 4 × 3 × produit_chiffres 2 = 4 × 3 × 2 = 24.</p>`,
`Prendre comme cas de base ${kc`if n = 0 then 0`} : le dernier appel multiplie tout par 0, et le résultat vaut toujours 0.`);

plus("N11",3,"pf-rec-ex","Les nombres heureux",`<p>On remplace un entier naturel non nul par la somme des carrés de ses chiffres, et on recommence. Si on tombe un jour sur 1, l'entier est dit heureux. Par exemple 7 donne 49, puis 16 + 81 = 97, puis 130, puis 10, puis 1 : 7 est heureux. <b>On admet que, sinon, on tombe toujours sur 4.</b></p><ol><li>Écrire la fonction carres_chiffres qui calcule la somme des carrés des chiffres d'un entier : (carres_chiffres 130) = 10.</li><li>Écrire la fonction est_heureux qui teste si un entier non nul est heureux.</li><li>Écrire la fonction heureux qui, étant donné un entier m, rend la liste des entiers heureux de 1 à m, dans l'ordre de votre choix. (heureux 20) contient 1, 7, 10, 13 et 19.</li></ol>`,"est_heureux a deux cas de base : 1 et 4. Sinon, elle se rappelle sur carres_chiffres n.",
`${ML`let rec carres_chiffres n =
  if n < 10 then n * n
  else (n mod 10) * (n mod 10) + carres_chiffres (n / 10)

let rec est_heureux n =
  if n = 1 then true
  else if n = 4 then false
  else est_heureux (carres_chiffres n)

let rec heureux m =
  if m = 0 then []
  else if est_heureux m then m :: heureux (m - 1)
  else heureux (m - 1)`}<p>heureux 20 = [19; 13; 10; 7; 1] : la liste sort dans l'ordre décroissant, ce que l'énoncé permet.</p>`,
`Oublier le cas n = 4 : pour un entier qui n'est pas heureux, la fonction tourne sans fin (4, 16, 37, 58, 89, 145, 42, 20, 4…).`);

plus("N12",1,"pf-listes",":: ou @ ?",`<p>Donne le type et la valeur de chaque expression, ou écris « erreur ». L'opérateur @ colle deux listes.</p>${ML`List.hd (List.tl [5; 6; 7]) + List.hd [1]
1 :: 2 :: [3]
[1] :: [2; 3]
[1] @ [2; 3]
List.tl [4] = []`}`,":: veut un élément à gauche et une liste à droite. @ veut une liste des deux côtés.",
lignes(["List.hd (List.tl [5; 6; 7]) + List.hd [1]","int","7 : 6 + 1"],["1 :: 2 :: [3]","int list","[1; 2; 3]"],["[1] :: [2; 3]","erreur","[1] est une liste, pas un int"],["[1] @ [2; 3]","int list","[1; 2; 3]"],["List.tl [4] = []","bool","true : il ne reste rien après le premier élément"]),
`Confondre les deux : ${kc`x :: l`} ajoute un élément devant, ${kc`l1 @ l2`} colle deux listes.`);

plus("N13",3,"pf-listes","Faire tourner une liste",`<p><b>Les seules opérations autorisées sur les listes sont List.hd, List.tl, :: et @.</b></p><ol><li>Écrire la fonction rotation qui met le premier élément d'une liste à la fin. (rotation [1; 2; 3]) vaut [2; 3; 1] ; la liste vide reste vide.</li><li>Écrire la fonction rotations qui, étant donnés un entier naturel k et une liste l, fait k rotations de suite. (rotations 2 [1; 2; 3; 4]) vaut [3; 4; 1; 2].</li><li>Quelle est la signature de rotations ?</li></ol>`,"À droite de @ il faut une liste : le premier élément tout seul s'écrit [List.hd l].",
`${ML`let rotation l =
  if l = [] then []
  else List.tl l @ [List.hd l]

let rec rotations k l =
  if k = 0 then l
  else rotations (k - 1) (rotation l)
(* int -> 'a list -> 'a list *)`}<p>Rien n'oblige les éléments à être des int : la signature garde un 'a. La récursivité porte sur k, pas sur la liste.</p>`,
`Écrire ${kc`List.tl l @ List.hd l`} : List.hd l est un élément. Les crochets en font une liste.`);

plus("N14",1,"pf-listes-rec","Coller les textes d'une liste",`<p>Écrire la fonction <b>récursive</b> coller qui colle tous les textes d'une liste de string, dans l'ordre. (coller ["bon"; "jour"; " !"]) vaut "bonjour !" et (coller []) vaut "". Donner sa signature.</p>`,"Le schéma de la somme, avec ^ à la place de +. Que vaut le résultat quand il n'y a rien à coller ?",
`${ML`let rec coller : string list -> string = function
  li -> if li = [] then ""
        else List.hd li ^ coller (List.tl li)`}<p>coller ["bon"; "jour"] = "bon" ^ coller ["jour"] = "bon" ^ ("jour" ^ "") = "bonjour".</p>`,
`Renvoyer 0 ou [] pour la liste vide. Le résultat est une string : le cas de base est la string vide, "".`);

plus("N15",2,"pf-listes-rec","Recoder @ : concat",`<p>La concaténation des listes l1 et l2 est la liste des éléments de l1, suivis de ceux de l2 (cours p. 57). Écrire la fonction concat, <b>sans utiliser l'opérateur @</b>. (concat [4; 3; 8] [9; 2]) vaut [4; 3; 8; 9; 2]. Donner sa signature.</p>`,"Choisis la liste sur laquelle porte la récursivité : celle dont on peut enlever les éléments un par un en les remettant devant.",
`<p>La récursivité porte sur l1. Si l1 est vide, le résultat est l2. Sinon : la tête de l1, devant la concaténation du reste de l1 et de l2.</p>${ML`let rec concat = fun l1 l2 ->
  if l1 = [] then l2
  else List.hd l1 :: concat (List.tl l1) l2
(* 'a list -> 'a list -> 'a list *)`}<p>concat [4; 3] [9] = 4 :: concat [3] [9] = 4 :: 3 :: concat [] [9] = 4 :: 3 :: [9] = [4; 3; 9].</p>`,
`Rendre [] quand l1 est vide : on perd toute la liste l2.`);

plus("N16",3,"pf-listes-rec","Le produit scalaire de deux listes",`<ol><li>Écrire la fonction prod_scal qui, étant données deux listes [a1; …; an] et [b1; …; bn] <b>de même longueur</b>, réalise le calcul a1 × b1 + … + an × bn, en utilisant uniquement les accesseurs List.hd et List.tl. (prod_scal [1; 2; 3] [4; 5; 6]) vaut 32. Quelle est la signature de cette fonction ?</li><li>Réécrire la fonction en utilisant le filtrage. Si les deux listes n'ont pas la même longueur, <b>lever l'exception Invalid_argument</b> avec le message "prod_scal".</li></ol>`,"On avance dans les deux listes en même temps. Pour la question 2, filtre le couple l1, l2 : deux cas normaux, puis tout le reste.",
`${ML`let rec prod_scal l1 l2 =
  if l1 = [] then 0
  else List.hd l1 * List.hd l2 + prod_scal (List.tl l1) (List.tl l2)
(* int list -> int list -> int *)

let rec prod_scal2 l1 l2 = match l1, l2 with
  | [], [] -> 0
  | a :: r1, b :: r2 -> a * b + prod_scal2 r1 r2
  | _ -> invalid_arg "prod_scal"`}<p>1 × 4 + 2 × 5 + 3 × 6 = 4 + 10 + 18 = 32. Le dernier cas ${kc`_`} attrape « une liste vide et l'autre non ».</p>`,
`N'avancer que dans une liste : ${kc`prod_scal (List.tl l1) l2`} multiplie toujours par le même b1.`);

plus("N17",1,"pf-listes-construire","Remplacer les négatifs par 0",`<p>Écrire la fonction <b>récursive</b> sans_negatifs qui, étant donnée une liste d'entiers, rend la liste où chaque nombre strictement négatif est remplacé par 0. (sans_negatifs [3; -1; 4]) vaut [3; 0; 4]. Donner sa signature.</p>`,"La liste rendue a la même longueur : on met toujours quelque chose devant, la tête ou 0.",
`${ML`let rec sans_negatifs : int list -> int list = function
  li -> if li = [] then []
        else (if List.hd li < 0 then 0 else List.hd li)
             :: sans_negatifs (List.tl li)`}<p>Le if entre parenthèses vaut l'élément à mettre devant.</p>`,
`Enlever le négatif au lieu de le remplacer : on trouve [3; 4]. « Remplacer » garde la longueur, « supprimer » la diminue.`);

plus("N18",3,"pf-listes-construire","Le crible d'Ératosthène",`<p>On veut la liste des nombres premiers inférieurs ou égaux à m. On part de [2; 3; …; m] ; on garde le premier nombre, on enlève tous ses multiples du reste, et on recommence sur ce qui reste.</p><ol><li>Écrire la fonction intervalle qui, étant donnés deux entiers a et b, rend la liste [a; a + 1; …; b], vide si a > b.</li><li>Écrire la fonction oter_multiples qui, étant donnés un entier p et une liste l, rend la liste l sans les multiples de p. (oter_multiples 2 [3; 4; 5; 6]) vaut [3; 5].</li><li>Écrire la fonction crible : (crible [2; 3; 4; 5; 6; 7; 8; 9]) vaut [2; 3; 5; 7].</li><li>En déduire la fonction premiers : (premiers 20) vaut [2; 3; 5; 7; 11; 13; 17; 19].</li></ol>`,"e est un multiple de p quand e mod p = 0. Dans crible, la récursivité ne porte pas sur tl, mais sur tl débarrassée des multiples de la tête.",
`${ML`let rec intervalle a b =
  if a > b then [] else a :: intervalle (a + 1) b

let rec oter_multiples p = function
  | [] -> []
  | e :: tl ->
     if e mod p = 0 then oter_multiples p tl
     else e :: oter_multiples p tl

let rec crible = function
  | [] -> []
  | p :: tl -> p :: crible (oter_multiples p tl)

let premiers m = crible (intervalle 2 m)`}<p>crible s'arrête : la liste donnée à l'appel récursif est toujours plus courte. premiers 1 donne [] sans cas particulier, car intervalle 2 1 est vide.</p>`,
`Écrire ${kc`p :: crible tl`} : rien n'est enlevé, et on récupère la liste de départ.`);

plus("N19",1,"pf-match","Un match sur deux valeurs",`<p>Que valent f 7 0, f 2 5, f 7 3, f 7 9 et f 5 5 ?</p>${ML`let f a b = match a, b with
  | _, 0 -> "nul"
  | x, y when x < y -> "petit"
  | 7, _ -> "sept"
  | _ -> "autre"`}`,"Pour chaque appel, essaie les quatre cas de haut en bas et arrête-toi au premier qui convient.",
`<ul><li>f 7 0 = "nul" : b vaut 0, le premier cas convient.</li><li>f 2 5 = "petit" : 2 &lt; 5.</li><li>f 7 3 = "sept" : 3 n'est pas 0, 7 n'est pas plus petit que 3, et a vaut 7.</li><li>f 7 9 = "petit" : 7 &lt; 9, et ce cas passe avant « sept ».</li><li>f 5 5 = "autre" : aucun des trois premiers.</li></ul>`,
`Répondre "sept" pour f 7 9 parce que ce cas a l'air plus précis. Seul l'ordre compte.`);

plus("N20",3,"pf-match","Le nombre de jours d'un mois",`<p>Écrire, <b>en utilisant le filtrage</b>, la fonction jours qui, étant donnés le numéro d'un mois et un booléen (true si l'année est bissextile), rend le nombre de jours de ce mois. Si le mois n'existe pas, <b>lever l'exception Invalid_argument</b> avec le message "jours". Quel est le type de cette fonction ?</p><p>(jours 2 true) vaut 29 ; (jours 4 false) vaut 30 ; (jours 13 false) lève une exception.</p>`,"Plusieurs motifs qui donnent le même résultat se regroupent avec | : | 4 | 6 | 9 | 11 -> 30. Pour « de 1 à 12 », une garde when.",
`${ML`let jours m bissextile = match m with
  | 2 -> if bissextile then 29 else 28
  | 4 | 6 | 9 | 11 -> 30
  | n when n >= 1 && n <= 12 -> 31
  | _ -> invalid_arg "jours"
(* int -> bool -> int *)`}<p>L'ordre fait le travail : quand on arrive au troisième cas, février et les mois de 30 jours sont déjà partis.</p>`,
`Mettre le cas « de 1 à 12 » en premier : il attrape tout, et février a 31 jours.`);

plus("N21",1,"pf-match-ecrire","Le deuxième élément, par filtrage",`<p>Écrire <b>par filtrage</b> la fonction deuxieme qui rend le deuxième élément d'une liste, et lève l'exception Failure "deuxieme" si la liste a moins de deux éléments. (deuxieme [5; 8; 2]) vaut 8. Quel est son type ?</p>`,"Le motif _ :: y :: _ reconnaît une liste d'au moins deux éléments.",
`${ML`let deuxieme = function
  | _ :: y :: _ -> y
  | _ -> failwith "deuxieme"
(* 'a list -> 'a *)`}<p>Le premier ${kc`_`} est l'élément qu'on ignore, le dernier est tout le reste, vide ou pas. Pas de rec : la fonction ne se rappelle pas.</p>`,
`Écrire ${kc`| x :: y -> y`} : y est alors toute la queue, une liste, pas le deuxième élément.`);

plus("N22",3,"pf-match-ecrire","Enlever les répétitions, puis les compter",`<ol><li>Écrire <b>par filtrage</b> la fonction compresse qui ne garde qu'un exemplaire des éléments égaux qui se suivent : (compresse [1; 1; 2; 2; 2; 1]) vaut [1; 2; 1].</li><li>Écrire la fonction paquets qui rend, à la place, des couples (élément, nombre de répétitions) : (paquets [1; 1; 2; 2; 2; 1]) vaut [(1, 2); (2, 3); (1, 1)].</li><li>Quels sont les types de ces deux fonctions ?</li></ol>`,"compresse : le motif x :: y :: tl, avec une garde x = y. paquets : calcule d'abord les paquets de la queue, puis regarde si le premier porte sur le même élément.",
`${ML`let rec compresse = function
  | x :: y :: tl when x = y -> compresse (y :: tl)
  | x :: tl -> x :: compresse tl
  | [] -> []
(* 'a list -> 'a list *)

let rec paquets = function
  | [] -> []
  | x :: tl ->
     match paquets tl with
     | (y, n) :: r when y = x -> (y, n + 1) :: r
     | r -> (x, 1) :: r
(* 'a list -> ('a * int) list *)`}<p>compresse : si les deux premiers sont égaux, on en laisse tomber un, mais on garde l'autre pour le comparer au suivant. paquets : si le premier paquet du reste est celui de x, on lui ajoute 1 ; sinon on ouvre un nouveau paquet.</p>`,
`Écrire ${kc`compresse tl`} dans le premier cas : on jette les deux éléments égaux, et [1; 1; 2] donne [2].`);

plus("N23",1,"pf-curry","Des fonctions par application partielle",`<p>On pose ${kc`let mul a b = a * b`}.</p><ol><li>Quels sont les types de mul, de mul 3 et de mul 3 4 ?</li><li>Définir la fonction triple à partir de mul, <b>sans écrire de paramètre ni de fun</b>.</li><li>Que vaut (triple 5) ?</li></ol>`,"Chaque argument donné enlève une flèche au type.",
`<ol><li>mul : ${kc`int -> int -> int`} ; mul 3 : ${kc`int -> int`} (elle attend encore b) ; mul 3 4 : ${kc`int`}, qui vaut 12.</li><li>${kc`let triple = mul 3`}.</li><li>15 : c'est mul 3 5.</li></ol>${horsP(`<p>${kc`List.map (mul 3) [1; 2; 3]`} vaut [3; 6; 9] : mul 3 est appliquée à chaque élément.</p>`)}`,
`Appeler ${kc`mul (3, 4)`} : c'est un couple, donc un seul argument, et du mauvais type.`);

plus("N24",2,"pf-curry","Les booléens codés par des fonctions",`<p>Sans type de données, on peut coder les booléens par des fonctions (cours p. 136 à 139) :</p>${ML`let trueb a b = a
let falseb a b = b
let ifthenelse c a b = c a b
let notb a = ifthenelse a falseb trueb`}<ol><li>Quels sont les types de trueb et de falseb ?</li><li>Que valent trueb 1 2, falseb 1 2 et ifthenelse falseb 1 2 ?</li><li>Que vaut notb trueb 1 2 ? Détaille les étapes.</li></ol>`,"trueb rend son premier argument, falseb le second. Remplace chaque nom par sa définition, un à la fois.",
`<ol><li>trueb : ${kc`'a -> 'b -> 'a`} ; falseb : ${kc`'a -> 'b -> 'b`}. Rien n'oblige les deux arguments à avoir le même type.</li><li>1, puis 2, puis 2 : ifthenelse falseb 1 2 = falseb 1 2 = 2.</li><li>notb trueb = ifthenelse trueb falseb trueb = trueb falseb trueb = falseb. Donc notb trueb 1 2 = falseb 1 2 = <b>2</b>.</li></ol><p>notb échange bien les deux : « non vrai » se comporte comme « faux ».</p>`,
`Donner le type ${kc`'a -> 'a -> 'a`} : les deux arguments ne sont jamais comparés ni mélangés, ils ont donc deux types indépendants.`);

plus("N25",3,"pf-curry","Appliquer une liste de fonctions",`<ol><li>Écrire <b>par filtrage</b> la fonction applique_tout qui, étant données une liste de fonctions [f1; …; fn] et une valeur x, applique f1 à x, puis f2 au résultat, et ainsi de suite. (applique_tout [(fun x -> x + 1); (fun x -> x * 2)] 3) vaut 8.</li><li>Quel est le type de cette fonction ? Pourquoi les fonctions de la liste prennent-elles et rendent-elles le même type ?</li><li>La réécrire <b>en utilisant uniquement List.fold_left</b>.</li></ol>`,"La liste vide laisse x tel quel. Sinon, la première fonction s'applique à x, et le reste de la liste au résultat.",
`${ML`let rec applique_tout fs x = match fs with
  | [] -> x
  | f :: tl -> applique_tout tl (f x)
(* ('a -> 'a) list -> 'a -> 'a *)

let applique_tout2 fs x =
  List.fold_left (fun a f -> f a) x fs`}<p>Avec 3 : 3 + 1 = 4, puis 4 × 2 = 8. Le résultat d'une fonction est donné à la suivante, et tous les éléments d'une liste ont le même type : chaque fonction est donc de type ${kc`'a -> 'a`}. Dans fold_left, l'accumulateur est la valeur en cours et l'élément est une fonction.</p>`,
`Écrire ${kc`f (applique_tout tl x)`} : f1 s'applique en dernier, et on trouve 3 × 2 + 1 = 7.`);

plus("N26",1,"pf-poly","Quatre types à deviner",`<p>Donne le type de chaque fonction.</p>${ML`let troisieme (_, _, c) = c
let jumeau x = (x, x)
let choix c x y = if c then x else y
let ajoute_fin l x = l @ [x]`}`,"Un type inconnu par paramètre, puis regarde ce que chaque opération impose. Les deux branches d'un if ont le même type.",
`<ul><li>troisieme : ${kc`'a * 'b * 'c -> 'c`}. Un seul argument, un triplet.</li><li>jumeau : ${kc`'a -> 'a * 'a`}.</li><li>choix : ${kc`bool -> 'a -> 'a -> 'a`}. x et y sont les deux branches d'un if : même type.</li><li>ajoute_fin : ${kc`'a list -> 'a -> 'a list`}. @ colle deux listes du même type.</li></ul>`,
`Donner ${kc`bool -> 'a -> 'b -> 'a`} pour choix : deux branches d'un if ne peuvent pas avoir deux types différents.`);

plus("N27",3,"pf-poly","Trois types comme à l'examen",`<p>Quelle est la signature de chaque fonction ? Explique ce qui impose chaque type.</p>${ML`let rec m f = function
  | [] -> []
  | (a, b) :: tl -> f a b :: m f tl

let p x l = List.for_all (fun e -> e = x) l

let q f g l = List.map f (List.filter g l)`}`,"Une fonction reçue en paramètre se met entre parenthèses dans le type. List.filter veut une fonction qui rend un bool.",
`<ul><li>m : ${kc`('a -> 'b -> 'c) -> ('a * 'b) list -> 'c list`}. La liste contient des couples (a, b) ; f reçoit a, puis b ; son résultat, d'un type 'c libre, remplit la liste rendue.</li><li>p : ${kc`'a -> 'a list -> bool`}. ${kc`e = x`} oblige x et les éléments à avoir le même type ; for_all rend un bool.</li><li>q : ${kc`('a -> 'b) -> ('a -> bool) -> 'a list -> 'b list`}. g teste les éléments, f les transforme.</li></ul>`,
`Oublier les parenthèses autour du type d'une fonction : ${kc`'a -> 'b -> 'a list -> 'b list`} n'a plus le même sens.`);

plus("N28",1,"pf-somme","Un feu tricolore",`<p>On pose ${kc`type feu = Vert | Orange | Rouge`}.</p><ol><li>Écrire la fonction suivant : après Vert vient Orange, après Orange vient Rouge, après Rouge vient Vert.</li><li>Écrire la fonction nb_verts qui compte les feux verts d'une liste de feux. (nb_verts [Vert; Rouge; Vert]) vaut 2.</li></ol>`,"Un cas par constructeur. Pour la liste : le motif Vert :: tl reconnaît une liste qui commence par Vert.",
`${ML`let suivant = function
  | Vert -> Orange
  | Orange -> Rouge
  | Rouge -> Vert

let rec nb_verts = function
  | [] -> 0
  | Vert :: tl -> 1 + nb_verts tl
  | _ :: tl -> nb_verts tl`}<p>suivant : ${kc`feu -> feu`} ; nb_verts : ${kc`feu list -> int`}.</p>`,
`Écrire ${kc`| vert -> …`} sans majuscule : vert est alors un simple nom, qui attrape tous les feux. Tout devient « vert ».`);

plus("N29",2,"pf-somme","Additionner des entiers et des flottants",`<p>On reprend le type du cours (p. 82) : ${kc`type number = Int of int | Float of float`}.</p><ol><li>Écrire la fonction add_number qui additionne deux number. Deux Int donnent un Int ; dès qu'il y a un Float, le résultat est un Float. (add_number (Int 1) (Float 1.5)) vaut Float 2.5.</li><li>Écrire la fonction somme_number qui fait la somme d'une liste de number. (somme_number [Int 1; Float 1.5; Int 2]) vaut Float 4.5.</li></ol>`,"Quatre cas pour le couple (n1, n2). float_of_int transforme l'entier avant l'addition.",
`${ML`let add_number n1 n2 = match n1, n2 with
  | Int a, Int b -> Int (a + b)
  | Int a, Float b -> Float (float_of_int a +. b)
  | Float a, Int b -> Float (a +. float_of_int b)
  | Float a, Float b -> Float (a +. b)

let rec somme_number = function
  | [] -> Int 0
  | e :: tl -> add_number e (somme_number tl)`}<p>Le cas de base est Int 0 : une liste qui ne contient que des Int donne ainsi un Int.</p>`,
`Écrire ${kc`Float (a +. b)`} dans le cas Int, Float : a est un int, il faut le convertir.`);

plus("N30",3,"pf-somme","Des longueurs en centimètres et en mètres",`<p>On considère le type somme suivant :</p>${ML`type longueur =
  | Cm of int
  | Metre of int`}<ol><li>Écrire la fonction en_cm qui rend le nombre de centimètres (un int) d'une longueur. (en_cm (Metre 2)) vaut 200.</li><li>Écrire la fonction total qui, étant donnée une liste de longueurs, rend leur somme en Cm. (total [Metre 2; Cm 50; Cm 30]) vaut Cm 280.</li><li>On définit ${kc`exception Negative of longueur`}. Écrire la fonction verifie qui rend la liste donnée si aucune longueur n'est négative, et <b>lève Negative avec la première longueur négative</b> sinon.</li><li>Écrire la fonction simplifie <b>par filtrage</b> : elle supprime les longueurs nulles et transforme en Metre les Cm qui sont un multiple de 100. (simplifie [Cm 0; Cm 300; Cm 45; Metre 2]) vaut [Metre 3; Cm 45; Metre 2].</li></ol>`,"C'est la forme de l'exercice 2 de janvier 2024. Question 4 : un cas pour la liste vide, puis un cas par forme de la première longueur ; la suite est simplifiée par l'appel récursif.",
`${ML`let en_cm = function
  | Cm n -> n
  | Metre n -> 100 * n

let rec somme_cm = function
  | [] -> 0
  | e :: tl -> en_cm e + somme_cm tl

let total l = Cm (somme_cm l)

exception Negative of longueur

let rec verifie = function
  | [] -> []
  | e :: tl ->
     if en_cm e < 0 then raise (Negative e)
     else e :: verifie tl

let rec simplifie = function
  | [] -> []
  | (Cm 0 | Metre 0) :: tl -> simplifie tl
  | Cm n :: tl when n mod 100 = 0 ->
     Metre (n / 100) :: simplifie tl
  | e :: tl -> e :: simplifie tl`}${horsP(ML`let simplifie2 l =
  List.fold_right (fun e a -> match e with
    | Cm 0 | Metre 0 -> a
    | Cm n when n mod 100 = 0 -> Metre (n / 100) :: a
    | _ -> e :: a) l []`)}<p>Une fonction intermédiaire qui travaille sur des int évite de déballer et de remballer Cm à chaque étape : le sujet de 2024 le permet (« vous pourrez être amené à écrire des fonctions intermédiaires »).</p>`,
`Mettre le cas ${kc`Cm n when n mod 100 = 0`} avant ${kc`Cm 0`} : 0 est un multiple de 100, et Cm 0 devient Metre 0 au lieu de disparaître.`);

plus("N31",1,"pf-rectype","Une liste maison et les vraies listes",`<p>On pose ${kc`type 'a liste = Vide | Cons of 'a * 'a liste`}.</p><ol><li>Écrire la valeur qui correspond à [3; 5].</li><li>Écrire la fonction vers_list qui transforme une 'a liste en 'a list.</li><li>Écrire la fonction de_list qui fait l'inverse.</li></ol>`,"Vide correspond à [], et Cons (x, r) à x :: r. Un cas de chaque côté.",
`<ol><li>${kc`Cons (3, Cons (5, Vide))`}</li><li>et 3 :</li></ol>${ML`let rec vers_list = function
  | Vide -> []
  | Cons (x, r) -> x :: vers_list r

let rec de_list = function
  | [] -> Vide
  | x :: r -> Cons (x, de_list r)`}<p>vers_list : ${kc`'a liste -> 'a list`} ; de_list : ${kc`'a list -> 'a liste`}.</p>`,
`Écrire ${kc`Cons (3, 5)`} : le second morceau d'un Cons est une liste maison, pas un élément. Il faut finir par Vide.`);

plus("N32",2,"pf-rectype","Tous les éléments d'un arbre",`<p>Avec ${kc`type 'a tree = Empty | Node of 'a * 'a tree * 'a tree`}, on pose (cours p. 89) :</p>${ML`let t = Node (1, Node (2, Empty, Empty),
              Node (3, Node (4, Empty, Empty), Empty))`}<ol><li>Dessiner l'arbre t.</li><li>Écrire la fonction list_tree qui rend la liste des éléments d'un arbre : la racine, puis ceux du fils gauche, puis ceux du fils droit. (list_tree t) vaut [1; 2; 3; 4].</li><li>Écrire la fonction somme_tree qui fait la somme des éléments d'un arbre d'entiers.</li></ol>`,"Deux appels récursifs par nœud. Pour list_tree, il y a deux listes à coller.",
`<p>1 est en haut ; à sa gauche 2, à sa droite 3 ; 4 est le fils gauche de 3.</p>${ML`let rec list_tree = function
  | Empty -> []
  | Node (e, g, d) -> e :: (list_tree g @ list_tree d)

let rec somme_tree = function
  | Empty -> 0
  | Node (e, g, d) -> e + somme_tree g + somme_tree d`}<p>list_tree t = 1 :: ([2] @ [3; 4]) = [1; 2; 3; 4], et somme_tree t = 10. Type de list_tree : ${kc`'a tree -> 'a list`}.</p>`,
`Coller les deux listes avec ${kc`::`} : à gauche de ${kc`::`} il faut un élément. Deux listes se collent avec ${kc`@`}.`);

plus("N33",3,"pf-rectype","Un arbre de recherche",`<p>On utilise ${kc`type 'a tree = Empty | Node of 'a * 'a tree * 'a tree`}. Un arbre est <b>de recherche</b> si, pour chaque nœud, les éléments du fils gauche sont plus petits que lui, et ceux du fils droit plus grands.</p><ol><li>Écrire la fonction cherche qui teste si x est dans un arbre de recherche, <b>avec un seul appel récursif par nœud</b>.</li><li>Écrire la fonction ajoute qui, étant donnés x et un arbre de recherche, rend l'arbre de recherche qui contient x en plus. Si x y est déjà, l'arbre ne change pas.</li><li>Écrire la fonction plus_petit qui rend le plus petit élément d'un arbre de recherche. Si l'arbre est vide, <b>lever l'exception Invalid_argument</b> avec le message "plus_petit".</li><li>Écrire la fonction en_ordre qui rend la liste des éléments, du plus petit au plus grand.</li></ol>`,"Compare x à la racine : plus petit, on va à gauche ; plus grand, à droite. Pour ajoute, il faut reconstruire le nœud autour du fils changé.",
`${ML`let rec cherche x = function
  | Empty -> false
  | Node (e, g, d) ->
     if x = e then true
     else if x < e then cherche x g
     else cherche x d

let rec ajoute x a = match a with
  | Empty -> Node (x, Empty, Empty)
  | Node (e, g, d) ->
     if x = e then a
     else if x < e then Node (e, ajoute x g, d)
     else Node (e, g, ajoute x d)

let rec plus_petit = function
  | Empty -> invalid_arg "plus_petit"
  | Node (e, Empty, _) -> e
  | Node (_, g, _) -> plus_petit g

let rec en_ordre = function
  | Empty -> []
  | Node (e, g, d) -> en_ordre g @ (e :: en_ordre d)`}<p>Essai : en partant de Empty et en ajoutant 3, 5, 2 puis 4, en_ordre donne [2; 3; 4; 5] et plus_petit donne 2. Le plus petit est tout en bas à gauche : on descend jusqu'au nœud qui n'a pas de fils gauche.</p>`,
`Dans ajoute, rendre seulement ${kc`ajoute x g`} : on perd la racine et tout le côté droit. On rend un arbre entier, Node (e, …, d).`);

plus("N34",1,"pf-record","Une fiche de livre",`<p>On pose ${kc`type livre = {titre : string; pages : int}`}.</p><ol><li>Créer la valeur l : le livre « Le Horla », de 60 pages.</li><li>Écrire la fonction est_long qui teste si un livre a plus de 300 pages.</li><li>Écrire la fonction arrache qui rend le même livre avec une page de moins. Que vaut l.pages après ${kc`arrache l`} ?</li></ol>`,"On lit un champ avec un point. Pour changer un champ : {… with …}.",
`${ML`let l = {titre = "Le Horla"; pages = 60}

let est_long v = v.pages > 300

let arrache v = {v with pages = v.pages - 1}`}<p>est_long : ${kc`livre -> bool`} ; arrache : ${kc`livre -> livre`}. ${kc`arrache l`} fabrique un nouveau livre de 59 pages : l.pages vaut toujours 60.</p>`,
`Écrire ${kc`{titre : "Le Horla"; pages : 60}`} : les deux points servent dans la définition du type, le signe = dans une valeur.`);

plus("N35",3,"pf-record","Les moyennes d'une classe",`<p>On considère ${kc`type eleve = {nom : string; notes : float list}`}.</p><ol><li>Écrire la fonction moyenne qui rend la moyenne des notes d'un élève. S'il n'a aucune note, <b>lever l'exception Failure "pas de note"</b>. La moyenne de {nom = "Ada"; notes = [12.; 15.]} est 13.5.</li><li>Écrire la fonction ajoute_note qui, étant donnés une note et un élève, rend l'élève avec cette note en plus.</li><li>Écrire la fonction admis qui, étant donnée une liste d'élèves, rend la liste des <b>noms</b> de ceux qui ont 10 ou plus de moyenne. Un élève sans note n'est pas admis : <b>rattraper l'exception</b>.</li></ol>`,"moyenne : une fonction récursive pour la somme, List.length pour le nombre de notes, et une conversion. admis : un parcours de la liste, qui ne garde que les noms.",
`${ML`let rec somme = function
  | [] -> 0.
  | n :: tl -> n +. somme tl

let moyenne e =
  if e.notes = [] then failwith "pas de note"
  else somme e.notes
       /. float_of_int (List.length e.notes)

let ajoute_note n e = {e with notes = n :: e.notes}

let est_admis e = try moyenne e >= 10. with Failure _ -> false

let rec admis = function
  | [] -> []
  | e :: tl ->
     if est_admis e then e.nom :: admis tl
     else admis tl`}<p>admis : ${kc`eleve list -> string list`}. On teste un élève, et on garde son nom.</p>${horsP(ML`let somme2 l = List.fold_left (fun a n -> a +. n) 0. l

let admis2 l =
  List.map (fun e -> e.nom) (List.filter est_admis l)`)}`,
`Diviser par ${kc`List.length e.notes`} sans convertir : List.length rend un int, et /. veut un float.`);

plus("N36",1,"pf-exc","Rattraper, puis lever",`<ol><li>Écrire la fonction quotient qui, étant donnés deux entiers a et b, rend a / b, ou 0 si b vaut 0, <b>en rattrapant l'exception Division_by_zero</b>.</li><li>Écrire la fonction quotient_strict qui rend a / b, mais <b>lève l'exception Invalid_argument</b> avec le message "quotient" si b vaut 0.</li></ol><p>(quotient 7 2) vaut 3 ; (quotient 7 0) vaut 0 ; (quotient_strict 7 0) lève Invalid_argument "quotient".</p>`,"Rattraper : try … with …. Lever : invalid_arg \"…\".",
`${ML`let quotient a b = try a / b with Division_by_zero -> 0

let quotient_strict a b =
  if b = 0 then invalid_arg "quotient" else a / b`}<p>Les deux ont le type ${kc`int -> int -> int`} : une exception ne change pas le type du résultat.</p>`,
`Écrire ${kc`with Failure _ -> 0`} : 7 / 0 lève Division_by_zero, pas Failure. L'exception passe à travers.`);

plus("N37",2,"pf-exc","S'arrêter dès qu'on voit un zéro",`<p>Pour multiplier les éléments d'une liste d'entiers, inutile d'aller au bout dès qu'on rencontre un 0 (cours p. 116 et 117). On pose ${kc`exception Found_zero`}.</p><ol><li>Écrire la fonction récursive mult_rec qui fait le produit des éléments d'une liste, et <b>lève Found_zero</b> dès qu'elle rencontre un 0.</li><li>Écrire la fonction mult_list qui appelle mult_rec et <b>rattrape Found_zero</b>. (mult_list [2; 3; 4]) vaut 24 ; (mult_list [1; 2; 3; 0; 5; 6]) vaut 0.</li><li>Pour la liste [1; 2; 3; 0; 5; 6], combien de multiplications sont faites ?</li></ol>`,"Trois cas dans mult_rec : la liste vide, une tête égale à 0, une tête quelconque. Le cas 0 :: _ vient avant n :: tl.",
`${ML`exception Found_zero

let rec mult_rec = function
  | [] -> 1
  | 0 :: _ -> raise Found_zero
  | n :: tl -> n * mult_rec tl

let mult_list l = try mult_rec l with Found_zero -> 0`}<p>3. <b>Aucune.</b> Les produits par 1, 2 et 3 attendaient le résultat de la suite. Quand l'exception est levée, ces calculs en attente sont abandonnés, et le try donne 0 directement.</p>`,
`Mettre le cas ${kc`n :: tl`} avant ${kc`0 :: _`} : n attrape aussi 0, et l'exception n'est jamais levée.`);

plus("N38",3,"pf-exc","Un compte sans découvert",`<p>On considère le type et l'exception suivants :</p>${ML`type operation =
  | Depot of int
  | Retrait of int

exception Decouvert of int`}<ol><li>Écrire la fonction applique qui, étant donnés un solde et une opération, rend le nouveau solde. Si un retrait dépasse le solde, <b>lever Decouvert avec la somme qui manque</b>. (applique 100 (Retrait 30)) vaut 70 ; (applique 100 (Retrait 130)) lève Decouvert 30.</li><li>Écrire la fonction joue qui, étant donnés un solde de départ et une liste d'opérations, rend le solde final. (joue 100 [Retrait 30; Depot 50]) vaut 120.</li><li>Écrire la fonction manque qui rend 0 si toutes les opérations passent, et sinon la somme qui manque à la première qui échoue. (manque 10 [Depot 5; Retrait 40]) vaut 25.</li></ol>`,"joue : le solde change à chaque appel récursif. manque : si joue ne lève rien, on ne veut pas son résultat, on veut 0.",
`${ML`let applique solde = function
  | Depot n -> solde + n
  | Retrait n ->
     if n > solde then raise (Decouvert (n - solde))
     else solde - n

let rec joue solde = function
  | [] -> solde
  | op :: tl -> joue (applique solde op) tl

let manque solde ops =
  try (let _ = joue solde ops in 0)
  with Decouvert n -> n`}<p>${kc`let _ = … in 0`} fait le calcul, jette le résultat et rend 0. Si le calcul lève Decouvert 25, on n'arrive jamais au 0 : le with rend 25. Pour l'exemple : 10 + 5 = 15, et 40 − 15 = 25.</p>`,
`Écrire ${kc`try joue solde ops with Decouvert n -> n`} : quand tout passe, on rend le solde final au lieu de 0.`);

plus("N39",1,"pf-ordre-sup","Appliquer n fois une fonction",`<p>Écrire la fonction itere qui, étant donnés une fonction f, un entier naturel n et une valeur x, applique n fois f à x. (itere (fun x -> 2 * x) 3 1) vaut 8 ; (itere f 0 x) vaut x. Quel est son type ?</p>`,"Appliquer f zéro fois, c'est ne rien faire. Sinon : f, appliquée au résultat de n − 1 applications.",
`${ML`let rec itere f n x =
  if n = 0 then x
  else f (itere f (n - 1) x)
(* ('a -> 'a) -> int -> 'a -> 'a *)`}<p>itere f 3 1 = f (f (f 1)) = 8 avec f x = 2x. f reçoit son propre résultat : l'entrée et la sortie ont le même type 'a.</p>`,
`Donner le type ${kc`('a -> 'b) -> int -> 'a -> 'b`} : le résultat de f est redonné à f, donc 'b est le même type que 'a.`);

plus("N40",2,"pf-ordre-sup","Trier avec l'ordre en paramètre",`<p>On veut trier une liste en choisissant l'ordre (cours p. 124 et 125). ord x y vaut true quand x doit venir avant y.</p><ol><li>Écrire la fonction insert qui, étant donnés ord, un élément x et une liste l <b>déjà triée</b>, met x à sa place. (insert (<=) 2 [1; 3; 4; 5]) vaut [1; 2; 3; 4; 5]. (<=) est la comparaison, écrite comme une fonction.</li><li>Écrire la fonction insertion_sort qui trie une liste selon ord.</li><li>Comment trier [3; 1; 2] du plus grand au plus petit ? Et ["trois"; "un"; "deux"] du mot le plus court au plus long ?</li><li>Quel est le type de insert ?</li></ol>`,"insert : si x vient avant la tête, on le met devant ; sinon on garde la tête et on continue. insertion_sort : insère la tête dans la queue triée.",
`${ML`let rec insert ord x = function
  | [] -> [x]
  | e :: tl ->
     if ord x e then x :: e :: tl
     else e :: insert ord x tl

let rec insertion_sort ord = function
  | [] -> []
  | e :: tl -> insert ord e (insertion_sort ord tl)`}<p>3. ${kc`insertion_sort (>=) [3; 1; 2]`} = [3; 2; 1]. Pour les mots, on passe une fonction : ${kc`insertion_sort (fun a b -> String.length a <= String.length b) ["trois"; "un"; "deux"]`} = ["un"; "deux"; "trois"].</p><p>4. insert : ${kc`('a -> 'a -> bool) -> 'a -> 'a list -> 'a list`}. Le même tri marche pour tous les types : c'est l'ordre, passé en paramètre, qui décide.</p>`,
`Écrire ${kc`x :: tl`} quand x vient avant e : la tête e disparaît. Il faut ${kc`x :: e :: tl`}.`);

plus("N41",3,"pf-ordre-sup","L'élément qui rend f la plus petite, de trois façons",`<ol><li>Écrire la fonction min_par qui, étant données une fonction f et une liste <b>non vide</b>, rend l'élément e de la liste pour lequel f e est le plus petit (le premier, en cas d'égalité), en utilisant uniquement List.hd et List.tl. (min_par (fun x -> x * x) [3; -1; 2]) vaut -1. Quelle est la signature de cette fonction ?</li><li>La réécrire <b>en utilisant le filtrage</b>. Pour la liste vide, lever l'exception Invalid_argument avec le message "min_par".</li><li>La réécrire <b>en utilisant List.fold_left</b> ; la liste est supposée non vide.</li></ol>`,"Le cas de base est la liste à un seul élément. Garde l'élément, pas son image : on compare f e, mais on rend e.",
`${ML`let rec min_par f l =
  if List.tl l = [] then List.hd l
  else let m = min_par f (List.tl l) in
       if f (List.hd l) <= f m then List.hd l else m
(* ('a -> 'b) -> 'a list -> 'a *)

let rec min_par2 f = function
  | [] -> invalid_arg "min_par"
  | [x] -> x
  | x :: tl ->
     let m = min_par2 f tl in
     if f x <= f m then x else m

let min_par3 f l =
  List.fold_left (fun a e -> if f e < f a then e else a)
    (List.hd l) (List.tl l)`}<p>L'accumulateur de fold_left est le meilleur élément vu jusqu'ici : il part du premier. Le résultat de f est seulement comparé, son type 'b reste libre.</p>`,
`Rendre ${kc`f e`} au lieu de e : on obtient 1, la plus petite image, au lieu de −1.`);

plus("N42",1,"pf-iter","Quel itérateur pour quoi ?",`<p>Écris chaque fonction avec <b>un seul itérateur</b> de List, sans récursivité.</p><ol><li>longueurs : (longueurs ["ab"; "c"]) vaut [2; 1].</li><li>a_un_zero : la liste contient-elle un 0 ?</li><li>tous_positifs : tous les éléments sont-ils ≥ 0 ?</li><li>affiche : affiche les entiers d'une liste, un par ligne (print_int n affiche un entier, print_newline () va à la ligne). Quel est son type ?</li></ol>`,"Transformer : map. Au moins un : exists. Tous : for_all. Faire une action sur chacun, sans résultat : iter.",
`${ML`let longueurs l = List.map String.length l

let a_un_zero l = List.exists (fun e -> e = 0) l

let tous_positifs l = List.for_all (fun e -> e >= 0) l

let affiche l =
  List.iter (fun e -> print_int e; print_newline ()) l`}<p>affiche : ${kc`int list -> unit`}. unit est le type de ce qui ne calcule rien. Le point-virgule enchaîne deux actions.</p>`,
`Utiliser List.map pour afficher : on fabrique une liste de (), une ${kc`unit list`}, qui ne sert à rien. Pour une action, c'est List.iter.`);

plus("N43",3,"pf-iter","Partager une liste, de trois façons",`<p>La fonction partage, étant donnés un prédicat p et une liste l, rend un couple de listes : les éléments de l qui vérifient p, puis les autres, dans le même ordre. (partage (fun x -> x > 0) [1; -2; 3]) vaut ([1; 3], [-2]).</p><ol><li>Écrire partage <b>en utilisant le filtrage</b>. Quel est son type ?</li><li>La réécrire <b>en utilisant uniquement List.filter</b>.</li><li>La réécrire <b>en utilisant uniquement List.fold_right</b>.</li></ol>`,"1 : récupère le couple du résultat récursif avec let (oui, non) = … in. 3 : l'accumulateur est le couple (oui, non), qui part de ([], []).",
`${ML`let rec partage p = function
  | [] -> ([], [])
  | e :: tl ->
     let (oui, non) = partage p tl in
     if p e then (e :: oui, non) else (oui, e :: non)
(* ('a -> bool) -> 'a list -> 'a list * 'a list *)

let partage2 p l =
  (List.filter p l, List.filter (fun e -> not (p e)) l)

let partage3 p l =
  List.fold_right (fun e (oui, non) ->
    if p e then (e :: oui, non) else (oui, e :: non)) l ([], [])`}<p>La troisième version fait le même calcul que la première : fold_right remplace la récursivité. C'est List.partition, qui existe déjà en OCaml.</p>`,
`Prendre fold_left avec ${kc`::`} : la liste est lue de gauche à droite, chaque élément est mis devant, et les deux listes sortent à l'envers.`);

plus("N44",1,"pf-terminal","Terminale ou pas ?",`<p>Pour chaque fonction, l'appel récursif est-il terminal ? Dis pourquoi.</p>${ML`let rec dernier = function
  | [] -> failwith "vide"
  | [x] -> x
  | _ :: tl -> dernier tl

let rec compte = function
  | [] -> 0
  | _ :: tl -> 1 + compte tl

let rec double_jusque x n =
  if x > n then x else double_jusque (2 * x) n

let rec recopie = function
  | [] -> []
  | e :: tl -> e :: recopie tl`}`,"Après l'appel récursif, reste-t-il quelque chose à faire avec son résultat ?",
`<ul><li>dernier : <b>oui</b>. Le résultat de dernier tl est directement le résultat.</li><li>compte : <b>non</b>. Il reste à ajouter 1.</li><li>double_jusque : <b>oui</b>. 2 * x est calculé avant l'appel, comme argument.</li><li>recopie : <b>non</b>. Il reste à mettre e devant : ${kc`::`} est aussi une opération.</li></ul>`,
`Regarder seulement si l'appel est écrit en dernier sur la ligne. Dans ${kc`1 + compte tl`}, l'addition se fait après l'appel.`);

plus("N45",2,"pf-terminal","Fibonacci avec deux accumulateurs",`<p>La suite de Fibonacci : 0, 1, 1, 2, 3, 5, 8… Chaque terme est la somme des deux d'avant (cours p. 69 et 160). La version directe refait beaucoup de calculs :</p>${ML`let rec f1 = function
  | 0 -> 0
  | 1 -> 1
  | n -> f1 (n - 1) + f1 (n - 2)`}<p>Écrire une version <b>récursive terminale</b>, avec une fonction auxiliaire fib_aux n a b où a et b sont deux termes qui se suivent. Dérouler ensuite le calcul pour n = 4.</p>`,"À chaque appel, le couple (a, b) avance d'un rang : il devient (b, a + b). Quand n vaut 0, la réponse est a.",
`${ML`let rec fib_aux n a b =
  if n = 0 then a
  else fib_aux (n - 1) b (a + b)

let fib n = fib_aux n 0 1`}<p>fib 4 = fib_aux 4 0 1, puis fib_aux 3 1 1, fib_aux 2 1 2, fib_aux 1 2 3, fib_aux 0 3 5 : résultat <b>3</b>. Quatre appels suffisent, un par rang, et rien ne reste en attente. fib 10 vaut 55.</p>`,
`Écrire ${kc`fib_aux (n - 1) (a + b) a`} ou oublier de décaler : les deux accumulateurs doivent rester deux termes voisins, dans l'ordre.`);

plus("N46",3,"pf-terminal","Écrire un entier en binaire",`<p>En base 2, 6 s'écrit 110, car 6 = 1 × 4 + 1 × 2 + 0 × 1. On représente cette écriture par la liste [1; 1; 0].</p><ol><li>Écrire la fonction binaire qui, étant donné un entier naturel n, rend la liste de ses chiffres en base 2. <b>L'appel récursif sera terminal</b>, dans une fonction auxiliaire avec un accumulateur. (binaire 6) vaut [1; 1; 0] ; (binaire 0) vaut [0].</li><li>Écrire la fonction valeur qui fait l'inverse, avec <b>un appel récursif terminal</b> : (valeur [1; 1; 0]) vaut 6.</li><li>Pourquoi la liste de la question 1 n'est-elle pas à l'envers, alors qu'on se sert d'un accumulateur ?</li></ol>`,"n mod 2 est le dernier chiffre, n / 2 enlève le dernier chiffre : comme avec 10 en base dix. Pour valeur : avancer d'un chiffre, c'est doubler puis ajouter.",
`${ML`let binaire n =
  let rec aux n acc =
    if n < 2 then n :: acc
    else aux (n / 2) ((n mod 2) :: acc)
  in aux n []

let valeur l =
  let rec aux a = function
    | [] -> a
    | b :: tl -> aux (2 * a + b) tl
  in aux 0 l`}<p>binaire 6 : aux 6 [], puis aux 3 [0], puis aux 1 [1; 0], qui rend [1; 1; 0]. valeur [1; 1; 0] : 0, puis 1, puis 3, puis 6.</p>${horsP(ML`let valeur2 l = List.fold_left (fun a b -> 2 * a + b) 0 l`)}<p>3. On trouve les chiffres du dernier au premier, et l'accumulateur retourne l'ordre : les deux se compensent.</p>`,
`Prendre ${kc`if n = 0 then acc`} comme cas de base : binaire 0 donne alors [] au lieu de [0].`);

/* les exercices 32, 35 et 36 existaient déjà : ils passent au programme de janvier */
td.forEach(x=>{if(["32","35","36"].includes(x.id)){x.ex="ct";delete x.out;}});
/* retirés de l'examen par le mail du 28/12 : les sections « Fonctions d'ordre supérieur » et « Itérateurs » du TD, et ce qui les prolonge */
td.forEach(x=>{if(/^5[2-9]$|^N(24|25|27|39|40|41|42|43)$/.test(x.id)){x.ex="hors";x.out="hors programme cette année";}});
concepts.forEach(c=>{if(["pf-ordre-sup","pf-iter"].includes(c.id)){c.ex="hors";c.cc="";c.out="Hors programme cette année : le responsable de l'UE a retiré l'ordre supérieur et les itérateurs de l'examen (mail du 28/12).";}});

/* ---------- annales de l'examen de janvier ---------- */
const BLEX="Sujet et corrigé écrits par Claude (entraînement, pas un vrai sujet) ; toutes les fonctions ont été exécutées par OCaml";
const MOI_PF="Corrigé écrit par moi (pas de corrigé officiel), dans le style du corrigé de 2024";
ann.push(
 {src:"Examen janvier 2024 · Ex. 1, question 2",t:"trouve_pytha et l'exception Not_found",en:"<p>Un triplet (x, y, z) d'entiers naturels non nuls est pythagoricien quand x² + y² = z² ; la fonction est_pytha x y z de la question 1 le vérifie.</p><p>Écrire la fonction trouve_pytha qui, étant donnés 2 entiers x et z, rend l'entier y tel que le triplet (x, y, z) est pythagoricien. Si un tel entier n'existe pas, cette fonction <b>lèvera l'exception Not_found</b>. Par exemple, pour les entiers 3 et 5, la fonction rendra 4, alors que pour les entiers 2 et 8, la fonction lèvera l'exception Not_found.</p>",hint:"Une fonction auxiliaire essaie y = 1, 2, 3… Elle s'arrête quand y² ≥ z² : y est devenu trop grand.",go:"pf-exc",who:"Corrigé officiel, adapté : le corrigé rend le triplet (x, y, z), l'énoncé demande y",sol:`${ML`let rec trouve_aux x y z =
  if y * y >= z * z then raise Not_found
  else if est_pytha x y z then y
  else trouve_aux x (y + 1) z

let trouve_pytha x z = trouve_aux x 1 z`}`},
 {src:"Examen janvier 2024 · Ex. 2 · 7 pts",t:"Le type nombre (entiers et rationnels)",en:`<p>On considère le type nombre, qui regroupe les entiers et les nombres rationnels (représentés par des fractions). Ce type est défini en OCaml par le type somme suivant :</p>${ML`type nombre =
  | Ent of int
  | Rat of (int * int);;`}<ol><li>Écrire la fonction add_rat qui, étant donnés deux nombres qui sont des rationnels, rend un nombre rationnel qui est la somme de ces deux nombres. Si les deux nombres ne sont pas des rationnels, la fonction lèvera l'exception Failure "add_rat". Par exemple, pour les nombres Rat (1, 2) et Rat (3, 4), la fonction rendra Rat (10, 8).</li><li>Écrire la fonction somme_nombre qui, étant donnée une liste de nombres, rend un rationnel représentant la somme de ces nombres. Par exemple, pour la liste [Ent 2; Rat (1, 2); Rat (3, 4)], la fonction rendra Rat (26, 8).</li><li>On définit l'exception suivante : ${kc`exception Inversion of nombre;;`} Écrire la fonction inverse_nombre qui, étant donnée une liste de nombres, rend une liste où tous les nombres sont inversés. Si un nombre de la liste est nul (qu'il soit entier ou rationnel), la fonction lèvera l'exception Inversion avec le nombre nul. Par exemple, pour la liste [Ent 2; Rat (1, 2); Rat (3, 4)], la fonction rendra [Rat (1, 2); Rat (2, 1); Rat (4, 3)].</li><li>Écrire la fonction simplifie_nombre qui, étant donnée une liste de nombres, rend la liste simplifiée. Les simplifications consistent à supprimer les nombres nuls et à transformer les rationnels dont le dénominateur est égal à 1 en entiers. <span class="hors-prog">Vous écrirez cette fonction <b>en utilisant uniquement l'itérateur List.fold_right</b>, dont on rappelle la sémantique : List.fold_right f [a1; …; an] init est égal à f a1 (f a2 (… (f an init) …)). <b>[Hors programme cette année : écris-la par filtrage.]</b></span></li></ol>`,hint:"1 : filtre le couple (a, b). 2 : un entier e, c'est la fraction Rat (e, 1), et la somme de rien vaut Rat (0, 1). 3 : teste le cas nul avant d'inverser. 4 : un cas pour la liste vide, puis un cas par forme du premier nombre.",go:"pf-somme",who:"Corrigé officiel (fichier .ml), écrit ici en forme curryfiée",sol:`${ML`let add_rat a b = match a, b with
  | Rat (x1, y1), Rat (x2, y2) -> Rat (x1 * y2 + x2 * y1, y1 * y2)
  | _ -> failwith "add_rat"

let rec somme_nombre = function
  | [] -> Rat (0, 1)
  | Ent e :: tl -> add_rat (Rat (e, 1)) (somme_nombre tl)
  | Rat r :: tl -> add_rat (Rat r) (somme_nombre tl)

exception Inversion of nombre

let rec inverse_nombre = function
  | [] -> []
  | Ent e :: tl ->
     if e = 0 then raise (Inversion (Ent e))
     else Rat (1, e) :: inverse_nombre tl
  | Rat (x, y) :: tl ->
     if x = 0 then raise (Inversion (Rat (x, y)))
     else Rat (y, x) :: inverse_nombre tl

(* par filtrage, écrite par moi *)
let rec simplifie_nombre = function
  | [] -> []
  | Ent 0 :: tl -> simplifie_nombre tl
  | Rat (0, _) :: tl -> simplifie_nombre tl
  | Rat (x, 1) :: tl -> Ent x :: simplifie_nombre tl
  | e :: tl -> e :: simplifie_nombre tl`}${horsP(ML`(* le corrigé officiel *)
let simplifie_nombre2 l =
  List.fold_right (fun e a -> match e with
    | Ent 0 -> a
    | Rat (0, _) -> a
    | Rat (x, 1) -> Ent x :: a
    | _ -> e :: a) l []`)}`},
 {src:"Examen janvier 2024 · Ex. 3 · 6 pts",t:"Ensembles : mem, union, inter",en:`<p>On se propose de définir les ensembles de la façon suivante :</p>${ML`type 'a set =
  | Empty
  | Add of 'a * 'a set;;`}<p>Par exemple, au moyen de ce type, on peut former l'ensemble {1, 2, 3} comme suit : ${kc`Add (1, Add (2, Add (3, Empty)))`}</p><ol><li>Écrire la fonction mem qui, étant donné un élément x et un ensemble e, rend true si x appartient à e et false sinon. Quel est le type de la fonction mem ?</li><li>Écrire la fonction union qui, étant donnés deux ensembles, rend l'union de ces deux ensembles.</li><li>Écrire la fonction inter qui, étant donnés deux ensembles, rend l'intersection de ces deux ensembles.</li></ol>`,hint:"Comme sur les listes : Empty joue le rôle de [], et Add (e, tl) celui de e :: tl. union et inter se servent de mem.",go:"pf-rectype",who:"Corrigé officiel (fichier .ml)",sol:`${ML`let rec mem x = function
  | Empty -> false
  | Add (e, tl) -> if x = e then true else mem x tl
(* 'a -> 'a set -> bool *)

let rec union e1 e2 = match e1 with
  | Empty -> e2
  | Add (e, tl) -> if mem e e2 then union tl e2 else Add (e, union tl e2)

let rec inter e1 = function
  | Empty -> Empty
  | Add (e, tl) -> if mem e e1 then Add (e, inter e1 tl) else inter e1 tl`}`},
 {src:"Examen janvier 2022 · Ex. 2 · 7 pts",t:"my_string : des chaînes maison",en:`<p>On considère le type somme my_string, représentant les chaînes de caractères et défini de la façon suivante :</p>${ML`type my_string =
  | Empty
  | Cons of char * my_string`}<ol><li>Écrire la fonction to_my_string qui, étant donnée une chaîne de caractères s de type string (type prédéfini d'OCaml), rend la valeur de type my_string correspondant à s. (to_my_string "") s'évalue en Empty ; (to_my_string "L1") s'évalue en Cons ('L', Cons ('1', Empty)). Vous aurez besoin des 3 fonctions suivantes sur le type string : (String.length s) rend la taille de la chaîne s ; (String.get s i) rend le caractère à l'indice i dans s ; (String.sub s pos len) rend la sous-chaîne de s qui commence à la position pos et a la longueur len.</li><li>Écrire la fonction from_my_string qui, étant donnée une chaîne de caractères s de type my_string, rend une chaîne de caractères de type string correspondant à s. (from_my_string Empty) s'évalue en "" ; (from_my_string (Cons ('L', Cons ('1', Empty)))) s'évalue en "L1". Vous aurez besoin de la fonction Char.escaped qui, étant donné un caractère c, rend la chaîne (de type string) contenant c : (Char.escaped 'L') s'évalue en "L".</li><li>Écrire la fonction my_length qui, étant donnée une chaîne de caractères s de type my_string, rend la longueur de s (le nombre de caractères). (my_length Empty) s'évalue en 0 ; (my_length (Cons ('L', Cons ('1', Empty)))) s'évalue en 2.</li><li>Écrire la fonction my_get qui, étant donnés une chaîne de caractères s de type my_string et un entier i, rend le caractère d'indice i dans s (le premier caractère de s est d'indice 0 si s n'est pas Empty). S'il n'y a pas de caractère d'indice i dans s, vous devrez <b>lever l'exception Invalid_argument</b> avec le message de votre choix. (my_get (Cons ('L', Cons ('1', Empty))) 1) s'évalue en '1' ; (my_get (Cons ('L', Cons ('1', Empty))) 2) lève une exception.</li></ol>`,hint:"1 : le premier caractère, puis la même fonction sur le reste, String.sub s 1 (String.length s - 1). 4 : quand on avance d'un caractère, i baisse de 1.",go:"pf-rectype",who:MOI_PF,sol:`${ML`let rec to_my_string s =
  if String.length s = 0 then Empty
  else Cons (String.get s 0,
             to_my_string (String.sub s 1 (String.length s - 1)))

let rec from_my_string = function
  | Empty -> ""
  | Cons (c, r) -> Char.escaped c ^ from_my_string r

let rec my_length = function
  | Empty -> 0
  | Cons (_, r) -> 1 + my_length r

let rec my_get s i = match s with
  | Empty -> invalid_arg "my_get"
  | Cons (c, r) -> if i = 0 then c else my_get r (i - 1)`}<p>Juin 2022, ex. 3 est le même exercice avec Vide, stringVersChaine, chaineVersString, longChaine et iemeCar.</p>`},
 {src:"Examen janvier 2022 · Ex. 3 · 7 pts",ex:"hors",t:"map_sum de trois façons",en:"<ol><li>Écrire la fonction map_sum qui, étant données une fonction f et une liste [a1; …; an], réalise le calcul (f a1) + … + (f an) <b>en utilisant uniquement les accesseurs sur les listes List.hd et List.tl</b>. Quelle est la signature de cette fonction ?</li><li>Réécrire la fonction map_sum mais <b>en utilisant le filtrage</b> sur les listes (utilisation de match ou de function).</li><li>Réécrire la fonction map_sum mais <b>en utilisant uniquement l'itérateur List.fold_left</b>. On rappelle que (List.fold_left f init [a1; …; an]) est équivalent à l'expression (f (… (f (f init a1) a2) …) an).</li></ol>",hint:"La somme de rien vaut 0. Dans fold_left, l'accumulateur garde la somme déjà calculée.",go:"pf-ordre-sup",who:MOI_PF,sol:`${ML`let rec map_sum f l =
  if l = [] then 0 else f (List.hd l) + map_sum f (List.tl l)
(* ('a -> int) -> 'a list -> int *)

let rec map_sum2 f = function
  | [] -> 0
  | e :: tl -> f e + map_sum2 f tl

let map_sum3 f l = List.fold_left (fun a e -> a + f e) 0 l`}`},
 {src:"Examen juin 2022 (session 2) · Ex. 1 · 6 pts",ex:"hors",t:"prodFonc de trois façons",en:"<ol><li>Écrire la fonction prodFonc qui, étant données une fonction f et une liste [e1; …; en], calcule (f e1) * … * (f en) <b>en utilisant uniquement les accesseurs sur les listes List.hd et List.tl</b>. Quelle est la signature de cette fonction ?</li><li>Réécrire la fonction prodFonc en utilisant cette fois <b>le filtrage sur les listes</b> (utilisation de match ou de function).</li><li>Réécrire une troisième version de la fonction prodFonc mais <b>en utilisant uniquement l'itérateur List.fold_right</b>. On rappelle que (List.fold_right f [a1; …; an] init) est équivalent à l'expression (f a1 (f a2 (… (f an init) …))).</li></ol>",hint:"Le produit de rien vaut 1. Dans fold_right, la fonction reçoit l'élément, puis l'accumulateur.",go:"pf-iter",who:MOI_PF,sol:`${ML`let rec prodFonc f l =
  if l = [] then 1 else f (List.hd l) * prodFonc f (List.tl l)
(* ('a -> int) -> 'a list -> int *)

let rec prodFonc2 f = function
  | [] -> 1
  | e :: tl -> f e * prodFonc2 f tl

let prodFonc3 f l = List.fold_right (fun e a -> f e * a) l 1`}`},
 {src:"Examen juin 2022 (session 2) · Ex. 2 · 7 pts",t:"Nombres de Mersenne",en:"<p>Les nombres de Mersenne sont les nombres entiers qui s'écrivent 2ⁿ − 1, où n est un entier naturel non nul. On notera Mₙ le nombre de Mersenne de rang n égal à 2ⁿ − 1. Les premiers nombres de Mersenne sont M₁ = 1, M₂ = 3, M₃ = 7, M₄ = 15, etc.</p><ol><li>Écrire la fonction puis2 qui, étant donné un entier n, calcule l'entier 2ⁿ. Vous utiliserez pour cela la fonction x ** y qui, étant donnés deux nombres flottants x et y, calcule le nombre flottant x<sup>y</sup>. Il vous faudra également utiliser les fonctions de conversion float_of_int et int_of_float.</li><li>Écrire la fonction nbMersenne qui, étant donné un entier strictement positif n, calcule Mₙ, le nombre de Mersenne de rang n. Par exemple (nbMersenne 3) vaut 7.</li><li>Écrire la fonction estMersenne qui, étant donné un entier p, teste si p est un nombre de Mersenne, c'est-à-dire s'il existe un entier naturel non nul n tel que p = Mₙ. Pour ce faire, vous écrirez, au préalable, la fonction estMersenneRec qui, étant donnés deux entiers p et n, teste s'il existe un nombre de Mersenne égal à p de rang supérieur ou égal à n. Par exemple, (estMersenneRec 15 3) vaut true car 15 est un nombre de Mersenne de rang supérieur à 3, alors que (estMersenneRec 15 5) s'évalue en false car M₅ = 31 > 15.</li><li>Écrire la fonction listeMersenne qui, étant donné un entier n, rend la liste composée des n premiers nombres de Mersenne (l'ordre de cette liste est libre).</li></ol>",hint:"3 : compare p à Mₙ. S'ils sont égaux, c'est gagné ; si Mₙ dépasse p, c'est perdu ; sinon, essaie le rang n + 1.",go:"pf-sujets",who:MOI_PF,sol:`${ML`let puis2 n = int_of_float (2. ** float_of_int n)

let nbMersenne n = puis2 n - 1

let rec estMersenneRec p n =
  let m = nbMersenne n in
  if m = p then true
  else if m > p then false
  else estMersenneRec p (n + 1)

let estMersenne p = estMersenneRec p 1

let rec listeMersenne n =
  if n <= 0 then [] else nbMersenne n :: listeMersenne (n - 1)`}<p>Même schéma que les nombres de Fermat de janvier 2022.</p>`},
 {src:"Examen juin 2022 (session 2) · Ex. 3 · 8 pts",t:"Le type chaine : des chaînes maison",en:`<p>On définit le type somme chaine, représentant les chaînes de caractères, de la façon suivante :</p>${ML`type chaine =
  | Vide
  | Cons of char * chaine`}<ol><li>Écrire la fonction stringVersChaine qui, étant donnée une chaîne de caractères s de type string, rend la valeur de type chaine correspondant à s. (stringVersChaine "") s'évalue en Vide ; (stringVersChaine "L1") s'évalue en Cons ('L', Cons ('1', Vide)). Vous aurez besoin de (String.length s), la taille de s ; (String.get s i), le caractère à l'indice i ; (String.sub s pos len), la sous-chaîne de s qui commence à la position pos et a la longueur len.</li><li>Écrire la fonction chaineVersString qui, étant donnée une chaîne de caractères ch de type chaine, rend la chaîne de caractères de type string correspondant à ch. (chaineVersString (Cons ('L', Cons ('1', Vide)))) s'évalue en "L1". Vous aurez besoin de la fonction Char.escaped : (Char.escaped 'L') s'évalue en "L".</li><li>Écrire la fonction longChaine qui, étant donnée une chaîne de caractères ch de type chaine, calcule le nombre de caractères de ch. (longChaine Vide) vaut 0.</li><li>Écrire la fonction iemeCar qui, étant donnés une chaîne de caractères ch de type chaine et un entier i, rend le caractère d'indice i dans la chaîne ch (le premier caractère d'une chaîne non vide est d'indice 0). S'il n'y a pas de caractère d'indice i dans ch, vous devrez <b>lever l'exception Invalid_argument</b> avec le message de votre choix. (iemeCar (Cons ('L', Cons ('1', Vide))) 4) lève une exception.</li></ol>`,hint:"Vide joue le rôle de [], et Cons (c, r) celui de c :: r.",go:"pf-rectype",who:MOI_PF,sol:`${ML`type chaine =
  | Vide
  | Cons of char * chaine

let rec stringVersChaine s =
  if String.length s = 0 then Vide
  else Cons (String.get s 0,
             stringVersChaine (String.sub s 1 (String.length s - 1)))

let rec chaineVersString ch = match ch with
  | Vide -> ""
  | Cons (c, r) -> Char.escaped c ^ chaineVersString r

let rec longChaine ch = match ch with
  | Vide -> 0
  | Cons (_, r) -> 1 + longChaine r

let rec iemeCar ch i = match ch with
  | Vide -> invalid_arg "iemeCar"
  | Cons (c, r) -> if i = 0 then c else iemeCar r (i - 1)`}<p>invalid_arg "iemeCar" lève Invalid_argument "iemeCar" : on y arrive quand la chaîne est finie avant l'indice i. Les exemples du sujet donnent bien Vide, Cons ('L', Cons ('1', Vide)), "", "L1", 0, 2, '1' et une exception pour iemeCar … 4. C'est l'exercice 2 de janvier 2022 avec d'autres noms.</p>`},
 {src:"Sujet blanc de l'examen (entraînement écrit par Claude, pas un vrai sujet, 2 h, sur 20) · Ex. 1 · 7 pts",t:"La suite de Syracuse",en:`<p class="muted">Sujet d'entraînement fait par Claude sur le modèle de l'examen de janvier 2024 : trois exercices, 7, 7 et 6 points. Ce n'est pas un vrai sujet, et le détail des points est inventé. Une feuille A4 recto-verso autorisée, 2 h.</p><p>Dès qu'une fonction prendra plusieurs arguments (au moins deux), vous écrirez la fonction <b>sous sa forme curryfiée</b>. Vous avez le droit d'utiliser les fonctions des questions précédentes même si vous n'êtes pas parvenu à les écrire. Il est inutile de donner la signature d'une fonction, sauf si c'est demandé.</p><p>À partir d'un entier n strictement positif, on répète l'opération suivante : si n est pair, on le remplace par n / 2 ; sinon, on le remplace par 3n + 1. On s'arrête quand on arrive à 1. À partir de 6, on obtient 6, 3, 10, 5, 16, 8, 4, 2, 1. On admet que l'on finit toujours par arriver à 1, et on suppose que les entiers donnés sont strictement positifs.</p><ol><li>Écrire la fonction suivant qui, étant donné un entier n, rend l'entier qui le remplace. Par exemple, (suivant 6) vaut 3 et (suivant 3) vaut 10. (1 pt)</li><li>Écrire la fonction trajectoire qui, étant donné un entier n, rend la liste de tous les entiers obtenus, de n jusqu'à 1. Par exemple, (trajectoire 6) vaut [6; 3; 10; 5; 16; 8; 4; 2; 1] et (trajectoire 1) vaut [1]. (2 pts)</li><li>Écrire la fonction duree qui, étant donné un entier n, rend le nombre d'opérations nécessaires pour arriver à 1, <b>sans construire de liste</b>. Par exemple, (duree 6) vaut 8 et (duree 1) vaut 0. (1,5 pt)</li><li>Écrire la fonction premier_long qui, étant donnés deux entiers d et m, rend le plus petit entier n compris entre 1 et m dont la durée est supérieure ou égale à d. Si un tel entier n'existe pas, cette fonction <b>lèvera l'exception Not_found</b>. Par exemple, (premier_long 8 10) vaut 6, alors que (premier_long 20 10) lève l'exception Not_found. (2,5 pts)</li></ol>`,hint:"2 et 3 : le cas d'arrêt est n = 1, et l'appel récursif se fait sur (suivant n). 4 : une fonction auxiliaire essaie n = 1, 2, 3… et s'arrête quand n > m, comme trouve_pytha en janvier 2024.",go:"pf-exc",who:BLEX,sol:`${ML`let suivant n =
  if n mod 2 = 0 then n / 2
  else 3 * n + 1

let rec trajectoire n =
  if n = 1 then [1]
  else n :: trajectoire (suivant n)

let rec duree n =
  if n = 1 then 0
  else 1 + duree (suivant n)

let rec premier_long_aux d m n =
  if n > m then raise Not_found
  else if duree n >= d then n
  else premier_long_aux d m (n + 1)

let premier_long d m =
  premier_long_aux d m 1`}<p>Pour contrôler la question 4 à la main, les durées de 1 à 10 sont 0, 1, 7, 2, 5, 8, 16, 3, 19, 6 : la première qui atteint 8 est celle de 6, et aucune n'atteint 20.</p><p><i>Piège : dans premier_long, le test n &gt; m vient en premier. Sinon on peut rendre un entier plus grand que m.</i></p>`},
 {src:"Sujet blanc de l'examen · Ex. 2 · 7 pts",t:"Le type duree : des minutes, ou des heures et des minutes",en:`<p>On considère le type somme duree, qui représente une durée soit en minutes, soit en heures et minutes :</p>${ML`type duree =
  | Min of int
  | HMin of (int * int);;`}<p>Par exemple, Min 135 et HMin (2, 15) représentent la même durée.</p><ol><li>Écrire la fonction en_minutes qui, étant donnée une durée, rend le nombre total de minutes (un entier). Par exemple, (en_minutes (HMin (2, 15))) vaut 135. (1 pt)</li><li>Écrire la fonction ajoute qui, étant données deux durées, rend leur somme sous la forme HMin (h, m) avec m compris entre 0 et 59. Par exemple, (ajoute (HMin (1, 45)) (Min 30)) vaut HMin (2, 15). (1,5 pt)</li><li>On définit l'exception suivante : ${kc`exception Duree_negative of duree;;`} Écrire la fonction total qui, étant donnée une liste de durées, rend leur somme sous la même forme qu'à la question 2. Si une durée de la liste contient un nombre strictement négatif, la fonction lèvera l'exception Duree_negative avec cette durée (la première rencontrée). La somme d'une liste vide est HMin (0, 0). Par exemple, pour la liste [Min 50; HMin (1, 20); Min 5], la fonction rendra HMin (2, 15), et pour la liste [Min 50; Min (-5)], elle lèvera Duree_negative (Min (-5)). (2,5 pts)</li><li>Écrire la fonction simplifie qui, étant donnée une liste de durées, rend la liste simplifiée : on supprime les durées nulles, et on transforme les HMin (0, m) en Min m. Vous écrirez cette fonction <b>en utilisant le filtrage</b> sur les listes. Par exemple, pour la liste [HMin (0, 40); Min 0; HMin (1, 0); HMin (0, 0)], la fonction rendra [Min 40; HMin (1, 0)]. (2 pts)</li></ol>`,hint:"2 : passe par en_minutes, puis / 60 et mod 60. 3 : teste la durée de tête avant l'appel récursif. 4 : un cas pour la liste vide, puis un cas par forme de la première durée ; l'ordre des cas compte.",go:"pf-somme",who:BLEX,sol:`${ML`let en_minutes = function
  | Min m -> m
  | HMin (h, m) -> 60 * h + m

let ajoute d1 d2 =
  let t = en_minutes d1
          + en_minutes d2 in
  HMin (t / 60, t mod 60)

exception Duree_negative of duree

let negative = function
  | Min m -> m < 0
  | HMin (h, m) -> h < 0 || m < 0

let rec total = function
  | [] -> HMin (0, 0)
  | d :: tl ->
    if negative d
    then raise (Duree_negative d)
    else ajoute d (total tl)

let rec simplifie = function
  | [] -> []
  | (Min 0 | HMin (0, 0)) :: tl ->
    simplifie tl
  | HMin (0, m) :: tl ->
    Min m :: simplifie tl
  | d :: tl -> d :: simplifie tl`}${horsP(ML`let simplifie2 l =
  List.fold_right (fun d a ->
    match d with
    | Min 0 | HMin (0, 0) -> a
    | HMin (0, m) -> Min m :: a
    | _ -> d :: a) l []`)}<p><i>Piège de la question 4 : le cas HMin (0, 0) doit venir avant HMin (0, m). Sinon HMin (0, 0) devient Min 0 et reste dans la liste.</i></p>`},
 {src:"Sujet blanc de l'examen · Ex. 3 · 6 pts",t:"Arbres binaires : mem_tree, nb_feuilles, double_tree, max_tree",en:`<p>On considère le type somme tree des arbres binaires, vu en cours et défini de la façon suivante :</p>${ML`type 'a tree =
  | Empty
  | Node of 'a * 'a tree
               * 'a tree;;

let t =
  Node (1,
    Node (2, Empty, Empty),
    Node (3,
      Node (4, Empty, Empty),
      Empty));;`}<ol><li>Écrire la fonction mem_tree qui, étant donnés un élément x et un arbre, rend true si x est dans l'arbre et false sinon. Quel est le type de la fonction mem_tree ? (1,5 pt)</li><li>Une feuille est un nœud dont les deux fils sont vides. Écrire la fonction nb_feuilles qui, étant donné un arbre, rend son nombre de feuilles. Par exemple, (nb_feuilles t) vaut 2. (1,5 pt)</li><li>Écrire la fonction double_tree qui, étant donné un arbre d'entiers, rend l'arbre de même forme où chaque entier est multiplié par 2. Quel est le type de la fonction double_tree ? (1,5 pt)</li><li>Écrire la fonction max_tree qui, étant donné un arbre d'entiers, rend son plus grand élément. Si l'arbre est vide, vous devrez <b>lever l'exception Invalid_argument</b> avec le message de votre choix. Vous pouvez utiliser la fonction prédéfinie max, qui rend le plus grand de ses deux arguments. Par exemple, (max_tree t) vaut 4. (1,5 pt)</li></ol>`,hint:"Deux appels récursifs par nœud, un par fils. 2 : trois cas, dans l'ordre Empty, la feuille, les autres nœuds. 4 : on n'a pas le droit d'appeler max_tree sur un fils vide.",go:"pf-rectype",who:BLEX,sol:`${ML`let rec mem_tree x = function
  | Empty -> false
  | Node (e, g, d) ->
    x = e || mem_tree x g
    || mem_tree x d
(* 'a -> 'a tree -> bool *)

let rec nb_feuilles = function
  | Empty -> 0
  | Node (_, Empty, Empty) -> 1
  | Node (_, g, d) ->
    nb_feuilles g + nb_feuilles d

let rec double_tree = function
  | Empty -> Empty
  | Node (e, g, d) ->
    Node (2 * e, double_tree g,
          double_tree d)
(* int tree -> int tree *)

let rec max_tree = function
  | Empty -> invalid_arg "max_tree"
  | Node (e, Empty, Empty) -> e
  | Node (e, g, Empty) ->
    max e (max_tree g)
  | Node (e, Empty, d) ->
    max e (max_tree d)
  | Node (e, g, d) ->
    max e (max (max_tree g)
               (max_tree d))`}<p><i>Pièges : dans nb_feuilles, sans le cas de la feuille, on trouve toujours 0. Dans max_tree, sans les cas où un seul fils est vide, la fonction lève l'exception sur t, dont le nœud 3 n'a pas de fils droit.</i></p>`},
 {src:"Sujet blanc de l'examen · Ex. 3, ancienne question 3",ex:"hors",t:"map_tree : appliquer une fonction à tout un arbre",en:`<p>Avec le type tree de l'exercice 3 du sujet blanc : écrire la fonction map_tree qui, étant donnés une fonction f et un arbre, rend l'arbre de même forme où chaque élément x est remplacé par (f x). Quel est le type de la fonction map_tree ? (1,5 pt)</p>`,hint:"Deux appels récursifs, un par fils, et f appliquée à l'élément du nœud.",go:"pf-ordre-sup",who:BLEX,sol:ML`type 'a tree =
  | Empty
  | Node of 'a * 'a tree
               * 'a tree

let rec map_tree f = function
  | Empty -> Empty
  | Node (e, g, d) ->
    Node (f e, map_tree f g,
          map_tree f d)
(* ('a -> 'b)
   -> 'a tree -> 'b tree *)`});

ann.push(
 {src:"Sujet blanc n° 2 de l'examen (entraînement écrit par Claude, pas un vrai sujet, 2 h, sur 20) · Ex. 1 · 7 pts",t:"Nombres de Cullen : calculer, chercher un rang, rattraper Not_found",en:`<p class="muted">Sujet d'entraînement fait par Claude, à faire après le premier, sur le modèle des examens de janvier et de juin 2022 : trois exercices, 7, 7 et 6 points. Il prend ce que le premier ne demande pas : les conversions entre entiers et flottants, un type récursif construit à partir d'une chaîne, une même fonction écrite de deux façons. Ce n'est pas un vrai sujet, et le détail des points est inventé. Une feuille A4 recto-verso autorisée, 2 h.</p><p>Dès qu'une fonction prendra plusieurs arguments (au moins deux), vous écrirez la fonction <b>sous sa forme curryfiée</b>. Vous avez le droit d'utiliser les fonctions des questions précédentes même si vous n'êtes pas parvenu à les écrire. Il est inutile de donner la signature d'une fonction, sauf si c'est demandé.</p><p>Les nombres de Cullen sont les nombres entiers qui s'écrivent n × 2ⁿ + 1, où n est un entier naturel. On note Cₙ le nombre de Cullen de rang n. Les premiers sont C₀ = 1, C₁ = 3, C₂ = 9, C₃ = 25, C₄ = 65. On admet que Cₙ grandit strictement avec n.</p><ol><li>Écrire la fonction puis2 qui, étant donné un entier naturel n, calcule l'entier 2ⁿ. Vous utiliserez <b>la fonction x ** y</b> qui, étant donnés deux nombres flottants x et y, calcule le nombre flottant x<sup>y</sup>, et les fonctions de conversion float_of_int et int_of_float. (1,5 pt)</li><li>Écrire la fonction cullen qui, étant donné un entier naturel n, calcule Cₙ. Par exemple, (cullen 3) vaut 25. (1 pt)</li><li>Écrire la fonction rang_cullen qui, étant donné un entier p, rend le rang n tel que p = Cₙ. Si p n'est pas un nombre de Cullen, cette fonction <b>lèvera l'exception Not_found</b>. Vous écrirez, au préalable, la fonction rang_cullen_aux qui, étant donnés deux entiers p et n, cherche le rang de p à partir du rang n. Par exemple, (rang_cullen 25) vaut 3, et (rang_cullen 10) lève Not_found. (2,5 pts)</li><li>Écrire la fonction est_cullen qui, étant donné un entier p, rend true si p est un nombre de Cullen et false sinon. Vous écrirez cette fonction <b>en utilisant rang_cullen</b>, et en rattrapant l'exception. (1 pt)</li><li>Écrire la fonction liste_cullen qui, étant donné un entier naturel n, rend la liste des n premiers nombres de Cullen, <b>dans l'ordre croissant</b>. Par exemple, (liste_cullen 4) vaut [1; 3; 9; 25]. (1 pt)</li></ol>`,hint:"3 : compare p à Cₙ. Égaux : c'est gagné. Cₙ plus grand que p : c'est perdu. Sinon, essaie le rang n + 1. 5 : une auxiliaire avec un rang i qui monte de 0 à n − 1.",go:"pf-exc",who:BLEX,sol:`${ML`let puis2 n =
  int_of_float
    (2. ** (float_of_int n))

let cullen n = n * puis2 n + 1

let rec rang_cullen_aux p n =
  let c = cullen n in
  if c = p then n
  else if c > p
  then raise Not_found
  else
    rang_cullen_aux p (n + 1)

let rang_cullen p =
  rang_cullen_aux p 0

let est_cullen p =
  try
    let _ = rang_cullen p in
    true
  with Not_found -> false

let rec liste_aux n i =
  if i = n then []
  else
    cullen i
    :: liste_aux n (i + 1)

let liste_cullen n =
  liste_aux n 0`}<p><b>Question 1</b> : ** ne prend que des flottants. On écrit donc 2. avec le point, on convertit n avec float_of_int, puis on revient à un entier avec int_of_float.</p><p><b>Question 3</b> : comme Cₙ grandit strictement, dès que Cₙ dépasse p, tous les suivants le dépassent aussi. C'est ce test qui arrête la recherche. Sans lui, (rang_cullen 10) ne s'arrêterait pas.</p><p><b>Question 5</b> : pour l'ordre croissant, le rang i monte et (cullen i) est placé en tête avant l'appel récursif. Avec une seule fonction qui descend de n à 0, on obtient l'ordre décroissant.</p><p><b>Piège de la question 4</b> : les deux branches de try … with ont le même type. Ici, true et false sont des booléens. Écrire try rang_cullen p with Not_found -&gt; false est refusé, car rang_cullen p est un entier.</p>`},
 {src:"Sujet blanc n° 2 de l'examen · Ex. 2 · 7 pts",t:"Le type bits : des nombres écrits avec des 0 et des 1",en:`<p>On considère le type somme bits, représentant les suites de 0 et de 1, et défini de la façon suivante :</p>${ML`type bits =
  | Fin
  | Zero of bits
  | Un of bits;;`}<p>Par exemple, la suite 101 est représentée par : ${kc`Un (Zero (Un Fin))`}</p><ol><li>Écrire la fonction bits_of_string qui, étant donnée une chaîne de caractères s de type string, rend la valeur de type bits correspondante. Si un caractère de s n'est ni '0' ni '1', vous devrez <b>lever l'exception Invalid_argument</b> avec le message de votre choix. (bits_of_string "") s'évalue en Fin ; (bits_of_string "101") s'évalue en Un (Zero (Un Fin)). Vous aurez besoin des 3 fonctions suivantes sur le type string : (String.length s) rend la taille de la chaîne s ; (String.get s i) rend le caractère à l'indice i dans s ; (String.sub s pos len) rend la sous-chaîne de s qui commence à la position pos et a la longueur len. (2 pts)</li><li>Écrire la fonction string_of_bits qui, étant donnée une valeur de type bits, rend la chaîne de caractères correspondante. Par exemple, (string_of_bits (Un (Zero (Un Fin)))) vaut "101". (1 pt)</li><li>Écrire la fonction nb_un qui, étant donnée une valeur de type bits, rend le nombre de 1 qu'elle contient. Par exemple, (nb_un (Un (Zero (Un Fin)))) vaut 2. (1 pt)</li><li>Écrire la fonction valeur qui, étant donnée une valeur de type bits, rend l'entier qu'elle représente en base 2. Vous écrirez, au préalable, la fonction <b>récursive terminale</b> valeur_aux qui prend un accumulateur acc : lire un 0 remplace acc par 2 × acc, et lire un 1 remplace acc par 2 × acc + 1. Par exemple, (valeur (Un (Zero (Un Fin)))) vaut 5, et (valeur Fin) vaut 0. (1,5 pt)</li><li>Écrire la fonction ieme_bit qui, étant donnés une valeur b de type bits et un entier i, rend l'entier 0 ou 1 qui se trouve à l'indice i dans b (le premier est à l'indice 0). S'il n'y a rien à l'indice i, vous devrez <b>lever l'exception Invalid_argument</b> avec le message de votre choix. Par exemple, pour la suite 101, l'indice 1 donne 0, et l'indice 3 lève une exception. (1,5 pt)</li></ol>`,hint:"Fin joue le rôle de [], et Zero r ou Un r celui de c :: r, où r est la suite de la liste. Il y a donc trois cas dans chaque filtrage. Question 1 : le premier caractère dit s'il faut Zero ou Un, et String.sub donne le reste.",go:"pf-rectype",who:BLEX,sol:`${ML`let rec bits_of_string s =
  let n = String.length s in
  if n = 0 then Fin
  else
    let c = String.get s 0
    and r =
      String.sub s 1 (n - 1) in
    if c = '0'
    then Zero (bits_of_string r)
    else if c = '1'
    then Un (bits_of_string r)
    else invalid_arg "bits"

let rec string_of_bits b =
  match b with
  | Fin -> ""
  | Zero r ->
    "0" ^ string_of_bits r
  | Un r ->
    "1" ^ string_of_bits r

let rec nb_un = function
  | Fin -> 0
  | Zero r -> nb_un r
  | Un r -> 1 + nb_un r

let rec valeur_aux acc b =
  match b with
  | Fin -> acc
  | Zero r ->
    valeur_aux (2 * acc) r
  | Un r ->
    valeur_aux (2 * acc + 1) r

let valeur b = valeur_aux 0 b

let rec ieme_bit b i =
  match b with
  | Fin ->
    invalid_arg "ieme_bit"
  | Zero r ->
    if i = 0 then 0
    else ieme_bit r (i - 1)
  | Un r ->
    if i = 0 then 1
    else ieme_bit r (i - 1)`}<p><b>Question 1</b> : le reste de la chaîne commence à la position 1 et a n − 1 caractères. (invalid_arg "…") fait la même chose que raise (Invalid_argument "…").</p><p><b>Question 4</b>, sur la suite 101 : acc vaut 0, puis 2 × 0 + 1 = 1, puis 2 × 1 = 2, puis 2 × 2 + 1 = 5. La fonction est récursive terminale, car il n'y a plus rien à calculer après l'appel récursif : 1 + nb_un r, à la question 3, ne l'est pas.</p><p><b>Pièges</b> : un caractère s'écrit entre apostrophes, '0', et une chaîne entre guillemets, "0". À la question 5, l'exception est dans le cas Fin : on arrive au bout sans avoir trouvé l'indice.</p>`},
 {src:"Sujet blanc n° 2 de l'examen · Ex. 3 · 6 pts",t:"Le stock d'un magasin : une fonction de deux façons, puis deux exceptions",en:`<p>Un magasin range ses articles dans une liste. Chaque article est un enregistrement :</p>${ML`type article =
  {nom : string;
   prix : int;
   stock : int};;

let l =
  [{nom = "stylo"; prix = 2;
    stock = 10};
   {nom = "cahier"; prix = 5;
    stock = 0};
   {nom = "gomme"; prix = 1;
    stock = 4}];;`}<ol><li>Écrire la fonction valeur qui, étant donnée une liste d'articles, rend la somme des prix de tout ce qui est en stock, <b>en utilisant uniquement les accesseurs sur les listes List.hd et List.tl</b>. Par exemple, (valeur l) vaut 24. Quelle est la signature de cette fonction ? (2 pts)</li><li>Réécrire la fonction valeur mais <b>en utilisant le filtrage</b> sur les listes (utilisation de match ou de function). (1 pt)</li><li>Écrire la fonction prix_de qui, étant donnés un nom n et une liste d'articles, rend le prix de l'article qui porte ce nom. S'il n'y en a pas, la fonction <b>lèvera l'exception Not_found</b>. Par exemple, (prix_de "gomme" l) vaut 1. (1 pt)</li><li>On définit l'exception suivante : ${kc`exception Rupture of string;;`} Écrire la fonction vendre qui, étant donnés un nom n et une liste d'articles, rend la liste où le stock de cet article a baissé de 1. Si son stock est nul, la fonction lèvera l'exception Rupture avec le nom ; si le nom n'est pas dans la liste, elle lèvera Not_found. Par exemple, (vendre "cahier" l) lève Rupture "cahier". (2 pts)</li></ol>`,hint:"1 : un article compte pour son prix multiplié par son stock. 3 et 4 : la liste vide veut dire « pas trouvé ». 4 : quand ce n'est pas le bon article, on le garde devant le résultat de l'appel récursif.",go:"pf-record",who:BLEX,sol:`${ML`(* 1 : List.hd et List.tl *)
let rec valeur l =
  if l = [] then 0
  else
    (List.hd l).prix
    * (List.hd l).stock
    + valeur (List.tl l)
(* article list -> int *)

(* 2 : le filtrage *)
let rec valeur = function
  | [] -> 0
  | a :: tl ->
    a.prix * a.stock + valeur tl

let rec prix_de n = function
  | [] -> raise Not_found
  | a :: tl ->
    if a.nom = n then a.prix
    else prix_de n tl

exception Rupture of string

let rec vendre n = function
  | [] -> raise Not_found
  | a :: tl ->
    if a.nom <> n
    then a :: vendre n tl
    else if a.stock = 0
    then raise (Rupture n)
    else
      {a with stock = a.stock - 1}
      :: tl`}<p><b>Question 1</b> : 2 × 10 + 5 × 0 + 1 × 4 = 24. Les parenthèses de (List.hd l).prix sont obligatoires : on lit le champ de l'article, pas celui de la liste.</p><p><b>Pièges</b> : à la question 4, oublier a devant l'appel récursif fait disparaître les articles d'avant. Et {a with stock = …} rend un nouvel article : rien n'est modifié sur place.</p>`},
 {src:"Sujet blanc n° 2 de l'examen · Ancien ex. 3 · 6 pts",ex:"hors",t:"nb_sat de trois façons : compter les éléments qui vérifient un test",en:`<p>Étant données une fonction p, qui rend un booléen, et une liste l, on veut compter les éléments e de l tels que (p e) vaut true. Par exemple, (nb_sat (fun x -&gt; x &gt; 2) [1; 5; 3; 2]) vaut 2, et le résultat est 0 pour la liste vide.</p><ol><li>Écrire la fonction nb_sat <b>en utilisant uniquement les accesseurs sur les listes List.hd et List.tl</b>. Quelle est la signature de cette fonction ? (2,5 pts)</li><li>Réécrire la fonction nb_sat mais <b>en utilisant le filtrage</b> sur les listes (utilisation de match ou de function). (1,5 pt)</li><li>Réécrire la fonction nb_sat mais <b>en utilisant uniquement l'itérateur List.fold_left</b>. On rappelle que (List.fold_left f init [a1; …; an]) est équivalent à l'expression (f (… (f (f init a1) a2) …) an). (2 pts)</li></ol>`,hint:"Dans fold_left, la fonction reçoit d'abord l'accumulateur, puis l'élément. L'accumulateur est le nombre d'éléments déjà comptés : il part de 0.",go:"pf-iter",who:BLEX,sol:`${ML`(* 1 : List.hd et List.tl *)
let rec nb_sat p l =
  if l = [] then 0
  else if p (List.hd l) then
    1 + nb_sat p (List.tl l)
  else
    nb_sat p (List.tl l)
(* ('a -> bool)
   -> 'a list -> int *)

(* 2 : le filtrage *)
let rec nb_sat p = function
  | [] -> 0
  | e :: r ->
    if p e then 1 + nb_sat p r
    else nb_sat p r

(* 3 : List.fold_left *)
let nb_sat p l =
  List.fold_left
    (fun a e ->
      if p e then a + 1
      else a)
    0 l`}<p><b>La signature</b> : p prend un élément de la liste et rend un booléen, donc son type est 'a -&gt; bool. La liste a le type 'a list, avec le même 'a, et le résultat est un entier : <b class="en-nb">('a -&gt; bool) -&gt; 'a list -&gt; int</b>. Les parenthèses autour de 'a -&gt; bool sont obligatoires : elles disent que le premier argument est une fonction.</p><p><b>Pièges</b> : à la question 1, tester la liste vide avant d'appeler List.hd, qui lève une exception sur []. À la question 3, ne pas oublier else a : quand e ne vérifie pas le test, l'accumulateur ne change pas. Et dans fold_left, l'ordre est a puis e, l'inverse de fold_right.</p>`});

/* ---------- quiz de l'examen de janvier (cachées avant le CC : elles visent des fiches de l'examen) ---------- */
quiz.push(
 {q:"Quel est le type de la fonction définie par let add x y = x + y ?",o:["int -> int -> int","int * int -> int","int -> int"],a:0,e:"Forme curryfiée : deux flèches.",link:"pf-curry"},
 {q:"On définit let add x y = x + y. L'expression add 1 est…",o:["une fonction int -> int","une erreur : il manque l'argument y","l'entier 1 : y vaut 0 par défaut"],a:0,e:"C'est une application partielle : add 1 attend encore y. C'est la fonction qui ajoute 1.",link:"pf-curry"},
 {q:"Quel est le type de la fonction définie par let id x = x ?",o:["'a -> 'a","int -> int","'a -> 'b"],a:0,e:"x peut être de n'importe quel type, et le résultat a le même.",link:"pf-poly"},
 {q:"Dans un type somme, un nom de constructeur…",o:["commence par une majuscule","commence par une minuscule","s'écrit entre guillemets"],a:0,e:"Ent, Rat, Empty, Node : c'est une contrainte de syntaxe.",link:"pf-somme"},
 {q:"type 'a tree = Empty | Node of 'a * 'a tree * 'a tree. La hauteur vaut 0 pour Empty, et 1 + la plus grande hauteur des deux fils pour un Node. Quelle est la hauteur de Node (1, Empty, Empty) ?",o:["1","0","2"],a:0,e:"Pour Node (v, Empty, Empty), on applique la règle : 1 + max(hauteur de Empty, hauteur de Empty) = 1 + max(0, 0) = 1. Un arbre réduit à une seule feuille a donc une hauteur de 1.",link:"pf-rectype"},
 {q:"failwith \"x\" est la même chose que…",o:["raise (Failure \"x\")","raise Not_found","invalid_arg \"x\""],a:0,e:"invalid_arg lève Invalid_argument.",link:"pf-exc"},
 {q:"try List.tl [] with Failure _ -> [] vaut…",o:["[]","une exception","[[]]"],a:0,e:"List.tl [] lève Failure, rattrapée.",link:"pf-exc"},
 {q:"Quel est le type de raise ?",o:["exn -> 'a","exn -> unit","'a -> exn"],a:0,e:"Le résultat est polymorphe : raise convient partout.",link:"pf-exc"},
 {q:"List.fold_left (fun a e -> a + e) 0 [1; 2; 3] vaut…",o:["6","[1; 2; 3]","0"],a:0,e:"fold_left part de l'accumulateur 0 et parcourt la liste de gauche à droite : 0 + 1 = 1, puis 1 + 2 = 3, puis 3 + 3 = 6. C'est la somme des éléments : ((0 + 1) + 2) + 3 = 6.",link:"pf-iter"},
 {q:"Dans List.fold_right f l init, la fonction f reçoit…",o:["l'élément, puis l'accumulateur","l'accumulateur, puis l'élément","seulement l'élément"],a:0,e:"Dans List.fold_right f l init, f reçoit d'abord l'élément, puis l'accumulateur : f e acc. C'est l'inverse de fold_left, où f reçoit l'accumulateur puis l'élément : f acc e. Exemple : List.fold_right (fun e acc -> e :: acc) [1; 2] [] vaut [1; 2].",link:"pf-iter"},
 {q:"List.filter (fun e -> e > 0) [3; -1; 2] vaut…",o:["[3; 2]","[-1]","true"],a:0,e:"On garde les éléments qui vérifient le prédicat.",link:"pf-iter"},
 {q:"Quel est le type de la fonction définie par let rec my_map f = function [] -> [] | e :: tl -> f e :: my_map f tl ?",o:["('a -> 'b) -> 'a list -> 'b list","('a -> 'a) -> 'a list","'a list -> 'b list"],a:0,e:"my_map applique f à chaque élément. f reçoit un élément de la liste, de type 'a, et rend une valeur d'un type peut-être différent, 'b : f est de type 'a -> 'b. La liste reçue est une 'a list, et le résultat contient les images, donc une 'b list. D'où ('a -> 'b) -> 'a list -> 'b list.",link:"pf-ordre-sup"},
 {q:"La fonction définie par let rec factI n a = if n = 0 then a else factI (n - 1) (n * a) est…",o:["récursive terminale","non terminale","incorrecte"],a:0,e:"L'appel récursif est la toute dernière opération : rien n'est calculé après lui.",link:"pf-terminal"},
 {q:"String.sub \"bonjour\" 3 4 vaut…",o:["\"jour\"","\"njou\"","\"bon\""],a:0,e:"À partir de l'indice 3, longueur 4.",link:"pf-sujets"},
 {q:"p est un enregistrement qui a un champ age. L'expression {p with age = 30}…",o:["crée une copie de p avec age = 30","modifie p : son champ age devient 30","est une erreur : with ne s'utilise que dans un match"],a:0,e:"Rien n'est modifié sur place en OCaml fonctionnel.",link:"pf-record"});

const repP=(q,r)=>`<p>${q}</p><details class="ex"><summary><span>Voir la réponse</span></summary><div class="redac">${r}</div></details>`;
/* les deux parties sorties de « Rappel examen », montrées sur la page « Hors programme cette année » */
const rappelHors=[["« De trois façons » : hd et tl, filtrage, fold",`<p>Le même produit d'une liste, écrit comme dans les sujets de 2022 :</p>${M(`let rec produit1 l = if l = [] then 1 else List.hd l * produit1 (List.tl l)
let rec produit2 = function [] -> 1 | e :: tl -> e * produit2 tl
let produit3 l = List.fold_left (fun acc e -> acc * e) 1 l
let produit4 l = List.fold_right (fun e acc -> e * acc) l 1`)}<p><code>List.fold_left f init [a1; …; an]</code> = f (… (f init a1) …) an : la fonction reçoit l'accumulateur, puis l'élément. <code>List.fold_right f [a1; …; an] init</code> = f a1 (… (f an init)) : l'élément, puis l'accumulateur, et la liste vient avant init.</p><p><b>Piège</b> : le cas de base d'un produit vaut 1, pas 0 ; et l'ordre des arguments s'inverse entre les deux fold.</p>${repP("Que valent <code>List.fold_left (fun acc e -> acc - e) 10 [1; 2; 3]</code> et <code>List.fold_right (fun e acc -> e - acc) [1; 2; 3] 10</code> ?","fold_left : ((10 − 1) − 2) − 3 = 4. fold_right : 1 − (2 − (3 − 10)) = 1 − (2 + 7) = −8.")}${repP("Dans <code>List.fold_right f l init</code>, dans quel ordre f reçoit-elle ses arguments ?","L'élément, puis l'accumulateur : <code>fun e acc -> …</code>.")}`],
["La signature d'une fonction qui prend une fonction",`<p>On note ce que chaque opération impose ; ce qui n'est contraint par rien reste <code>'a</code>. Les flèches suivent l'ordre des arguments, le dernier type est le résultat, et une fonction passée en argument se met entre parenthèses.</p>${M(`let rec somme_f f l = match l with [] -> 0 | e :: r -> f e + somme_f f r`)}<p>Sa signature (donnée par OCaml) : <code>('a -> int) -> 'a list -> int</code>. Le <code>+</code> force f à rendre un <code>int</code> ; rien ne contraint les éléments.</p>${repP("Signature de <code>let compte p l = List.length (List.filter p l)</code> ?","<code>('a -> bool) -> 'a list -> int</code> : <code>List.filter</code> veut un prédicat qui rend un <code>bool</code>.")}`]];
const rappelEx=({sec})=>`<div class="title-row"><h1>Rappel examen : la PF en 40 min</h1></div>
<details class="aide"><summary aria-label="Aide" title="Aide"></summary><p class="lead">L'examen de janvier, sur le modèle de la feuille « Rappel géométrie », dans l'ordre de ce qui rapporte le plus aux sujets de janvier 2022, juin 2022 et janvier 2024 : le type somme, l'arithmétique avec une fonction auxiliaire, puis les listes. <span class="hors-prog">L'ordre supérieur et les itérateurs n'y sont plus : ils sont <a href="#/pf/p/hors-programme">hors programme cette année</a>.</span> Tout le code de cette page a été exécuté dans OCaml. Pour chaque notion : la règle, un exemple, le piège, puis une question à faire sur papier avant d'ouvrir la réponse.</p></details>
${sec(1,"Le type somme : écrire une valeur, la filtrer",`<p>Un type somme donne la liste de ses cas, chacun avec son constructeur (une majuscule) et, après <code>of</code>, ce qu'il contient. Une fonction sur ce type est un <code>match</code> avec une branche par constructeur ; le motif nomme ce que contient le constructeur.</p>${M(`type nombre = Ent of int | Rat of (int * int)

let inverse_nombre x = match x with
  | Ent 0 | Rat (0, _) -> raise Not_found
  | Ent n -> Rat (1, n)
  | Rat (p, q) -> Rat (q, p)`)}<p><code>inverse_nombre (Ent 4)</code> vaut <code>Rat (1, 4)</code>, et <code>inverse_nombre (Rat (2, 3))</code> vaut <code>Rat (3, 2)</code>. La première ligne regroupe deux motifs avec <code>|</code> : les deux façons d'écrire zéro, car une fraction de numérateur 0 n'a pas d'inverse non plus.</p><p><b>Piège</b> : un négatif se met entre parenthèses, <code>Ent (-3)</code> ; le motif <code>_</code> se met en dernier ; et <code>+</code> ne marche que sur des <code>int</code>.</p>${repP("Pourquoi la branche <code>Ent 0</code> doit-elle venir avant <code>Ent n</code> ?","Les branches sont essayées dans l'ordre : <code>Ent n</code> attrape aussi <code>Ent 0</code>. Placée après, la branche <code>Ent 0</code> ne servirait jamais.")}`)}
${sec(2,"Un type récursif : chaînes maison et arbres",`<p>Même schéma que sur les listes : un cas de base pour le constructeur qui ne contient pas le type, un appel récursif sur la partie du même type. <code>Cons (c, r)</code> se lit comme <code>c :: r</code>. Pour un arbre <code>Node (x, g, d)</code>, deux appels : sur g et sur d.</p>${M(`type my_string = Empty | Cons of char * my_string

let rec my_length s = match s with
  | Empty -> 0
  | Cons (_, r) -> 1 + my_length r`)}<p>« L1 » s'écrit <code>Cons ('L', Cons ('1', Empty))</code>, et <code>my_length</code> vaut 2.</p>${repP("<code>type arbre = Leaf | Node of int * arbre * arbre</code>. Écris <code>taille</code>, le nombre de nœuds.",M(`let rec taille a = match a with
  | Leaf -> 0
  | Node (_, g, d) -> 1 + taille g + taille d`)+"<p>Les deux fils, toujours : en oublier un, c'est compter une moitié de l'arbre.</p>")}`)}
${sec(3,"D'une string au type maison, et retour",`<p><code>String.length s</code> : le nombre de caractères. <code>String.get s 0</code> : le premier caractère. <code>String.sub s 1 (String.length s - 1)</code> : la chaîne sans son premier caractère. <code>Char.escaped c</code> : la string qui contient c. <code>^</code> colle deux strings.</p>${M(`let rec to_my_string s =
  if String.length s = 0 then Empty
  else Cons (String.get s 0,
             to_my_string (String.sub s 1 (String.length s - 1)))`)}<p><b>Piège</b> : le 3<sup>e</sup> argument de <code>String.sub</code> est une <b>longueur</b> : <code>String.sub "bonjour" 3 4</code> vaut <code>"jour"</code>.</p>${repP("Écris le retour, <code>of_my_string</code>.",M(`let rec of_my_string m = match m with
  | Empty -> ""
  | Cons (c, r) -> Char.escaped c ^ of_my_string r`))}`)}
${sec(4,"Arithmétique : la puissance et la fonction auxiliaire",`<p><code>**</code> prend deux <code>float</code> : la puissance de deux entiers s'écrit <code>int_of_float (float_of_int x ** float_of_int y)</code>. Pour savoir si p est un nombre de Mersenne (M<sub>n</sub> = 2<sup>n</sup> − 1), on ne sait pas jusqu'où chercher : la fonction auxiliaire répond à « existe-t-il un M<sub>k</sub> égal à p avec k ≥ n ? ».</p>${M(`let nbMersenne n = int_of_float (2. ** float_of_int n) - 1

let rec estMersenneRec p n =
  if nbMersenne n = p then true
  else if nbMersenne n > p then false
  else estMersenneRec p (n + 1)

let estMersenne p = estMersenneRec p 1`)}<p><code>estMersenne 7</code> et <code>estMersenne 31</code> valent <code>true</code>, <code>estMersenne 8</code> vaut <code>false</code>.</p><p><b>Piège</b> : sans le cas « M<sub>n</sub> &gt; p », la fonction ne s'arrête jamais quand p n'est pas un nombre de Mersenne. Et <code>2 ** n</code> est une erreur de type.</p>${repP("Écris <code>listeMersenne n</code>, la liste des n premiers nombres de Mersenne.",M(`let rec listeMersenne n =
  if n <= 0 then [] else nbMersenne n :: listeMersenne (n - 1)`)+"<p><code>listeMersenne 3</code> vaut <code>[7; 3; 1]</code> : l'ordre décroissant est accepté. À gauche de <code>::</code> un élément, à droite une liste.</p>")}`)}
${sec(5,"Lever et rattraper une exception",`<p><code>raise Not_found</code>, <code>failwith "add_rat"</code> (lève <code>Failure "add_rat"</code>), <code>invalid_arg "my_get"</code>. Une exception à toi : <code>exception Inversion of nombre</code>, puis <code>raise (Inversion (Ent 0))</code>. <code>try e with Not_found -> 0</code> vaut 0 si e lève <code>Not_found</code>.</p>${M(`let rec my_get li i = match li with
  | [] -> invalid_arg "my_get"
  | x :: r -> if i = 0 then x else my_get r (i - 1)`)}<p><b>Piège</b> : <code>raise Inversion (Ent 0)</code> est une erreur, il faut les parenthèses autour de <code>Inversion (Ent 0)</code>. Et à l'appel récursif, l'autre argument diminue aussi : <code>my_get r (i - 1)</code>.</p>${repP("Que vaut <code>my_get [5; 6; 7] 2</code> ? Et <code>my_get [5] 3</code> ?","7 (rang 0 : 5, rang 1 : 6, rang 2 : 7). Le second lève <code>Invalid_argument \"my_get\"</code> : la liste se vide avant que i arrive à 0.")}`)}
${sec(6,"Une fonction sur une liste : hd et tl, puis le filtrage",`<p>Le même produit d'une liste, écrit de deux façons. Les sujets de 2022 les demandaient toutes les deux :</p>${M(`let rec produit1 l =
  if l = [] then 1
  else List.hd l * produit1 (List.tl l)

let rec produit2 = function
  | [] -> 1
  | e :: tl -> e * produit2 tl`)}<p>C'est le même calcul : <code>List.hd l</code> devient e, <code>List.tl l</code> devient tl.</p><p><b>Piège</b> : le cas de base d'un produit vaut 1, pas 0. Et sans le test <code>l = []</code>, <code>List.hd []</code> lève une exception.</p>${repP("Écris <code>garde_pos l</code>, la liste des éléments strictement positifs de l, par filtrage.",M(`let rec garde_pos = function
  | [] -> []
  | e :: tl ->
    if e > 0 then e :: garde_pos tl
    else garde_pos tl`)+"<p>La branche <code>else</code> laisse tomber e, mais continue sur tl.</p>")}`)}
${sec(7,"La signature d'une fonction",`<p>On note ce que chaque opération impose ; ce qui n'est contraint par rien reste <code>'a</code>. Les flèches suivent l'ordre des arguments, et le dernier type est le résultat.</p>${M(`let rec compte x l = match l with
  | [] -> 0
  | e :: r ->
    if e = x then 1 + compte x r
    else compte x r`)}<p>Sa signature (donnée par OCaml) : <code>'a -> 'a list -> int</code>. Le <code>=</code> oblige x et les éléments à avoir le même type ; le <code>+</code> donne un <code>int</code>.</p>${repP("Signature de <code>let ajoute (a, b) l = (a + 1, b) :: l</code> ?","<code>int * 'a -> (int * 'a) list -> (int * 'a) list</code> : a est un <code>int</code> à cause du <code>+ 1</code>, rien ne contraint b.")}`)}
${sec(8,"La récursivité terminale",`<p>Terminale : l'appel récursif est la toute dernière opération. On ajoute un accumulateur, qui part du cas de base de la version récursive.</p>${M(`let somme_t li =
  let rec aux acc l = match l with
    | [] -> acc
    | x :: r -> aux (acc + x) r
  in aux 0 li`)}${repP("<code>let rec somme l = match l with [] -> 0 | x :: r -> x + somme r</code> est-elle terminale ?","Non : le <code>+</code> se fait après l'appel <code>somme r</code>.")}`)}
${sec(9,"Le test final",`${repP("1. Écris la valeur de type <code>my_string</code> pour « ok ».","<code>Cons ('o', Cons ('k', Empty))</code>.")}${repP("2. Pourquoi <code>2 ** 3</code> est-il refusé ?","<code>**</code> prend des <code>float</code> : il faut <code>2. ** 3.</code>, qui vaut <code>8.</code>.")}${repP("3. Que vaut <code>String.sub \"bonjour\" 0 3</code> ?","<code>\"bon\"</code> : 3 caractères à partir du rang 0.")}${repP("4. Que vaut <code>try List.hd [] with Failure _ -> 0</code> ?","0 : <code>List.hd []</code> lève <code>Failure</code>, et <code>with</code> la rattrape.")}<p>Tout juste ? Fais le parcours « L'examen de Prog. fonctionnelle en 1 h 30 », puis un ancien sujet (onglet Annales) avec ta feuille A4. Une erreur ? Rouvre la leçon : <a href="#/lecon/pf/p2-somme">types somme</a>, <a href="#/lecon/pf/p2-rectype">types récursifs</a>, <a href="#/lecon/pf/p2-exc">exceptions</a>, <a href="#/lecon/pf/p2-match">filtrage</a>, <a href="#/lecon/pf/p2-poly">deviner le type</a>, <a href="#/lecon/pf/p2-terminal">récursivité terminale</a>.</p>`)}`;
/* 36 lignes de 48 caractères par face, comptées par tools/verif-exos-pf.js */
const feuilleCT=({sec})=>`<div class="title-row"><h1>Ma feuille A4 pour l'examen</h1></div>
<details class="aide"><summary aria-label="Aide" title="Aide"></summary><p class="lead">Pas d'imprimante : cette feuille est faite pour être recopiée à la main, en écrivant gros. Chaque ligne du modèle est une ligne de ta feuille. Elle remplace celle du CC : les modèles qui tombent en janvier, et neuf lignes vides pour ce que tu rates.</p></details>
${sec(1,"Quel format",`<p>Les trois anciens sujets le disent : « Le seul document autorisé est une feuille A4 recto-verso. » Écris des deux côtés, feuille en hauteur : 36 lignes par face.</p><p><b>Confirmé pour le 6 janvier</b> par le mail du responsable de l'UE (28/12) : « Vous aurez droit à une feuille A4 recto-verso. Aucun autre document ne sera autorisé. » À la main ou imprimée, le mail ne le dit pas. Écris-la à la main : c'est accepté dans les deux cas.</p><p><span class="hors-prog">Le même mail retire l'ordre supérieur et les itérateurs. Le bloc « de trois façons » du verso est donc parti : à sa place, deux façons, la récursivité terminale et les fiches. Le recto n'a pas changé. <b>Tu l'avais déjà recopiée ?</b> Barre seulement ce bloc. Il est gardé dans <a href="#/pf/p/hors-programme">Hors programme cette année</a>.</span></p><p>La nouvelle feuille est juste en dessous. L'ancienne, plus remplie, vient après.</p>`)}
${sec(2,"Recto : les types somme",`<div class="modele mo-a4"><pre><b>TYPE SOMME : une branche par constructeur</b>
type nombre = Ent of int | Rat of (int * int)
let add_rat a b = match a, b with
  | Rat (x, y), Rat (z, t) ->
      Rat (x * t + z * y, y * t)
  | _ -> failwith "add_rat"
liste :  | [] -> ..   | Ent e :: tl -> ..
         | Rat (x, y) :: tl -> ..

<b>TYPE RÉCURSIF : comme une liste</b>
type 'a set = Empty | Add of 'a * 'a set
let rec mem x = function
  | Empty -> false
  | Add (e, r) -> x = e || mem x r
let rec union a b = match a with
  | Empty -> b
  | Add (e, r) -> if mem e b then union r b
                  else Add (e, union r b)
inter : if mem e b then Add (e, inter r b)
        else inter r b
nœuds : | Node (x, g, d) -> 1 + nb g + nb d
<b>STRING VERS TYPE MAISON, ET RETOUR</b>
let rec conv s = if s = "" then Empty
  else Cons (String.get s 0,
    conv (String.sub s 1 (String.length s - 1)))
retour :  Char.escaped c ^ retour r
let rec get s i = match s with
  | Empty -> invalid_arg "get"
  | Cons (c, r) -> if i = 0 then c
                   else get r (i - 1)
<b>CE QUE JE RATE</b>
<i>  ............................................</i>
<i>  ............................................</i>
<i>  ............................................</i>
<i>  ............................................</i>
<i>  ............................................</i></pre></div>`)}
${sec(3,"Verso : chercher un rang, deux façons, exceptions",`<div class="modele mo-a4"><pre><b>CHERCHER UN RANG (Fermat, Mersenne, Pythagore)</b>
let pow x y = int_of_float
  (float_of_int x ** float_of_int y)
let rec est_rec p n =
  let m = rang n in
  if m > p then false
  else m = p || est_rec p (n + 1)
let est p = est_rec p 1     1er rang : 0 ou 1 ?
les n premiers :  if n = 0 then []
                  else rang n :: liste (n - 1)
pas trouvé, le sujet veut :  raise Not_found

<b>LA MÊME FONCTION DE DEUX FAÇONS</b>
1. if l = [] then 0
   else List.hd l + s (List.tl l)
2. | [] -> 0   | e :: tl -> e + s tl
<b>TERMINALE : rien après l'appel. Départ : aux 0 l</b>
let rec aux acc = function
  | [] -> acc  | e :: tl -> aux (acc + e) tl
<b>FICHE</b>  type p = {nom : string; age : int}
{nom = "A"; age = 3}   v.age   {v with age = 4}

<b>EXCEPTIONS</b>
failwith "m" : Failure    raise Not_found
exception Inv of nombre   raise (Inv (Ent 0))
try e with Not_found -> 0
<b>PIÈGES</b>
base : somme 0, produit 1, liste []
cas précis d'abord, _ à la fin ; Ent (-3)
x :: liste, jamais liste :: x
curryfiée : f x y, pas f (x, y)
<b>CE QUE JE RATE</b>
<i>  ............................................</i>
<i>  ............................................</i>
<i>  ............................................</i>
<i>  ............................................</i></pre></div>`)}
${sec(4,"Pourquoi ces blocs",`<ul><li><b>Une ligne ici, une ligne chez toi.</b> « .. » et rang se remplacent par ceux du sujet.</li><li>Les points des trois sujets (janvier 2022, juin 2022, janvier 2024), 62 en tout : <b>types somme et types récursifs</b> 28, <b>chercher un rang</b> 21. Les 7 points de Pythagore, en 2024, sont déduits. <span class="hors-prog">Les 13 qui restent, « de trois façons », sont hors programme cette année.</span></li><li><b>Au programme, mais dans aucun des trois sujets</b> : la récursivité terminale et les enregistrements. Ils ont trois et deux lignes au verso.</li><li><b>« Ce que je rate »</b> : laisse les lignes vides jusqu'à l'examen blanc. Après la correction, écris la ligne juste, du côté du bon thème.</li></ul>`)}
${sec(5,"L'ancienne, recto : types et filtrage",W.code(`TYPES
int + - * / mod      float +. -. *. /. **
2 puiss. n: int_of_float (2. ** float_of_int n)
string ^ char 'a'   Char.escaped 'a' = "a"
String.length s      String.get s i
String.sub s debut longueur
s sans le 1er: String.sub s 1
               (String.length s - 1)
let f x y = ..  curryfiée    f (n - 1) (y + 1)
SIGNATURE  + : int, if : bool, +. : float
rien ne l'impose : 'a, 'b
FILTRAGE
let rec f x = function
  | [] -> base
  | e :: tl -> .. e .. f x tl
[x] un seul     x :: y :: tl deux ou plus
(a, b) :: tl   e :: tl as l   e :: tl when e > 0
match l1, l2 with | [], _ -> .. | _, [] -> ..
base: somme 0, produit 1, liste [], string ""
  tous true, existe false
cas précis d'abord, _ à la fin
AVEC HD ET TL
if l = [] then base
else .. List.hd l .. f x (List.tl l)
TERMINALE: rien à faire après l'appel
let rec aux acc = function
  | [] -> acc  | e :: tl -> aux (acc + e) tl`,"txt"))}
${sec(6,"L'ancienne, verso : les modèles des sujets",W.code(`TYPE SOMME
type nombre = Ent of int | Rat of (int * int)
let add_rat a b = match a, b with
  | Rat (x, y), Rat (z, t) ->
     Rat (x * t + z * y, y * t)
  | _ -> failwith "add_rat"
TYPE RÉCURSIF
type 'a set = Empty | Add of 'a * 'a set
let rec mem x = function
  | Empty -> false
  | Add (e, r) -> e = x || mem x r
let rec union a b = match a with
  | Empty -> b
  | Add (e, r) -> if mem e b then union r b
                  else Add (e, union r b)
string vers type maison:
  if String.length s = 0 then Empty
  else Cons (String.get s 0, f (s sans le 1er))
arbre: | Node (x, g, d) -> 1 + max (h g) (h d)
EXCEPTIONS
raise Not_found         failwith "m" : Failure
invalid_arg "m" : Invalid_argument
exception Inv of nombre      raise (Inv (Ent 0))
try e with Not_found -> 0 | Failure _ -> 1
ARITHMÉTIQUE : essayer le rang n, n + 1, ..
let rec est_rec p n = let m = rang n in
  if m > p then false
  else m = p || est_rec p (n + 1)
let est p = est_rec p 1
les n premiers: if n = 0 then []
                else rang n :: liste (n - 1)
FICHE   type t = {nom : string; age : int}
{nom = "A"; age = 3}   p.age   {p with age = 4}
PIÈGES  Ent (-3) avec parenthèses
2 ** 3 faux    [2, 3] un seul élément
x :: liste, jamais liste :: x`,"txt"))}
${sec(7,"Comment lire l'ancienne",`<p>« .. » remplace ce que tu écris toi-même, « base » la valeur du cas de base, et « s sans le 1er » la ligne String.sub du recto. À l'examen, cherche le modèle qui ressemble à la question : la somme de deux valeurs d'un type somme, add_rat ; une fonction sur une liste maison, mem ou union ; « existe-t-il un rang tel que… », est_rec. Ce que veut dire chaque idée : <a href="#/pf/p/rappel-examen">Rappel examen</a>.</p>`)}`;
/* tout ce qui est sorti de l'examen par le mail du 28/12, au même endroit : rien n'est effacé */
const horsPage=({sec})=>{const Fh=((window.F1H||{L:{}}).L.pf||{}).hors||[],exo=x=>`<details class="ex"><summary><span>TD ${x.id} · ${x.t}</span></summary><div class="body"><div class="enon">${x.en}</div>${x.hint?`<p><b>Indice :</b> ${x.hint}</p>`:""}<details class="ex"><summary><span>Voir le corrigé</span></summary><div class="redac">${x.sol}</div></details></div></details>`;let n=0;
return `<div class="title-row"><h1>Hors programme cette année</h1></div>
<p><b>Rien d'ici ne tombe le 6 janvier.</b> Mail du responsable de l'UE, 28/12 : « les parties du cours consacrées à l'ordre supérieur et aux itérateurs ne seront pas au programme de l'examen ». Tout est gardé, pour la suite de la licence.</p>
${sec(++n,"Ce qui sort, ce qui reste",`<ul><li><b>Sort</b> : le chapitre 6 du cours (p. 118 à 139) et les exercices 52 à 59 du TD, ceux de ces deux sections. Donc une fonction qui prend une autre fonction en argument, List.map, List.filter, List.fold_left, List.fold_right, List.for_all, List.exists.</li><li><b>Reste</b> : écrire une fonction curryfiée, ne lui donner qu'un argument (add 1) et « fun x -> … ». Le cours les montre dès le chapitre 2 (p. 45 à 47).</li><li><b>Reste</b> : la récursivité terminale, chapitre 7. Le mail n'en parle pas.</li></ul>`)}
${sec(++n,"Apprendre",`<ul><li>Leçons : <a href="#/lecon/pf/p2-ordre-sup">map, filter, fold à la main</a> et <a href="#/lecon/pf/p2-iter">les itérateurs de List</a>.</li><li>Fiches : <a href="#/pf/c/pf-ordre-sup">ordre supérieur</a> et <a href="#/pf/c/pf-iter">itérateurs</a>.</li><li>Rappel : <a href="#/pf/p/rappel-iterateurs">les itérateurs</a>. Mini-leçon : <a href="#/mini/pf/fold">fold_left</a>.</li><li>Parcours : <a href="#/express/pf/hors">trois façons, signature et fold</a>, avec leurs exercices.</li><li>Anciens sujets : en bas de la page <a href="#/pf/annales">Annales</a>.</li></ul>`)}
${rappelHors.map(r=>sec(++n,r[0],r[1])).join("")}
${sec(++n,"Les lignes de la feuille A4",W.code(`LA MÊME FONCTION DE TROIS FAÇONS
1. if l = [] then 0
   else f (List.hd l) + s f (List.tl l)
2. | [] -> 0   | e :: tl -> f e + s f tl
3. List.fold_left (fun acc e -> acc + f e) 0 l
   List.fold_right (fun e acc -> f e + acc) l 0
type :  ('a -> int) -> 'a list -> int
filtrer : List.fold_right (fun e acc ->
  if p e then e :: acc else acc) l []
ITÉRATEURS
List.map f l            List.filter p l
List.for_all p l        List.exists p l`,"txt"))}
${Fh.map(p=>sec(++n,p.t+" (feuille d'1 h)",p.h)).join("")}
${sec(++n,"Exercices",td.filter(x=>x.ex==="hors").map(exo).join(""))}`;};
const infosCT=({sec})=>`<div class="title-row"><h1>L'examen de janvier en bref</h1></div>
 ${sec(1,"Quand et où",`<p>${hl("Mercredi 6 janvier 2027, de 16h à 18h")}, d'après le calendrier officiel des examens (publié le 15/12) : amphi 5.01, TD36.101 ou TD36.302, sans dire qui va où. Le même jour, le CC3 d'Algo a lieu de 13h à 14h. 2 h, sur papier.</p><p>Seul document : ${hl("une feuille A4 recto-verso")}, à recopier d'après <a href="#/pf/p/feuillect">Ma feuille A4 pour l'examen</a>. L'examen compte pour ${hl("67 %")} de la note de l'UE (le CC 30 %, le TP 3 %).</p>`)}
 ${sec(2,"Le programme",`<p>Tout le cours, en particulier ce qui n'était pas au CC : le filtrage, le polymorphisme, les types somme (dont récursifs : listes maison, ensembles, arbres), les enregistrements, les exceptions, la récursivité terminale.</p><p><span class="hors-prog"><b>Hors programme</b> : l'ordre supérieur et les itérateurs de List (mail du responsable de l'UE, 28/12). Ils sont rangés dans <a href="#/pf/p/hors-programme">Hors programme cette année</a>.</span></p>`)}
 ${sec(3,"La forme des anciens sujets",`<ul><li>3 exercices, environ 7 points chacun.</li><li>Un exercice d'arithmétique (Fermat, Mersenne, Pythagore) avec une fonction auxiliaire récursive et une liste à générer.</li><li>Un type somme à manipuler (my_string, chaine, nombre, 'a set) : conversion, longueur, accès, exceptions.</li><li><span class="hors-prog">En 2022, une même fonction écrite de trois façons, avec une fonction en argument et un itérateur : c'est hors programme cette année. Ce qui la remplace n'est pas annoncé.</span></li><li>Consigne de chaque sujet : les fonctions à plusieurs arguments s'écrivent ${hl("curryfiées")}.</li></ul>`)}`;

SUBJ.pf={name:"Prog. fonctionnelle",code:"HAI102I",color:"#8C9BFF",coef:5,share:0.30,key:"rev-pf-v1",lang:"ml",
 exams:[{id:"cc1",label:"CC",day:"2026-11-13",start:"09:45",end:"10:45",place:"amphi 5.01 si ton nom commence par A à M, 5.03 sinon",dur:"1 h",share:0.30,unsure:""},
        {id:"ct",label:"Examen",day:"2027-01-06",start:"16:00",end:"18:00",place:"amphi 5.01, TD36.101 ou TD36.302",dur:"2 h",share:0.67,covers:["cc1","ct"],from:"2026-11-14",pace:{until:"2026-12-18",perDay:25},docs:"une feuille A4 recto-verso (seul document autorisé)",src:"calendrier officiel des examens de la Faculté des Sciences (session 1, publié le 15/12, lu le 22/12) : « HAI102IE », mercredi 6/01/2027 de 16 h à 18 h. Mail du responsable de l'UE du 28/12 : même jour, même heure, une feuille A4, et deux parties du cours retirées.",unsure:"<span class=\"hors-prog\">L'ordre supérieur et les itérateurs ne sont pas au programme (mail du responsable, 28/12).</span> Le jour et l'heure sont officiels. Le calendrier donne trois salles sans dire qui va où : regarde les listes avant d'entrer. Le même jour, le CC3 d'Algo finit à 14 h.",prog:"Tout le cours : en plus du programme du CC, le filtrage, le polymorphisme, les types somme (dont récursifs), les enregistrements, les exceptions, la récursivité terminale (TD ex. 32 à 51). <span class=\"hors-prog\">Hors programme : l'ordre supérieur et les itérateurs (mail du 28/12).</span>"}],
 docs:"une feuille A4 recto-verso, écrite comme tu veux (seul document autorisé)",get examMinutes(){const e=window.APP&&window.APP.exam?window.APP.exam(this):null;return e&&e.id==="ct"?120:60;},examMorning:"Refais l'entraînement « types et valeurs » une fois, relis ta feuille A4, puis les erreurs classiques.",
 prog:"Sur papier. D'après le mail du prof (5/11) : tout ce qui a été vu jusqu'aux listes incluses, sans le filtrage (TD ex. 1 à 31). Types, fonctions et signatures, récursivité sur les entiers et les listes. Le mail ne parlait pas du polymorphisme ; le CC d'octobre 2025 avait des types 'a.",
 chapters:{1:"1. Expressions et types",2:"2. Fonctions et signatures",3:"3. Récursivité sur les entiers",4:"4. Listes (TD ex. 22 à 31)",5:"5. À relire avant le contrôle",6:"6. nbOcc et listes de listes",7:"7. Le filtrage",8:"8. Polymorphisme et types",9:"9. Exceptions",10:"10. Ordre supérieur et itérateurs",11:"11. Récursivité terminale et fonctions utiles"},
 concepts,quiz,td,ann,tdTitle:"Exercices de TD corrigés",tdPrefix:"Exercice",
 tdIntro:"Toute la feuille de TD, corrigée par moi et essayée dans OCaml (pas de corrigé officiel). Les exercices 1 à 31 sont écrits avec if, comme au CC ; à partir du 32, avec le filtrage, comme à l'examen. Écris ta réponse sur une feuille avant d'ouvrir le corrigé. Le bouton « En plus, par leçon » montre des exercices facultatifs, qui ne comptent nulle part : N1 à N46, inventés par moi, ce qui manquait à chaque leçon entre facile (★), comme en TD (★★) et comme à l'examen (★★★).",
 annIntro:"Pour l'examen du 6 janvier : les trois derniers sujets, avec ta feuille A4. Compte 2 h pour janvier 2024, 1 h 20 pour janvier 2022 et 1 h 25 pour juin 2022 : un exercice de chacun de ces deux-là est hors programme cette année, il est rangé en bas de la page. Les énoncés sont recopiés ; chaque corrigé dit s'il est officiel ou de moi. Ensuite, le « Sujet blanc de l'examen » et le « Sujet blanc n° 2 de l'examen » : deux entraînements de 2 h écrits par Claude, pas de vrais sujets ; le n° 2 prend ce que le premier ne demande pas. Le partiel d'octobre 2021, le CC d'octobre 2025 et l'autre sujet blanc n° 2, sans « de l'examen » (inventé par moi), avaient le format du CC, en 1 h : ils servent à revoir les bases.",
 pages:[{id:"infosct",t:"L'examen de janvier en bref",html:infosCT},{id:"rappel-examen",t:"Rappel examen : la PF (40 min)",html:rappelEx},{id:"feuillect",t:"Ma feuille A4 pour l'examen",html:feuilleCT},{id:"infos",t:"Le contrôle en bref",html:infos},{id:"recettes",t:"Recettes pas à pas",html:recettes},{id:"types",t:"Entraînement types et valeurs",html:types,after:true},{id:"feuille",t:"Ma feuille à recopier",html:feuille},{id:"feuille2",t:"Ma feuille expliquée",html:feuille2},{id:"hors-programme",t:"Hors programme cette année",html:horsPage,hors:true}],
 /* thèmes du CC et leur poids dans le partiel d'octobre 2021 (sur 20) */
 themes:[
  {id:"rec",t:"Récursivité sur les entiers : chiffres, diviseurs",pts:7,src:"queDesUn et prodDiv au partiel 2021",les:["p-rec","p-chiffres"],fiches:["pf-rec","pf-rec-ex"]},
  {id:"listes",t:"Listes : schéma récursif, fabriquer, tester",pts:7,src:"somElem et prefLong au partiel 2021",les:["p-listes","p-schema","p-fabriquer"],fiches:["pf-listes","pf-listes-rec","pf-listes-construire","pf-listes-tests"]},
  {id:"types",t:"Types et valeurs d'une expression, if, let",pts:3,src:"question 1 du partiel 2021",les:["p-types","p-iflet"],tasks:["drill","tdtypes"],fiches:["pf-types","pf-if","pf-let","pf-erreurs"]},
  {id:"fonctions",t:"Écrire une fonction et sa signature",pts:3,src:"memeParite au partiel 2021, et la signature à chaque question",les:["p-fonctions"],fiches:["pf-fonctions","pf-signature"]},
  /* examen de janvier : barèmes de janvier 2022, juin 2022 et janvier 2024. Environ 6 points sur 20 viennent encore
     de la récursivité sur les entiers (Fermat, Mersenne, Pythagore), qui est dans les thèmes du CC. Les 4,5 points du thème
     sorti le 28/12 sont rendus aux autres : c'est une estimation, le prof n'a pas dit ce qui le remplace. */
  {id:"somme",ex:"ct",t:"Types somme et types récursifs : chaînes maison, ensembles, arbres",pts:7.5,src:"13 points en janvier 2024, 7 sur 21 en janvier 2022",les:["p2-somme","p2-rectype"],tasks:["cttypes"],fiches:["pf-somme","pf-rectype"]},
  {id:"ordre",ex:"hors",t:"Ordre supérieur et itérateurs de List (hors programme cette année)",pts:0,src:"7 points sur 21 en janvier 2022, 6 en juin 2022",les:["p2-ordre-sup","p2-iter"],tasks:["ctiter"],fiches:["pf-ordre-sup","pf-iter"]},
  {id:"terminal",ex:"ct",t:"Récursivité terminale, avec un accumulateur",pts:1,src:"au programme, dans aucun des trois anciens sujets",les:["p2-terminal"],fiches:["pf-terminal"]},
  {id:"filtrage",ex:"ct",t:"Filtrage : lire et écrire un match",pts:3,src:"dans presque toutes les questions",les:["p-match","p2-match"],tasks:["ctfiltre"],fiches:["pf-match","pf-match-ecrire"]},
  {id:"exceptions",ex:"ct",t:"Exceptions : lever, définir, rattraper",pts:1.5,src:"au moins une question dans chacun des trois sujets",les:["p2-exc"],tasks:["ctexc"],fiches:["pf-exc"]},
  {id:"curry",ex:"ct",t:"Curryfication, fun et polymorphisme",pts:0.5,src:"jamais une question à part",les:["p2-curry","p2-poly"],fiches:["pf-curry","pf-poly"]},
  {id:"record",ex:"ct",t:"Enregistrements",pts:0.5,src:"jamais une question à part",les:["p2-record"],fiches:["pf-record"]}],
 tasks:[
 {id:"feuille",t:"Recopier à la main ta feuille A4 recto-verso et la relire",min:30,p:1,manual:true,links:[["p/feuille","Ma feuille à recopier"]],why:"Mail du prof (5/11) : « le seul document autorisé est une feuille A4 recto-verso ». Pas d'imprimante : la page la donne ligne par ligne."},
 {id:"drill",t:"Entraînement « types et valeurs » sans faute",min:15,p:1,manual:true,links:[["p/types","Entraînement"]]},
 {id:"p21",t:"Examen blanc : partiel 2021 en 1 h, puis correction",min:65,p:1,manual:true,links:[["annales","Annales et chrono"]],why:"Exactement le format de ton contrôle."},
 {id:"tdtypes",t:"TD sur les types et les signatures (exercices 2, 5 et 6)",min:30,p:1,td:["2","5","6"],links:[["td","Exercices de TD"]],why:"Ils ressemblent aux questions 1 et 2 du partiel 2021 (6 points)."},
 {id:"tdex",t:"Exercices de TD ★★★ sur papier",min:60,p:1,td:["18","21","24","26","27","28"],links:[["td","Exercices de TD"]]},
 {id:"blanc2",t:"Deuxième sujet blanc (inventé sur le modèle du partiel 2021), en 1 h",min:65,p:2,manual:true,links:[["annales","Annales et chrono"]],why:"Un deuxième entraînement complet, avec d'autres fonctions que celles du partiel."},
 {id:"tdex2",t:"Exercices ★★★ de plus : derListe, prefixe et suffixe",min:40,p:2,td:["25","31"],links:[["td","Exercices de TD"]]},
 {id:"fermat",t:"Exercices d'examen : Fermat et Pythagore",min:40,p:3,manual:true,links:[["annales","Annales"]]},
 {id:"quiz",t:"Quiz de cours : au moins 80 %",min:15,p:1,quiz:0.8,last:true,links:[["quiz","Quiz de cours"]]},
 {id:"review",t:"Veille du CC : « Réviser » jusqu'à 0 carte, puis les fiches en rouge",min:25,p:1,manual:true,review:true,last:true,links:[["#/reviser","Réviser"]]},
 {id:"ctfiltre",ex:"ct",t:"TD ★★★ du filtrage et du polymorphisme, sur papier",min:40,p:1,td:["39","40","41"],links:[["td","Exercices de TD"]]},
 {id:"cttypes",ex:"ct",t:"TD ★★★ des types somme et des arbres, sur papier",min:45,p:1,td:["42","43","44"],links:[["td","Exercices de TD"]]},
 {id:"ctlangage",ex:"ct",apres:"cttypes",t:"TD : le filtrage (ex. 34) et le petit langage d'expressions (ex. 45, types somme et eval_expr), sur papier",min:50,p:2,td:["34","45"],links:[["td","Exercices de TD"]],why:"L'exercice 45 mélange types somme, filtrage d'un triplet et exceptions, comme les gros exercices de janvier."},
 {id:"ctexc",ex:"ct",t:"TD ★★★ des exceptions, sur papier",min:45,p:1,td:["47","48","50","51"],links:[["td","Exercices de TD"]]},
 {id:"ctiter",ex:"hors",t:"TD ★★★ de l'ordre supérieur et des itérateurs, sur papier",min:50,p:1,td:["53","57","58","59"],links:[["td","Exercices de TD"]]},
 {id:"ctblanc1",ex:"ct",t:"Examen blanc : janvier 2024 en 2 h, puis correction",min:130,p:1,manual:true,links:[["annales","Annales et chrono"]],why:"Exceptions, type nombre, ensembles. La question 4 de l'exercice 2 se fait par filtrage cette année."},
 {id:"ctblanc2",ex:"ct",t:"Annale de janvier 2022, exercices 1 et 2, en 1 h 20, puis correction",min:90,p:1,manual:true,links:[["annales","Annales et chrono"]]},
 {id:"ctblancC",ex:"ct",apres:"ctblanc1",suj:"Sujet blanc de l'examen",t:"Sujet blanc de l'examen en 2 h (entraînement écrit par Claude, pas un vrai sujet), puis correction et note sur 20",min:130,p:2,manual:true,links:[["annales","Annales et chrono"]],why:"Un sujet neuf de la forme de janvier 2024 : une auxiliaire récursive avec Not_found, un type somme avec exception et filtrage, des arbres."},
 {id:"ctblancD",ex:"ct",apres:"ctblancC",suj:"Sujet blanc n° 2 de l'examen",t:"Sujet blanc n° 2 de l'examen en 2 h (entraînement écrit par Claude, pas un vrai sujet), puis correction et note sur 20",min:130,p:2,manual:true,links:[["annales","Annales et chrono"]],why:"La forme de 2022 : un rang à chercher avec des conversions en flottants et une exception à rattraper, un type récursif construit à partir d'une chaîne, une fonction de deux façons sur des enregistrements."},
 {id:"ctblanc3",ex:"ct",t:"Annale de juin 2022, exercices 2 et 3, en 1 h 25",min:85,p:2,manual:true,links:[["annales","Annales et chrono"]]},
 {id:"ctfeuille",ex:"ct",t:"Recopier à la main ta feuille A4 pour l'examen (recto-verso)",min:30,p:1,manual:true,links:[["p/feuillect","Ma feuille A4 pour l'examen"]],why:"Celle du CC est pleine et s'arrête aux listes. Celle-ci garde l'essentiel des bases et ajoute types somme, exceptions et récursivité terminale."},
 {id:"ctquiz",ex:"ct",t:"Quiz de cours, questions de janvier comprises : au moins 80 %",min:15,p:1,manual:true,last:true,links:[["quiz","Quiz de cours"]]},
 {id:"ctreview",ex:"ct",t:"Veille de l'examen : « Réviser » jusqu'à 0 carte, puis les fiches en rouge",min:25,p:1,manual:true,review:true,last:true,links:[["#/reviser","Réviser"]]}]};
/* la page d'entraînement monte l'exercice interactif */
SUBJ.pf.pages.find(p=>p.id==="feuille2").render=(root,ctx)=>{root.innerHTML=feuille2(ctx);W.mq(root);};
SUBJ.pf.pages.find(p=>p.id==="types").render=(root,ctx)=>{root.innerHTML=types(ctx);W.drill(root.querySelector("#drill"),DRILL,CHOICES);};
})();
