/* La feuille d'1 h de l'examen de PF (6/01). Les parties suivent la forme des trois anciens sujets : un type somme, l'arithmétique
   avec sa fonction auxiliaire, une chaîne maison, les exceptions. Tout le code montré est exécuté par le vrai OCaml
   (tools/verif/feuilles-1h/pf.js). */
(function(){
const {pose,toi}=window.F1H,ml=s=>window.W.code(s,"ml"),k=s=>"<code>"+window.W.esc(s)+"</code>";
pose("pf",{ep:"ct",t:"L'examen de PF en 1 h",fin:"Bon examen.",
carte:"les types somme, la fonction auxiliaire d'arithmétique, les chaînes maison, les exceptions. Tout est expliqué, avec quatre exercices.",
lead:`<p><b>Mercredi 6 janvier, 16 h, 2 heures</b>, avec ta <a href="#/pf/p/feuillect">feuille A4</a>. Écris chaque fonction sur papier, en entier, avant d'ouvrir son corrigé : à l'examen, il n'y a pas d'ordinateur.</p>`,
apres:`<a href="#/express/pf/ct">Le parcours en 1 h 30</a> reprend tout sur les vrais sujets. <a href="#/pf/p/hors-programme">Hors programme cette année</a> : <span class="hors-prog">l'ordre supérieur et les itérateurs, avec l'ancienne partie 3.</span>`,
parties:[
{t:"Un type somme et ses fonctions",min:17,info:"7 points en 2022, 13 en 2024. C'est l'exercice qui rapporte le plus.",h:`
<p><b>Un type somme</b> donne la liste des formes possibles d'une valeur. Chaque forme a un <b>constructeur</b>, un nom avec une majuscule. Après ${k("of")}, on lit ce qu'il contient.</p>
${ml(`type forme =
  | Carre of int
  | Rect of int * int

let aire f = match f with
  | Carre c -> c * c
  | Rect (l, h) -> l * h`)}
<p>${k("Carre 3")} et ${k("Rect (2, 5)")} sont deux valeurs. <b>La recette</b> : ${k("match")}, puis une branche par constructeur. Le motif donne un nom à ce qui est dedans : dans la deuxième branche, on peut se servir de l et de h.</p>
<p><b>Récursif</b> : le type se contient lui-même.</p>
${ml(`type pile = Vide | Sur of int * pile

let rec somme p = match p with
  | Vide -> 0
  | Sur (n, r) -> n + somme r`)}
<p>${k("Sur (3, Sur (4, Vide))")} : un 3, posé sur un 4, posé sur rien. On finit toujours par le constructeur vide.</p>
<ul><li><b>Cas de base</b> : ${k("Vide")}, la réponse est donnée tout de suite.</li><li><b>Cas récursif</b> : on fait confiance à ${k("somme r")}, qui donne la somme du reste. Il manque seulement n.</li></ul>
<p>On déroule : 3 + (4 + 0) = 7. L'appel se fait sur r, qui est plus petit : le calcul s'arrête.</p>
<p>Pour <b>construire</b> une pile, la branche rend un constructeur :</p>
${ml(`let rec plus_un p = match p with
  | Vide -> Vide
  | Sur (n, r) ->
    Sur (n + 1, plus_un r)`)}
<p>${k("_")} attrape tous les cas qui restent : on le met en dernier. ${k("'a")} veut dire « n'importe quel type ».</p>
${toi(7,`${ml(`type 'a file =
  | Rien
  | Puis of 'a * 'a file`)}<p>1) Écrire la valeur qui contient 4, puis 7. 2) Écrire ${k("longueur")}, le nombre d'éléments d'une file. 3) Écrire ${k("contient x f")}, qui dit si x est dans f. 4) Écrire ${k("double f")}, qui double chaque entier d'une file.</p>`,
`${ml(`let v = Puis (4, Puis (7, Rien))

let rec longueur f = match f with
  | Rien -> 0
  | Puis (_, r) -> 1 + longueur r

let rec contient x f = match f with
  | Rien -> false
  | Puis (y, r) ->
    x = y || contient x r

let rec double f = match f with
  | Rien -> Rien
  | Puis (n, r) ->
    Puis (2 * n, double r)`)}<p>${k("||")} veut dire « ou » : x est le premier, ou x est dans le reste.</p><p><b>Piège</b> : ${k("double r")} tout seul dans la dernière branche. On perdrait le premier élément.</p>`)}`},

{t:"L'arithmétique et sa fonction auxiliaire",min:16,info:"Fermat (2022), Mersenne (juin 2022), Pythagore (2024). 7 points.",h:`
<p>Le sujet donne une suite de nombres et demande : « p est-il dans la suite ? ». On essaie le rang 0, puis 1, puis 2… Il faut donc retenir le rang : c'est le rôle d'une <b>fonction auxiliaire</b> avec un argument de plus.</p>
<p><b>Exemple</b> : les nombres 0, 1, 3, 6, 10…</p>
${ml(`let tri n = n * (n + 1) / 2

let rec est_tri_rec p n =
  let t = tri n in
  if t = p then true
  else if t > p then false
  else est_tri_rec p (n + 1)

let est_tri p = est_tri_rec p 0`)}
<ol><li>On a trouvé p : ${k("true")}.</li><li>On l'a dépassé : ${k("false")}. Les suivants sont encore plus grands. Sans cette ligne, la fonction ne s'arrête jamais.</li><li>Sinon, on essaie le rang suivant.</li></ol>
<p>${k("let t = … in")} calcule une seule fois et garde le résultat sous le nom t.</p>
<p><b>La liste des n premiers</b>, question de fin presque chaque année :</p>
${ml(`let rec liste_tri n =
  if n <= 0 then []
  else
    tri (n - 1) :: liste_tri (n - 1)`)}
