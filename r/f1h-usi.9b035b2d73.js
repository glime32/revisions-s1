/* La feuille d'1 h de l'examen d'USI (13/01). La moitié de Pompidor suit la forme de ses sujets de 2023 à 2026 (Python, Bash, grep, find) ;
   celle de Meynard n'a aucun ancien sujet : cours et TD. Tout le code montré est exécuté par tools/verif/feuilles-1h/usi.js. */
(function(){
const {pose,toi}=window.F1H,dol=s=>s.replace(/\$/g,"&#36;"),code=l=>s=>dol(window.W.code(s,l)),py=code("py"),sh=code("sh"),cc=code("c"),k=s=>"<code>"+dol(window.W.esc(s))+"</code>";
pose("usi",{ep:"exam",t:"L'examen d'USI en 1 h",fin:"Bon examen.",
carte:"le script Python, le script Bash, grep et find, les droits et les liens, les processus et le C. Tout est expliqué, avec cinq exercices.",
lead:`<p><b>Mercredi 13 janvier, 16 h, 2 heures</b>, sans aucun document. Écris les scripts sur papier, en entier : c'est ce qu'on te demandera. Les parties 1 à 3 sont pour la moitié de Pompidor, les deux autres pour celle de Meynard, qui n'a aucun ancien sujet.</p>`,
apres:`<a href="#/express/usi/exam">Le parcours en 1 h 30</a> reprend tout sur les vrais sujets. Pas dans cette feuille : <a href="#/express/usi/examplus/notion/taille">la taille maximale d'un fichier</a> et <a href="#/express/usi/examplus/notion/compil">les étapes de gcc</a>.`,
parties:[
{t:"Python : lire un fichier, parcourir un dossier",min:16,info:"La dernière question de Pompidor, chaque année : environ la moitié de ses 10 points.",h:`
<p><b>Un dictionnaire</b> range des valeurs sous des clés : ${k('notes["lea"] = 12')}, puis ${k('notes["lea"]')} vaut 12. ${k('"lea" in notes')} dit si la clé existe.</p>
<p><b>Lire un fichier CSV</b>, des champs séparés par des virgules. Chaque ligne ressemble à ${k("lea,12")}.</p>
${py(`import sys

notes = {}
with open(sys.argv[1]) as fd:
    for ligne in fd:
        c = ligne.strip().split(",")
        notes[c[0]] = int(c[1])
print(notes)`)}
<ul><li>${k("sys.argv[1]")} : le premier mot écrit après le nom du script.</li><li>${k("strip()")} enlève le retour à la ligne, ${k('split(",")')} coupe en morceaux.</li><li>${k("int(…)")} : ce qu'on lit est du texte, il faut le changer en nombre.</li></ul>
<p><b>Parcourir un dossier et ses sous-dossiers.</b> Un dossier contient des dossiers, qui contiennent des dossiers… La fonction <b>s'appelle elle-même</b> sur chacun. Ici, elle compte les fichiers.</p>
${py(`import os, sys

def compte(dossier):
    n = 0
    for nom in os.listdir(dossier):
        chemin = dossier + "/" + nom
        if os.path.isdir(chemin):
            n = n + compte(chemin)
        else:
            n = n + 1
    return n

print(compte(sys.argv[1]))`)}
<ol><li>${k("os.listdir(dossier)")} donne les noms seuls, sans le chemin. D'où la ligne ${k('chemin = dossier + "/" + nom')}.</li><li>${k("os.path.isdir(chemin)")} : est-ce un dossier ? Oui : on recommence dedans. Non : c'est un fichier, on le traite.</li></ol>
<p>L'extension d'un fichier : ${k('nom.split(".")[-1]')}, le dernier morceau.</p>
${toi(7.5,`<p>Écrire un script qui reçoit un dossier en paramètre. Il parcourt ce dossier et tous ses sous-dossiers, et range dans un dictionnaire, pour chaque extension, la <b>liste</b> des noms de fichiers. Chaque nom contient un point. À la fin, il affiche le dictionnaire.</p>`,
`${py(`import os, sys

noms = {}

def parcours(dossier):
    for nom in os.listdir(dossier):
        chemin = dossier + "/" + nom
        if os.path.isdir(chemin):
            parcours(chemin)
        else:
            ext = nom.split(".")[-1]
            if ext in noms:
                noms[ext].append(nom)
            else:
                noms[ext] = [nom]

parcours(sys.argv[1])
print(noms)`)}<p>Avec a.txt, b.py et s/c.txt : ${k("{'txt': ['a.txt', 'c.txt'], 'py': ['b.py']}")}, dans un ordre qui peut changer.</p><p><b>Piège</b> : ${k("os.path.isdir(nom)")}. Sans le chemin, Python cherche au mauvais endroit.</p>`)}`},

{t:"Un script Bash",min:12,info:"Pompidor, une question chaque année, 2 à 2,5 points.",h:`
<p>Quatre briques suffisent : une variable, une boucle, un test, un paramètre. Ce script compte les fichiers .txt d'un dossier.</p>
${sh(`n=0
for f in "$1"/*.txt
do
    if [ -f "$f" ]
    then
        n=$((n + 1))
    fi
done
echo $n`)}
<ul><li><b>Variable</b> : ${k("n=0")}, <b>sans espace</b> autour du =. On la lit avec ${k("$n")}. Pour calculer : ${k("$((n + 1))")}.</li>
<li><b>Paramètres</b> : ${k("$1")} est le premier, ${k("$#")} leur nombre, ${k('"$@"')} tous.</li>
<li><b>Boucle</b> : ${k("for … in …")}, puis ${k("do")} et ${k("done")}. Bash remplace ${k("*.txt")} par les noms qui finissent par .txt.</li>
<li><b>Test</b> : ${k("if [ … ]")}, puis ${k("then")} et ${k("fi")}. Il faut des <b>espaces</b> après [ et avant ].</li></ul>
<p>Les tests utiles : ${k("-f")} un fichier, ${k("-d")} un dossier, ${k("-eq")} égal, ${k("-ne")} différent, ${k("-lt")} plus petit.</p>
<p>Pour lire les mots d'un fichier un par un : ${k("for mot in $(cat $1)")}. ${k("$(…)")} est remplacé par ce que la commande affiche.</p>
${toi(5,`<p>Écrire un script qui reçoit un dossier. S'il n'y a pas exactement un paramètre, il affiche « Donne un dossier » et s'arrête. Sinon, il copie chaque fichier .c de ce dossier en ajoutant .bak à son nom, puis affiche le nombre de copies.</p>`,
`${sh(`if [ $# -ne 1 ]
then
    echo "Donne un dossier"
    exit 1
fi
n=0
for f in "$1"/*.c
do
    cp "$f" "$f.bak"
    n=$((n + 1))
done
echo $n`)}<p>${k("$f")} contient déjà le dossier : main.c devient main.c.bak au même endroit.</p>`)}`},

{t:"Chercher : grep -E et find",min:10,info:"Pompidor, première question, 1 à 2 points.",h:`
<p>${k("grep -E")} garde les <b>lignes</b> qui correspondent à un modèle.</p>
<ul><li>${k("^")} le début, ${k("$")} la fin.</li><li>${k("[0-9]")} un chiffre, ${k("[a-z]")} une minuscule, ${k("[^,]")} tout sauf une virgule.</li>
<li>Après un morceau : ${k("+")} une fois ou plus, ${k("*")} zéro fois ou plus, ${k("?")} facultatif, ${k("{2}")} deux fois.</li><li>${k("(png|gif)")} l'un ou l'autre.</li><li>${k(".")} n'importe quel caractère, ${k("\\.")} un vrai point.</li></ul>
<p>Une heure comme 12:30 : ${k("^[0-9]{2}:[0-9]{2}$")}. Les images d'un dossier :</p>
${sh(`ls | grep -E "\\.(png|gif)$"`)}
<p>Oublier ${k("^")} ou ${k("$")} : le modèle est trouvé n'importe où dans la ligne, donc a.png.old passe aussi.</p>
<p>${k("find")} cherche des <b>fichiers</b> dans un dossier et tous ses sous-dossiers :</p>
${sh(`find . -type f -name "*.txt"`)}
<p>D'abord le départ (${k(".")} ici, ${k("..")} le parent), puis ${k("-type f")} fichier ou ${k("-type d")} dossier, puis le nom entre guillemets. Là, ${k("*")} veut dire « n'importe quoi » : ce n'est pas celui de grep.</p>
${toi(3.5,`<p>1) Avec ls et grep, les fichiers nommés tp, puis un ou plusieurs chiffres, puis .py. 2) L'expression pour « exactement un @ dans la ligne ». 3) Avec find, à partir du dossier parent, tous les dossiers dont le nom commence par tp.</p>`,
`${sh(`ls | grep -E "^tp[0-9]+\\.py$"
grep -E "^[^@]*@[^@]*$" fichier
find .. -type d -name "tp*"`)}<p>tp1.py et tp12.py passent, tp.py et tp1.pyc non. Pour le @ : tout sauf un @, un @, tout sauf un @.</p>`)}`},

{t:"Les droits et les liens",min:11,info:"Meynard : cours, TD ex. 16 à 29.",h:`
<p>${k("rwxr-x---")} se lit par trois : le <b>propriétaire</b>, son <b>groupe</b>, les <b>autres</b>. r lire = 4, w écrire = 2, x exécuter = 1. On additionne : 7, 5, 0, donc ${k("chmod 750 f")}.</p>
<p><b>Sur un dossier</b> : r pour voir la liste, w pour créer ou supprimer dedans, x pour y entrer. Supprimer un fichier demande donc w et x <b>sur le dossier</b>, rien sur le fichier.</p>
<p><b>umask</b> dit quels droits <b>enlever</b> à la création. Un fichier part de 666, un dossier de 777. Avec umask 027 : 640 pour un fichier, 750 pour un dossier.</p>
<p><b>Un inode</b> est la fiche d'un fichier : droits, taille, emplacement. Le nom n'y est pas, il est dans le dossier.</p>
<ul><li>${k("ln a b")}, <b>lien dur</b> : un deuxième nom pour la même fiche.</li><li>${k("ln -s a c")}, <b>lien symbolique</b> : un petit fichier qui contient le chemin « a ».</li></ul>
<p>${k("rm a")} enlève un nom. Le contenu disparaît quand il n'y a plus aucun nom. Donc b marche encore, et c est cassé : le chemin « a » ne mène plus à rien.</p>
${toi(4,`<p>1) Écrire ${k("rwxr-x--x")} en chiffres. 2) Avec umask 022, quels droits pour un fichier neuf ? un dossier neuf ? 3) Qu'affichent les deux dernières commandes ?</p>${sh(`echo salut > f
ln f g
ln -s f h
rm f
cat g
cat h`)}`,
`<ol><li><b>751</b>.</li><li>Fichier : <b>644</b>, rw-r--r--. Dossier : <b>755</b>, rwxr-xr-x.</li><li>${k("cat g")} affiche <b>salut</b> : g est un autre nom du même fichier. ${k("cat h")} donne une <b>erreur</b> : h mène à f, qui n'existe plus.</li></ol>`)}`},

{t:"Processus, tubes et C",min:11,info:"Meynard : cours, TD ex. 30 à 52.",h:`
<p><b>Un processus</b> est un programme en train de tourner. Pour lancer ls, bash se clone (<b>fork</b>), le clone devient ls (<b>exec</b>), et bash attend sa fin (<b>wait</b>). Les commandes internes, comme cd et echo, n'en créent pas.</p>
<p><b>Le code de retour</b>, dans ${k("$?")} : 0 veut dire réussite. ${k("a && b")} : b seulement si a réussit. ${k("a || b")} : b seulement si a échoue.</p>
<p><b>Un tube</b> ${k("a | b")} : ce que a affiche entre dans b. Un processus par commande, en même temps. Les filtres : ${k("cut -d: -f2")} garde le 2<sup>e</sup> champ, ${k("sort -n")} trie en nombres, ${k("head -n 1")} garde la première ligne, ${k("wc -l")} compte les lignes.</p>
<p><b>En C</b>, une fonction reçoit une <b>copie</b>. Pour changer la variable, on lui donne son adresse.</p>
${cc(`void f(int x) { x = 2 * x; }
void g(int *p) { *p = 2 * *p; }`)}
<p>${k("f(a)")} ne change pas a. ${k("g(&a)")} le double : ${k("&a")} est l'adresse de a, ${k("*p")} ce qui est rangé à cette adresse.</p>
${toi(4,`<p>1) Combien de processus crée ${k("cat t | sort | head -n 2")} ? et ${k("cd /tmp")} ? 2) Qu'affiche ${k("false || echo A && echo B")} ? 3) t contient lea:9, tom:21 et zoe:10, une par ligne. Qu'affiche ${k("cut -d: -f2 t | sort | tail -n 1")} ? et avec ${k("sort -n")} ? 4) a vaut 4. On appelle ${k("f(a)")}, on affiche a, puis ${k("g(&a)")}, et on affiche a.</p>`,
`<ol><li><b>3</b>, un par commande. <b>0</b> pour cd, une commande interne.</li><li><b>A, puis B</b>. false échoue, donc echo A est lancé ; il réussit, donc echo B aussi.</li><li>Sans -n, le tri est celui des mots : 10, 21, 9. On lit <b>9</b>. Avec -n : 9, 10, 21. On lit <b>21</b>.</li><li><b>4</b>, puis <b>8</b>.</li></ol>`)}`}]});
})();
