/* La liste de « Mes vidéos, dans l'ordre » (#/mes-videos). Une ligne par vidéo, dans l'ordre où il les regarde :
     jour | matière | nom du fichier, sans .mp4 | durée en minutes | l'exercice à faire
   Une vidéo arrive : écrire sa durée. Sans durée, la page dit « bientôt ».
   Changer de jour : changer la date. À la place du jour, « plus » : en plus, si le temps le permet.
   Le nom sert de clé aux cases cochées : le changer décoche la vidéo.
   Titres et ordre seulement : ni vidéo, ni document des professeurs. Contrôle : tools/verif-mes-videos.js */
window.MES_VIDEOS_LISTE=`
2027-01-01 | lin | Algèbre A - Vect | 14 | janvier 2024, ex. 3
2027-01-02 | lin | Algèbre B - Application et matrice | 14 | janvier 2026, ex. 6, question 1
plus       | lin | Algèbre G - Inverser sans calcul | 13 | janvier 2026, ex. 4
2027-01-02 | lin | Algèbre D - Projection et symétrie | 15 | TD 5, ex. 5
2027-01-02 | lin | Algèbre C - Montrer qu'une application est linéaire | 14 | TD 5, ex. 7
2027-01-03 | ana | Analyse A - Étudier une fonction | 15 | TD 5, ex. 10
2027-01-04 | ana | Analyse B - Deux suites qui se rejoignent | 15 | contrôle de novembre 2025, ex. 2
2027-01-04 | ana | Analyse C - Une fonction avec une valeur absolue | 15 | contrôle de décembre 2025, ex. 3
plus       | ana | Analyse D - Suite récurrente | 11 | contrôle de novembre 2026, ex. 4
2027-01-05 | ana | Analyse E - Sup et inf | 14 | contrôle de novembre 2026, ex. 2 et question de cours
2027-01-06 | calc | Calculus A - Équation différentielle d'ordre 1 | | contrôle de novembre 2025, ex. 1
2027-01-06 | calc | Calculus B - Intégration par parties | | contrôle de novembre 2026, ex. 2 a et c
2027-01-07 | calc | Calculus C - Changement de variable | | contrôle de novembre 2026, ex. 2 b
2027-01-09 | geo | Géométrie A - Un triangle en complexes | | juin 2024, ex. 3
2027-01-10 | geo | Géométrie C - Démontrer le cours, 1 | | refaire une démonstration sans regarder
2027-01-05 | pf | PF 3 - Les types récursifs | 3 | janvier 2024, ex. 3, question 3
2027-01-05 | pf | PF 1 - Chercher un rang | 4 | janvier 2022, ex. 1
plus       | pf | PF 2a - Le type somme et l'exception, depuis zéro | 5 | deux petits exercices, dans la vidéo
plus       | pf | PF 2b - Additionner des fractions | 4 | le produit de deux fractions, dans la vidéo
plus       | pf | PF 2c - Inverser et simplifier une liste | 3 | janvier 2024, ex. 2, question 4, sans fold_right
plus       | pf | PF 4 - Chaînes, deux façons, exceptions | 4 | l'énoncé est dans la vidéo
2027-01-06 | algo | Algo 3 - Prouver | 6 | TD 6, ex. 24
2027-01-06 | algo | Algo 2 - Les tris | 6 | janvier 2023, ex. 4, questions 2 et 3
plus       | algo | Algo 4 - Compter les opérations | 5 | TD 8, ex. 35, algorithme 2
plus       | algo | Algo 1 - Recherche dichotomique | 6 | l'énoncé est dans la vidéo
2027-01-07 | aut | Automates 4 - Les quotients | 8 | un langage de trois mots, dans la vidéo
2027-01-07 | aut | Automates 3a - Déterminiser | 5 | examen blanc, ex. 3
plus       | aut | Automates 1a - Lire un automate | 6 | TD des automates, ex. 1
plus       | aut | Automates 1b - Un automate avec des choix | 4 | l'énoncé est dans la vidéo
plus       | aut | Automates 1c - Sous-mot et dictionnaire | 4 | l'énoncé est dans la vidéo
plus       | aut | Automates 2 - Expressions et construire | 8 | l'énoncé est dans la vidéo
plus       | aut | Automates 3b - Complémentaire et deux conditions | 5 | janvier 2025, question 1
2027-01-11 | usi | USI 3 - Le script Python | 5 | l'énoncé est dans la vidéo
2027-01-12 | usi | USI 2 - Écrire un script Bash | 5 | l'énoncé est dans la vidéo
2027-01-12 | usi | USI 1 - Terminal, grep et find | 5 | janvier 2025, question 2
plus       | usi | USI 4a - Droits et umask | 5 | TD, ex. 20 et 25
plus       | usi | USI 4b - Inodes et liens | 5 | l'énoncé est dans la vidéo
plus       | usi | USI 4c - Processus | 4 | l'énoncé est dans la vidéo
plus       | usi | USI 4d - Le langage C | 4 | l'énoncé est dans la vidéo
`;