<p>${k("liste_tri 4")} vaut ${k("[6; 3; 1; 0]")}. Les 4 premiers ont les rangs 0 à 3 : d'où n − 1. À gauche de ${k("::")} un élément, à droite une liste.</p>
<p><b>Une puissance</b> : ${k("**")} ne prend que des float. ${k("int_of_float (2. ** float_of_int n)")} calcule 2 puissance n en int.</p>
${toi(7,`<p>1) Écrire ${k("cube n")}. 2) Écrire ${k("est_cube_rec p n")} : existe-t-il un cube égal à p à partir du rang n ? 3) En déduire ${k("est_cube p")}, pour p positif. 4) Écrire ${k("liste_cubes n")}, la liste des n premiers cubes à partir de 0.</p>`,
`${ml(`let cube n = n * n * n

let rec est_cube_rec p n =
  let c = cube n in
  if c = p then true
  else if c > p then false
  else est_cube_rec p (n + 1)

let est_cube p = est_cube_rec p 0

let rec liste_cubes n =
  if n <= 0 then []
  else
    cube (n - 1) :: liste_cubes (n - 1)`)}<p>${k("est_cube 27")} : rangs 0, 1, 2, puis 3 qui donne 27, donc ${k("true")}. ${k("est_cube 20")} : au rang 3, 27 &gt; 20, donc ${k("false")}. ${k("liste_cubes 3")} vaut ${k("[8; 1; 0]")}.</p>`)}`},

{t:"Une chaîne de caractères maison",min:15,info:"Exercice 2 en 2022, exercice 3 en juin 2022. 7 ou 8 points.",h:`
<p>Le sujet remplace ${k("string")} par un type récursif. Puis il demande toujours l'aller, le retour, la longueur et le caractère numéro i.</p>
${ml(`type mot =
  | Fin
  | Lettre of char * mot`)}
<p>« ok » s'écrit ${k("Lettre ('o', Lettre ('k', Fin))")}.</p>
<p><b>Trois outils</b>, donnés par le sujet :</p>
<ul><li>${k("String.length s")} : le nombre de caractères.</li><li>${k("String.get s 0")} : le premier caractère, un char.</li><li>${k("String.sub s 1 (n - 1)")} : la chaîne sans son premier caractère, si n est sa longueur. Le dernier nombre est une longueur, pas une position.</li></ul>
<p><b>L'aller</b> :</p>
${ml(`let rec vers_mot s =
  let n = String.length s in
  if n = 0 then Fin
  else Lettre (String.get s 0,
    vers_mot (String.sub s 1 (n - 1)))`)}
<p>Le cas de base est la chaîne vide. Sinon : le premier caractère, puis la même chose sur le reste. Avec "ok", les appels se font sur "ok", "k", puis "".</p>
<p><b>Le retour</b> : ${k("Char.escaped c")} change un char en string, et ${k("^")} colle deux strings.</p>
${ml(`let rec vers_string m = match m with
  | Fin -> ""
  | Lettre (c, r) ->
    Char.escaped c ^ vers_string r`)}
<p><b>Piège</b> : ${k("'o'")} est un char, ${k('"o"')} est une string. ${k("^")} ne colle que des strings.</p>
<p><b>La signature</b>, c'est le type : les arguments dans l'ordre, puis le résultat. Ici ${k("vers_mot : string -> mot")}. Avec deux arguments, il y a deux flèches.</p>
${toi(7,`<p>1) Écrire ${k("taille m")}, le nombre de caractères. 2) Écrire ${k("ieme m i")}, le caractère numéro i ; le premier a le numéro 0. S'il n'existe pas, écrire ${k('invalid_arg "ieme"')} : la partie 4 l'explique. 3) Écrire ${k("compte c m")}, le nombre de fois où c est dans m, puis sa signature.</p>`,
`${ml(`let rec taille m = match m with
  | Fin -> 0
  | Lettre (_, r) -> 1 + taille r

let rec ieme m i = match m with
  | Fin -> invalid_arg "ieme"
  | Lettre (c, r) ->
    if i = 0 then c
    else ieme r (i - 1)

let rec compte c m = match m with
  | Fin -> 0
  | Lettre (d, r) ->
    if c = d then 1 + compte c r
    else compte c r`)}<p>${k("compte : char -> mot -> int")}.</p><p><b>Piège</b> : dans ieme, on avance d'une lettre et i baisse de 1, les deux en même temps.</p>`)}`},

/* hors programme cette année (mail du 28/12) : montrée seulement sur la page « Hors programme cette année » */
{hors:true,t:"Une fonction « de trois façons »",min:15,info:"Exercice 3 en 2022, exercice 1 en juin 2022. 6 ou 7 points.",h:`
<p>La même fonction, écrite trois fois. L'exemple colle une liste de chaînes : ${k('["a"; "b"; "c"]')} donne ${k('"abc"')}. ${k("^")} colle deux chaînes.</p>
<p><b>1. Avec List.hd et List.tl.</b> hd est le premier élément, tl la liste sans lui.</p>
${ml(`let rec colle l =
  if l = [] then ""
  else List.hd l ^ colle (List.tl l)`)}
