/* L'évaluation d'USI (examen du 13/01), jamais passée en contrôle : des questions plus simples ; mêmes champs que eval-lin.js. */
(()=>{const d36=h=>String(h).replace(/\$/g,"&#36;"),B=(s,l)=>d36(window.W.code(s,l)),k=s=>"<code>"+d36(window.W.esc(s))+"</code>";
(window.EVAL=window.EVAL||{}).usi={ep:"exam",nf:1,feuille:[["csv","parcours"],["bash"],["regex","find"],["droits","liens"],["processus","tubes","c"]],themes:[
{n:"parcours",c:"parcourir un dossier en Python",rap:"os.listdir donne des noms seuls : on refait toujours le chemin complet avant de tester ou de descendre.",q:[
 {s:"Tombé en janvier 2025 et 2026, dernière question de Pompidor",q:`${B("for nom in os.listdir(dossier):\n    if …:\n        parcours(dossier + \"/\" + nom)","py")}<p>Quel test pour descendre dans les sous-dossiers ?</p>`,r:0,m:0.3,o:[k('os.path.isdir(dossier + "/" + nom)'),k("os.path.isdir(nom)"),k("os.path.isdir(dossier)"),k('os.path.isfile(dossier + "/" + nom)')],
  e:"listdir donne un nom sans son chemin. Avec le nom seul, Python cherche dans le dossier où tu as lancé le script."},
 {s:"Tombé en janvier 2026, dernière question de Pompidor",q:`En Python, que vaut ${k('"photo.old.png".split(".")[-1]')} ?`,code:1,r:"png",ou:['"png"',"'png'"],f:"un mot",m:0.2,e:"split donne trois morceaux, et [-1] prend le dernier : png."}]},
{n:"bash",c:"un script Bash",rap:`n=0 sans espace, ${k("$((…))")} pour calculer, for … do … done, if [ … ] then … fi.`,q:[
 {s:"Pompidor, un script Bash en janvier 2025 et 2026",q:`${B("n=2\nfor x in 3 4\ndo\n    n=$((n * x))\ndone\necho $n","sh")}<p>Qu'affiche ce script ?</p>`,r:"24",m:0.4,e:"2 × 3 = 6, puis 6 × 4 = 24."},
 {s:"Tombé en juin 2025, sujet de Pompidor",q:`${B('for f in $1/*\ndo\n    if [ … "$f" ]\n    then n=$((n + 1))\n    fi\ndone',"sh")}<p>On compte seulement les fichiers ordinaires. Quelle option à la place des points ?</p>`,code:1,r:"-f",f:"une option",m:0.3,e:k("-f")+" : un fichier ordinaire. "+k("-d")+" serait vrai pour un répertoire."}]},
{n:"csv",c:"un fichier CSV et un dictionnaire",rap:"strip enlève la fin de ligne, split coupe aux virgules, et d[cle] = valeur range.",q:[
 {s:"Tombé en janvier 2026, dernière question de Pompidor",q:`${B('d = {}\nfor x in ["a", "b", "a"]:\n    if x in d:\n        d[x] += 1\n    else:\n        d[x] = 1\nprint(d["a"])',"py")}<p>Qu'affiche ce programme ?</p>`,r:"2",m:0.4,e:"d compte chaque lettre : a est vue deux fois."}]},
{n:"droits",c:"les droits et umask",rap:"r = 4, w = 2, x = 1, dans l'ordre propriétaire, groupe, autres ; le umask éteint des bits.",q:[
 {s:"Cours de Meynard, les droits ; TD, ex. 17",q:`Écris ${k("rwxr-x---")} en chiffres, pour chmod.`,r:"750",m:0.3,e:"rwx = 7, r-x = 5, --- = 0."},
 {s:"TD de Meynard, ex. 25",q:`Avec ${k("umask 027")}, quels droits a un nouveau fichier, en chiffres ?`,r:"640",m:0.4,e:"Un fichier part de 666. On retire w au groupe et tout aux autres : 640."}]},
{n:"regex",c:"grep -E",rap:`${k("^")} colle au début, ${k("$")} à la fin, ${k("\\.")} est un vrai point, ${k("+")} une fois ou plus.`,q:[
 {s:"Tombé en janvier 2025, question 2 de Pompidor",q:`Quelle ligne est gardée par ${k('grep -E "^[0-9]+\\.[a-z]{2}$"')} ?`,r:0,m:0.4,o:[k("12.ab"),k("12.abc"),k("a.bc"),k("12ab")],e:"Des chiffres, un point, puis exactement deux lettres, et rien d'autre."}]},
{n:"processus",c:"les processus et &&, ||",rap:"&& continue si ça réussit, || si ça échoue ; une commande externe, un processus.",q:[
 {s:"Cours de Meynard ; TD, ex. 30 à 39",q:`Qu'affiche ${k("false && echo A || echo B")} ?`,code:1,r:"B",f:"A, B…",m:0.3,e:"false échoue : echo A est sauté, puis || lance echo B."}]},
{n:"tubes",c:"les tubes",rap:"La sortie de la commande de gauche devient l'entrée de celle de droite.",q:[
 {s:"TD de Meynard, ex. 40",q:`Le fichier f a quatre lignes : b, a, b, c. Qu'affiche ${k("sort f | uniq | wc -l")} ?`,r:"3",m:0.3,e:"sort met les deux b côte à côte, uniq en garde un seul : a, b, c, soit 3 lignes."}]},
{n:"c",c:"le C : passage par valeur",rap:"Une fonction reçoit une copie : changer le paramètre ne change pas la variable de départ.",q:[
 {s:"Cours de Meynard, passage par copie",q:`${B("void f(int x) { x = x + 1; }\nint main(void) {\n    int a = 3;\n    f(a);\n    printf(\"%d\\n\", a);\n}","c")}<p>Qu'affiche ce programme ?</p>`,r:"3",m:0.3,e:"f reçoit une copie de a. La variable a reste à 3."}]},
{n:"liens",c:"les liens",rap:"ln fait un deuxième nom du même fichier ; ln -s garde seulement le chemin.",q:[
 {s:"TD de Meynard, ex. 29",q:`${B("ln -s a b\nrm a\ncat b","sh")}<p>a est un fichier avec du texte. Que donne la dernière ligne ?</p>`,r:0,m:0.3,o:["une erreur : le fichier n'existe plus","le texte qui était dans a","rien : le fichier est vide","le nom du fichier : a"],e:"Un lien symbolique ne garde que le chemin de a. Avec ln sans -s, le texte serait encore là."}]},
{n:"find",c:"find",rap:"find dossier, puis les tests : -name, -type f ou d, -size.",q:[
 {s:"TD de Meynard, ex. 12 ; Pompidor, janvier 2025, question 1",q:`${k("find . …")} : quelle option garde seulement les répertoires ?`,code:1,r:"-type d",ou:["find . -type d"],f:"une option",m:0.2,e:k("-type d")+", d comme directory. "+k("-type f")+" garde les fichiers ordinaires."}]},
{n:"compil",c:"gcc",rap:"gcc -c fait le .o, sans édition de liens ; -o choisit le nom du résultat.",q:[
 {s:"TD de Meynard, ex. 52",q:"Quelle option de gcc s'arrête au fichier objet, le .o ?",code:1,r:"-c",ou:["gcc -c"],f:"une option",m:0.2,e:k("gcc -c prog.c")+" fait prog.o, sans l'édition de liens."}]},
{n:"chemins",c:"les chemins",rap:".. remonte d'un cran ; un chemin qui commence par / part de la racine.",q:[
 {s:"TD de Meynard, ex. 8",q:`Tu es dans ${k("/home/ana/tp")}. Tu tapes ${k("cd ../../bob/src")}. Dans quel dossier es-tu ? Écris le chemin absolu.`,code:1,r:"/home/bob/src",ou:["/home/bob/src/"],f:"/…",m:0.3,e:".. mène à /home/ana, puis à /home. Ensuite bob/src."}]},
{n:"taille",c:"la taille d'un fichier",rap:"n = taille d'un bloc ÷ taille d'une adresse, puis (10 + n + n² + n³) blocs.",q:[
 {s:"Cours de Meynard, blocs directs et indirects",q:"Un bloc fait 2 Kio et une adresse 4 octets. Combien d'adresses tiennent dans un bloc ?",r:"512",m:0.3,e:"2 048 ÷ 4 = 512."}]},
{n:"systeme",c:"fork, exec, wait",rap:"fork clone bash, exec remplace le clone par la commande, wait attend sa fin.",q:[
 {s:"Cours de Meynard, introduction",q:"bash lance ls. Dans quel ordre ?",r:0,m:0.2,o:["fork, exec, wait","exec, fork, wait","fork, wait, exec","wait, fork, exec"],e:"bash se clone, le clone devient ls, et bash attend sa fin."}]}
]};})();