<p><b>2. Avec le filtrage.</b> ${k("function")} filtre directement le dernier argument.</p>
${ml(`let rec colle2 = function
  | [] -> ""
  | e :: r -> e ^ colle2 r`)}
<p><b>3. Avec fold.</b> Un accumulateur acc parcourt la liste. Il part du cas de base.</p>
${ml(`let colle3 l =
  List.fold_left
    (fun acc e -> acc ^ e) "" l

let colle4 l =
  List.fold_right
    (fun e acc -> e ^ acc) l ""`)}
<ul><li>fold_left : de gauche à droite. acc avant e, et le départ avant la liste.</li><li>fold_right : de droite à gauche. Tout est inversé : e avant acc, la liste avant le départ.</li></ul>
<p>Avec fold_left, acc vaut "", puis "a", "ab", "abc".</p>
<p><b>La signature</b>, c'est le type : les arguments dans l'ordre, puis le résultat. Ici ${k("string list -> string")}. Si un argument est une fonction, il se met entre parenthèses : ${k("('a -> int) -> 'a list -> int")}.</p>
${toi(7,`<p>${k("tous p l")} vaut true si p est vrai pour tous les éléments de l : ${k("tous (fun x -> x > 0) [3; 5]")} vaut true. Pour la liste vide, elle vaut true. L'écrire de trois façons, puis donner sa signature.</p>`,
`${ml(`let rec tous p l =
  if l = [] then true
  else p (List.hd l)
       && tous p (List.tl l)

let rec tous2 p = function
  | [] -> true
  | e :: r -> p e && tous2 p r

let tous3 p l =
  List.fold_left
    (fun acc e -> acc && p e) true l`)}<p>Signature : ${k("('a -> bool) -> 'a list -> bool")}. p reçoit un élément et rend un bool ; rien n'impose le type des éléments, d'où ${k("'a")}.</p><p><b>Piège</b> : oublier p dans l'appel, ${k("tous (List.tl l)")}.</p>`)}`},

{t:"Lever et rattraper une exception",min:12,info:"Demandé dans les trois sujets : Not_found, Failure, une exception à toi.",h:`
<p><b>Une exception</b> arrête tout le calcul : la fonction ne rend aucune valeur. On s'en sert quand il n'y a pas de bonne réponse.</p>
<ul><li>${k("raise Not_found")} : une exception d'OCaml.</li><li>${k('failwith "texte"')} : lève ${k('Failure "texte"')}.</li><li>${k('invalid_arg "texte"')} : lève ${k('Invalid_argument "texte"')}.</li></ul>
<p><b>Exemple</b> : le rang de x dans une liste.</p>
${ml(`let rec rang x l = match l with
  | [] -> raise Not_found
  | y :: r ->
    if x = y then 0 else 1 + rang x r`)}
<p>${k("rang 8 [5; 8; 9]")} vaut 1. ${k("rang 7 [5; 8]")} arrive à la liste vide et lève l'exception.</p>
<p><b>Rattraper</b> : on donne une valeur de secours, du même type.</p>
${ml(`let rang_ou_moins_un x l =
  try rang x l with Not_found -> -1`)}
<p><b>Une exception à toi</b>, qui transporte une valeur :</p>
${ml(`exception Trop_grand of int

let limite n =
  if n > 100 then raise (Trop_grand n)
  else n`)}
<p>Les parenthèses de ${k("raise (Trop_grand n)")} sont obligatoires.</p>
${toi(5,`<p>1) Déclarer une exception ${k("Negatif")} qui porte un int. 2) Écrire ${k("somme_pos l")}, la somme d'une liste d'entiers, qui lève Negatif avec le premier nombre négatif rencontré. 3) Écrire ${k("somme_sure l")}, qui rend 0 dans ce cas.</p>`,
`${ml(`exception Negatif of int

let rec somme_pos l = match l with
  | [] -> 0
  | x :: r ->
    if x < 0 then raise (Negatif x)
    else x + somme_pos r

let somme_sure l =
  try somme_pos l with Negatif _ -> 0`)}<p>${k("somme_pos [2; 5]")} vaut 7. ${k("somme_pos [2; -3; 5]")} lève ${k("Negatif (-3)")}, et ${k("somme_sure [2; -3; 5]")} vaut 0.</p>`)}`}]});
})();
