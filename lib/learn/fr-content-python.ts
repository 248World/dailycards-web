// French text for the built-in Python courses. Written by AI and not yet proofread by a person; stored as approved translations the first time the
// site starts (the courses themselves stay unpublished until an admin publishes them). An admin can edit or withdraw any item under "French translations".
import type { Val } from './translations.ts';

export const FR_PYTHON: Record<string, Record<string, Val>> = {
 "course:python-beginner": {
  "title": "Python pour les débutants : créez des scripts utiles",
  "description": "Apprenez Python à partir de zéro en créant de petits scripts utiles : un calculateur de pourboire, des tickets de caisse, un carnet de contacts, un suivi de dépenses et un relevé de notes. Aucune expérience requise.",
  "objectives": [
   "Écrire et exécuter de simples scripts Python",
   "Stocker et transformer des données avec des variables, des chaînes de caractères et des nombres",
   "Prendre des décisions et répéter des tâches avec des conditions et des boucles",
   "Organiser les données avec des listes, des tuples, des dictionnaires et des ensembles",
   "Écrire des fonctions réutilisables et utiliser la bibliothèque standard",
   "Tout combiner pour créer de petits outils concrets"
  ]
 },
 "chapter:pyb-getting-started": {
  "title": "Premiers pas avec Python",
  "description": "Découvrez Python, exécutez vos premières lignes de code, stockez des informations dans des variables, et faites des calculs et du travail sur le texte avec des nombres et des chaînes de caractères.",
  "objectives": [
   "Expliquer ce qu'est Python et où il est utilisé",
   "Afficher des messages et exécuter un petit script",
   "Créer des variables et reconnaître les valeurs int, float, str et bool",
   "Combiner texte et nombres avec les f-strings"
  ]
 },
 "chapter:pyb-decisions-loops": {
  "title": "Prendre des décisions et répéter des tâches",
  "description": "Apprenez à vos programmes à choisir entre plusieurs options et à répéter des tâches, grâce aux comparaisons, aux instructions if et aux boucles.",
  "objectives": [
   "Comparer des valeurs et combiner des conditions avec and, or, not",
   "Choisir entre plusieurs chemins avec if, elif et else",
   "Répéter des actions avec les boucles for et while et range()",
   "Contrôler les boucles avec break et continue"
  ]
 },
 "chapter:pyb-collections": {
  "title": "Collections : listes, tuples, dictionnaires et ensembles",
  "description": "Gardez ensemble des données liées dans des listes, des tuples, des dictionnaires et des ensembles, et parcourez-les avec des boucles.",
  "objectives": [
   "Créer et modifier des listes avec des méthodes courantes",
   "Utiliser des tuples pour des groupes de valeurs fixes",
   "Stocker des données étiquetées dans des dictionnaires et les parcourir",
   "Supprimer les doublons avec des ensembles et écrire de simples listes en compréhension"
  ]
 },
 "chapter:pyb-functions-modules": {
  "title": "Les fonctions et l'organisation de votre code",
  "description": "Regroupez du code dans des fonctions réutilisables, utilisez la bibliothèque standard, analysez de simples données textuelles et combinez tout dans un petit projet.",
  "objectives": [
   "Définir des fonctions avec des paramètres, des valeurs de retour et des arguments par défaut",
   "Expliquer la portée locale et globale",
   "Utiliser math, random et datetime de la bibliothèque standard",
   "Lire de simples données textuelles avec split et strip et construire un petit rapport"
  ]
 },
 "lesson:pyb-what-is-python": {
  "title": "Ce qu'est Python et ce que vous pouvez créer avec",
  "summary": "Python est un langage lisible et polyvalent, utilisé aussi bien pour les tableurs que pour les missions spatiales.",
  "body": "## Un langage pour parler aux ordinateurs\n\nUn ordinateur fait exactement ce qu'on lui dit, ni plus ni moins. Un **langage de programmation** est le moyen d'écrire ces instructions. **Python** est l'un des langages les plus populaires au monde, et il est réputé pour sa facilité de lecture. De nombreuses lignes de Python ressemblent presque à de l'anglais courant.\n\nImaginez que vous vouliez qu'un ordinateur additionne les prix d'un ticket de caisse. En Python, cela peut tenir en aussi peu que ceci :\n\n```python\nprices = [2.50, 4.00, 1.25]\nprint(sum(prices))\n```\n\n```text\n7.75\n```\n\nVous n'avez pas encore besoin de comprendre chaque symbole. Remarquez comme il y a peu de choses : une liste de prix, puis une instruction pour les additionner et afficher le résultat.\n\n## Où Python est utilisé\n\nPython est un langage polyvalent, ce qui signifie qu'il n'est pas limité à un seul type de tâche. Voici quelques endroits où vous le trouverez réellement :\n\n- **Automatiser les tâches fastidieuses :** renommer des centaines de photos, trier des fichiers téléchargés ou remplir un tableur répétitif.\n- **Sites web et applications :** le code qui tourne en coulisses de nombreux services web est écrit en Python.\n- **Données et sciences :** on l'utilise pour analyser des chiffres de vente, suivre la météo ou étudier des résultats médicaux.\n- **Intelligence artificielle :** la plupart des outils d'apprentissage automatique s'utilisent via Python.\n- **Petits outils personnels :** un calculateur de pourboire, un suivi de budget, un journal d'entraînement.\n\nDans ce cours, nous nous concentrerons sur ce dernier groupe. À la fin, vous aurez écrit vos propres petits scripts utiles : un calculateur de pourboire, un imprimeur de tickets, un carnet de contacts, un suivi de dépenses et un relevé de notes.\n\n## Qu'est-ce qu'un script ?\n\nUn **script** est simplement un fichier texte rempli d'instructions Python. Lorsque vous l'exécutez, Python lit le fichier de haut en bas et exécute chaque instruction dans l'ordre, une ligne à la fois. Cette idée de « haut en bas, une à la fois » est la chose la plus importante à retenir. Si la ligne 3 a besoin d'un nombre créé par la ligne 5, vous obtiendrez une erreur, car la ligne 5 n'a pas encore eu lieu.\n\n## Comment fonctionnent les exercices de ce cours\n\nChaque leçon se termine par de la pratique. Les exercices de ce site s'exécutent directement dans votre navigateur, vous n'avez donc rien à installer pour suivre. Vous écrivez du code dans un éditeur, vous cliquez sur exécuter, et vous voyez ce qu'il affiche. Des tests vérifient ensuite votre travail et vous disent en langage clair ce qu'il faut corriger en cas de problème.\n\nSi vous souhaitez plus tard exécuter Python sur votre propre ordinateur, vous pouvez l'installer depuis le site officiel de Python et enregistrer votre code dans des fichiers se terminant par `.py`. Tout ce que vous apprenez ici fonctionnera de la même façon là-bas.\n\n> Astuce : N'essayez pas de tout mémoriser. Les programmeurs cherchent des détails tout le temps. Ce qui compte, c'est de comprendre les idées, et elles viennent en tapant du code et en voyant ce qui se passe.\n\n## Les erreurs sont normales\n\nVous verrez des messages d'erreur. Tout le monde en voit, y compris les personnes qui programment depuis vingt ans. Une erreur n'est pas un échec : c'est Python qui vous dit ce qu'il n'a pas pu comprendre, généralement avec un numéro de ligne. Lisez d'abord la dernière ligne du message, car elle décrit le problème.\n\n> Erreur : Penser qu'une erreur signifie que vous êtes nul. Les erreurs font partie normale du processus, et les corriger est la façon dont on apprend.\n\n## En bref\n\n- Python est un langage lisible et polyvalent.\n- Il est utilisé pour l'automatisation, les sites web, les données, l'IA et de petits outils personnels.\n- Un script est un fichier d'instructions que Python exécute de haut en bas.\n- Les erreurs sont un retour d'information, pas un échec.\n\nDans la prochaine leçon, vous écrirez vos premières lignes de code et stockerez des informations dans des variables.\n"
 },
 "lesson:pyb-print-and-variables": {
  "title": "print, variables et types de base",
  "summary": "Affichez des résultats avec print(), stockez des valeurs dans des variables et découvrez les quatre types de base : int, float, str et bool.",
  "body": "## Afficher quelque chose avec print\n\nLe premier outil que tout apprenant Python rencontre est `print()`. Il affiche une valeur à l'écran. Le texte que vous voulez afficher se place entre les parenthèses, entouré de guillemets.\n\n```python\nprint(\"Welcome to Corner Cafe\")\nprint(\"Open daily 8am - 6pm\")\n```\n\n```text\nWelcome to Corner Cafe\nOpen daily 8am - 6pm\n```\n\nChaque appel à `print` place son message sur une nouvelle ligne. Un texte entre guillemets s'appelle une **chaîne de caractères**. Vous pouvez utiliser des guillemets simples ou doubles, du moment que vous commencez et finissez avec le même type.\n\n## Les variables : des boîtes étiquetées\n\nLes programmes ont besoin de mémoriser des choses. Une **variable** est un nom qui désigne une valeur stockée, un peu comme une boîte étiquetée. Vous en créez une avec un seul signe égal.\n\n```python\nitem = \"Latte\"\nprice = 3.75\nquantity = 2\n\nprint(item)\nprint(price)\nprint(quantity)\n```\n\n```text\nLatte\n3.75\n2\n```\n\nIci, `=` ne veut pas dire « égale » comme en mathématiques. Il signifie « stocker la valeur de droite sous le nom de gauche ». Vous pouvez modifier une variable plus tard en l'affectant de nouveau :\n\n```python\nquantity = 2\nquantity = 3\nprint(quantity)\n```\n\n```text\n3\n```\n\nSeule la dernière valeur est conservée.\n\n### Choisir de bons noms\n\nLes noms de variables peuvent contenir des lettres, des chiffres et des tirets bas, mais ne peuvent pas commencer par un chiffre ni contenir d'espaces. La convention est d'utiliser des mots en minuscules reliés par des tirets bas, comme `monthly_rent` ou `tip_percent`. Un bon nom indique au lecteur ce qu'il y a dedans : `total_price` vaut donc mieux que `x`.\n\n> Erreur : Écrire `my total = 5`. Les espaces ne sont pas autorisés dans les noms. Utilisez `my_total = 5`.\n\n## Les quatre types de base\n\nChaque valeur a un **type**, qui décrit de quelle sorte de chose il s'agit. Vous utiliserez constamment ces quatre-là :\n\n- **int** est un nombre entier, comme `3`, `-10` ou `2024`. Pratique pour les comptages, comme le nombre d'articles dans un panier.\n- **float** est un nombre à virgule, comme `3.75`. Pratique pour les prix et les mesures.\n- **str** est du texte, comme `\"Latte\"`. Pratique pour les noms, les adresses et les messages.\n- **bool** vaut soit `True`, soit `False`. Pratique pour les faits de type oui/non, par exemple si une commande a été payée.\n\nLa fonction intégrée `type()` vous indique de quel type il s'agit :\n\n```python\nprint(type(3))\nprint(type(3.75))\nprint(type(\"Latte\"))\nprint(type(True))\n```\n\n```text\n<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>\n```\n\n> Important : `\"5\"` entre guillemets est une chaîne de caractères, pas un nombre. Vous ne pouvez pas faire de calculs avec tant que vous ne l'avez pas converti. Écrire `5` sans guillemets donne un int.\n\n## Convertir d'un type à un autre\n\nParfois les données arrivent sous forme de texte, par exemple lorsqu'un prix est saisi dans un formulaire. Les fonctions `int()`, `float()` et `str()` convertissent les valeurs :\n\n```python\nprice_text = \"4.50\"\nprice = float(price_text)\nprint(price * 2)\n```\n\n```text\n9.0\n```\n\n## Un petit exemple concret\n\nVoici la fiche d'un adhérent de bibliothèque, stockée dans des variables de types différents :\n\n```python\nmember_name = \"Priya Shah\"\nbooks_borrowed = 3\nlate_fee = 1.5\ncard_active = True\n\nprint(member_name)\nprint(books_borrowed)\nprint(late_fee)\nprint(card_active)\n```\n\n```text\nPriya Shah\n3\n1.5\nTrue\n```\n\n> Astuce : Vous pouvez afficher plusieurs éléments à la fois en les séparant par des virgules : `print(\"Books:\", books_borrowed)` affiche `Books: 3`.\n\n## En bref\n\n- `print()` affiche des valeurs.\n- Une variable stocke une valeur sous un nom ; utilisez `=` pour affecter.\n- Les types de base sont int, float, str et bool.\n- `type()` vous indique de quoi il s'agit, et `int()`, `float()`, `str()` convertissent.\n"
 },
 "lesson:pyb-numbers-strings-fstrings": {
  "title": "Nombres, chaînes de caractères et f-strings",
  "summary": "Faites de l'arithmétique, travaillez avec du texte et construisez des messages soignés avec les f-strings.",
  "body": "## Faire des calculs\n\nPython fonctionne comme une calculatrice. Les opérateurs courants sont :\n\n- `+` addition, `-` soustraction, `*` multiplication, `/` division\n- `//` division entière, `%` reste, `**` puissance\n\nPartageons l'addition d'un restaurant entre amis :\n\n```python\nbill = 86.40\npeople = 4\n\nprint(bill / people)\nprint(bill + 10)\nprint(7 // 2)\nprint(7 % 2)\nprint(3 ** 2)\n```\n\n```text\n21.6\n96.4\n3\n1\n9\n```\n\nRemarquez que `/` donne toujours un float, même quand le résultat est un nombre entier : `10 / 2` vaut `5.0`. L'opérateur de reste `%` est pratique pour des questions comme « ce nombre est-il pair ? », car `n % 2` vaut `0` pour les nombres pairs.\n\nPython suit l'ordre habituel des opérations : multiplication et division avant addition et soustraction. Utilisez des parenthèses pour être clair.\n\n```python\nprice = 20\ntotal = price + price * 0.1\nprint(total)\n```\n\n```text\n22.0\n```\n\n### Arrondir\n\nLa fonction `round()` arrondit les nombres. `round(3.14159, 2)` donne `3.14`. C'est utile pour l'argent, car les floats peuvent produire des résultats comme `0.1 + 0.2 = 0.30000000000000004`.\n\n> Astuce : Quand vous travaillez avec de l'argent, arrondissez à 2 décimales avant de l'afficher à quelqu'un.\n\n## Travailler avec les chaînes de caractères\n\nLes chaînes peuvent être jointes avec `+` et répétées avec `*` :\n\n```python\nfirst = \"Maya\"\nlast = \"Lopez\"\nprint(first + \" \" + last)\nprint(\"-\" * 20)\n```\n\n```text\nMaya Lopez\n--------------------\n```\n\nLa fonction `len()` compte les caractères, et les chaînes disposent de **méthodes** utiles, qui sont des actions que l'on appelle avec un point :\n\n```python\nname = \"  alex Kim \"\nprint(len(name))\nprint(name.strip())\nprint(name.strip().title())\nprint(name.upper())\nprint(name.replace(\"alex\", \"Sam\"))\n```\n\n```text\n11\nalex Kim\nAlex Kim\n  ALEX KIM \n  Sam Kim \n```\n\nIci, `strip()` supprime les espaces aux deux extrémités, `title()` met une majuscule à chaque mot, et `replace()` remplace un morceau de texte par un autre. Les chaînes ne changent jamais sur place. Une méthode vous donne une nouvelle chaîne : stockez-la donc si vous voulez la conserver : `name = name.strip()`.\n\nVous pouvez aussi extraire des morceaux avec un **indice**, où le comptage commence à 0 :\n\n```python\nword = \"receipt\"\nprint(word[0])\nprint(word[-1])\nprint(word[0:3])\n```\n\n```text\nr\nt\nrec\n```\n\n## Les f-strings : la façon soignée de construire des messages\n\nColler du texte et des nombres avec `+` est maladroit, car il faut convertir les nombres avec `str()`. Une **f-string** est plus simple. Placez la lettre `f` avant le guillemet ouvrant, et mettez les variables entre accolades.\n\n```python\ncustomer = \"Dana\"\ntotal = 42.5\nprint(f\"Thanks, {customer}! Your total is ${total}.\")\n```\n\n```text\nThanks, Dana! Your total is $42.5.\n```\n\nVous pouvez mettre des calculs dans les accolades, et contrôler les décimales avec `:.2f`, qui signifie « afficher 2 chiffres après la virgule » :\n\n```python\nprice = 19.99\nqty = 3\nprint(f\"Subtotal: ${price * qty:.2f}\")\n```\n\n```text\nSubtotal: $59.97\n```\n\n> Erreur : Oublier le `f` devant le guillemet. Sans lui, Python affiche littéralement les accolades, comme `{customer}`.\n\n> Important : `:.2f` met un nombre en forme uniquement pour l'affichage. Cela produit un texte agréable à lire : faites donc vos calculs d'abord et le formatage en dernier.\n\n## En bref\n\n- Opérateurs arithmétiques : `+ - * / // % **`.\n- Les chaînes peuvent être jointes, répétées, indexées et modifiées avec des méthodes comme `strip()`, `title()` et `upper()`.\n- Les f-strings permettent d'insérer proprement des valeurs dans un texte, et `:.2f` fixe les décimales.\n"
 },
 "lesson:pyb-comparisons-if": {
  "title": "Comparaisons, booléens et instructions if",
  "summary": "Posez des questions oui/non sur vos données et n'exécutez du code que lorsque la réponse est True.",
  "body": "## Des programmes qui font des choix\n\nJusqu'ici, notre code exécute toutes les lignes, à chaque fois. Les vrais programmes doivent réagir. Une boutique n'accorde une remise qu'à ses membres. Un thermostat n'allume le chauffage que lorsqu'il fait froid. Pour cela, il nous faut deux idées : les **comparaisons**, qui posent des questions oui/non, et les **instructions if**, qui agissent selon les réponses.\n\n## Les comparaisons produisent des booléens\n\nUne comparaison examine deux valeurs et renvoie un **bool** : `True` ou `False`.\n\n- `==` égal à\n- `!=` différent de\n- `<` inférieur à, `>` supérieur à\n- `<=` inférieur ou égal, `>=` supérieur ou égal\n\n```python\nage = 17\ncart_total = 45.0\n\nprint(age >= 18)\nprint(cart_total > 30)\nprint(age == 17)\nprint(age != 17)\n```\n\n```text\nFalse\nTrue\nTrue\nFalse\n```\n\n> Erreur : Utiliser un seul `=` quand vous voulez comparer. `age = 18` stocke une valeur. `age == 18` pose une question.\n\nVous pouvez aussi comparer du texte : `\"yes\" == \"yes\"` vaut `True`. La comparaison de texte tient compte des majuscules, donc `\"Yes\" == \"yes\"` vaut `False`. Une astuce courante consiste à passer d'abord en minuscules : `answer.lower() == \"yes\"`.\n\n## Combiner des conditions\n\nUtilisez `and`, `or` et `not` pour construire des questions plus grandes :\n\n- `a and b` n'est True que si les deux sont True.\n- `a or b` est True si au moins l'un des deux est True.\n- `not a` transforme True en False et inversement.\n\n```python\nis_member = True\ncart_total = 25.0\n\nprint(is_member and cart_total > 30)\nprint(is_member or cart_total > 30)\nprint(not is_member)\n```\n\n```text\nFalse\nTrue\nFalse\n```\n\n## L'instruction if\n\nUne instruction `if` n'exécute un bloc de code que lorsque sa condition est True. Observez bien deux détails : les deux-points à la fin de la ligne, et l'**indentation** (les espaces) au début des lignes à l'intérieur. Python utilise l'indentation pour savoir quelles lignes appartiennent au `if`. Quatre espaces est la norme.\n\n```python\ncart_total = 45.0\n\nif cart_total > 30:\n    print(\"You qualify for free delivery!\")\nprint(\"Thanks for shopping.\")\n```\n\n```text\nYou qualify for free delivery!\nThanks for shopping.\n```\n\nLa dernière ligne n'est pas indentée, donc elle s'exécute quoi qu'il arrive. Si `cart_total` valait 20, seul « Thanks for shopping. » s'afficherait.\n\n> Important : En Python, l'indentation n'est pas de la décoration. Elle fait partie du code. Les lignes qui vont ensemble doivent être indentées de la même façon.\n\n## else : l'autre chemin\n\nAjoutez `else` pour dire ce qui se passe quand la condition est False :\n\n```python\ntemperature = 8\n\nif temperature < 15:\n    print(\"Take a jacket.\")\nelse:\n    print(\"No jacket needed.\")\n```\n\n```text\nTake a jacket.\n```\n\n## Un exemple concret : le billet de cinéma\n\nUn cinéma fait payer moins cher les enfants et les seniors :\n\n```python\nage = 70\nis_matinee = True\n\nif age < 12 or age >= 65:\n    price = 6\nelse:\n    price = 10\n\nif is_matinee:\n    price = price - 2\n\nprint(f\"Ticket price: ${price}\")\n```\n\n```text\nTicket price: $4\n```\n\nDeux instructions `if` distinctes s'exécutent l'une après l'autre. La première fixe un prix de base, et la seconde applique en plus une réduction de matinée.\n\n> Astuce : Quand votre condition devient longue, donnez-lui d'abord un nom : `is_discounted = age < 12 or age >= 65`, puis écrivez `if is_discounted:`. C'est bien plus lisible.\n\n## En bref\n\n- Les opérateurs de comparaison donnent True ou False.\n- Combinez les questions avec `and`, `or`, `not`.\n- `if` n'exécute un bloc indenté que si sa condition est True ; `else` couvre le reste.\n- Utilisez `==` pour comparer et `=` pour stocker.\n"
 },
 "lesson:pyb-elif-chains": {
  "title": "Choisir entre plusieurs options avec elif",
  "summary": "Gérez trois résultats ou plus avec if, elif et else, par exemple pour un relevé de notes ou des tarifs d'expédition.",
  "body": "## Quand deux options ne suffisent pas\n\nUn couple `if`/`else` vous donne deux chemins. La vie réelle en demande souvent davantage. Une école transforme une note en une lettre : A, B, C, etc. Un transporteur choisit un tarif d'expédition selon le poids du colis. Pour cela, Python propose `elif`, abréviation de « else if » (« sinon si »).\n\n```python\nscore = 74\n\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelif score >= 70:\n    grade = \"C\"\nelse:\n    grade = \"F\"\n\nprint(f\"Score {score} earns grade {grade}\")\n```\n\n```text\nScore 74 earns grade C\n```\n\n## Comment fonctionne la chaîne\n\nPython vérifie les conditions de haut en bas et exécute le **premier** bloc dont la condition est True. Une fois ce bloc exécuté, le reste de la chaîne est ignoré. Le bloc `else` ne s'exécute que si aucune condition ne correspond.\n\nC'est pourquoi l'ordre compte. Imaginez que nous ayons mis `score >= 70` en premier. Une note de 95 y correspondrait immédiatement et recevrait un C. Quand vos conditions se recoupent, placez la plus stricte en premier.\n\n> Erreur : Écrire des `if` séparés alors que vous vouliez une chaîne `elif`. Avec des `if` séparés, chacun est vérifié, donc une note de 95 pourrait en déclencher plusieurs.\n\nComparez ces deux versions :\n\n```python\npoints = 120\n\nif points >= 100:\n    print(\"Gold member\")\nif points >= 50:\n    print(\"Silver member\")\n```\n\n```text\nGold member\nSilver member\n```\n\nAvec `elif`, seule la première correspondance s'exécute :\n\n```python\npoints = 120\n\nif points >= 100:\n    print(\"Gold member\")\nelif points >= 50:\n    print(\"Silver member\")\n```\n\n```text\nGold member\n```\n\nChoisissez le style selon ce que vous voulez : les vérifications indépendantes utilisent des `if` séparés, tandis que « en choisir exactement un » utilise `elif`.\n\n## Exemple concret : les tarifs d'expédition\n\nUne petite boutique en ligne facture la livraison selon le poids :\n\n```python\nweight_kg = 3.2\n\nif weight_kg <= 1:\n    shipping = 4.00\nelif weight_kg <= 5:\n    shipping = 7.50\nelif weight_kg <= 20:\n    shipping = 12.00\nelse:\n    shipping = None\n\nif shipping is None:\n    print(\"Too heavy to ship, please call us.\")\nelse:\n    print(f\"Shipping: ${shipping:.2f}\")\n```\n\n```text\nShipping: $7.50\n```\n\nRemarquez que nous ne vérifions que la limite supérieure à chaque étape. Nous savons qu'un colis qui atteint le deuxième `elif` pèse forcément plus de 1 kg, car la première condition était False. `None` est la façon qu'a Python de dire « aucune valeur ».\n\n## Décisions imbriquées\n\nVous pouvez placer un `if` à l'intérieur d'un autre `if`. On appelle cela l'**imbrication**. Chaque niveau est indenté davantage.\n\n```python\nhas_account = True\npassword_ok = False\n\nif has_account:\n    if password_ok:\n        print(\"Welcome back!\")\n    else:\n        print(\"Wrong password.\")\nelse:\n    print(\"Please sign up first.\")\n```\n\n```text\nWrong password.\n```\n\nL'imbrication est utile, mais en abuser rend le code difficile à lire. Souvent, `and` fait le même travail plus simplement : `if has_account and password_ok:`.\n\n## Tester l'appartenance\n\nLe mot `in` vérifie si quelque chose se trouve dans un texte ou une autre collection :\n\n```python\nemail = \"sam@example.com\"\nif \"@\" in email:\n    print(\"Looks like an email address.\")\n```\n\n```text\nLooks like an email address.\n```\n\n> Astuce : Quand votre programme fait quelque chose d'inattendu, ajoutez un `print()` avant le `if` pour afficher les valeurs comparées. Souvent, vous repérerez le problème immédiatement.\n\n## En bref\n\n- Utilisez `elif` pour choisir exactement une option parmi plusieurs.\n- Les conditions sont vérifiées de haut en bas et la première qui est True l'emporte.\n- Placez d'abord la condition la plus spécifique.\n- `in` vérifie si une valeur apparaît dans un texte ou une collection.\n"
 },
 "lesson:pyb-loops": {
  "title": "Boucles : for, while, range, break et continue",
  "summary": "Répétez du travail automatiquement, comme totaliser une addition ou faire un compte à rebours, et contrôlez les boucles avec break et continue.",
  "body": "## Recommencer, encore et encore\n\nLes ordinateurs sont brillants pour la répétition. Si vous deviez additionner 500 tickets de caisse à la main, vous seriez fatigué. Une **boucle** permet à un programme de répéter un bloc de code. Python en propose deux sortes : `for` et `while`.\n\n## La boucle for\n\nUne boucle `for` parcourt un ensemble d'éléments un par un. À chaque tour, une variable contient l'élément courant.\n\n```python\nfor item in [\"milk\", \"eggs\", \"bread\"]:\n    print(\"Buy\", item)\n```\n\n```text\nBuy milk\nBuy eggs\nBuy bread\n```\n\nLe bloc qui se répète est indenté, exactement comme avec `if`. Le nom de la variable (`item` ici) est votre choix : prenez donc quelque chose de parlant.\n\n### Compter avec range()\n\nPour répéter quelque chose un certain nombre de fois, utilisez `range()`. `range(5)` produit 0, 1, 2, 3, 4. Il commence à 0 et s'arrête avant le nombre donné. Vous pouvez aussi indiquer un début et une fin, ainsi qu'un pas facultatif.\n\n```python\nfor day in range(1, 4):\n    print(\"Day\", day)\n\nfor n in range(10, 0, -5):\n    print(n)\n```\n\n```text\nDay 1\nDay 2\nDay 3\n10\n5\n```\n\n### Construire un total\n\nUn schéma très courant consiste à initialiser une variable à zéro et à lui ajouter des valeurs dans la boucle. Voici un mini ticket de caisse :\n\n```python\nprices = [3.50, 1.25, 8.00]\ntotal = 0\n\nfor price in prices:\n    total = total + price\n\nprint(f\"Total: ${total:.2f}\")\n```\n\n```text\nTotal: $12.75\n```\n\n> Astuce : `total += price` est un raccourci pour `total = total + price`. Vous le verrez partout.\n\n## La boucle while\n\nUne boucle `while` se répète tant qu'une condition reste True. Utilisez-la quand vous ne savez pas à l'avance combien de répétitions il vous faut. Par exemple, économiser de l'argent jusqu'à atteindre un objectif :\n\n```python\nsavings = 0\ngoal = 100\nweek = 0\n\nwhile savings < goal:\n    savings += 30\n    week += 1\n\nprint(f\"Goal reached after {week} weeks with ${savings}\")\n```\n\n```text\nGoal reached after 4 weeks with $120\n```\n\n> Erreur : Oublier de modifier quelque chose dans une boucle `while` pour que la condition puisse devenir False. La boucle tourne alors indéfiniment. Demandez-vous toujours : « qu'est-ce qui l'arrête ? »\n\n## break et continue\n\nDeux mots-clés vous donnent un contrôle plus fin :\n\n- `break` arrête immédiatement la boucle.\n- `continue` saute le reste du tour en cours et passe au suivant.\n\nImaginez que vous parcourez une liste de dépenses. Nous ignorons les remboursements (nombres négatifs) et nous nous arrêtons quand nous trouvons une dépense énorme qu'un responsable doit examiner :\n\n```python\nexpenses = [20, -5, 15, 500, 10]\nchecked = 0\n\nfor amount in expenses:\n    if amount < 0:\n        continue\n    if amount > 100:\n        print(\"Needs review:\", amount)\n        break\n    checked += amount\n\nprint(\"Checked total:\", checked)\n```\n\n```text\nNeeds review: 500\nChecked total: 35\n```\n\nLe `-5` a été ignoré par `continue`. Quand `500` est apparu, `break` a terminé la boucle, donc le dernier `10` n'a jamais été examiné.\n\n## Parcourir du texte\n\nLes chaînes de caractères sont des séquences de caractères, vous pouvez donc aussi les parcourir avec une boucle :\n\n```python\nvowels = 0\nfor letter in \"banana split\":\n    if letter in \"aeiou\":\n        vowels += 1\nprint(vowels)\n```\n\n```text\n4\n```\n\n## En bref\n\n- `for` parcourt des éléments ; `range()` fabrique des séquences de comptage.\n- `while` se répète tant qu'une condition est True : assurez-vous qu'elle puisse se terminer.\n- Utilisez une variable accumulateur (initialisée à 0) pour construire des totaux.\n- `break` quitte la boucle ; `continue` passe à l'élément suivant.\n"
 },
 "lesson:pyb-lists-tuples": {
  "title": "Listes et tuples",
  "summary": "Stockez des groupes ordonnés d'éléments, comme une liste de courses, puis ajoutez, supprimez, triez et parcourez-les.",
  "body": "## Pourquoi des collections ?\n\nImaginez garder chaque article de courses dans sa propre variable : `item1`, `item2`, `item3`. Ce serait pénible, et impossible si la liste s'allongeait. Une **collection** contient de nombreuses valeurs sous un seul nom. La plus courante est la **liste**.\n\n## Les listes\n\nUne liste est un groupe ordonné de valeurs entre crochets, séparées par des virgules.\n\n```python\nshopping = [\"milk\", \"eggs\", \"bread\"]\nprint(shopping)\nprint(len(shopping))\nprint(shopping[0])\nprint(shopping[-1])\n```\n\n```text\n['milk', 'eggs', 'bread']\n3\nmilk\nbread\n```\n\nChaque élément a une position appelée **indice**, qui commence à 0. Un indice négatif compte depuis la fin, donc `-1` désigne le dernier élément. Demander un indice qui n'existe pas provoque une `IndexError`.\n\n### Modifier une liste\n\nLes listes sont **modifiables** (mutables) : vous pouvez les changer après les avoir créées.\n\n```python\nshopping = [\"milk\", \"eggs\", \"bread\"]\n\nshopping.append(\"apples\")\nshopping.insert(0, \"coffee\")\nshopping.remove(\"eggs\")\nshopping[1] = \"oat milk\"\n\nprint(shopping)\n```\n\n```text\n['coffee', 'oat milk', 'bread', 'apples']\n```\n\nCe qui s'est passé, étape par étape :\n\n- `append` ajoute à la fin.\n- `insert(0, ...)` place un élément à la position 0.\n- `remove` supprime le premier élément correspondant.\n- Affecter une valeur à un indice remplace cet élément.\n\nD'autres outils utiles :\n\n```python\nprices = [4.5, 2.0, 9.25, 3.0]\n\nprint(sum(prices))\nprint(max(prices))\nprint(min(prices))\nprint(sorted(prices))\nprint(9.25 in prices)\nlast = prices.pop()\nprint(last, prices)\n```\n\n```text\n18.75\n9.25\n2.0\n[2.0, 3.0, 4.5, 9.25]\nTrue\n3.0 [4.5, 2.0, 9.25]\n```\n\n`pop()` supprime et renvoie le dernier élément. `sorted()` donne une nouvelle liste triée en laissant l'originale intacte, tandis que `prices.sort()` trie la liste elle-même.\n\n> Erreur : Écrire `shopping = shopping.append(\"tea\")`. Les méthodes comme `append` modifient la liste et renvoient `None` : vous perdriez donc votre liste.\n\n### Les tranches\n\nUne tranche (slice) extrait une partie d'une liste : `items[1:3]` signifie de l'indice 1 jusqu'à l'indice 3 exclu.\n\n```python\nweekdays = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\"]\nprint(weekdays[1:3])\nprint(weekdays[:2])\nprint(weekdays[-2:])\n```\n\n```text\n['Tue', 'Wed']\n['Mon', 'Tue']\n['Thu', 'Fri']\n```\n\n## Parcourir une liste\n\n```python\nexpenses = [12.5, 40.0, 7.25]\nfor amount in expenses:\n    print(f\"Paid ${amount:.2f}\")\n```\n\n```text\nPaid $12.50\nPaid $40.00\nPaid $7.25\n```\n\nQuand vous avez aussi besoin de la position, utilisez `enumerate` :\n\n```python\ntasks = [\"email Sam\", \"book flights\"]\nfor number, task in enumerate(tasks, start=1):\n    print(f\"{number}. {task}\")\n```\n\n```text\n1. email Sam\n2. book flights\n```\n\n## Les tuples\n\nUn **tuple** ressemble à une liste mais utilise des parenthèses, et il ne peut plus être modifié après sa création. Utilisez-en un pour un groupe fixe, comme un lieu ou une date.\n\n```python\noffice = (51.5, -0.12)\nlatitude, longitude = office\nprint(latitude)\n```\n\n```text\n51.5\n```\n\nSéparer un tuple en variables distinctes, comme sur la deuxième ligne, s'appelle le **dépaquetage**. Essayer `office[0] = 10` provoquerait une erreur, et c'est justement le but : cela protège des données qui doivent rester fixes.\n\n> Astuce : Choisissez une liste quand le groupe peut grandir ou rétrécir, et un tuple quand les valeurs vont ensemble et ne doivent pas changer.\n\n## En bref\n\n- Les listes sont ordonnées, indexées à partir de 0 et modifiables.\n- Méthodes utiles : `append`, `insert`, `remove`, `pop`, `sort` ; fonctions pratiques : `len`, `sum`, `min`, `max`, `sorted`.\n- Les tranches extraient des plages, et `enumerate` fournit des numéros pendant la boucle.\n- Les tuples sont comme des listes qui ne peuvent pas être modifiées.\n"
 },
 "lesson:pyb-dicts-sets": {
  "title": "Dictionnaires et ensembles",
  "summary": "Retrouvez des valeurs par leur nom avec les dictionnaires, comme dans un carnet de contacts, et supprimez les doublons avec les ensembles.",
  "body": "## Les dictionnaires : chercher par nom\n\nUne liste retrouve les choses par leur position. Mais dans un carnet de contacts, vous ne voulez pas « l'élément à l'indice 7 ». Vous voulez « le numéro de téléphone de Maya ». Un **dictionnaire** stocke des paires **clé : valeur**, ce qui permet de retrouver une valeur grâce à sa clé.\n\n```python\ncontacts = {\n    \"Maya\": \"555-0101\",\n    \"Ben\": \"555-0188\",\n}\n\nprint(contacts[\"Maya\"])\n```\n\n```text\n555-0101\n```\n\nLes clés sont généralement des chaînes ou des nombres, et chaque clé n'apparaît qu'une seule fois.\n\n### Ajouter, modifier et supprimer\n\n```python\ncontacts[\"Zoe\"] = \"555-0123\"\ncontacts[\"Ben\"] = \"555-0999\"\ndel contacts[\"Maya\"]\nprint(contacts)\nprint(len(contacts))\n```\n\n```text\n{'Ben': '555-0999', 'Zoe': '555-0123'}\n2\n```\n\nAffecter une valeur à une nouvelle clé ajoute une paire ; l'affecter à une clé existante remplace sa valeur.\n\n### Recherches sûres\n\nDemander une clé qui n'existe pas déclenche une `KeyError`. Voici deux approches plus sûres :\n\n```python\nprint(\"Ben\" in contacts)\nprint(contacts.get(\"Nina\"))\nprint(contacts.get(\"Nina\", \"not found\"))\n```\n\n```text\nTrue\nNone\nnot found\n```\n\n`get` renvoie `None`, ou une valeur par défaut de votre choix, au lieu de planter.\n\n### Parcourir un dictionnaire\n\n```python\nstock = {\"apples\": 12, \"pears\": 0, \"plums\": 30}\n\nfor name in stock:\n    print(name)\n\nfor name, count in stock.items():\n    print(f\"{name}: {count}\")\n\nprint(list(stock.keys()))\nprint(sum(stock.values()))\n```\n\n```text\napples\npears\nplums\napples: 12\npears: 0\nplums: 30\n['apples', 'pears', 'plums']\n42\n```\n\nUne boucle directe donne les clés. `.items()` donne la clé et la valeur ensemble, et `.values()` ne donne que les valeurs.\n\n> Astuce : Un dictionnaire est idéal pour la fiche d'une chose, comme `{\"name\": \"Ana\", \"age\": 31, \"city\": \"Lisbon\"}`. Une liste de tels dictionnaires peut représenter un tableau entier, par exemple de nombreuses dépenses.\n\nVoici un schéma de comptage que vous utiliserez souvent, pour compter combien de fois chaque catégorie apparaît :\n\n```python\npurchases = [\"food\", \"travel\", \"food\", \"fun\", \"food\"]\ncounts = {}\nfor category in purchases:\n    counts[category] = counts.get(category, 0) + 1\nprint(counts)\n```\n\n```text\n{'food': 3, 'travel': 1, 'fun': 1}\n```\n\n## Les ensembles : uniquement des éléments uniques\n\nUn **ensemble** est une collection sans doublons et sans ordre particulier. Créez-en un avec des accolades ou avec la fonction `set()`.\n\n```python\nemails = [\"a@x.com\", \"b@x.com\", \"a@x.com\", \"c@x.com\", \"b@x.com\"]\nunique = set(emails)\nprint(len(unique))\nprint(\"a@x.com\" in unique)\n```\n\n```text\n3\nTrue\n```\n\nLes ensembles sont parfaits pour supprimer les doublons et pour de rapides vérifications du type « est-ce dedans ? ». Ils peuvent aussi comparer des groupes :\n\n```python\nmonday = {\"Ana\", \"Ben\", \"Cy\"}\ntuesday = {\"Ben\", \"Cy\", \"Dee\"}\nprint(monday & tuesday)\nprint(len(monday | tuesday))\n```\n\n```text\n{'Ben', 'Cy'}\n4\n```\n\n`&` trouve les éléments présents dans les deux groupes, et `|` les combine. L'ordre d'un ensemble peut différer à l'affichage, ne vous y fiez donc jamais.\n\n> Erreur : Écrire `{}` pour créer un ensemble vide. Cela crée un dictionnaire vide. Utilisez plutôt `set()`.\n\n## En bref\n\n- Les dictionnaires stockent des paires clé-valeur ; utilisez `[]`, `get`, `in` et `.items()`.\n- Les ensembles contiennent des valeurs uniques et sont excellents pour supprimer les doublons.\n- Utilisez une liste pour des éléments ordonnés, un dictionnaire pour des données étiquetées et un ensemble pour l'unicité.\n"
 },
 "lesson:pyb-comprehensions": {
  "title": "Listes en compréhension et combinaison de collections",
  "summary": "Construisez de nouvelles listes en une seule ligne lisible, et mélangez listes et dictionnaires pour modéliser des données réelles comme un journal de dépenses.",
  "body": "## Un raccourci pour construire des listes\n\nSupposons que vous ayez des prix hors taxe et que vous vouliez une nouvelle liste avec 20 pour cent en plus. Avec une boucle, cela prend plusieurs lignes :\n\n```python\nprices = [10, 25, 40]\nwith_tax = []\nfor p in prices:\n    with_tax.append(p * 1.2)\nprint(with_tax)\n```\n\n```text\n[12.0, 30.0, 48.0]\n```\n\nUne **liste en compréhension** fait la même chose en une ligne :\n\n```python\nprices = [10, 25, 40]\nwith_tax = [p * 1.2 for p in prices]\nprint(with_tax)\n```\n\n```text\n[12.0, 30.0, 48.0]\n```\n\nLisez-la de gauche à droite : « donne-moi `p * 1.2` pour chaque `p` dans `prices` ». Le schéma est `[expression for item in collection]`.\n\n## Filtrer avec if\n\nAjoutez un `if` à la fin pour ne garder que certains éléments :\n\n```python\ntemperatures = [18, 25, 31, 12, 29]\nhot_days = [t for t in temperatures if t > 24]\nprint(hot_days)\n```\n\n```text\n[25, 31, 29]\n```\n\nVous pouvez transformer et filtrer en même temps :\n\n```python\nnames = [\"  ana \", \"BEN\", \"\", \"cy  \"]\nclean = [n.strip().title() for n in names if n.strip()]\nprint(clean)\n```\n\n```text\n['Ana', 'Ben', 'Cy']\n```\n\nUne chaîne vide compte comme False dans un `if`, donc le nom vide a été écarté.\n\n> Astuce : Si une liste en compréhension devient difficile à lire, utilisez une boucle normale. Un code clair vaut mieux qu'un code astucieux.\n\n## Des listes de dictionnaires : une minuscule base de données\n\nLes données réelles ont souvent plusieurs détails par élément. Un suivi de dépenses peut garder un dictionnaire par dépense, à l'intérieur d'une liste :\n\n```python\nexpenses = [\n    {\"item\": \"Coffee\", \"amount\": 3.5, \"category\": \"food\"},\n    {\"item\": \"Bus pass\", \"amount\": 40.0, \"category\": \"travel\"},\n    {\"item\": \"Lunch\", \"amount\": 11.0, \"category\": \"food\"},\n]\n\nfor e in expenses:\n    print(f\"{e['item']}: ${e['amount']:.2f}\")\n```\n\n```text\nCoffee: $3.50\nBus pass: $40.00\nLunch: $11.00\n```\n\nRemarquez les guillemets simples dans la f-string : les guillemets extérieurs sont doubles, les intérieurs doivent donc être différents.\n\nNous pouvons maintenant répondre à des questions sur les données. Combien a-t-on dépensé en nourriture ?\n\n```python\nfood_total = sum(e[\"amount\"] for e in expenses if e[\"category\"] == \"food\")\nprint(food_total)\n```\n\n```text\n14.5\n```\n\nEt quelles catégories avons-nous ?\n\n```python\ncategories = {e[\"category\"] for e in expenses}\nprint(sorted(categories))\n```\n\n```text\n['food', 'travel']\n```\n\nLa première ligne utilisait une forme courte qui additionne les valeurs directement depuis une expression semblable à une boucle, et la seconde utilisait des accolades pour construire un ensemble. Les deux suivent le même schéma « for ... in ... ».\n\n### Trier selon une valeur\n\nPour trier des dictionnaires, indiquez à Python quelle partie utiliser avec `key`. Une minuscule fonction appelée **lambda** peut l'extraire :\n\n```python\nbiggest_first = sorted(expenses, key=lambda e: e[\"amount\"], reverse=True)\nprint(biggest_first[0][\"item\"])\n```\n\n```text\nBus pass\n```\n\nVous pouvez lire `lambda e: e[\"amount\"]` comme « étant donné e, renvoie son montant ».\n\n> Erreur : Confondre `e[\"amount\"]` (recherche dans un dictionnaire avec des crochets) et `e.amount`. Les dictionnaires n'utilisent pas la notation pointée pour leurs clés.\n\n## En bref\n\n- Une liste en compréhension construit une liste en une ligne : `[expression for item in items if condition]`.\n- Les listes de dictionnaires modélisent des tableaux d'enregistrements.\n- `sum`, `sorted(key=...)` et les ensembles vous aident à répondre à des questions sur vos données.\n"
 },
 "lesson:pyb-functions": {
  "title": "Écrire vos propres fonctions",
  "summary": "Regroupez du code dans des fonctions nommées et réutilisables, avec des paramètres, des valeurs de retour, des arguments par défaut et la portée.",
  "body": "## Pourquoi des fonctions ?\n\nSupposons que vous calculiez un pourboire à cinq endroits de votre programme. Si la règle change, vous devrez corriger les cinq. Une **fonction** est un bloc de code nommé que vous écrivez une fois et utilisez chaque fois que vous en avez besoin. Vous avez déjà utilisé des fonctions intégrées comme `print()` et `len()`. Vous allez maintenant écrire les vôtres.\n\n## Définir et appeler\n\nUtilisez le mot-clé `def`, un nom, des parenthèses, deux-points, et un corps indenté.\n\n```python\ndef greet():\n    print(\"Welcome to the Book Club!\")\n\ngreet()\ngreet()\n```\n\n```text\nWelcome to the Book Club!\nWelcome to the Book Club!\n```\n\nDéfinir une fonction ne l'exécute pas. Le code à l'intérieur ne s'exécute que lorsque vous l'**appelez** en écrivant son nom suivi de parenthèses.\n\n## Les paramètres\n\nLes paramètres permettent à une fonction de travailler avec différentes entrées. Ce sont des noms listés entre les parenthèses. Les valeurs que vous transmettez lors de l'appel s'appellent des **arguments**.\n\n```python\ndef greet(name):\n    print(f\"Welcome, {name}!\")\n\ngreet(\"Ana\")\ngreet(\"Ben\")\n```\n\n```text\nWelcome, Ana!\nWelcome, Ben!\n```\n\n## Renvoyer des valeurs\n\nAfficher montre quelque chose à une personne. **Renvoyer** remet une valeur au code qui a appelé la fonction, qui peut alors la stocker ou l'utiliser dans d'autres calculs.\n\n```python\ndef calculate_tip(bill, percent):\n    return bill * percent / 100\n\ntip = calculate_tip(60, 20)\nprint(tip)\nprint(calculate_tip(45, 10) + 1)\n```\n\n```text\n12.0\n5.5\n```\n\nQuand Python atteint `return`, la fonction se termine immédiatement. Une fonction sans `return` renvoie `None`.\n\n> Erreur : Utiliser `print` dans une fonction alors qu'il fallait `return`. Une valeur affichée ne peut pas être enregistrée dans une variable, alors qu'une valeur renvoyée le peut.\n\n## Les arguments par défaut\n\nVous pouvez donner à un paramètre une valeur par défaut, utilisée quand l'appelant l'omet :\n\n```python\ndef total_with_tax(price, tax_rate=0.2):\n    return round(price * (1 + tax_rate), 2)\n\nprint(total_with_tax(50))\nprint(total_with_tax(50, 0.1))\nprint(total_with_tax(price=50, tax_rate=0.05))\n```\n\n```text\n60.0\n55.0\n52.5\n```\n\nLe dernier appel utilise des **arguments nommés**, qui nomment chaque valeur. Cela rend les appels plus lisibles, et l'ordre n'a plus d'importance. Les paramètres avec valeur par défaut doivent venir après ceux qui n'en ont pas.\n\n## La portée : où vivent les variables\n\nUne variable créée à l'intérieur d'une fonction est **locale** : elle n'existe que pendant l'exécution de la fonction.\n\n```python\ndef make_label(name):\n    label = \"Customer: \" + name\n    return label\n\nprint(make_label(\"Ana\"))\n# print(label) would cause a NameError\n```\n\n```text\nCustomer: Ana\n```\n\nLes variables créées en dehors de toute fonction sont **globales**, et une fonction peut les lire. Il vaut néanmoins mieux transmettre les informations comme paramètres et récupérer les résultats avec `return`. Cela rend chaque fonction autonome et facile à tester.\n\n```python\nTAX_RATE = 0.2\n\ndef add_tax(price):\n    return price * (1 + TAX_RATE)\n\nprint(add_tax(10))\n```\n\n```text\n12.0\n```\n\nÉcrire le nom d'une constante en majuscules est une habitude qui indique aux lecteurs « cette valeur ne change pas ».\n\n## Un exemple concret : la moyenne des notes\n\n```python\ndef average(scores):\n    if len(scores) == 0:\n        return 0\n    return sum(scores) / len(scores)\n\nprint(average([80, 90, 70]))\nprint(average([]))\n```\n\n```text\n80.0\n0\n```\n\nIci, la fonction gère sans risque une liste vide au lieu de planter avec une division par zéro.\n\n> Astuce : Donnez aux fonctions des noms ressemblant à des verbes, comme `calculate_tip` ou `format_receipt`, et gardez chacune concentrée sur une seule tâche.\n\n## En bref\n\n- `def name(parameters):` définit une fonction ; l'appeler exécute son corps.\n- `return` renvoie une valeur ; sans return, le résultat est `None`.\n- Les arguments par défaut rendent les paramètres facultatifs.\n- Les variables créées dans une fonction lui sont locales.\n"
 },
 "lesson:pyb-modules-text": {
  "title": "Modules de la bibliothèque standard et données textuelles simples",
  "summary": "Importez math, random et datetime, et transformez des lignes de texte en données exploitables avec split et strip.",
  "body": "## Piles incluses\n\nPython est livré avec une vaste collection de code prêt à l'emploi appelée la **bibliothèque standard**. Le code est regroupé en **modules**, et vous en faites entrer un dans votre programme avec `import`.\n\n## math\n\n```python\nimport math\n\nprint(math.sqrt(49))\nprint(math.ceil(4.2))\nprint(math.floor(4.8))\nprint(round(math.pi, 3))\n```\n\n```text\n7.0\n5\n4\n3.142\n```\n\n`ceil` arrondit vers le haut et `floor` vers le bas. Le plafond est pratique pour des questions comme « de combien de boîtes ai-je besoin pour 17 articles si chacune en contient 6 ? » : `math.ceil(17 / 6)` vaut 3.\n\n## random\n\nLe module `random` fait des choix imprévisibles, utiles pour les jeux, les tirages au sort et le choix d'un endroit où déjeuner.\n\n```python\nimport random\n\nlunch = [\"pizza\", \"salad\", \"ramen\"]\nprint(random.choice(lunch))\nprint(random.randint(1, 6))\n```\n\nLa sortie change à chaque exécution. Par exemple :\n\n```text\nramen\n4\n```\n\n`randint(1, 6)` inclut les deux bornes, comme un dé. Comme les résultats varient, nous ne pouvons pas prédire la sortie exacte.\n\n## datetime\n\nLe module `datetime` permet de travailler avec des dates.\n\n```python\nfrom datetime import date\n\ndue = date(2025, 3, 15)\ntoday = date(2025, 3, 1)\nprint(due - today)\nprint((due - today).days)\nprint(due.strftime(\"%d %B %Y\"))\nprint(due.year)\n```\n\n```text\n14 days, 0:00:00\n14\n15 March 2025\n2025\n```\n\nSoustraire deux dates donne l'écart, et `.days` en extrait le nombre. `strftime` met une date en forme de texte ; `%d` est le jour, `%B` le nom du mois et `%Y` l'année. La forme `from module import name` n'importe qu'un seul élément.\n\n> Astuce : `date.today()` donne la date du jour, ce qui est parfait pour dater un rapport.\n\n## Lire de simples données textuelles\n\nBeaucoup de données réelles ne sont que du texte : une ligne par enregistrement, avec des valeurs séparées par des virgules. Deux méthodes de chaîne font l'essentiel du travail :\n\n- `split(\",\")` découpe une chaîne en liste à chaque virgule.\n- `strip()` supprime les espaces et les caractères de retour à la ligne parasites aux extrémités.\n\n```python\nline = \"  Coffee , 3.50 , food \\n\"\nparts = line.strip().split(\",\")\nprint(parts)\ncleaned = [p.strip() for p in parts]\nprint(cleaned)\n```\n\n```text\n['Coffee ', ' 3.50 ', ' food']\n['Coffee', '3.50', 'food']\n```\n\nNotez qu'après le découpage, chaque morceau peut encore contenir des espaces, nous les supprimons donc avec strip. Les valeurs sont toujours du texte, convertissez donc les nombres avec `float()`.\n\nTraitons maintenant tout un bloc de données. Nous ne pouvons pas ouvrir de fichiers dans le navigateur, mais une chaîne sur plusieurs lignes se comporte de la même façon, et `splitlines()` donne une entrée par ligne :\n\n```python\ndata = \"\"\"Coffee,3.50,food\nBus pass,40,travel\nLunch,11.25,food\"\"\"\n\ntotal = 0\nfor line in data.splitlines():\n    name, amount, category = line.split(\",\")\n    total += float(amount)\n    print(f\"{name:10} {float(amount):>7.2f}\")\n\nprint(f\"Total: {total:.2f}\")\n```\n\n```text\nCoffee        3.50\nBus pass     40.00\nLunch        11.25\nTotal: 54.75\n```\n\nLes trois variables à gauche de `line.split(\",\")` dépaquettent les trois morceaux d'un coup. Dans `{name:10}`, le nombre réserve dix caractères de largeur, et `>7.2f` aligne le nombre à droite sur sept caractères.\n\n> Erreur : Oublier de convertir le texte en nombre. `\"3.50\" + \"40\"` joint les textes en `\"3.5040\"` au lieu d'additionner.\n\n## En bref\n\n- `import math`, `random` et `datetime` vous donnent des outils sans avoir à les écrire vous-même.\n- `split()` découpe le texte en morceaux ; `strip()` nettoie les bords ; `float()` et `int()` convertissent.\n- Un texte sur plusieurs lignes peut être traité avec `splitlines()` et une boucle.\n"
 },
 "lesson:pyb-capstone-expense-report": {
  "title": "Tout assembler : un rapport de dépenses",
  "summary": "Combinez variables, boucles, dictionnaires et fonctions pour transformer du texte brut en un récapitulatif de dépenses soigné.",
  "body": "## L'objectif\n\nIl est temps d'utiliser tout ce que vous avez appris dans ce cours au sein d'un petit programme. Imaginez que vous ayez un mois de dépenses enregistré sous forme de texte, un achat par ligne, et que vous vouliez un récapitulatif : combien a été dépensé dans chaque catégorie, quelle catégorie coûte le plus, et si vous êtes resté dans votre budget.\n\nLes vrais programmes se construisent par petites étapes. Nous allons construire celui-ci en quatre.\n\n## Étape 1 : décrire les données\n\n```python\nraw = \"\"\"Coffee,3.50,food\nBus pass,40.00,travel\nLunch,11.25,food\nCinema,12.00,fun\nGroceries,48.75,food\"\"\"\n```\n\nChaque ligne contient un nom, un montant et une catégorie.\n\n## Étape 2 : une fonction pour analyser le texte\n\nNous voulons une liste de dictionnaires. Une fonction garde cela propre, et nous pouvons la réutiliser pour n'importe quel texte au même format.\n\n```python\ndef parse_expenses(text):\n    expenses = []\n    for line in text.strip().splitlines():\n        name, amount, category = [p.strip() for p in line.split(\",\")]\n        expenses.append({\"name\": name, \"amount\": float(amount), \"category\": category})\n    return expenses\n```\n\nLa fonction prend du texte en entrée et renvoie une liste. Rien n'est affiché, ce qui la rend flexible.\n\n## Étape 3 : une fonction pour résumer\n\n```python\ndef totals_by_category(expenses):\n    totals = {}\n    for e in expenses:\n        cat = e[\"category\"]\n        totals[cat] = totals.get(cat, 0) + e[\"amount\"]\n    return totals\n```\n\nElle utilise le schéma de comptage de la leçon sur les dictionnaires, mais additionne des montants au lieu d'ajouter des uns.\n\n## Étape 4 : tout assembler\n\n```python\nexpenses = parse_expenses(raw)\ntotals = totals_by_category(expenses)\nbudget = 120\n\nfor category, amount in sorted(totals.items()):\n    print(f\"{category:8} ${amount:7.2f}\")\n\ngrand_total = sum(totals.values())\ntop = max(totals, key=totals.get)\n\nprint(f\"Total: ${grand_total:.2f}\")\nprint(f\"Biggest category: {top}\")\n\nif grand_total > budget:\n    print(\"Over budget!\")\nelse:\n    print(f\"Within budget, ${budget - grand_total:.2f} left\")\n```\n\n```text\nfood     $  63.50\nfun      $  12.00\ntravel   $  40.00\nTotal: $115.50\nBiggest category: food\nWithin budget, $4.50 left\n```\n\nComptez les idées utilisées : chaînes de caractères et f-strings, `split` et `strip`, une boucle, une liste de dictionnaires, des méthodes de dictionnaire, une fonction avec valeur de retour, `sorted`, `max`, et un `if`/`else`. C'est l'essentiel du cours dans un seul script bien rangé.\n\n> Astuce : `max(totals, key=totals.get)` examine chaque clé, demande au dictionnaire sa valeur, et renvoie la clé qui a la plus grande valeur.\n\n## Comment aller plus loin\n\nLes bons programmeurs améliorent sans cesse de petits outils. Voici des idées à essayer par vous-même :\n\n- Ajouter une date à chaque ligne et utiliser `datetime` pour ne totaliser qu'un seul mois.\n- Utiliser `random` pour proposer une idée de « petit plaisir » quand vous êtes sous le budget.\n- Afficher un pourcentage pour chaque catégorie.\n- Vérifier les mauvaises données, comme une ligne sans montant, et l'ignorer avec un message sympathique.\n\n> Important : Quand quelque chose ne fonctionne pas, réduisez le problème. Testez chaque fonction seule avec une toute petite entrée avant de les connecter. Afficher des valeurs intermédiaires est une façon tout à fait respectable de déboguer.\n\n## Et ensuite ?\n\nVous savez maintenant lire et écrire du Python de base, qui est le fondement de tout le reste : sites web, analyse de données, automatisation et bien plus. Continuez à créer de petits outils qui résolvent des problèmes de votre propre vie. Un script qui vous fait gagner dix minutes par semaine est un excellent premier projet, et chacun que vous terminez facilite le suivant.\n\n## En bref\n\n- Construisez les programmes par petites étapes, en commençant par les données.\n- Les fonctions qui prennent une entrée et renvoient des résultats sont faciles à réutiliser et à tester.\n- Listes, dictionnaires, boucles et conditions se combinent naturellement pour répondre à de vraies questions.\n"
 },
 "exercise:pyb-tip-calculator": {
  "title": "Calculateur de pourboire",
  "instructions": "Vous êtes au restaurant et voulez calculer le pourboire et le total final.\n\n- Créez une variable `bill` égale à `80`.\n- Créez une variable `tip_percent` égale à `15`.\n- Créez `tip` en calculant le montant du pourboire (l'addition multipliée par le pourcentage, divisée par 100).\n- Créez `total` comme l'addition plus le pourboire.\n- Affichez une ligne qui inclut le total, par exemple `Total: 92.0`.\n",
  "hints": [
   "Pourcentage signifie « sur 100 » : multipliez donc l'addition par tip_percent et divisez par 100.",
   "total = bill + tip",
   "print(f\"Total: {total}\") place la valeur à l'intérieur du message."
  ]
 },
 "exercise:pyb-receipt-printer": {
  "title": "Mini-projet : afficher un ticket de caisse",
  "instructions": "Construisez un petit ticket de caisse pour une papeterie.\n\nUtilisez ces variables : `item` vaut `\"Notebook\"`, `price` vaut `3.5` et `quantity` vaut `4`.\n\n- Créez `total` comme `price * quantity`.\n- Affichez une ligne montrant la quantité, le nom de l'article et le total avec 2 décimales, par exemple `4 x Notebook = $14.00`.\n- Affichez une deuxième ligne où la boutique remercie le client, par exemple `Thank you for shopping with us!`. Tout message sympathique convient, du moment que c'est une deuxième ligne affichée.\n",
  "hints": [
   "Utilisez une f-string et placez :.2f après total à l'intérieur des accolades.",
   "Vous pouvez écrire le signe dollar juste avant l'accolade : ${total:.2f}",
   "Appelez print() deux fois pour obtenir deux lignes."
  ]
 },
 "exercise:pyb-grade-letter": {
  "title": "Convertir une note en lettre",
  "instructions": "Un enseignant veut transformer une note chiffrée en lettre.\n\nLa variable `score` est déjà définie. Utilisez une chaîne `if` / `elif` / `else` pour créer une variable `grade` :\n\n- 90 ou plus : `\"A\"`\n- de 80 à 89 : `\"B\"`\n- de 70 à 79 : `\"C\"`\n- tout ce qui est inférieur : `\"F\"`\n\nAffichez ensuite une ligne qui inclut la lettre, par exemple `Grade: C`.\n",
  "hints": [
   "Commencez par la note la plus haute : if score >= 90.",
   "Utilisez elif score >= 80, puis elif score >= 70, et terminez par else.",
   "print(f\"Grade: {grade}\")"
  ]
 },
 "exercise:pyb-savings-planner": {
  "title": "Mini-projet : suivi du budget de courses hebdomadaire",
  "instructions": "Vous avez un budget hebdomadaire et une liste d'achats.\n\n- Créez `total_spent` en parcourant la liste `purchases` avec une boucle et en ajoutant chaque montant (partez de 0).\n- Créez `over_budget` valant `True` si `total_spent` est supérieur à `budget`, sinon `False`.\n- Affichez le total dans le style `Spent: 87.5`, puis affichez soit `Over budget!`, soit `Within budget.`\n",
  "hints": [
   "Écrivez total_spent = 0 avant la boucle, puis ajoutez chaque montant à l'intérieur.",
   "over_budget = total_spent > budget donne directement True ou False.",
   "Utilisez if over_budget: ... else: ... pour choisir le message à afficher."
  ]
 },
 "exercise:pyb-shopping-list": {
  "title": "Gérer une liste de courses",
  "instructions": "Une liste de courses est stockée dans la liste `shopping`. Mettez-la à jour étape par étape :\n\n- Ajoutez `\"apples\"` à la fin de la liste.\n- Retirez `\"eggs\"` de la liste.\n- Créez une variable `count` contenant le nombre d'éléments maintenant présents dans la liste.\n- Parcourez la liste avec une boucle et affichez chaque élément sur sa propre ligne.\n",
  "hints": [
   "Utilisez shopping.append(...) et shopping.remove(...).",
   "len(shopping) compte les éléments.",
   "for item in shopping: suivi d'un print(item) indenté."
  ]
 },
 "exercise:pyb-contact-book": {
  "title": "Mini-projet : carnet de contacts",
  "instructions": "Construisez un petit carnet de contacts avec un dictionnaire.\n\n- Le dictionnaire `contacts` contient déjà deux personnes. Ajoutez `\"Zoe\"` avec le numéro `\"555-0123\"`.\n- Changez le numéro de Ben en `\"555-0999\"`.\n- Créez `maya_phone` avec une recherche de style `contacts.get(\"Maya\", \"unknown\")` afin qu'elle contienne le numéro de Maya.\n- Parcourez `contacts.items()` avec une boucle et affichez chaque personne sous la forme `Ben: 555-0999` (le nom, deux-points et une espace, puis le numéro).\n",
  "hints": [
   "Affectez avec contacts[\"Zoe\"] = \"555-0123\". Affecter à une clé existante remplace sa valeur.",
   "for name, phone in contacts.items(): donne les deux parties.",
   "print(f\"{name}: {phone}\")"
  ]
 },
 "exercise:pyb-tip-function": {
  "title": "Écrire une fonction de pourboire",
  "instructions": "Transformez le calcul du pourboire en fonction réutilisable.\n\n- Définissez `calculate_tip(bill, percent=15)` qui **renvoie** le montant du pourboire (`bill * percent / 100`). Le pourcentage doit valoir 15 par défaut.\n- Définissez `total_with_tip(bill, percent=15)` qui renvoie l'addition plus le pourboire. Réutilisez `calculate_tip` à l'intérieur.\n- Créez `result` en appelant `total_with_tip(80)` et affichez-le.\n",
  "hints": [
   "def calculate_tip(bill, percent=15): puis return bill * percent / 100.",
   "Dans total_with_tip, appelez calculate_tip(bill, percent) et ajoutez l'addition.",
   "N'oubliez pas d'utiliser return, et non print, à l'intérieur des fonctions."
  ]
 },
 "exercise:pyb-expense-parser": {
  "title": "Mini-projet : résumer des dépenses à partir de texte",
  "instructions": "Vous recevez des dépenses sous forme de lignes de texte au format `name,amount,category`.\n\nÉcrivez une fonction `total_by_category(text)` qui renvoie un dictionnaire associant chaque catégorie au montant total (en floats). Supprimez les espaces autour des morceaux et ignorez les lignes vides.\n\nAppelez-la ensuite sur la chaîne `data` fournie, stockez la réponse dans `totals`, et affichez une ligne par catégorie, comme `food: 14.75`.\n",
  "hints": [
   "Dans la boucle : if not line.strip(): continue ignore les lignes vides.",
   "name, amount, category = [p.strip() for p in line.split(',')]",
   "Utilisez totals.get(category, 0) + float(amount) pour cumuler."
  ]
 },
 "question:pyb-q-what-is-script": {
  "prompt": "Qu'est-ce qu'un script Python ?",
  "explanation": "Un script est un fichier d'instructions Python qui s'exécutent dans l'ordre, une ligne à la fois.",
  "options": [
   "Un fichier texte d'instructions que Python exécute de haut en bas",
   "Un type particulier de message d'erreur",
   "Un programme qui ne fonctionne que sur les sites web",
   "Un type de nombre"
  ]
 },
 "question:pyb-q-variable-name": {
  "prompt": "Lequel de ces noms est un nom de variable valide ?",
  "explanation": "Les noms ne peuvent contenir ni espaces ni tirets, ni commencer par un chiffre. Les tirets bas sont autorisés.",
  "options": [
   "monthly rent",
   "2nd_price",
   "monthly_rent",
   "monthly-rent"
  ]
 },
 "question:pyb-q-type-of-price": {
  "prompt": "Quel type convient le mieux pour un prix comme 4.99 ?",
  "explanation": "Un float contient des nombres à virgule.",
  "options": [
   "int",
   "float",
   "bool",
   "str"
  ]
 },
 "question:pyb-q-fstring-format": {
  "prompt": "Que fait :.2f dans une f-string comme f\"{total:.2f}\" ?",
  "explanation": "Le format :.2f affiche un float avec exactement deux décimales, parfait pour l'argent.",
  "options": [
   "Arrondit le nombre à l'entier supérieur",
   "Multiplie le nombre par 2",
   "Affiche le nombre avec 2 chiffres après la virgule",
   "Transforme le nombre en texte de 2 caractères"
  ]
 },
 "question:pyb-q-quoted-number": {
  "prompt": "La valeur \"5\" (avec des guillemets) est une chaîne de caractères, pas un nombre.",
  "explanation": "Tout ce qui est entre guillemets est du texte, même si cela ressemble à un nombre.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyb-q-assign-equals": {
  "prompt": "En Python, le signe = seul vérifie si deux valeurs sont égales.",
  "explanation": "Un seul = affecte une valeur à une variable. Pour comparer des valeurs, on utilise == que vous découvrirez dans le prochain chapitre.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyb-q-out-math": {
  "prompt": "Qu'affiche ce code ?",
  "explanation": "La division avec / donne toujours un float : 7 / 2 vaut 3.5.",
  "options": [
   "3.5",
   "3",
   "4",
   "3.0"
  ]
 },
 "question:pyb-q-out-fstring": {
  "prompt": "Qu'affiche ce code ?",
  "explanation": "strip() supprime les espaces, title() met la première lettre en majuscule, et la f-string insère le résultat.",
  "options": [
   "Hi,  ana !",
   "Hi, {name}!",
   "Hi, Ana!",
   "Hi Ana"
  ]
 },
 "question:pyb-q-eq-operator": {
  "prompt": "Quel opérateur vérifie si deux valeurs sont égales ?",
  "explanation": "== compare deux valeurs. Un seul = affecte une valeur à une variable.",
  "options": [
   "=",
   "==",
   "=>",
   "!="
  ]
 },
 "question:pyb-q-indent-meaning": {
  "prompt": "En Python, qu'est-ce qui indique à l'interpréteur quelles lignes appartiennent à un bloc if ?",
  "explanation": "Python utilise l'indentation (généralement quatre espaces) pour regrouper les lignes en blocs.",
  "options": [
   "Les accolades",
   "Le mot begin",
   "L'indentation",
   "Les points-virgules"
  ]
 },
 "question:pyb-q-elif-purpose": {
  "prompt": "Pourquoi utiliser elif plutôt que plusieurs instructions if séparées ?",
  "explanation": "Dans une chaîne if/elif/else, Python s'arrête à la première condition qui est True.",
  "options": [
   "Cela rend le code plus rapide sur tous les ordinateurs",
   "Pour que seule la première option correspondante s'exécute",
   "Parce que if ne peut être utilisé qu'une seule fois dans un fichier",
   "Pour répéter le code plusieurs fois"
  ]
 },
 "question:pyb-q-range-values": {
  "prompt": "Quels nombres produit range(1, 4) ?",
  "explanation": "range commence au premier nombre et s'arrête avant le second : range(1, 4) donne donc 1, 2, 3.",
  "options": [
   "1, 2, 3, 4",
   "0, 1, 2, 3",
   "1, 2, 3",
   "2, 3, 4"
  ]
 },
 "question:pyb-q-while-forever": {
  "prompt": "Une boucle while dont la condition ne devient jamais False s'exécutera indéfiniment.",
  "explanation": "On appelle cela une boucle infinie. Assurez-vous que quelque chose dans la boucle puisse rendre la condition False.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyb-q-continue-stops": {
  "prompt": "Le mot-clé continue termine immédiatement toute la boucle.",
  "explanation": "continue passe au tour suivant de la boucle. C'est break qui termine la boucle.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyb-q-out-elif": {
  "prompt": "Qu'affiche ce code ?",
  "explanation": "25 est supérieur à 20, donc la première condition est True et son bloc s'exécute. Dans une chaîne elif, seule la première correspondance s'exécute.",
  "options": [
   "Standard",
   "Free",
   "Express",
   "Free\nStandard"
  ]
 },
 "question:pyb-q-out-loop": {
  "prompt": "Qu'affiche ce code ?",
  "explanation": "En ignorant 4 avec continue et en s'arrêtant à 5 avec break, il reste 1 + 2 + 3 = 6.",
  "options": [
   "6",
   "10",
   "5",
   "15"
  ]
 },
 "question:pyb-q-list-index": {
  "prompt": "Quel est l'indice du premier élément d'une liste Python ?",
  "explanation": "Python compte les positions à partir de 0.",
  "options": [
   "1",
   "0",
   "-1",
   "Cela dépend de la liste"
  ]
 },
 "question:pyb-q-dict-purpose": {
  "prompt": "Quand un dictionnaire est-il un meilleur choix qu'une liste ?",
  "explanation": "Les dictionnaires associent des clés à des valeurs, ce qui est idéal pour un carnet de contacts, par exemple.",
  "options": [
   "Quand vous voulez retrouver des valeurs grâce à un nom, comme le nom d'une personne",
   "Quand vous avez besoin des éléments automatiquement par ordre alphabétique",
   "Quand chaque élément doit être un nombre",
   "Quand vous n'avez jamais besoin de modifier les données"
  ]
 },
 "question:pyb-q-set-purpose": {
  "prompt": "Quelle collection supprime automatiquement les valeurs en double ?",
  "explanation": "Un ensemble ne stocke chaque valeur qu'une seule fois.",
  "options": [
   "liste",
   "tuple",
   "valeurs d'un dictionnaire",
   "ensemble"
  ]
 },
 "question:pyb-q-append-meaning": {
  "prompt": "Que fait shopping.append(\"tea\") ?",
  "explanation": "append ajoute un nouvel élément à la fin.",
  "options": [
   "Place tea au début de la liste",
   "Ajoute tea à la fin de la liste",
   "Retire tea de la liste",
   "Remplace toute la liste par tea"
  ]
 },
 "question:pyb-q-tuple-change": {
  "prompt": "Vous pouvez modifier un élément d'un tuple après sa création.",
  "explanation": "Les tuples sont immuables : leurs éléments ne peuvent pas être réaffectés.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyb-q-dict-unique-keys": {
  "prompt": "Un dictionnaire ne peut pas contenir deux fois la même clé.",
  "explanation": "Chaque clé est unique ; affecter une valeur à une clé existante remplace sa valeur.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyb-q-out-comp": {
  "prompt": "Qu'affiche ce code ?",
  "explanation": "Seuls les nombres supérieurs à 1 sont conservés (2 et 3), et chacun est doublé, ce qui donne 4 et 6.",
  "options": [
   "[2, 4, 6]",
   "[1, 2, 3]",
   "[4, 6]",
   "[2, 4]"
  ]
 },
 "question:pyb-q-out-dict": {
  "prompt": "Qu'affiche ce code ?",
  "explanation": "La boucle additionne les valeurs du dictionnaire 3 et 2, ce qui donne 5.",
  "options": [
   "5",
   "3",
   "2",
   "8"
  ]
 },
 "question:pyb-q-return-vs-print": {
  "prompt": "Quelle est la principale différence entre return et print dans une fonction ?",
  "explanation": "Une valeur renvoyée peut être stockée et réutilisée ; print se contente d'afficher du texte à l'écran.",
  "options": [
   "Il n'y a aucune différence",
   "return remet une valeur à l'appelant, print ne fait que l'afficher",
   "print arrête la fonction, return non",
   "return ne peut renvoyer que du texte"
  ]
 },
 "question:pyb-q-default-arg": {
  "prompt": "Qu'est-ce qu'un argument par défaut ?",
  "explanation": "def f(x, rate=0.2) signifie que rate vaut 0.2 sauf si l'appelant passe autre chose.",
  "options": [
   "Une valeur utilisée quand l'appelant n'en fournit pas",
   "Un argument qui doit toujours être un nombre",
   "Le premier argument de chaque fonction",
   "Une erreur que Python corrige automatiquement"
  ]
 },
 "question:pyb-q-split-purpose": {
  "prompt": "Que renvoie \"a,b,c\".split(\",\") ?",
  "explanation": "split découpe le texte à chaque virgule et renvoie une liste des morceaux.",
  "options": [
   "\"abc\"",
   "(\"a\", \"b\", \"c\")",
   "[\"a\", \"b\", \"c\"]",
   "\"a b c\""
  ]
 },
 "question:pyb-q-which-module": {
  "prompt": "Quel module de la bibliothèque standard utiliseriez-vous pour choisir un élément au hasard dans une liste ?",
  "explanation": "random.choice(items) choisit un élément au hasard.",
  "options": [
   "datetime",
   "math",
   "random",
   "string"
  ]
 },
 "question:pyb-q-local-scope": {
  "prompt": "Une variable créée dans une fonction peut être utilisée librement en dehors de cette fonction.",
  "explanation": "Les variables locales n'existent que pendant l'exécution de la fonction ; en dehors, vous obtiendriez une NameError.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyb-q-no-return": {
  "prompt": "Une fonction sans instruction return renvoie None.",
  "explanation": "Si aucune valeur n'est renvoyée explicitement, Python renvoie None.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyb-q-out-func": {
  "prompt": "Qu'affiche ce code ?",
  "explanation": "La valeur par défaut 5 est ajoutée à 20, ce qui donne 25.",
  "options": [
   "20",
   "25",
   "15",
   "None"
  ]
 },
 "question:pyb-q-out-split": {
  "prompt": "Qu'affiche ce code ?",
  "explanation": "Le texte \"1200\" est converti en float 1200.0 après le découpage.",
  "options": [
   "3",
   "Rent",
   "1200 3",
   "1200.0"
  ]
 },
 "course:python-intermediate": {
  "title": "Python intermédiaire : données, fichiers et API",
  "description": "Passez au niveau supérieur en Python : écrivez des fonctions flexibles, gérez les erreurs, travaillez avec le CSV, le JSON et les dates, modélisez avec des classes, appelez des API, utilisez les expressions régulières et testez votre code, jusqu'à un vrai pipeline de notes de frais.",
  "objectives": [
   "Écrire des fonctions flexibles et pythoniques avec *args, **kwargs, les fermetures et les compréhensions",
   "Gérer les erreurs avec try/except et vos propres types d'exceptions",
   "Lire, écrire et transformer des données CSV, JSON et de dates",
   "Modéliser des objets du monde réel avec des classes, l'héritage, la composition et les dataclasses",
   "Appeler des API REST, extraire des données avec des expressions régulières et tester avec assert",
   "Combiner ces compétences dans un pipeline complet de traitement de données"
  ]
 },
 "chapter:pyi-functions-in-depth": {
  "title": "Les fonctions en profondeur et le code pythonique",
  "description": "Écrivez des fonctions flexibles, comprenez la portée et les fermetures, et remplacez les boucles maladroites par des compréhensions, sorted, map, filter, enumerate et zip.",
  "objectives": [
   "Accepter un nombre variable d'arguments avec *args et **kwargs",
   "Expliquer la portée et construire une fermeture",
   "Trier et transformer des données avec lambda, sorted, map et filter",
   "Écrire des compréhensions et utiliser zip et enumerate"
  ]
 },
 "chapter:pyi-errors-and-data": {
  "title": "Erreurs et manipulation de données",
  "description": "Gérez les échecs avec élégance, lisez et écrivez des données texte, CSV et JSON, analysez une réponse de type API et travaillez avec les dates et les heures.",
  "objectives": [
   "Utiliser correctement try, except, else, finally et raise",
   "Définir des exceptions personnalisées pour vos propres règles",
   "Lire et écrire des données texte et CSV avec des objets de type fichier",
   "Analyser du JSON provenant d'une API et manipuler des valeurs datetime"
  ]
 },
 "chapter:pyi-object-oriented-python": {
  "title": "Python orienté objet",
  "description": "Modélisez des objets réels comme des comptes bancaires et des inventaires avec des classes, l'héritage, la composition et les dataclasses.",
  "objectives": [
   "Définir des classes avec __init__, des méthodes et des attributs",
   "Contrôler l'affichage des objets avec __str__ et __repr__",
   "Réutiliser du code avec l'héritage et la composition",
   "Utiliser les dataclasses pour modéliser de simples enregistrements"
  ]
 },
 "chapter:pyi-real-world-toolkit": {
  "title": "La boîte à outils du monde réel",
  "description": "Organisez votre code en modules, dialoguez avec des API REST, extrayez des données avec des expressions régulières, testez votre travail et combinez le tout dans un pipeline de synthèse.",
  "objectives": [
   "Organiser le code avec des modules, des paquets et des environnements virtuels",
   "Expliquer le fonctionnement des API REST et de la bibliothèque requests, y compris les nouvelles tentatives",
   "Extraire des données d'un texte avec des expressions régulières",
   "Écrire des tests basés sur assert et combiner ces compétences dans un pipeline"
  ]
 },
 "lesson:pyi-args-kwargs": {
  "title": "Fonctions flexibles : *args et **kwargs",
  "summary": "Permettez à une fonction d'accepter un nombre quelconque d'arguments positionnels ou nommés, et dépaquetez des collections lors de l'appel.",
  "body": "## Pourquoi les fonctions doivent être flexibles\n\nImaginez que vous écrivez un utilitaire pour une boutique en ligne qui additionne les prix d'un panier. Parfois le panier contient deux articles, parfois quarante. Écrire `def total(a, b)` est trop rigide, et demander à l'appelant de construire d'abord une liste est maladroit. Python permet à une fonction de collecter un nombre quelconque d'arguments supplémentaires.\n\n## *args collecte les arguments positionnels supplémentaires\n\nUn paramètre écrit `*args` rassemble tous les arguments positionnels supplémentaires dans un **tuple**. Le nom `args` n'est qu'une convention ; c'est l'étoile qui compte.\n\n```python\ndef basket_total(*prices):\n    return round(sum(prices), 2)\n\nprint(basket_total(4.99, 12.50))\nprint(basket_total(1.25, 3.10, 8.00, 0.99))\nprint(basket_total())\n```\n\n```text\n17.49\n13.34\n0\n```\n\nÀ l'intérieur de la fonction, `prices` est simplement un tuple : `sum`, `len`, les boucles et l'indexation fonctionnent donc tous. Appelée sans argument, la fonction reçoit un tuple vide.\n\n## **kwargs collecte les arguments nommés supplémentaires\n\nUn paramètre écrit `**kwargs` rassemble les arguments nommés supplémentaires dans un **dict**. C'est parfait pour des réglages facultatifs ou pour transmettre des données que vous ne voulez pas énumérer une par une.\n\n```python\ndef describe_product(name, **details):\n    parts = [f\"{key}={value}\" for key, value in sorted(details.items())]\n    return f\"{name} ({', '.join(parts)})\"\n\nprint(describe_product(\"Mug\", color=\"blue\", size=\"M\", stock=14))\n```\n\n```text\nMug (color=blue, size=M, stock=14)\n```\n\n> Astuce : Triez `details.items()` lorsque vous affichez des arguments nommés si vous avez besoin d'une sortie stable. Python moderne conserve l'ordre utilisé par l'appelant, mais le tri rend les tests et les rapports prévisibles.\n\n## Tout mélanger : l'ordre des paramètres\n\nQuand une signature utilise plusieurs sortes de paramètres, ils doivent apparaître dans cet ordre : paramètres normaux, paramètres par défaut, `*args`, paramètres uniquement nommés, puis `**kwargs`.\n\n```python\ndef log_event(level, message, *tags, timestamp=\"now\", **extra):\n    print(level, message, tags, timestamp, extra)\n\nlog_event(\"INFO\", \"login\", \"auth\", \"web\", user=\"ana\", ip=\"10.0.0.5\")\n```\n\n```text\nINFO login ('auth', 'web') now {'user': 'ana', 'ip': '10.0.0.5'}\n```\n\nTout paramètre placé après `*tags` ne peut être fourni que par son nom. C'est ce qu'on appelle un paramètre **uniquement nommé** (keyword-only), et c'est un bon moyen d'obliger les appelants à écrire des appels lisibles comme `timestamp=\"09:30\"` plutôt que de passer une valeur mystérieuse par position.\n\n## Dépaqueter lors de l'appel\n\nLes étoiles fonctionnent aussi dans l'autre sens. Placez `*` devant une liste ou un tuple pour l'étaler en arguments positionnels, et `**` devant un dict pour l'étaler en arguments nommés.\n\n```python\ndef shipping_cost(weight_kg, distance_km, express=False):\n    cost = 2 + weight_kg * 0.5 + distance_km * 0.01\n    return round(cost * (1.5 if express else 1), 2)\n\nparcel = (3, 120)\noptions = {\"express\": True}\nprint(shipping_cost(*parcel, **options))\n```\n\n```text\n7.05\n```\n\nC'est très pratique avec des données qui arrivent sous forme de dict, par exemple une ligne analysée à partir de JSON, dont les clés correspondent déjà aux noms des paramètres.\n\n## Transmettre des arguments à une autre fonction\n\nUn schéma courant dans le monde réel est une fine enveloppe qui ajoute un comportement et transmet tout le reste :\n\n```python\ndef timed_call(func, *args, **kwargs):\n    print(\"calling\", func.__name__)\n    result = func(*args, **kwargs)\n    print(\"finished\")\n    return result\n\nprint(timed_call(shipping_cost, 2, 50, express=True))\n```\n\n```text\ncalling shipping_cost\nfinished\n5.25\n```\n\nL'enveloppe n'a pas besoin de savoir ce qu'attend `func`. Elle transmet simplement tout ce qu'elle a reçu. Les décorateurs, les utilitaires de nouvelle tentative et les enveloppes de journalisation reposent tous sur cette idée, et vous en construirez une dans le chapitre sur la boîte à outils du monde réel.\n\n> Erreur : Utiliser une valeur par défaut modifiable comme `def add(item, bucket=[])`. La liste est créée une seule fois, à la définition de la fonction, et elle est partagée par tous les appels. Utilisez `bucket=None` et créez une nouvelle liste dans la fonction.\n\n```python\ndef add_item(item, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(item)\n    return bucket\n\nprint(add_item(\"pen\"))\nprint(add_item(\"ink\"))\n```\n\n```text\n['pen']\n['ink']\n```\n\n## Récapitulatif rapide\n\n- `*args` vous donne un tuple des arguments positionnels supplémentaires.\n- `**kwargs` vous donne un dict des arguments nommés supplémentaires.\n- Les paramètres après `*args` sont uniquement nommés.\n- `*` et `**` à l'appel dépaquetent les séquences et les dicts.\n- N'utilisez jamais un objet modifiable comme valeur par défaut.\n"
 },
 "lesson:pyi-scope-closures-lambda": {
  "title": "Portée, fermetures et lambda",
  "summary": "Comprenez où vivent les noms, construisez des fonctions qui se souviennent de valeurs et triez de vraies données avec des clés lambda.",
  "body": "## Où vivent les noms ?\n\nQuand Python rencontre un nom, il le cherche à quatre endroits dans l'ordre, souvent retenu sous le sigle **LEGB** : Local (dans la fonction courante), Enclosing (toute fonction qui l'englobe), Global (le module) et Built-in (`len`, `print` et compagnie). La première correspondance l'emporte.\n\n```python\ntax_rate = 0.2          # global\n\ndef price_with_tax(net):\n    tax = net * tax_rate    # reads the global\n    return round(net + tax, 2)\n\nprint(price_with_tax(50))\n```\n\n```text\n60.0\n```\n\nLire une variable globale ne pose aucun problème. En revanche, affecter un nom à l'intérieur d'une fonction crée une nouvelle variable **locale** au lieu de modifier la globale.\n\n```python\ncounter = 0\n\ndef bump():\n    counter = counter + 1   # UnboundLocalError when called\n\n# bump()\n```\n\n> Erreur : Affecter un nom à l'intérieur d'une fonction le rend local pour toute la fonction. Le lire avant l'affectation provoque alors une erreur. Retournez une nouvelle valeur plutôt que de modifier des variables globales ; si vous y tenez vraiment, déclarez d'abord `global counter`.\n\n## Les fermetures : des fonctions qui se souviennent\n\nUne fonction définie à l'intérieur d'une autre peut utiliser les variables de la fonction extérieure, même après le retour de celle-ci. Cette combinaison d'une fonction et de variables mémorisées s'appelle une **fermeture** (closure).\n\n```python\ndef make_discounter(percent):\n    def apply(price):\n        return round(price * (1 - percent / 100), 2)\n    return apply\n\nblack_friday = make_discounter(30)\nmember = make_discounter(10)\nprint(black_friday(80))\nprint(member(80))\n```\n\n```text\n56.0\n72.0\n```\n\nChaque appel à `make_discounter` crée un `apply` distinct qui se souvient de son propre `percent`. Les fermetures sont un bon moyen de configurer un comportement une fois pour toutes et de le réutiliser, sans construire une classe complète.\n\nPour modifier une variable mémorisée au lieu de simplement la lire, utilisez `nonlocal` :\n\n```python\ndef make_counter():\n    count = 0\n    def tick():\n        nonlocal count\n        count += 1\n        return count\n    return tick\n\nnext_id = make_counter()\nprint(next_id(), next_id(), next_id())\n```\n\n```text\n1 2 3\n```\n\n## Lambda : de minuscules fonctions anonymes\n\nUne `lambda` est une fonction écrite sous la forme d'une seule expression, sans nom et sans mot-clé `return`.\n\n```python\ndouble = lambda x: x * 2\nprint(double(21))\n```\n\n```text\n42\n```\n\nAffecter une lambda à un nom, comme ci-dessus, n'est pas un bon style ; un `def` normal est plus clair. Les lambdas brillent quand vous avez besoin d'une petite fonction à l'endroit même où vous la passez, le plus souvent comme **clé** (key).\n\n## Trier de vraies données avec key\n\n`sorted()` renvoie une nouvelle liste triée et laisse l'originale intacte. L'argument `key` est une fonction qui transforme chaque élément en la valeur à comparer.\n\n```python\norders = [\n    {\"id\": 101, \"customer\": \"Mia\", \"total\": 59.90},\n    {\"id\": 102, \"customer\": \"Omar\", \"total\": 120.00},\n    {\"id\": 103, \"customer\": \"Lena\", \"total\": 18.25},\n]\n\nby_total = sorted(orders, key=lambda o: o[\"total\"], reverse=True)\nprint([o[\"id\"] for o in by_total])\n\nby_name = sorted(orders, key=lambda o: o[\"customer\"].lower())\nprint([o[\"customer\"] for o in by_name])\n```\n\n```text\n[102, 101, 103]\n['Lena', 'Mia', 'Omar']\n```\n\nPour trier selon plusieurs champs, renvoyez un tuple depuis la clé. Python compare les tuples élément par élément :\n\n```python\npeople = [(\"Ana\", 31), (\"Ben\", 25), (\"Cy\", 31), (\"Di\", 25)]\nprint(sorted(people, key=lambda p: (-p[1], p[0])))\n```\n\n```text\n[('Ana', 31), ('Cy', 31), ('Ben', 25), ('Di', 25)]\n```\n\nLe signe moins trie les âges du plus grand au plus petit, et le nom départage les égalités par ordre alphabétique.\n\n> Astuce : `list.sort()` trie sur place et renvoie `None`, alors que `sorted()` renvoie une nouvelle liste. Si vous écrivez `ordered = items.sort()`, vous obtiendrez `None`, une étourderie très courante.\n\nLa même idée de `key` fonctionne avec `min` et `max` :\n\n```python\ncheapest = min(orders, key=lambda o: o[\"total\"])\nprint(cheapest[\"customer\"])\n```\n\n```text\nLena\n```\n\n## Choisir entre lambda et def\n\nUtilisez une lambda quand la logique tient dans une courte expression et ne sert qu'une fois. Si vous vous retrouvez à imbriquer des conditions, si vous voulez une docstring ou si vous la réutiliserez, écrivez une fonction nommée. La lisibilité l'emporte sur l'astuce.\n\n## Récapitulatif rapide\n\n- LEGB : Python cherche dans Local, Enclosing, Global, Built-in.\n- Une affectation à l'intérieur d'une fonction crée un nom local.\n- Une fermeture garde en vie les variables de sa fonction englobante.\n- `nonlocal` permet à une fonction interne de réaffecter une variable externe.\n- `sorted(..., key=...)`, `min` et `max` acceptent une fonction clé, et les tuples permettent de trier sur plusieurs champs.\n"
 },
 "lesson:pyi-comprehensions-iteration": {
  "title": "Compréhensions, map, filter, zip et enumerate",
  "summary": "Transformez et combinez des données de façon concise avec les compréhensions et les outils d'itération de Python.",
  "body": "## Les compréhensions de liste\n\nUne compréhension construit une nouvelle liste à partir d'un itérable existant en une seule ligne lisible. Le schéma est `[expression for item in iterable if condition]`.\n\nSupposons qu'un import CSV vous ait fourni des prix sous forme de chaînes, et que vous vouliez des nombres pour celles qui ne sont pas vides :\n\n```python\nraw = [\"19.99\", \"5.50\", \"\", \"102.00\", \"\"]\nprices = [float(p) for p in raw if p]\nprint(prices)\n```\n\n```text\n[19.99, 5.5, 102.0]\n```\n\nLa boucle équivalente demande quatre lignes et un `append`. Les compréhensions ne sont pas seulement plus courtes ; elles disent d'un coup d'œil « ceci est une transformation ».\n\n## Compréhensions de dict et d'ensemble\n\nChangez les crochets et vous obtenez d'autres collections. Une **compréhension de dict** utilise `key: value`, et une **compréhension d'ensemble** élimine les doublons.\n\n```python\nsales = [(\"north\", 120), (\"south\", 80), (\"north\", 45), (\"east\", 60)]\n\nregions = {region for region, _ in sales}\nprint(sorted(regions))\n\ntotals = {}\nfor region, amount in sales:\n    totals[region] = totals.get(region, 0) + amount\nprint(totals)\n\ndoubled = {name: amount * 2 for name, amount in totals.items()}\nprint(doubled)\n```\n\n```text\n['east', 'north', 'south']\n{'north': 165, 'south': 80, 'east': 60}\n{'north': 330, 'south': 160, 'east': 120}\n```\n\nRemarquez que `totals` a quand même nécessité une boucle. Regrouper et additionner implique un état, donc une simple boucle est plus claire. Utilisez les compréhensions pour les transformations et filtrages simples.\n\n> Astuce : Si une compréhension demande plus d'un `if`, des boucles imbriquées et une longue expression, découpez-la. Une bonne règle : vous devez pouvoir la lire à voix haute d'une seule traite.\n\nVous pouvez aussi choisir entre deux valeurs avec une expression conditionnelle placée avant `for` :\n\n```python\ntemps = [18, 25, 31, 12]\nlabels = [\"hot\" if t >= 25 else \"mild\" for t in temps]\nprint(labels)\n```\n\n```text\n['mild', 'hot', 'hot', 'mild']\n```\n\n## map et filter\n\n`map(func, items)` applique une fonction à chaque élément, et `filter(func, items)` conserve les éléments pour lesquels la fonction renvoie une valeur vraie. Les deux renvoient des itérateurs paresseux ; enveloppez-les donc dans `list()` pour voir le résultat.\n\n```python\nnames = [\"  ana \", \"BEN\", \" cy\"]\nclean = list(map(str.strip, names))\nprint(clean)\n\nlengths = list(filter(lambda n: len(n) > 2, clean))\nprint(lengths)\n```\n\n```text\n['ana', 'BEN', 'cy']\n['ana', 'BEN']\n```\n\nQuand vous avez déjà une fonction nommée, `map` se lit bien. Quand il faudrait une lambda, une compréhension est généralement plus claire : `[n for n in clean if len(n) > 2]`.\n\n## enumerate : des numéros sans compteur\n\nAu lieu de gérer une variable d'indice, laissez `enumerate` vous donner la position avec chaque élément. Passez `start=1` pour une numérotation adaptée aux humains.\n\n```python\nerrors = [\"disk full\", \"timeout\", \"bad request\"]\nfor number, message in enumerate(errors, start=1):\n    print(f\"{number}. {message}\")\n```\n\n```text\n1. disk full\n2. timeout\n3. bad request\n```\n\n## zip : parcourir des séquences côte à côte\n\n`zip` associe les éléments de plusieurs itérables et s'arrête au plus court. C'est idéal pour combiner une ligne d'en-tête avec une ligne de données, ce que vous utiliserez constamment avec le CSV et le JSON.\n\n```python\nheader = [\"sku\", \"name\", \"qty\"]\nrow = [\"A12\", \"Notebook\", \"40\"]\nrecord = dict(zip(header, row))\nprint(record)\n\ndays = [\"Mon\", \"Tue\", \"Wed\"]\nvisits = [120, 98, 143]\nfor day, count in zip(days, visits):\n    print(day, count)\n```\n\n```text\n{'sku': 'A12', 'name': 'Notebook', 'qty': '40'}\nMon 120\nTue 98\nWed 143\n```\n\nDans l'autre sens, `zip(*pairs)` sépare une liste de paires en séquences distinctes :\n\n```python\npairs = [(\"a\", 1), (\"b\", 2), (\"c\", 3)]\nletters, numbers = zip(*pairs)\nprint(letters, numbers)\n```\n\n```text\n('a', 'b', 'c') (1, 2, 3)\n```\n\n## Tout assembler : un petit rapport\n\n```python\nproducts = [\"pen\", \"ink\", \"pad\"]\nprices = [1.5, 8.0, 3.25]\nstock = [100, 0, 12]\n\nin_stock = {n: p for n, p, s in zip(products, prices, stock) if s > 0}\nprint(in_stock)\n```\n\n```text\n{'pen': 1.5, 'pad': 3.25}\n```\n\n> Erreur : Parcourir deux fois le résultat d'un `map` ou d'un `filter`. Ce sont des itérateurs à usage unique ; la seconde boucle ne voit rien. Convertissez en liste si vous avez de nouveau besoin des données.\n\n## Récapitulatif rapide\n\n- Compréhensions : `[x for x in items if cond]`, plus les versions dict et ensemble.\n- Utilisez des boucles quand vous avez besoin d'un état courant, comme pour un regroupement ou des totaux.\n- `map` et `filter` renvoient des itérateurs paresseux.\n- `enumerate(items, start=1)` donne des éléments numérotés.\n- `zip` associe des séquences et `dict(zip(keys, values))` construit des enregistrements.\n"
 },
 "lesson:pyi-exceptions": {
  "title": "Exceptions : try, except, else, finally et raise",
  "summary": "Interceptez les erreurs que vous savez gérer, levez celles que vous ne pouvez pas gérer et définissez vos propres types d'exceptions.",
  "body": "## Les erreurs sont normales\n\nLes vrais programmes font face à des entrées désordonnées : un utilisateur tape « abc » là où un nombre est attendu, une API de paiement dépasse le délai, un fichier est introuvable. Une **exception** est la façon dont Python dit « quelque chose s'est mal passé ici ». Si rien ne la gère, le programme s'arrête avec une trace d'appels (traceback). Avec `try` et `except`, vous décidez de ce qui se passe à la place.\n\n```python\ndef parse_quantity(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nprint(parse_quantity(\"12\"))\nprint(parse_quantity(\"twelve\"))\n```\n\n```text\n12\n0\n```\n\n## Interceptez des exceptions précises\n\nNommez l'exception que vous attendez. Vous pouvez traiter plusieurs sortes d'erreurs différemment, et capturer l'objet exception avec `as` pour examiner son message.\n\n```python\ndef average_speed(distance_km, minutes):\n    try:\n        return round(distance_km / (minutes / 60), 1)\n    except ZeroDivisionError:\n        return None\n    except TypeError as err:\n        print(\"bad input:\", err)\n        return None\n\nprint(average_speed(30, 45))\nprint(average_speed(30, 0))\nprint(average_speed(\"30\", 45))\n```\n\n```text\n40.0\nNone\nbad input: unsupported operand type(s) for /: 'str' and 'float'\nNone\n```\n\n> Erreur : Écrire un `except:` nu ou `except Exception: pass`. Cela masque de vrais bogues, comme une faute de frappe provoquant un `NameError`, et rend les problèmes presque impossibles à trouver. Interceptez l'exception la plus étroite qui ait du sens.\n\n## else et finally\n\nLa forme complète comporte deux clauses de plus. `else` ne s'exécute que si le bloc `try` n'a rien levé, ce qui garde le code risqué court. `finally` s'exécute toujours, qu'il y ait eu une erreur ou non, ce qui en fait l'endroit idéal pour le nettoyage, comme la fermeture d'une connexion.\n\n```python\ndef read_price(text):\n    try:\n        value = float(text)\n    except ValueError:\n        print(\"not a number:\", text)\n        return None\n    else:\n        print(\"parsed\", value)\n        return value\n    finally:\n        print(\"done with\", repr(text))\n\nread_price(\"9.99\")\nread_price(\"n/a\")\n```\n\n```text\nparsed 9.99\ndone with '9.99'\nnot a number: n/a\ndone with 'n/a'\n```\n\nRemarquez que `finally` s'exécute même si la fonction a retourné depuis `except` ou `else`.\n\n## Lever vos propres exceptions\n\nUtilisez `raise` quand votre code détecte quelque chose d'invalide. Choisissez un type intégré adapté et écrivez un message utile à celui qui lira la trace d'appels.\n\n```python\ndef withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError(\"amount must be positive\")\n    if amount > balance:\n        raise ValueError(f\"insufficient funds: balance {balance}, requested {amount}\")\n    return balance - amount\n\ntry:\n    withdraw(50, 80)\nexcept ValueError as err:\n    print(\"Refused:\", err)\n```\n\n```text\nRefused: insufficient funds: balance 50, requested 80\n```\n\n## Classes d'exceptions personnalisées\n\nPour les règles propres à votre application, définissez une sous-classe de `Exception`. Les appelants peuvent alors intercepter exactement votre erreur et rien d'autre.\n\n```python\nclass InsufficientFunds(Exception):\n    def __init__(self, balance, requested):\n        super().__init__(f\"balance {balance} is below requested {requested}\")\n        self.balance = balance\n        self.requested = requested\n\ndef charge(balance, amount):\n    if amount > balance:\n        raise InsufficientFunds(balance, amount)\n    return balance - amount\n\ntry:\n    charge(20, 35)\nexcept InsufficientFunds as err:\n    print(\"Short by\", err.requested - err.balance)\n```\n\n```text\nShort by 15\n```\n\nComme l'exception transporte des données (`balance` et `requested`), le gestionnaire peut réagir intelligemment, par exemple en proposant une recharge du montant exact qui manque.\n\n## Relever une exception et chaînes d'exceptions\n\nParfois, vous voulez consigner quelque chose et laisser l'erreur remonter. Un `raise` seul dans un `except` relève la même exception. Pour convertir une erreur de bas niveau en une erreur significative, utilisez `raise ... from` :\n\n```python\ndef load_port(config):\n    try:\n        return int(config[\"port\"])\n    except KeyError as err:\n        raise RuntimeError(\"config is missing 'port'\") from err\n\ntry:\n    load_port({})\nexcept RuntimeError as err:\n    print(err, \"| caused by\", repr(err.__cause__))\n```\n\n```text\nconfig is missing 'port' | caused by KeyError('port')\n```\n\n> Astuce : Adoptez le style « demander pardon » là où il est naturel en Python. Au lieu de vérifier d'abord tous les mauvais états possibles, essayez l'opération et gérez l'échec précis. C'est plus court et cela évite les conditions de concurrence, par exemple un fichier qui disparaît entre votre vérification et son utilisation.\n\n## Récapitulatif rapide\n\n- `try` enveloppe le code risqué ; `except SomeError` ne gère que ce type d'erreur.\n- `else` s'exécute quand rien n'a échoué ; `finally` s'exécute toujours.\n- `raise` signale un problème ; `raise X from Y` conserve la cause.\n- Dérivez de `Exception` pour les erreurs propres au domaine et joignez-y des données utiles.\n- Ne réduisez jamais tout au silence avec un `except` nu.\n"
 },
 "lesson:pyi-text-csv-files": {
  "title": "Lire et écrire des données texte et CSV",
  "summary": "Travaillez avec des objets de type fichier, parcourez les lignes et utilisez le module csv pour lire et écrire des données tabulaires.",
  "body": "## Les fichiers dans la vraie vie\n\nSur disque, vous ouvrez un fichier avec `open()`. La forme recommandée utilise `with`, qui ferme le fichier pour vous même en cas d'erreur. Voici comment lire un fichier journal :\n\n```python\nwith open(\"server.log\", encoding=\"utf-8\") as f:\n    for line in f:\n        print(line.rstrip())\n```\n\nL'écriture utilise le mode `\"w\"` (remplacer le contenu) ou `\"a\"` (ajouter à la fin) :\n\n```python\nwith open(\"report.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Daily report\\n\")\n    f.write(\"Orders: 42\\n\")\n```\n\nLes exemples de ce cours ne peuvent pas toucher à votre disque, nous utilisons donc `io.StringIO`. Il se comporte comme un fichier texte ouvert mais vit en mémoire. Tout ce que vous apprenez fonctionne de la même façon avec un vrai objet fichier.\n\n```python\nimport io\n\nfake_log = io.StringIO(\"INFO start\\nWARNING disk 91%\\nERROR crash\\nINFO stop\\n\")\nfor line in fake_log:\n    print(line.rstrip())\n```\n\n```text\nINFO start\nWARNING disk 91%\nERROR crash\nINFO stop\n```\n\n> Astuce : Passez toujours `encoding=\"utf-8\"` à `open()` pour les fichiers texte. Sans cela, Python utilise la valeur par défaut de la plateforme, et un fichier qui fonctionne sur votre ordinateur portable peut poser problème sur un serveur.\n\n## Méthodes de lecture courantes\n\n- `f.read()` renvoie tout le contenu sous forme d'une seule chaîne.\n- `f.readline()` renvoie une ligne.\n- `f.readlines()` renvoie une liste de lignes.\n- Parcourir `f` avec une boucle produit les lignes paresseusement, ce qui est idéal pour les gros fichiers.\n\nVoici une petite analyse de journal qui compte les niveaux :\n\n```python\nimport io\n\nlog = io.StringIO(\"INFO a\\nERROR b\\nINFO c\\nERROR d\\nWARNING e\\n\")\ncounts = {}\nfor line in log:\n    level = line.split()[0]\n    counts[level] = counts.get(level, 0) + 1\nprint(counts)\n```\n\n```text\n{'INFO': 2, 'ERROR': 2, 'WARNING': 1}\n```\n\n## Écrire dans un objet de type fichier\n\n`StringIO` accepte les écritures, et `getvalue()` renvoie tout ce qui a été écrit jusqu'ici. Un vrai fichier aurait la même méthode `write`.\n\n```python\nimport io\n\nout = io.StringIO()\nfor number in range(1, 4):\n    out.write(f\"line {number}\\n\")\nprint(out.getvalue())\n```\n\n```text\nline 1\nline 2\nline 3\n\n```\n\nLa ligne vide à la fin vient du saut de ligne final de la dernière écriture, plus celui qu'ajoute `print`.\n\n## Le module csv\n\nVous pourriez être tenté d'analyser du CSV avec `line.split(\",\")`. Cela échoue dès qu'une valeur contient une virgule entre guillemets, comme `\"Smith, Jane\"`. Le module `csv` gère correctement les guillemets.\n\n`csv.DictReader` utilise la première ligne comme noms de colonnes et vous donne un dict par ligne :\n\n```python\nimport csv\nimport io\n\ndata = io.StringIO(\n    \"date,product,qty,price\\n\"\n    \"2025-03-01,Notebook,10,2.50\\n\"\n    \"2025-03-01,Pen,25,0.80\\n\"\n    \"2025-03-02,Notebook,4,2.50\\n\"\n)\n\nrevenue = {}\nfor row in csv.DictReader(data):\n    amount = int(row[\"qty\"]) * float(row[\"price\"])\n    revenue[row[\"product\"]] = revenue.get(row[\"product\"], 0) + amount\n\nprint(revenue)\n```\n\n```text\n{'Notebook': 35.0, 'Pen': 20.0}\n```\n\nTout ce qui provient d'un CSV arrive sous forme de chaîne ; convertissez donc vous-même les nombres avec `int()` et `float()`. C'est aussi là que les mauvaises données posent problème : une cellule vide ou mal orthographiée lève `ValueError`, et c'est exactement là que la gestion des exceptions de la leçon précédente prend tout son sens.\n\n## Écrire du CSV\n\n`csv.writer` écrit des lignes à partir de listes, et `csv.DictWriter` à partir de dicts. Avec un vrai fichier, ouvrez-le avec `newline=\"\"` pour que le module contrôle les fins de ligne.\n\n```python\nimport csv\nimport io\n\nout = io.StringIO()\nwriter = csv.DictWriter(out, fieldnames=[\"product\", \"total\"])\nwriter.writeheader()\nwriter.writerow({\"product\": \"Notebook\", \"total\": 35.0})\nwriter.writerow({\"product\": \"Pen, blue\", \"total\": 20.0})\nprint(out.getvalue())\n```\n\n```text\nproduct,total\nNotebook,35.0\n\"Pen, blue\",20.0\n\n```\n\nVoyez comment le module a automatiquement ajouté des guillemets autour de la valeur qui contient une virgule.\n\n> Erreur : Oublier que les valeurs CSV sont des chaînes. `\"10\" + \"5\"` donne `\"105\"`, pas 15, et la comparaison `\"9\" > \"10\"` est vraie parce que les chaînes se comparent caractère par caractère. Convertissez avant de calculer.\n\n## Récapitulatif rapide\n\n- Utilisez `with open(path, encoding=\"utf-8\")` pour que le fichier se ferme toujours.\n- Parcourez un objet fichier avec une boucle pour le lire ligne par ligne.\n- `io.StringIO` est un substitut en mémoire d'un fichier texte.\n- Préférez `csv.DictReader` et `csv.DictWriter` au découpage manuel.\n- Convertissez explicitement le texte CSV en nombres.\n"
 },
 "lesson:pyi-json-datetime": {
  "title": "JSON, réponses d'API et datetime",
  "summary": "Analysez du JSON provenant d'une API météo ou de paiement, parcourez des données imbriquées en toute sécurité et travaillez avec les dates et les heures.",
  "body": "## Le JSON en bref\n\nPresque toutes les API web envoient des données au format **JSON**, un format texte construit à partir d'objets, de tableaux, de chaînes, de nombres, de booléens et de null. Python les fait correspondre à `dict`, `list`, `str`, `int`/`float`, `True`/`False` et `None`.\n\n- `json.loads(text)` transforme une chaîne JSON en objets Python.\n- `json.dumps(obj)` transforme des objets Python en chaîne JSON.\n- `json.load(f)` et `json.dump(obj, f)` font la même chose avec des objets fichier.\n\n```python\nimport json\n\ntext = '{\"city\": \"Lisbon\", \"temp_c\": 21.5, \"rain\": false, \"tags\": [\"coast\", \"sunny\"]}'\ndata = json.loads(text)\nprint(data[\"city\"], data[\"temp_c\"], data[\"rain\"], data[\"tags\"][0])\n```\n\n```text\nLisbon 21.5 False coast\n```\n\n## Analyser une réponse de type API\n\nUn service météo pourrait répondre comme dans l'exemple ci-dessous. Les vraies réponses sont imbriquées : vous descendez donc à travers des clés et des indices de liste.\n\n```python\nimport json\n\nresponse = \"\"\"\n{\n  \"status\": \"ok\",\n  \"location\": {\"name\": \"Porto\", \"country\": \"PT\"},\n  \"forecast\": [\n    {\"date\": \"2025-06-01\", \"high\": 24, \"low\": 15, \"rain_mm\": 0.0},\n    {\"date\": \"2025-06-02\", \"high\": 19, \"low\": 13, \"rain_mm\": 6.4},\n    {\"date\": \"2025-06-03\", \"high\": 22, \"low\": 14, \"rain_mm\": 1.1}\n  ]\n}\n\"\"\"\ndata = json.loads(response)\ndays = data[\"forecast\"]\nwettest = max(days, key=lambda d: d[\"rain_mm\"])\nprint(data[\"location\"][\"name\"], \"wettest day:\", wettest[\"date\"])\nprint(\"average high:\", round(sum(d[\"high\"] for d in days) / len(days), 1))\n```\n\n```text\nPorto wettest day: 2025-06-02\naverage high: 21.7\n```\n\n## Clés manquantes : soyez prudent\n\nLes API omettent parfois des champs ou envoient `null`. Indexer avec `data[\"x\"]` lève `KeyError` ; `.get()` vous permet de fournir une valeur par défaut.\n\n```python\npayment = {\"id\": \"pay_81\", \"amount\": 4999, \"currency\": \"EUR\", \"card\": None}\n\namount = payment.get(\"amount\", 0) / 100\nnote = payment.get(\"note\", \"no note\")\nbrand = (payment.get(\"card\") or {}).get(\"brand\", \"unknown\")\nprint(amount, note, brand)\n```\n\n```text\n49.99 no note unknown\n```\n\nL'astuce `(x or {})` est importante parce que la clé existe mais contient `None` : `.get(\"card\", {})` renverrait donc quand même `None`. Notez aussi que les montants de paiement sont souvent envoyés dans la plus petite unité monétaire (les centimes) pour éviter les problèmes de virgule flottante.\n\n## Écrire du JSON\n\n```python\nimport json\n\nreport = {\"orders\": 42, \"revenue\": 1234.5, \"late\": [\"A-17\", \"B-02\"]}\nprint(json.dumps(report, indent=2, sort_keys=True))\n```\n\n```text\n{\n  \"late\": [\n    \"A-17\",\n    \"B-02\"\n  ],\n  \"orders\": 42,\n  \"revenue\": 1234.5\n}\n```\n\n> Erreur : Passer un `datetime`, un `set` ou un objet personnalisé à `json.dumps`. Le JSON n'a pas de tels types, vous obtenez donc un `TypeError`. Convertissez d'abord, par exemple avec `.isoformat()` pour les dates.\n\nUn JSON invalide lève `json.JSONDecodeError`, une sous-classe de `ValueError`. Interceptez-la quand vous analysez un texte que vous ne maîtrisez pas.\n\n## Dates et heures avec datetime\n\nLe module `datetime` propose `date`, `time`, `datetime` et `timedelta`. Utilisez `strptime` pour analyser du texte et `strftime` pour le formater.\n\n```python\nfrom datetime import datetime, timedelta\n\nts = datetime.strptime(\"2025-06-02 14:30\", \"%Y-%m-%d %H:%M\")\nprint(ts.strftime(\"%d %b %Y, %H:%M\"))\nprint(ts.weekday(), ts.year, ts.month)\n\ndue = ts + timedelta(days=30)\nprint(due.date())\nprint((due - ts).days)\n```\n\n```text\n02 Jun 2025, 14:30\n0 2025 6\n2025-07-02\n30\n```\n\n`weekday()` renvoie 0 pour lundi. Soustraire deux datetimes donne un `timedelta`, que `.days` ou `.total_seconds()` permettent de lire.\n\nLes chaînes ISO 8601, utilisées par la plupart des API, ont des raccourcis :\n\n```python\nfrom datetime import datetime\n\ncreated = datetime.fromisoformat(\"2025-06-02T09:15:00\")\nprint(created.isoformat())\nprint(created.hour)\n```\n\n```text\n2025-06-02T09:15:00\n9\n```\n\n> Astuce : Stockez et transmettez les heures au format ISO (et en UTC quand des fuseaux horaires sont en jeu). Ne convertissez dans un format convivial que pour les afficher aux personnes.\n\n## Récapitulatif rapide\n\n- `loads`/`dumps` travaillent avec des chaînes ; `load`/`dump` avec des fichiers.\n- Parcourez le JSON imbriqué avec des clés et des indices, et utilisez `.get()` pour les champs facultatifs.\n- Le JSON ne peut pas contenir directement de dates, d'ensembles ou d'objets personnalisés.\n- `strptime` analyse, `strftime` formate, `timedelta` sert au calcul sur les dates.\n"
 },
 "lesson:pyi-classes-basics": {
  "title": "Classes, attributs et méthodes",
  "summary": "Regroupez données et comportement dans une classe, avec un compte bancaire comme exemple fil rouge.",
  "body": "## Pourquoi des classes ?\n\nUn dictionnaire peut décrire un compte bancaire : `{\"owner\": \"Ana\", \"balance\": 100}`. Mais les règles, comme « on ne peut pas retirer plus que ce que l'on a », finissent éparpillées dans des fonctions qui doivent toutes se souvenir des mêmes clés. Une **classe** garde au même endroit les données et le comportement qui leur appartient.\n\n```python\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(\"deposit must be positive\")\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError(\"insufficient funds\")\n        self.balance -= amount\n\nacct = BankAccount(\"Ana\", 100)\nacct.deposit(50)\nacct.withdraw(30)\nprint(acct.owner, acct.balance)\n```\n\n```text\nAna 120\n```\n\n## Les éléments\n\n- Une **classe** est le plan ; une **instance** (ou objet) est une chose construite à partir de ce plan. `BankAccount(\"Ana\", 100)` crée une instance.\n- `__init__` s'exécute automatiquement quand vous créez une instance. Il met en place les attributs de départ.\n- `self` est l'instance sur laquelle la méthode a été appelée. Python le passe pour vous, donc `acct.deposit(50)` revient en réalité à `BankAccount.deposit(acct, 50)`.\n- Les **attributs** comme `self.balance` contiennent les données de chaque instance. Les **méthodes** comme `deposit` sont des fonctions définies dans la classe.\n\nChaque instance possède ses propres attributs :\n\n```python\na = BankAccount(\"Ana\", 100)\nb = BankAccount(\"Ben\")\na.deposit(10)\nprint(a.balance, b.balance)\n```\n\n```text\n110 0\n```\n\n> Erreur : Oublier `self.` lors de l'affectation dans `__init__`. Écrire `balance = balance` ne définit qu'une variable locale qui disparaît, et l'instance n'obtient jamais l'attribut.\n\n## Rendre les objets affichables : __str__ et __repr__\n\nPar défaut, afficher un objet donne quelque chose d'inutile comme `<__main__.BankAccount object at 0x7f...>`. Deux méthodes spéciales règlent cela.\n\n- `__str__` renvoie une description conviviale, utilisée par `print` et `str()`.\n- `__repr__` renvoie une description non ambiguë destinée aux développeurs, idéalement semblable au code qui créerait l'objet. Elle est utilisée dans la console interactive (REPL), dans les listes et pour le débogage.\n\n```python\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def __str__(self):\n        return f\"{self.owner}: ${self.balance:,.2f}\"\n\n    def __repr__(self):\n        return f\"BankAccount({self.owner!r}, {self.balance!r})\"\n\nacct = BankAccount(\"Ana\", 1250.5)\nprint(acct)\nprint(repr(acct))\nprint([acct])\n```\n\n```text\nAna: $1,250.50\nBankAccount('Ana', 1250.5)\n[BankAccount('Ana', 1250.5)]\n```\n\nRemarquez que la liste affiche le `repr` de ses éléments. Si vous n'écrivez qu'une des deux, écrivez `__repr__` ; Python s'en sert quand `__str__` est absent.\n\n## Attributs de classe et attributs d'instance\n\nUn attribut affecté dans `__init__` via `self` appartient à une seule instance. Un attribut affecté directement dans le corps de la classe est un **attribut de classe**, partagé par toutes les instances. Il convient aux constantes et aux compteurs.\n\n```python\nclass BankAccount:\n    bank_name = \"DailyBank\"      # class attribute\n    accounts_opened = 0\n\n    def __init__(self, owner):\n        self.owner = owner       # instance attribute\n        BankAccount.accounts_opened += 1\n\nx = BankAccount(\"Ana\")\ny = BankAccount(\"Ben\")\nprint(BankAccount.accounts_opened, x.bank_name, y.bank_name)\n```\n\n```text\n2 DailyBank DailyBank\n```\n\n> Erreur : Mettre une liste ou un dict dans le corps de la classe, comme `history = []`, et y ajouter des éléments via `self.history`. Toutes les instances partagent la même liste. Créez les conteneurs propres à chaque instance dans `__init__` avec `self.history = []`.\n\n## Tenir un historique\n\nLes méthodes peuvent maintenir un état supplémentaire. Ici, chaque transaction est enregistrée, ce qui permet de produire un relevé plus tard.\n\n```python\nclass Account:\n    def __init__(self, owner):\n        self.owner = owner\n        self.balance = 0\n        self.history = []\n\n    def deposit(self, amount):\n        self.balance += amount\n        self.history.append((\"deposit\", amount))\n\n    def statement(self):\n        return [f\"{kind}: {amount}\" for kind, amount in self.history]\n\nacc = Account(\"Mia\")\nacc.deposit(40)\nacc.deposit(15)\nprint(acc.statement())\n```\n\n```text\n['deposit: 40', 'deposit: 15']\n```\n\n## Récapitulatif rapide\n\n- Une classe est un plan ; l'appeler crée une instance et exécute `__init__`.\n- Les attributs d'instance vivent sur `self` ; chaque objet a sa propre copie.\n- Les méthodes reçoivent l'instance comme premier paramètre, `self`.\n- `__str__` s'adresse aux utilisateurs, `__repr__` aux développeurs.\n- Les attributs de classe sont partagés ; n'y mettez jamais de données modifiables propres à chaque objet.\n"
 },
 "lesson:pyi-inheritance-composition": {
  "title": "Héritage et composition",
  "summary": "Réutilisez et étendez des classes grâce à l'héritage, et construisez de plus gros objets à partir de plus petits grâce à la composition.",
  "body": "## L'héritage : une relation « est un »\n\nUn compte d'épargne est une sorte de compte bancaire : il peut déposer et retirer, mais il gagne aussi des intérêts. Plutôt que de copier le code, nous écrivons une **sous-classe** qui hérite de tout et ajoute ou modifie ce qui diffère.\n\n```python\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError(\"insufficient funds\")\n        self.balance -= amount\n\n    def __str__(self):\n        return f\"{self.owner}: {self.balance:.2f}\"\n\nclass SavingsAccount(BankAccount):\n    def __init__(self, owner, balance=0, rate=0.02):\n        super().__init__(owner, balance)\n        self.rate = rate\n\n    def add_interest(self):\n        self.deposit(self.balance * self.rate)\n\ns = SavingsAccount(\"Ana\", 1000, rate=0.05)\ns.add_interest()\ns.withdraw(50)\nprint(s)\n```\n\n```text\nAna: 1000.00\n```\n\n`super().__init__(...)` exécute l'initialisation du parent pour que vous ne la répétiez pas. `deposit`, `withdraw` et `__str__` viennent tous du parent sans effort.\n\n## Redéfinir des méthodes\n\nUne sous-classe peut remplacer une méthode. Supposons qu'un compte courant autorise un découvert :\n\n```python\nclass CheckingAccount(BankAccount):\n    def __init__(self, owner, balance=0, overdraft=100):\n        super().__init__(owner, balance)\n        self.overdraft = overdraft\n\n    def withdraw(self, amount):\n        if amount > self.balance + self.overdraft:\n            raise ValueError(\"overdraft limit exceeded\")\n        self.balance -= amount\n\nc = CheckingAccount(\"Ben\", 20)\nc.withdraw(90)\nprint(c)\n```\n\n```text\nBen: -70.00\n```\n\nLe code qui travaille avec un `BankAccount` peut maintenant travailler avec n'importe quelle sous-classe, et chacune se comporte à sa façon. C'est le **polymorphisme** : le même appel, des comportements différents.\n\n```python\naccounts = [BankAccount(\"A\", 50), SavingsAccount(\"B\", 50), CheckingAccount(\"C\", 50)]\nfor acct in accounts:\n    acct.withdraw(60) if isinstance(acct, CheckingAccount) else acct.withdraw(10)\nprint([a.balance for a in accounts])\n```\n\n```text\n[40, 40, -10]\n```\n\nUtilisez `isinstance(obj, Class)` pour vérifier les types ; le résultat est vrai aussi pour les sous-classes.\n\n> Astuce : Posez-vous les questions « est un » et « a un ». Un compte d'épargne **est un** compte bancaire, donc l'héritage convient. Un client **a des** comptes, donc c'est de la composition, pas de l'héritage.\n\n## La composition : un objet qui contient d'autres objets\n\nLa composition signifie qu'une classe stocke des instances d'autres classes comme attributs et leur délègue le travail. C'est souvent plus simple et plus flexible qu'un arbre d'héritage profond. Prenons un petit système d'inventaire :\n\n```python\nclass Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\nclass Inventory:\n    def __init__(self):\n        self.stock = {}     # name -> [Product, quantity]\n\n    def add(self, product, qty):\n        if product.name in self.stock:\n            self.stock[product.name][1] += qty\n        else:\n            self.stock[product.name] = [product, qty]\n\n    def total_value(self):\n        return sum(p.price * q for p, q in self.stock.values())\n\ninv = Inventory()\ninv.add(Product(\"Pen\", 1.50), 100)\ninv.add(Product(\"Notebook\", 4.00), 20)\ninv.add(Product(\"Pen\", 1.50), 50)\nprint(inv.total_value())\n```\n\n```text\n305.0\n```\n\nL'`Inventory` n'est pas une sorte de `Product` ; il possède des produits. Chaque classe reste petite et centrée sur une seule tâche.\n\n## Une banque qui possède des comptes\n\n```python\nclass Bank:\n    def __init__(self):\n        self.accounts = {}\n\n    def open(self, owner, deposit=0):\n        self.accounts[owner] = BankAccount(owner, deposit)\n        return self.accounts[owner]\n\n    def transfer(self, source, target, amount):\n        self.accounts[source].withdraw(amount)\n        self.accounts[target].deposit(amount)\n\nbank = Bank()\nbank.open(\"Ana\", 200)\nbank.open(\"Ben\", 50)\nbank.transfer(\"Ana\", \"Ben\", 75)\nprint(bank.accounts[\"Ana\"], \"|\", bank.accounts[\"Ben\"])\n```\n\n```text\nAna: 125.00 | Ben: 125.00\n```\n\nLa méthode de virement compte sur les objets compte pour faire respecter leurs propres règles : si `withdraw` lève une exception, le dépôt n'a jamais lieu.\n\n> Important : Préférez la composition dans le doute. L'héritage couple étroitement l'enfant à son parent, si bien que des changements dans le parent peuvent casser toutes les sous-classes. Utilisez-le quand la relation « est un » est réelle et que la sous-classe peut vraiment se substituer au parent.\n\n## Récapitulatif rapide\n\n- Une sous-classe hérite des attributs et des méthodes ; `super()` atteint le parent.\n- Redéfinir remplace une méthode ; le polymorphisme permet aux appelants de traiter les sous-classes de manière uniforme.\n- `isinstance` vérifie le type, classes parentes comprises.\n- Composition : une classe contient d'autres objets comme attributs (« a un »).\n- Choisissez l'héritage pour « est un », la composition pour « a un ».\n"
 },
 "lesson:pyi-dataclasses-special": {
  "title": "Dataclasses et méthodes spéciales",
  "summary": "Écrivez des enregistrements avec beaucoup moins de code répétitif grâce à @dataclass, et faites fonctionner vos objets avec len, ==, le tri et les propriétés.",
  "body": "## Le problème du code répétitif\n\nDe nombreuses classes n'existent que pour contenir quelques champs. Écrire à la main `__init__`, `__repr__` et `__eq__` pour chacune est répétitif :\n\n```python\nclass Item:\n    def __init__(self, sku, name, price, qty=0):\n        self.sku = sku\n        self.name = name\n        self.price = price\n        self.qty = qty\n```\n\nEt vous n'avez toujours ni affichage utile ni comparaison. Le module `dataclasses` génère ces méthodes pour vous à partir de champs annotés avec des types.\n\n## @dataclass\n\n```python\nfrom dataclasses import dataclass\n\n@dataclass\nclass Item:\n    sku: str\n    name: str\n    price: float\n    qty: int = 0\n\na = Item(\"A12\", \"Notebook\", 2.5, 40)\nb = Item(\"A12\", \"Notebook\", 2.5, 40)\nprint(a)\nprint(a == b)\na.qty -= 5\nprint(a.qty)\n```\n\n```text\nItem(sku='A12', name='Notebook', price=2.5, qty=40)\nTrue\n35\n```\n\nVous obtenez un `repr` lisible, un `__init__` qui prend les champs dans l'ordre, et un `==` qui compare tous les champs. Les annotations (`str`, `float`) documentent l'intention ; Python ne les applique pas à l'exécution.\n\n## Valeurs par défaut et champs modifiables\n\nLes champs avec valeur par défaut doivent venir après ceux qui n'en ont pas. Pour une valeur par défaut de type liste ou dict, utilisez `field(default_factory=...)` afin que chaque instance ait sa propre copie :\n\n```python\nfrom dataclasses import dataclass, field\n\n@dataclass\nclass Order:\n    order_id: int\n    customer: str\n    lines: list = field(default_factory=list)\n\n    def add_line(self, name, price):\n        self.lines.append((name, price))\n\n    def total(self):\n        return sum(price for _, price in self.lines)\n\no = Order(1001, \"Mia\")\no.add_line(\"Mug\", 8.5)\no.add_line(\"Tea\", 4.0)\nprint(o.total(), o)\n```\n\n```text\n12.5 Order(order_id=1001, customer='Mia', lines=[('Mug', 8.5), ('Tea', 4.0)])\n```\n\n> Erreur : Écrire `lines: list = []` dans une dataclass. Python le refuse avec une `ValueError`, ce qui vous protège du piège de la valeur par défaut modifiable partagée. Utilisez toujours `default_factory`.\n\nDes options comme `@dataclass(frozen=True)` rendent les instances immuables, et `@dataclass(order=True)` ajoute les comparaisons `<` et `>` selon l'ordre des champs.\n\n```python\n@dataclass(frozen=True, order=True)\nclass Version:\n    major: int\n    minor: int\n\nprint(Version(1, 4) < Version(1, 10))\nprint(max([Version(2, 0), Version(1, 9)]))\n```\n\n```text\nTrue\nVersion(major=2, minor=0)\n```\n\n## Valeurs calculées avec @property\n\nUne **propriété** (property) fait ressembler une méthode à un attribut. C'est parfait pour les valeurs dérivées d'autres champs, qui ne sont ainsi jamais périmées.\n\n```python\nfrom dataclasses import dataclass\n\n@dataclass\nclass Item:\n    name: str\n    price: float\n    qty: int = 0\n\n    @property\n    def value(self):\n        return round(self.price * self.qty, 2)\n\nitem = Item(\"Pen\", 1.2, 30)\nprint(item.value)\nitem.qty = 50\nprint(item.value)\n```\n\n```text\n36.0\n60.0\n```\n\nRemarquez l'absence de parenthèses dans `item.value`.\n\n## Méthodes spéciales pour les classes de type conteneur\n\nLes méthodes spéciales (« dunder », pour double underscore) permettent à vos objets de s'intégrer à la syntaxe de Python. En voici quelques-unes parmi les plus utiles :\n\n- `__len__` rend possible `len(obj)`.\n- `__iter__` permet de parcourir l'objet avec une boucle.\n- `__contains__` rend possible l'opérateur `in`.\n- `__eq__` définit `==`.\n\n```python\nclass Basket:\n    def __init__(self):\n        self.items = []\n\n    def add(self, name):\n        self.items.append(name)\n\n    def __len__(self):\n        return len(self.items)\n\n    def __iter__(self):\n        return iter(self.items)\n\n    def __contains__(self, name):\n        return name in self.items\n\nb = Basket()\nb.add(\"tea\")\nb.add(\"milk\")\nprint(len(b), \"tea\" in b, \"jam\" in b, sorted(b))\n```\n\n```text\n2 True False ['milk', 'tea']\n```\n\n> Astuce : N'ajoutez pas de méthodes spéciales juste pour faire malin. Ajoutez-les quand elles rendent le code appelant plus naturel, comme `len(inventory)` plutôt que `inventory.count_items()`.\n\n## Récapitulatif rapide\n\n- `@dataclass` génère `__init__`, `__repr__` et `__eq__` à partir des champs annotés.\n- Utilisez `field(default_factory=list)` pour les valeurs par défaut modifiables.\n- `frozen=True` rend les instances immuables ; `order=True` active le tri.\n- `@property` expose des valeurs calculées comme des attributs.\n- Les méthodes dunder comme `__len__`, `__iter__` et `__contains__` s'intègrent à la syntaxe de Python.\n"
 },
 "lesson:pyi-modules-venv-requests": {
  "title": "Modules, environnements virtuels et API REST",
  "summary": "Découpez le code en modules, isolez les dépendances avec venv et pip, et appelez une API REST avec requests, y compris avec nouvelle tentative en cas d'échec.",
  "body": "## Modules et paquets\n\nUn **module** est simplement un fichier `.py`. Dès qu'un script dépasse quelques centaines de lignes, découpez-le : un fichier pour lire les données, un pour les calculs, un pour le point d'entrée. Un **paquet** (package) est un dossier de modules, généralement avec un fichier `__init__.py`.\n\n```text\nexpense_tool/\n    __init__.py\n    loader.py\n    reports.py\nmain.py\n```\n\nDans `main.py`, vous importez ce dont vous avez besoin :\n\n```python\nfrom expense_tool.loader import load_expenses\nfrom expense_tool import reports\n```\n\nVous avez déjà importé des modules de la bibliothèque standard. Voici trois variantes de l'instruction d'import :\n\n```python\nimport math\nfrom math import sqrt\nfrom collections import Counter as Tally\n\nprint(math.floor(2.7), sqrt(49), Tally(\"banana\").most_common(1))\n```\n\n```text\n2 7.0 [('a', 3)]\n```\n\nUn fichier que vous écrivez peut être à la fois un module et un script. La garde ci-dessous ne s'exécute que lorsque le fichier est lancé directement, pas lorsqu'il est importé :\n\n```python\ndef main():\n    print(\"running the report\")\n\nif __name__ == \"__main__\":\n    main()\n```\n\n> Astuce : Placez le code qui fait le travail dans des fonctions et appelez `main()` sous la garde. Ainsi, d'autres fichiers peuvent importer vos fonctions sans déclencher d'effets de bord.\n\n## Environnements virtuels et pip\n\nDifférents projets ont besoin de différentes versions de bibliothèques tierces. Un **environnement virtuel** est un dossier privé contenant ses propres paquets Python, de sorte qu'un projet ne casse jamais un autre. Ce sont des commandes shell, pas du code Python :\n\n```text\npython3 -m venv .venv\nsource .venv/bin/activate        # Windows: .venv\\Scripts\\activate\npip install requests\npip freeze > requirements.txt\npip install -r requirements.txt\ndeactivate\n```\n\n- `venv` crée l'environnement, et `activate` fait basculer votre shell dessus.\n- `pip install` télécharge un paquet depuis PyPI, l'index public des paquets.\n- `requirements.txt` enregistre les versions, afin qu'un coéquipier puisse recréer votre configuration.\n\n> Important : N'enregistrez pas le dossier `.venv` dans le gestionnaire de versions. Enregistrez `requirements.txt` et laissez chacun construire son propre environnement.\n\n## Les API REST en une minute\n\nUne API REST permet à des programmes d'échanger des données via HTTP. Vous envoyez une **requête** (une méthode comme GET ou POST, une URL, des en-têtes facultatifs et un corps) et vous recevez une **réponse** (un code d'état, des en-têtes, généralement un corps JSON).\n\n- `GET` lit des données, `POST` en crée, `PUT` ou `PATCH` en met à jour, `DELETE` en supprime.\n- Codes d'état : `200` OK, `201` créé, `400` requête incorrecte, `401` non autorisé, `404` introuvable, `429` trop de requêtes, `500` erreur du serveur.\n\n## La bibliothèque requests\n\n`requests` est la façon la plus populaire d'appeler une API depuis Python. Elle ne fait pas partie de la bibliothèque standard ; vous l'installez donc avec pip. Le code ci-dessous est destiné à votre propre machine ; les exercices de ce cours n'utilisent pas le réseau.\n\n```python\nimport requests\n\nresponse = requests.get(\n    \"https://api.example.com/v1/forecast\",\n    params={\"city\": \"Porto\", \"days\": 3},\n    headers={\"Authorization\": \"Bearer YOUR_TOKEN\"},\n    timeout=10,\n)\nresponse.raise_for_status()      # raises on 4xx and 5xx\ndata = response.json()           # parsed JSON as dicts and lists\nprint(data[\"location\"][\"name\"])\n```\n\nCréer des données avec POST est similaire ; `json=` encode le corps pour vous :\n\n```python\nreply = requests.post(\"https://api.example.com/v1/payments\",\n                      json={\"amount\": 4999, \"currency\": \"EUR\"}, timeout=10)\nprint(reply.status_code, reply.json().get(\"id\"))\n```\n\n> Erreur : Appeler `requests.get(url)` sans `timeout`. Par défaut, l'appel peut attendre indéfiniment et bloquer votre programme quand un serveur cesse de répondre. Définissez-en toujours un.\n\nN'écrivez jamais de secrets comme des clés d'API en dur dans les fichiers source. Lisez-les depuis des variables d'environnement avec `os.environ.get(\"API_KEY\")`.\n\n## Réessayer en cas d'échec\n\nLes réseaux sont capricieux : une requête peut échouer une fois et réussir un instant plus tard. Un petit utilitaire de nouvelle tentative avec un délai croissant est un outil classique du monde réel. Il utilise les compétences sur les fermetures et les exceptions des chapitres précédents. Le voici avec une fausse fonction peu fiable, pour que vous puissiez l'exécuter n'importe où :\n\n```python\nimport time\n\ndef retry(func, attempts=3, delay=0.01):\n    for attempt in range(1, attempts + 1):\n        try:\n            return func()\n        except ConnectionError as err:\n            print(f\"attempt {attempt} failed: {err}\")\n            if attempt == attempts:\n                raise\n            time.sleep(delay * attempt)\n\ncalls = {\"n\": 0}\n\ndef flaky_fetch():\n    calls[\"n\"] += 1\n    if calls[\"n\"] < 3:\n        raise ConnectionError(\"server busy\")\n    return {\"status\": \"ok\"}\n\nprint(retry(flaky_fetch))\n```\n\n```text\nattempt 1 failed: server busy\nattempt 2 failed: server busy\n{'status': 'ok'}\n```\n\nAvec une vraie requête, vous intercepteriez plutôt `requests.exceptions.RequestException`. Ne réessayez que les erreurs susceptibles de se résoudre d'elles-mêmes (délais dépassés, 429, 503), jamais les erreurs comme un 404 ou un mauvais mot de passe.\n\n## Récapitulatif rapide\n\n- Un module est un fichier, un paquet est un dossier de modules.\n- Utilisez `if __name__ == \"__main__\":` pour les points d'entrée des scripts.\n- `venv`, `pip` et `requirements.txt` isolent et reproduisent les dépendances.\n- `requests.get/post` avec `timeout`, `raise_for_status()` et `.json()` est le schéma standard.\n- Ne réessayez que les échecs temporaires, et attendez un peu plus longtemps à chaque fois.\n"
 },
 "lesson:pyi-regex": {
  "title": "Expressions régulières avec re",
  "summary": "Trouvez, validez et extrayez des motifs dans des lignes de journal et des textes désordonnés avec le module re.",
  "body": "## Qu'est-ce qu'une expression régulière ?\n\nUne **expression régulière** (regex) est un langage de motifs compact pour le texte. Au lieu de découper des chaînes avec `split` et `find`, vous décrivez la forme recherchée : « une date, puis un mot de niveau, puis n'importe quoi ». Le module `re` fait partie de la bibliothèque standard.\n\nÉcrivez toujours les motifs sous forme de **chaînes brutes** (raw strings), comme `r\"\\d+\"`, pour que Python ne traite pas les barres obliques inverses comme des codes d'échappement.\n\n## Les briques de base\n\n- `\\d` un chiffre, `\\w` une lettre, un chiffre ou un tiret bas, `\\s` un espace blanc.\n- `.` n'importe quel caractère sauf un saut de ligne.\n- `+` un ou plus, `*` zéro ou plus, `?` facultatif, `{3}` exactement trois.\n- `[A-Z]` une classe de caractères, `[^0-9]` tout sauf un chiffre.\n- `^` début de la chaîne, `$` fin de la chaîne.\n- `( )` un groupe qui capture une partie de la correspondance.\n\n## search, match et fullmatch\n\n```python\nimport re\n\nline = \"2025-03-14 09:26:53 ERROR payment failed for order 8841\"\n\nprint(bool(re.search(r\"ERROR\", line)))\nprint(re.match(r\"\\d{4}-\\d{2}-\\d{2}\", line).group())\nprint(bool(re.fullmatch(r\"\\d+\", \"12345\")))\nprint(bool(re.fullmatch(r\"\\d+\", \"123a\")))\n```\n\n```text\nTrue\n2025-03-14\nTrue\nFalse\n```\n\n- `re.search` trouve le motif n'importe où.\n- `re.match` l'exige au début.\n- `re.fullmatch` exige que toute la chaîne corresponde, ce qui est idéal pour la validation.\n\nChacune renvoie un objet de correspondance, ou `None` en l'absence de correspondance ; vérifiez donc avant d'appeler `.group()`.\n\n## Les groupes de capture\n\nLes parenthèses permettent d'extraire des parties. Les groupes nommés, écrits `(?P<name>...)`, rendent le code explicite.\n\n```python\nimport re\n\nLOG_PATTERN = re.compile(\n    r\"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<time>[\\d:]+) (?P<level>[A-Z]+) (?P<msg>.*)\"\n)\n\nline = \"2025-03-14 09:26:53 ERROR payment failed for order 8841\"\nm = LOG_PATTERN.match(line)\nif m:\n    print(m.group(\"level\"), \"|\", m.group(\"msg\"))\n    print(m.groupdict())\n```\n\n```text\nERROR | payment failed for order 8841\n{'date': '2025-03-14', 'time': '09:26:53', 'level': 'ERROR', 'msg': 'payment failed for order 8841'}\n```\n\n`re.compile` prépare le motif une fois pour que vous puissiez le réutiliser sur des milliers de lignes.\n\n## findall et finditer\n\n`findall` renvoie toutes les correspondances sans chevauchement sous forme de liste. C'est merveilleux pour extraire des éléments d'un texte libre.\n\n```python\nimport re\n\ntext = \"Contact sales@shop.example or support@shop.example, call 555-0142.\"\nemails = re.findall(r\"[\\w.]+@[\\w.]+\\w\", text)\nprint(emails)\n\norders = re.findall(r\"order (\\d+)\", \"order 12 shipped, order 15 late, order 9 ok\")\nprint([int(o) for o in orders])\n```\n\n```text\n['sales@shop.example', 'support@shop.example']\n[12, 15, 9]\n```\n\nQuand le motif contient un seul groupe, `findall` renvoie le texte du groupe plutôt que toute la correspondance.\n\n## Remplacer du texte avec sub\n\n`re.sub(pattern, replacement, text)` réécrit les correspondances. Elle peut nettoyer des données ou masquer des secrets.\n\n```python\nimport re\n\ncard = \"Paid with 4111 1111 1111 1234 today\"\nprint(re.sub(r\"\\d{4} (?=\\d{4})\", \"**** \", card))\n\nphone = \" (555)  014-2233 \"\nprint(re.sub(r\"\\D\", \"\", phone))\n```\n\n```text\nPaid with **** **** **** 1234 today\n5550142233\n```\n\nLa partie `(?=...)` est une assertion avant (lookahead) : elle vérifie ce qui suit sans le consommer. `\\D` signifie « pas un chiffre », donc le second exemple supprime tout sauf les chiffres.\n\n## Découper et drapeaux\n\n`re.split` découpe selon un motif, ce qui est utile quand les séparateurs sont irréguliers. Le drapeau `re.IGNORECASE` ignore la casse.\n\n```python\nimport re\n\nprint(re.split(r\"[;,]\\s*\", \"red, green;blue,  black\"))\nprint(re.findall(r\"error\", \"Error ERROR error\", re.IGNORECASE))\n```\n\n```text\n['red', 'green', 'blue', 'black']\n['Error', 'ERROR', 'error']\n```\n\n> Erreur : Utiliser `.*` de façon gourmande et en avaler trop. Dans `\"<b>a</b><b>b</b>\"`, le motif `<b>.*</b>` correspond à toute la chaîne. Ajoutez un point d'interrogation, `.*?`, pour une correspondance non gourmande.\n\n> Astuce : N'utilisez pas les regex pour tout. Si `line.startswith(\"ERROR\")` ou `str.split` règle le problème, préférez-les. Et n'essayez jamais d'analyser du HTML ou du JSON avec une regex ; utilisez un vrai analyseur comme `json`.\n\n## Récapitulatif rapide\n\n- Utilisez des chaînes brutes et `re.compile` pour les motifs réutilisables.\n- `search`, `match` et `fullmatch` renvoient un objet de correspondance ou `None`.\n- Les groupes nommés et `groupdict()` produisent des enregistrements propres à partir de lignes de journal.\n- `findall` extrait de nombreuses valeurs, `sub` réécrit, `split` divise.\n- Gardez les motifs lisibles ; les méthodes simples des chaînes suffisent souvent.\n"
 },
 "lesson:pyi-testing-capstone": {
  "title": "Tester avec assert et un pipeline de synthèse",
  "summary": "Vérifiez vos fonctions avec assert et des tests unitaires, puis combinez CSV, exceptions, regex, JSON et classes dans un pipeline de notes de frais.",
  "body": "## Pourquoi tester ?\n\nChaque fois que vous modifiez une fonction, vous risquez de casser quelque chose qui marchait. Un **test** est un petit morceau de code qui appelle votre fonction avec une entrée connue et vérifie la réponse. Quand les tests passent, vous pouvez remanier le code en confiance, et quand l'un échoue, il pointe vers le problème.\n\n## Tester avec assert\n\n`assert condition, message` ne fait rien quand la condition est vraie et lève `AssertionError` avec votre message quand elle est fausse. C'est l'outil de test le plus simple possible.\n\n```python\ndef net_price(gross, vat_rate=0.2):\n    return round(gross / (1 + vat_rate), 2)\n\nassert net_price(120) == 100.0\nassert net_price(59.99, 0.1) == 54.54, \"10 percent VAT case\"\nprint(\"all price tests passed\")\n```\n\n```text\nall price tests passed\n```\n\nDe bons tests couvrent le cas normal, les cas limites (zéro, vide, valeurs énormes) et les échecs attendus :\n\n```python\ndef safe_ratio(part, whole):\n    if whole == 0:\n        raise ValueError(\"whole must not be zero\")\n    return part / whole\n\nassert safe_ratio(1, 4) == 0.25\ntry:\n    safe_ratio(1, 0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"expected ValueError for zero\")\nprint(\"ratio tests passed\")\n```\n\n```text\nratio tests passed\n```\n\n> Important : Les assertions peuvent être désactivées quand Python s'exécute avec l'option `-O`. Utilisez-les pour les tests et les vérifications internes de cohérence, jamais pour valider une saisie utilisateur. Pour une saisie, levez une vraie exception.\n\n## Les tests unitaires en pratique\n\nUn **test unitaire** vérifie une petite unité, généralement une fonction, de façon isolée. Les vrais projets utilisent un lanceur de tests pour exécuter des dizaines de tests d'un coup et signaler clairement les échecs. La bibliothèque standard fournit `unittest`, et de nombreuses équipes utilisent `pytest`. Voici la même idée dans le style `unittest`, que vous enregistreriez sous `test_prices.py` :\n\n```python\nimport unittest\n\nclass TestNetPrice(unittest.TestCase):\n    def test_default_vat(self):\n        self.assertEqual(net_price(120), 100.0)\n\n    def test_zero(self):\n        self.assertEqual(net_price(0), 0.0)\n\n# run with:  python3 -m unittest\n```\n\nAvec pytest, vous écririez de simples fonctions nommées `test_...` contenant des instructions `assert` et lanceriez la commande `pytest`. Dans les deux cas, l'habitude compte avant tout : écrivez un test pour chaque bogue que vous corrigez, afin qu'il ne puisse jamais revenir.\n\n## Projet de synthèse : un pipeline de notes de frais\n\nCombinons maintenant tout. Une entreprise exporte ses dépenses en CSV. Nous voulons charger les lignes, rejeter les mauvaises avec une erreur claire, les totaliser par catégorie et produire du JSON. Chaque étape est une petite fonction testable.\n\n```python\nimport csv, io, json\nfrom dataclasses import dataclass\n\nclass BadRow(Exception):\n    pass\n\n@dataclass\nclass Expense:\n    day: str\n    category: str\n    amount: float\n\ndef parse_row(row):\n    try:\n        amount = float(row[\"amount\"])\n    except (KeyError, ValueError):\n        raise BadRow(f\"bad amount in {row}\")\n    if amount <= 0:\n        raise BadRow(f\"non-positive amount in {row}\")\n    return Expense(row[\"date\"], row[\"category\"].strip().lower(), amount)\n\ndef load(text):\n    good, bad = [], 0\n    for row in csv.DictReader(io.StringIO(text)):\n        try:\n            good.append(parse_row(row))\n        except BadRow:\n            bad += 1\n    return good, bad\n\ndef totals(expenses):\n    result = {}\n    for e in expenses:\n        result[e.category] = round(result.get(e.category, 0) + e.amount, 2)\n    return dict(sorted(result.items(), key=lambda kv: -kv[1]))\n\ncsv_text = \"\"\"date,category,amount\n2025-03-01,Travel,120.50\n2025-03-02, food ,18.20\n2025-03-02,Food,22.10\n2025-03-03,Travel,abc\n2025-03-04,Software,-5\n\"\"\"\nexpenses, bad = load(csv_text)\nreport = {\"totals\": totals(expenses), \"rejected\": bad}\nprint(json.dumps(report))\n```\n\n```text\n{\"totals\": {\"travel\": 120.5, \"food\": 40.3}, \"rejected\": 2}\n```\n\nRemarquez comment les compétences précédentes réapparaissent : une dataclass pour l'enregistrement, une exception personnalisée pour la validation, `csv.DictReader` sur un `StringIO`, un dict et `sorted` avec une lambda pour la synthèse, et `json.dumps` pour la sortie. Comme chaque étape est une fonction, les tester est facile :\n\n```python\ngood, bad = load(csv_text)\nassert len(good) == 3 and bad == 2\nassert totals(good)[\"food\"] == 40.3\nprint(\"pipeline tests passed\")\n```\n\n```text\npipeline tests passed\n```\n\n> Astuce : Construisez les pipelines par petites étapes : charger, valider, transformer, produire. Exécutez et testez chaque étape avant d'ajouter la suivante. Quand quelque chose casse, vous savez exactement où chercher.\n\n## Et ensuite ?\n\nVous savez maintenant lire et écrire des fichiers de données, appeler des API, modéliser avec des classes et vérifier votre travail avec des tests. De bonnes prochaines étapes : choisir un vrai jeu de données ou une API qui vous intéresse et construire un petit outil autour, apprendre `pytest`, et explorer des bibliothèques comme `pandas` pour les grands tableaux.\n\n## Récapitulatif rapide\n\n- `assert` documente et vérifie des attentes ; ne l'utilisez pas pour valider les saisies utilisateur.\n- Les tests unitaires vérifient de petites fonctions, et des lanceurs comme `unittest` ou `pytest` en exécutent beaucoup à la fois.\n- Découpez un pipeline en étapes : charger, valider, transformer, rapporter.\n- Combiner dataclasses, exceptions, csv, json et tri donne un outil réaliste.\n"
 },
 "exercise:pyi-price-helpers": {
  "title": "Utilitaires de prix flexibles",
  "instructions": "Construisez trois petits utilitaires pour une boutique en ligne.\n\n- `total_price(*prices, tax=0.0)` renvoie la somme de tous les prix plus la taxe, arrondie à 2 décimales. `tax` est un taux uniquement nommé, donc `total_price(10, 20, tax=0.1)` donne `33.0`. Sans aucun prix, elle renvoie `0`.\n- `make_label(name, **attrs)` renvoie une chaîne comme `Mug (color=blue, size=M)` : le nom, puis les attributs triés par clé sous la forme `key=value`, séparés par `, ` entre parenthèses. Sans attributs, renvoyez simplement le nom.\n- `make_discounter(percent)` renvoie une fonction qui prend un prix et le renvoie réduit de `percent` pour cent, arrondi à 2 décimales. Utilisez une fermeture.",
  "hints": [
   "Définissez les paramètres comme *prices puis tax=0.0 ; tout ce qui suit *prices est uniquement nommé.",
   "kwargs est un dict : triez kwargs.items() et construisez une f-string pour chaque paire.",
   "Définissez une fonction interne qui utilise percent, et renvoyez la fonction interne sans l'appeler."
  ]
 },
 "exercise:pyi-sales-summary": {
  "title": "Mini-projet : synthèse des ventes",
  "instructions": "Vous avez reçu les ventes du mois sous forme de données parallèles et il vous faut une synthèse rapide. Les données sont déjà définies dans le code de départ :\n\n- `regions`, `products`, `amounts` sont trois listes de même longueur (une entrée par vente).\n\nCréez :\n\n- `sales` : une liste de dicts avec les clés `\"region\"`, `\"product\"`, `\"amount\"`, construite avec `zip` et une compréhension.\n- `by_region` : un dict associant chaque région à son montant total (une boucle convient ici).\n- `top_regions` : une liste de tuples `(region, total)` triée du total le plus élevé au plus bas.\n- `big_sales` : une liste triée des produits **uniques** qui ont eu au moins une vente de 100 ou plus (utilisez une compréhension d'ensemble et `sorted`).\n- Affichez un classement numéroté avec `enumerate(..., start=1)`, une ligne par région comme `1. north: 165`.",
  "hints": [
   "zip(regions, products, amounts) produit un tuple par vente ; dépaquetez-le dans la compréhension.",
   "sorted(by_region.items(), key=lambda pair: pair[1], reverse=True) trie selon le total.",
   "for rank, (region, total) in enumerate(top_regions, start=1) dépaquette le tuple imbriqué."
  ]
 },
 "exercise:pyi-safe-parsing": {
  "title": "Analyse sûre de montants",
  "instructions": "Un export bancaire contient des montants désordonnés. Créez :\n\n- Une classe d'exception personnalisée `InvalidAmountError` qui hérite de `Exception`.\n- `parse_amount(text)` : supprimez les espaces autour du texte, retirez tout signe `$` et toutes les virgules, convertissez en `float` et renvoyez la valeur. Si le texte est vide ou n'est pas un nombre, levez `InvalidAmountError`. Si le nombre est négatif, levez aussi `InvalidAmountError`.\n- `total_valid(items)` : prend une liste de chaînes, applique `parse_amount` à chacune, ignore les invalides et renvoie un tuple `(total, bad_count)` avec le total arrondi à 2 décimales.\n\nExemple : `total_valid([\"$1,200.50\", \"abc\", \"30\"])` renvoie `(1230.5, 1)`.",
  "hints": [
   "class InvalidAmountError(Exception): pass suffit.",
   "float('') et float('abc') lèvent ValueError ; interceptez-la et levez votre propre erreur.",
   "Dans total_valid, enveloppez parse_amount dans try/except InvalidAmountError et comptez les échecs."
  ]
 },
 "exercise:pyi-weather-report": {
  "title": "Mini-projet : rapport d'API météo",
  "instructions": "Une API météo a renvoyé le texte JSON stocké dans `raw` (déjà présent dans le code de départ). Écrivez `build_report(raw)` qui l'analyse et renvoie un dict avec ces clés :\n\n- `\"city\"` : le nom du lieu.\n- `\"avg_high\"` : la moyenne des températures maximales prévues, arrondie à 1 décimale.\n- `\"rainy_days\"` : une liste des noms de jours de la semaine (par exemple `\"Monday\"`) des jours où `rain_mm` est supérieur à 0, dans l'ordre. Utilisez `datetime.strptime` et `strftime(\"%A\")`.\n- `\"warmest\"` : la chaîne de date du jour ayant la valeur `high` la plus élevée.\n\nSi le JSON est invalide, ou si `status` n'est pas `\"ok\"`, renvoyez `None` à la place. Appelez ensuite la fonction et affichez le rapport en JSON indenté (`json.dumps(report, indent=2)`).",
  "hints": [
   "json.loads lève json.JSONDecodeError pour un texte invalide.",
   "datetime.strptime(d['date'], '%Y-%m-%d').strftime('%A') donne le nom du jour de la semaine.",
   "max(days, key=lambda d: d['high']) trouve le jour le plus chaud."
  ]
 },
 "exercise:pyi-bank-account": {
  "title": "Classes de compte bancaire",
  "instructions": "Créez ces classes :\n\n- `InsufficientFundsError`, qui hérite de `Exception`.\n- `BankAccount(owner, balance=0)` avec les attributs `owner` et `balance`, et les méthodes :\n   - `deposit(amount)` : lève `ValueError` si le montant est nul ou négatif, sinon l'ajoute.\n   - `withdraw(amount)` : lève `InsufficientFundsError` si le montant dépasse le solde, sinon le soustrait.\n   - `__str__` renvoyant un texte comme `Ana: $120.00` (titulaire, deux-points, espace, signe dollar, solde avec 2 décimales).\n- `SavingsAccount(BankAccount)` avec un `rate` supplémentaire (par défaut `0.02`) et une méthode `add_interest()` qui dépose `balance * rate` sur le compte. Utilisez `super().__init__`.",
  "hints": [
   "Utilisez self.owner = owner et self.balance = balance dans __init__.",
   "Vérifiez d'abord la règle et levez l'exception avant de modifier le solde.",
   "Dans SavingsAccount.__init__, appelez super().__init__(owner, balance) puis stockez rate."
  ]
 },
 "exercise:pyi-inventory-project": {
  "title": "Mini-projet : gestionnaire d'inventaire",
  "instructions": "Modélisez l'inventaire d'une petite boutique.\n\n- Une dataclass `Item` avec les champs `sku` (str), `name` (str), `price` (float) et `qty` (int, 0 par défaut), plus une propriété `value` renvoyant `price * qty` arrondi à 2 décimales.\n- Une classe `Inventory` qui conserve les articles par SKU (composition) avec :\n   - `add(item)` : si le SKU existe déjà, ajoutez la `qty` du nouvel article à celle de l'existant ; sinon, stockez l'article.\n   - `remove(sku, qty)` : réduit le stock ; lève `ValueError` si le SKU est inconnu ou si le stock est insuffisant.\n   - `total_value()` : la somme des valeurs de tous les articles, arrondie à 2 décimales.\n   - `low_stock(threshold)` : liste triée des **noms** des articles dont `qty` est inférieure à `threshold`.\n   - `__len__` : le nombre de SKU différents.",
  "hints": [
   "Une dataclass a besoin de @dataclass au-dessus de la classe et de champs annotés ; placez la propriété à l'intérieur.",
   "self.items peut être un dict sku -> Item ; add fusionne les quantités quand la clé existe.",
   "Utilisez sorted() avec un générateur sur self.items.values() pour low_stock."
  ]
 },
 "exercise:pyi-log-parser": {
  "title": "Analyseur de lignes de journal avec les regex",
  "instructions": "Utilisez le module `re` pour analyser des lignes de journal de type serveur web. Chaque ligne ressemble à ceci :\n\n`2025-03-14 09:26:53 ERROR payment failed for order 8841`\n\nCréez :\n\n- `parse_line(line)` : renvoie un dict avec les clés `\"date\"`, `\"time\"`, `\"level\"`, `\"message\"` (le niveau est en lettres majuscules), ou `None` si la ligne ne respecte pas le format.\n- `count_levels(lines)` : renvoie un dict comme `{\"INFO\": 2, \"ERROR\": 1}` comptant les niveaux des lignes analysables (ignorez les mauvaises).\n- `order_ids(lines)` : renvoie une liste d'entiers : chaque nombre qui suit le mot `order` (comme dans `order 8841`) dans les **messages** de toutes les lignes, dans l'ordre.",
  "hints": [
   "Les groupes nommés ressemblent à (?P<level>[A-Z]+) ; m.groupdict() les renvoie sous forme de dict.",
   "Si re.match renvoie None, il n'y a pas de correspondance ; renvoyez None depuis parse_line.",
   "re.findall(r'order (\\d+)', message) renvoie les chiffres sous forme de chaînes ; convertissez avec int()."
  ]
 },
 "exercise:pyi-expense-pipeline": {
  "title": "Projet de synthèse : pipeline de notes de frais",
  "instructions": "Construisez un petit pipeline qui transforme un texte CSV de dépenses en synthèse. Un exemple de `csv_text` se trouve dans le code de départ (colonnes `date,category,amount`).\n\nCréez :\n\n- `BadRow`, une exception personnalisée (hérite de `Exception`).\n- `parse_row(row)` : prend un dict issu de `csv.DictReader`, renvoie un tuple `(category, amount)` où la catégorie est sans espaces autour et en minuscules, et le montant est un float. Levez `BadRow` si le montant n'est pas un nombre ou n'est pas strictement supérieur à zéro.\n- `load(text)` : lit le texte CSV avec `csv.DictReader` sur un `io.StringIO`, renvoie `(rows, rejected)` où `rows` est la liste des tuples `(category, amount)` valides et `rejected` le nombre de lignes invalides.\n- `summarize(rows)` : renvoie un dict associant chaque catégorie à son total arrondi à 2 décimales, ordonné du plus gros total au plus petit.\n- `retry(func, attempts=3)` : appelle `func()` et renvoie son résultat ; si elle lève `ConnectionError`, réessaie, et après la dernière tentative laisse l'erreur se propager.\n\nEnfin, définissez `report` comme une chaîne JSON construite avec `json.dumps` contenant `{\"totals\": ..., \"rejected\": ...}` pour `csv_text`, et affichez-la.",
  "hints": [
   "csv.DictReader(io.StringIO(text)) produit un dict par ligne de données.",
   "Dans load, enveloppez parse_row dans try/except BadRow et comptez les échecs.",
   "dict(sorted(totals.items(), key=lambda kv: kv[1], reverse=True)) conserve l'ordre d'un dict trié."
  ]
 },
 "question:pyi-q-args-type": {
  "prompt": "Dans une fonction déclarée avec def f(*items), de quel type est items ?",
  "explanation": "Les arguments positionnels supplémentaires sont collectés dans un tuple. Les arguments nommés supplémentaires (**kwargs) sont collectés dans un dict.",
  "options": [
   "Un tuple",
   "une liste",
   "un dict",
   "un ensemble"
  ]
 },
 "question:pyi-q-kwargs-call": {
  "prompt": "Étant donné def connect(host, port=80, timeout=5) et cfg = {'host': 'db1', 'timeout': 9}, quel appel passe le dict en arguments nommés ?",
  "explanation": "La double étoile dépaquette un dict en arguments nommés. Une étoile simple dépaquetterait les clés comme valeurs positionnelles, et passer cfg lui-même donne un dict à host.",
  "options": [
   "connect(*cfg)",
   "connect(cfg)",
   "connect(**cfg)",
   "connect(cfg.items())"
  ]
 },
 "question:pyi-q-closure": {
  "prompt": "Quelle phrase décrit le mieux une fermeture (closure) ?",
  "explanation": "Une fermeture est une fonction associée aux variables de la portée où elle a été définie, même après le retour de la fonction extérieure.",
  "options": [
   "Une fonction qui ferme automatiquement un fichier",
   "Une fonction interne qui conserve l'accès aux variables de sa fonction englobante",
   "Une fonction sans paramètres",
   "Une lambda stockée dans une variable globale"
  ]
 },
 "question:pyi-q-sorted-key": {
  "prompt": "Vous avez une liste de dicts nommée orders. Quelle ligne les trie selon leur valeur 'total', de la plus grande à la plus petite, sans modifier la liste d'origine ?",
  "explanation": "sorted renvoie une nouvelle liste, key choisit la valeur à comparer et reverse=True place la plus grande en premier. list.sort modifie la liste sur place et trie par ordre croissant par défaut.",
  "options": [
   "orders.sort(key=lambda o: o['total'])",
   "sorted(orders, reverse=True)['total']",
   "orders = max(orders, key='total')",
   "sorted(orders, key=lambda o: o['total'], reverse=True)"
  ]
 },
 "question:pyi-q-mutable-default": {
  "prompt": "Utiliser une liste vide comme valeur de paramètre par défaut (def add(x, bucket=[])) crée une nouvelle liste à chaque appel.",
  "explanation": "La valeur par défaut est évaluée une seule fois, à la définition de la fonction, donc tous les appels partagent la même liste. Utilisez None et créez la liste à l'intérieur.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyi-q-zip-shortest": {
  "prompt": "zip s'arrête dès que le plus court des itérables fournis est épuisé.",
  "explanation": "zip associe les éléments et s'arrête avec l'entrée la plus courte, en ignorant silencieusement les éléments en trop des plus longues.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyi-q-co-comp": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "Seuls ana, cy et di ont un score d'au moins 60. sorted place ces noms dans l'ordre alphabétique.",
  "options": [
   "['ana', 'cy']",
   "['ana', 'cy', 'di']",
   "['cy', 'ana', 'di']",
   "['ana', 'ben', 'cy', 'di']"
  ]
 },
 "question:pyi-q-co-zip": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "zip s'arrête à la liste la plus courte, donc seuls a et b sont associés : deux entrées dont les valeurs totalisent 3.",
  "options": [
   "3 3",
   "2 2",
   "2 3",
   "3 6"
  ]
 },
 "question:pyi-q-finally": {
  "prompt": "Quand le bloc finally d'une instruction try s'exécute-t-il ?",
  "explanation": "finally sert au nettoyage et s'exécute dans tous les cas, même lorsque la fonction retourne depuis try, except ou else.",
  "options": [
   "Toujours, qu'une exception se soit produite ou non",
   "Uniquement lorsqu'une exception s'est produite",
   "Uniquement lorsqu'aucune exception ne s'est produite",
   "Uniquement si le bloc except ne retourne pas"
  ]
 },
 "question:pyi-q-custom-exc": {
  "prompt": "Comment définit-on un type d'exception personnalisé pour son application ?",
  "explanation": "Une sous-classe de Exception vous donne votre propre type que les appelants peuvent intercepter spécifiquement.",
  "options": [
   "Appeler raise Error('name') une fois en haut",
   "Créer une fonction qui renvoie None en cas d'échec",
   "Créer une classe qui hérite de Exception",
   "Ajouter un bloc try sans except"
  ]
 },
 "question:pyi-q-dictreader": {
  "prompt": "Que vous donne csv.DictReader pour chaque ligne de données ?",
  "explanation": "DictReader utilise la première ligne comme noms de champs. Les valeurs sont toujours des chaînes, donc convertissez vous-même les nombres.",
  "options": [
   "Une liste d'entiers",
   "Un dict dont les clés proviennent de la ligne d'en-tête",
   "Un tuple contenant la ligne brute et son numéro",
   "Une seule chaîne pour toute la ligne"
  ]
 },
 "question:pyi-q-json-datetime": {
  "prompt": "Pourquoi json.dumps({'when': datetime.now()}) échoue-t-il ?",
  "explanation": "Le JSON ne gère que les objets, tableaux, chaînes, nombres, booléens et null. Convertissez les dates en chaînes avant la sérialisation.",
  "options": [
   "Les objets datetime ne peuvent qu'être affichés",
   "Le dict a trop peu de clés",
   "dumps n'accepte que des listes",
   "Le JSON n'a pas de type datetime, il faut donc le convertir d'abord, par exemple avec isoformat()"
  ]
 },
 "question:pyi-q-bare-except": {
  "prompt": "Écrire un except: nu qui ignore silencieusement toutes les erreurs est considéré comme une bonne pratique pour des programmes robustes.",
  "explanation": "Cela masque de vrais bogues comme les fautes de frappe et les échecs inattendus. Interceptez les exceptions précises que vous pouvez réellement gérer.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyi-q-stringio": {
  "prompt": "io.StringIO permet de traiter une chaîne en mémoire comme un fichier texte ouvert, ce qui est pratique pour tester du code qui lit des fichiers.",
  "explanation": "StringIO gère read, readline, l'itération et write, donc les fonctions qui acceptent des objets fichier fonctionnent avec lui sans modification.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyi-q-co-try": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "finally affiche d'abord 'end ' (avec une espace finale, sans saut de ligne), puis le -1 renvoyé est affiché, ce qui donne end -1.",
  "options": [
   "end -1",
   "-1",
   "end",
   "end 10"
  ]
 },
 "question:pyi-q-co-json": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "Le premier élément vaut 2 * 5 = 10. Le second n'a pas de prix, donc .get fournit 1, ce qui donne 3 * 1 = 3. Total : 13.",
  "options": [
   "10",
   "13",
   "5",
   "16"
  ]
 },
 "question:pyi-q-self": {
  "prompt": "Dans une définition de méthode comme def deposit(self, amount), qu'est-ce que self ?",
  "explanation": "Quand vous appelez acct.deposit(50), Python passe acct comme premier argument, nommé par convention self.",
  "options": [
   "La classe elle-même",
   "L'instance sur laquelle la méthode a été appelée",
   "Une copie du montant",
   "Un mot réservé facultatif"
  ]
 },
 "question:pyi-q-repr": {
  "prompt": "À quoi sert principalement __repr__ ?",
  "explanation": "__repr__ doit aider au débogage et ressembler idéalement à du code qui recrée l'objet. __str__ est le texte convivial destiné aux utilisateurs.",
  "options": [
   "Une description non ambiguë pour les développeurs, affichée dans les listes et le REPL",
   "Convertir un objet en entier",
   "Exécuter du code quand l'objet est supprimé",
   "Comparer deux objets avec =="
  ]
 },
 "question:pyi-q-composition": {
  "prompt": "Une classe Library stocke plusieurs objets Book dans une liste. De quelle relation s'agit-il ?",
  "explanation": "Contenir d'autres objets comme attributs, c'est de la composition, une relation « a un ». L'héritage sert aux relations « est un ».",
  "options": [
   "Héritage : la bibliothèque est un livre",
   "Redéfinition : la bibliothèque remplace les méthodes du livre",
   "Polymorphisme : les livres deviennent des bibliothèques",
   "Composition : la bibliothèque a des livres"
  ]
 },
 "question:pyi-q-dataclass-default": {
  "prompt": "Comment donner à un champ de dataclass une liste vide comme valeur par défaut ?",
  "explanation": "Une valeur par défaut [] simple est refusée parce qu'elle serait partagée entre les instances. default_factory crée une nouvelle liste pour chacune.",
  "options": [
   "lines: list = []",
   "lines: list = list",
   "lines: list = field(default_factory=list)",
   "lines: list = None[]"
  ]
 },
 "question:pyi-q-class-attr": {
  "prompt": "Une liste définie dans le corps de la classe et modifiée via self est partagée par toutes les instances de la classe.",
  "explanation": "Les attributs de classe vivent sur la classe elle-même. Modifier une liste qui s'y trouve affecte toutes les instances ; les listes propres à chaque objet doivent donc être créées dans __init__.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyi-q-super": {
  "prompt": "Une sous-classe qui définit son propre __init__ doit généralement appeler super().__init__(...) pour que l'initialisation du parent s'exécute quand même.",
  "explanation": "Sinon, les attributs que le parent définit dans __init__ ne seraient jamais créés sur l'instance de la sous-classe.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyi-q-co-class": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "Chaque création incrémente l'attribut de classe partagé. a reçoit l'id 1, b reçoit l'id 2, et le total finit à 2.",
  "options": [
   "1 1 2",
   "1 2 2",
   "2 2 2",
   "1 2 1"
  ]
 },
 "question:pyi-q-co-inherit": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "self.greet() cherche la méthode sur le type réel de l'objet, donc Child().run() utilise la méthode greet redéfinie et donne CHILD, tandis que Base().run() donne BASE.",
  "options": [
   "BASE BASE",
   "CHILD CHILD",
   "CHILD BASE",
   "base child"
  ]
 },
 "question:pyi-q-venv": {
  "prompt": "Quel est l'objectif principal d'un environnement virtuel ?",
  "explanation": "Un venv garde les dépendances séparées, ce qui permet à différents projets d'utiliser différentes versions de bibliothèques sans conflit.",
  "options": [
   "Faire s'exécuter le code Python plus vite",
   "Chiffrer vos fichiers source",
   "Donner à chaque projet son propre ensemble isolé de paquets installés",
   "Exécuter du code sur un serveur distant"
  ]
 },
 "question:pyi-q-timeout": {
  "prompt": "Pourquoi les appels à requests.get doivent-ils inclure un argument timeout ?",
  "explanation": "Un timeout borne l'attente. Il ne réessaie pas ; pour cela, vous devez écrire vous-même une boucle de nouvelle tentative.",
  "options": [
   "Il rend la réponse plus petite",
   "Sans lui, le programme peut attendre indéfiniment un serveur qui ne répond jamais",
   "Il est obligatoire pour analyser du JSON",
   "Il réessaie automatiquement les requêtes échouées"
  ]
 },
 "question:pyi-q-regex-fullmatch": {
  "prompt": "Quelle fonction convient le mieux pour vérifier qu'une chaîne entière, comme un code postal, correspond à un motif ?",
  "explanation": "fullmatch ne réussit que si toute la chaîne respecte le motif. search pourrait ne correspondre qu'à une partie.",
  "options": [
   "re.fullmatch",
   "re.findall",
   "re.split",
   "re.sub"
  ]
 },
 "question:pyi-q-status": {
  "prompt": "Une API REST répond à votre requête GET avec le code d'état 404. Que cela signifie-t-il ?",
  "explanation": "404 signifie introuvable. 200 correspond au succès, 401 à non autorisé et 500 à une erreur du serveur.",
  "options": [
   "La requête a réussi",
   "Vos identifiants ont été rejetés",
   "Le serveur a planté",
   "La ressource demandée est introuvable"
  ]
 },
 "question:pyi-q-assert-input": {
  "prompt": "Vous devriez vous appuyer sur des instructions assert pour valider les données saisies par les utilisateurs, car elles s'exécutent toujours.",
  "explanation": "Les assertions peuvent être désactivées avec python -O ; elles servent donc aux tests et aux vérifications de cohérence. Validez les saisies en levant de vraies exceptions.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyi-q-retry": {
  "prompt": "Il est logique de réessayer une requête après un 503 ou un délai dépassé, mais pas après un 404 causé par une mauvaise URL.",
  "explanation": "Les échecs temporaires peuvent réussir plus tard ; une mauvaise URL échouera à chaque fois, donc réessayer ne fait que perdre du temps.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyi-q-co-regex": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "Le motif ne capture que les chiffres situés après le mot order : 12 et 7. Leur somme est 19, et le 9 après item est ignoré.",
  "options": [
   "28",
   "21",
   "19",
   "12"
  ]
 },
 "question:pyi-q-co-assert": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "L'appel avg([2, 4]) fonctionne, mais les arguments sont évalués avant l'exécution de print, et avg([]) lève AssertionError. Le corps du try n'a rien affiché, donc seul le message apparaît.",
  "options": [
   "3.0 0",
   "failed: empty",
   "3.0",
   "failed: list index"
  ]
 },
 "course:python-professional": {
  "title": "Python professionnel : du code de qualité production",
  "description": "Écrivez du Python de qualité production : générateurs, décorateurs, annotations de types, dataclasses, pytest, journalisation, mise en cache et concurrence, avant de conclure par la conception d'un petit service.",
  "objectives": [
   "Traiter de grands volumes de données de façon paresseuse avec des générateurs et des pipelines d'itérateurs",
   "Créer des décorateurs et des gestionnaires de contexte qui rendent réutilisables les comportements transversaux",
   "Modéliser les données avec des annotations de types, des dataclasses figées, des enums et la composition",
   "Tester, journaliser et configurer vos services pour que les pannes soient diagnosticables",
   "Mesurer les performances et choisir correctement les modèles de cache et de concurrence",
   "Concevoir un petit service de production avec une liste de contrôle de déploiement"
  ]
 },
 "chapter:pyp-advanced-language": {
  "title": "Fonctionnalités avancées du langage",
  "description": "Itérateurs, générateurs, décorateurs, gestionnaires de contexte et modèle de données : la mécanique du langage derrière un code de production propre et économe en mémoire.",
  "objectives": [
   "Traiter de grandes entrées de façon paresseuse avec des itérateurs et des pipelines de générateurs",
   "Écrire des décorateurs avec arguments qui préservent les métadonnées des fonctions",
   "Créer des gestionnaires de contexte avec des classes et contextlib pour un nettoyage fiable",
   "Utiliser les méthodes spéciales (dunder) pour que vos propres types se comportent comme les types natifs"
  ]
 },
 "chapter:pyp-types-structure": {
  "title": "Types et structure",
  "description": "Annotations de types, dataclasses, enums, immutabilité, organisation du projet et conception par composition pour un code qui reste maintenable à mesure qu'il grandit.",
  "objectives": [
   "Annoter le code avec Optional, les génériques et Protocol pour que les vérificateurs de types détectent les bogues tôt",
   "Modéliser la configuration et les données métier avec des dataclasses figées et des enums",
   "Organiser un paquet avec pyproject.toml et des environnements virtuels isolés",
   "Appliquer la composition et de petites interfaces plutôt qu'un héritage profond"
  ]
 },
 "chapter:pyp-reliability": {
  "title": "Fiabilité : tests, erreurs et journalisation",
  "description": "Testez avec pytest, concevez des hiérarchies d'exceptions, journalisez de façon structurée et gérez la configuration et les secrets de manière défensive.",
  "objectives": [
   "Écrire des tests rapides et ciblés avec les fixtures, la paramétrisation et les mocks de pytest",
   "Concevoir des hiérarchies d'exceptions personnalisées et traduire les erreurs de bas niveau aux frontières",
   "Produire des journaux structurés et hiérarchisés par niveau, utiles pendant un incident",
   "Charger la configuration et les secrets en toute sécurité et valider les entrées de façon défensive"
  ]
 },
 "chapter:pyp-performance-concurrency": {
  "title": "Performance et concurrence",
  "description": "Mesurez avant d'optimiser, choisissez les bonnes structures de données, mettez en cache à bon escient, adoptez le bon modèle de concurrence et concevez un petit service de production.",
  "objectives": [
   "Profiler le code avec timeit et cProfile et raisonner sur la complexité algorithmique",
   "Choisir entre collections, heapq, bisect et les ensembles pour supprimer les goulots d'étranglement",
   "Mettre en cache des calculs purs en toute sécurité avec functools.lru_cache",
   "Choisir entre threads, processus et asyncio selon la charge de travail et le GIL",
   "Planifier un petit service de production couvrant la structure, la configuration, la journalisation, les tests et le déploiement"
  ]
 },
 "lesson:pyp-generators": {
  "title": "Itérateurs et générateurs pour traiter des flux de données",
  "summary": "Les générateurs permettent de traiter des entrées de taille arbitraire, un élément à la fois, avec une mémoire constante.",
  "body": "## Pourquoi la paresse compte\n\nVotre service reçoit un journal d'accès de 40 Go et l'on vous demande : « combien d'erreurs 5xx par point d'accès ? ». Si votre premier réflexe est `lines = f.readlines()`, c'est déjà perdu : le processus sera tué pour manque de mémoire bien avant que le travail intéressant ne commence. La réponse en production consiste à traiter les données comme un **flux**, un enregistrement à la fois, et l'outil de Python pour cela est le générateur.\n\n## Le protocole d'itération\n\nUne boucle `for` appelle `iter()` sur un objet, puis appelle `next()` sur le résultat jusqu'à ce que `StopIteration` soit levée. Tout objet doté de `__iter__` et `__next__` est un itérateur. Vous l'écrivez rarement à la main, car une fonction contenant `yield` devient une **fonction génératrice** : l'appeler renvoie un objet générateur, et le corps ne s'exécute que lorsque quelqu'un demande la valeur suivante.\n\n```python\ndef countdown(n):\n    print(\"starting\")\n    while n > 0:\n        yield n\n        n -= 1\n    print(\"done\")\n\ngen = countdown(2)\nprint(\"created\")\nprint(next(gen))\nprint(next(gen))\nfor _ in gen:\n    pass\n```\n\n```text\ncreated\nstarting\n2\n1\ndone\n```\n\nRemarquez que « starting » s'affiche après « created ». Rien ne s'exécute avant le premier `next()`. L'exécution se met en pause à chaque `yield`, en conservant toutes les variables locales, puis reprend juste après.\n\n## Des pipelines de générateurs\n\nLe véritable intérêt est la composition. Chaque étape prend un itérable et produit des éléments transformés, de sorte que tout le pipeline ne garde qu'un seul enregistrement en mémoire à la fois.\n\n```python\ndef read_lines(path):\n    with open(path, encoding=\"utf-8\") as f:\n        for line in f:          # file objects are lazy iterators\n            yield line.rstrip(\"\\n\")\n\ndef only_errors(lines):\n    for line in lines:\n        if \" 500 \" in line or \" 502 \" in line:\n            yield line\n\ndef endpoint(lines):\n    for line in lines:\n        yield line.split()[6]    # the request path in common log format\n\nfrom collections import Counter\n# nothing is read until Counter starts consuming\ncounts = Counter(endpoint(only_errors(read_lines(\"access.log\"))))\nprint(counts.most_common(3))\n```\n\nChaque fonction est minuscule, testable avec une simple liste en entrée, et réutilisable. Ce dernier point est important : comme les étapes acceptent n'importe quel itérable, vos tests unitaires passent `[\"line one\", \"line two\"]` sans jamais toucher au système de fichiers.\n\n> Astuce : Concevez les étapes du pipeline pour qu'elles acceptent un itérable et renvoient un générateur. Évitez de prendre un nom de fichier au milieu de la chaîne : seule la première étape doit savoir d'où viennent les données.\n\n## Expressions génératrices\n\nPour les écritures en une ligne, utilisez une expression génératrice : des parenthèses au lieu de crochets.\n\n```python\ntotal = sum(len(line) for line in lines)      # no intermediate list\nhas_error = any(\"ERROR\" in line for line in lines)  # stops at the first match\n```\n\n`any` et `all` court-circuitent : avec un générateur, ils cessent de lire dès que la réponse est connue. C'est une vraie économie sur un grand flux.\n\n## itertools : la boîte à outils standard\n\nAvant d'écrire une étape personnalisée, consultez `itertools`. `islice` prend les N premiers éléments de n'importe quel itérateur, `chain` concatène des flux, et `batched` (Python 3.12+) regroupe les éléments en tuples, idéal pour les insertions en masse dans une base de données.\n\n```python\nfrom itertools import islice\n\ndef first(n, iterable):\n    return list(islice(iterable, n))\n\nprint(first(3, countdown(10)))\n```\n\n```text\nstarting\n[10, 9, 8]\n```\n\n## yield from et send\n\n`yield from other` délègue à un sous-générateur, ce qui est pratique pour aplatir des structures imbriquées comme les résultats paginés d'une API : `for page in pages: yield from page[\"items\"]`. Les générateurs peuvent aussi recevoir des valeurs via `send()`, mais dans le code moderne ce rôle est surtout tenu par `async` et par les classes ; n'y recourez que si vous avez vraiment besoin d'une machine à états de type coroutine.\n\n## Pièges\n\n> Erreur : Parcourir un générateur deux fois. Un générateur est épuisé après un passage ; la seconde boucle ne voit silencieusement rien.\n\n```python\nsquares = (x * x for x in range(3))\nprint(list(squares))\nprint(list(squares))\n```\n\n```text\n[0, 1, 4]\n[]\n```\n\nSi vous avez besoin de plusieurs passages, conservez soit une source recréable (une fonction qui renvoie un nouveau générateur), soit matérialisez-le une fois avec `list()` lorsque les données sont petites.\n\n> Erreur : Appeler `len()` ou indexer un générateur. Il n'a ni longueur ni accès aléatoire. Si vous avez besoin de l'un ou de l'autre, il vous faut une liste, pas un flux.\n\nUn autre piège, plus discret, concerne la libération des ressources. Un générateur qui ouvre un fichier dans un bloc `with` le libère lorsqu'il se termine ou est ramassé par le ramasse-miettes. Si un consommateur abandonne le générateur en cours de route, appelez `.close()` (ou laissez-le sortir de la portée) pour que le nettoyage du bloc `with` s'exécute rapidement.\n\n## Quand ne pas utiliser un générateur\n\nLes générateurs échangent de la commodité contre de la paresse. Si les données sont petites, une liste est plus simple, plus facile à déboguer (on peut l'afficher) et réitérable. Utilisez des générateurs quand l'entrée est volumineuse, non bornée (une socket, une file) ou coûteuse à produire et que vous pouvez vous arrêter tôt. En code de production, cela décrit plus d'entrées qu'on ne le croit : fichiers de journaux, curseurs de base de données, exports CSV et API paginées."
 },
 "lesson:pyp-decorators": {
  "title": "Décorateurs : réessais, arguments et functools.wraps",
  "summary": "Les décorateurs enveloppent des fonctions pour ajouter un comportement transversal, comme les réessais, sans toucher à la logique métier.",
  "body": "## Un décorateur est simplement une fonction qui renvoie une fonction\n\nLa syntaxe `@` n'est que du sucre syntaxique. Ceci :\n\n```python\n@log_calls\ndef fetch(url): ...\n```\n\nsignifie exactement `fetch = log_calls(fetch)`. Un décorateur prend un objet appelable et renvoie un remplaçant, généralement une fonction enveloppe qui fait quelque chose avant et après l'appel de l'original. C'est le bon endroit pour les préoccupations transversales : réessais, mesure du temps, vérifications d'authentification, mise en cache, métriques. La logique métier reste propre et chaque préoccupation vit à un seul endroit, testé.\n\n## La forme de base, et pourquoi wraps est obligatoire\n\n```python\nimport functools\n\ndef log_calls(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f\"calling {func.__name__}\")\n        return func(*args, **kwargs)\n    return wrapper\n\n@log_calls\ndef add(a, b):\n    \"Add two numbers.\"\n    return a + b\n\nprint(add(1, 2))\nprint(add.__name__, \"-\", add.__doc__)\n```\n\n```text\ncalling add\n3\nadd - Add two numbers.\n```\n\nSans `@functools.wraps(func)`, le nom serait `wrapper` et la docstring aurait disparu. Cela casse les débogueurs, les messages de journal, les outils de documentation et les frameworks qui inspectent les noms. `wraps` définit aussi `__wrapped__`, qui permet aux outils d'atteindre la fonction d'origine.\n\n> Important : Utilisez toujours `functools.wraps` dans un décorateur. Il n'y a aucun inconvénient, et les symptômes de son oubli apparaissent loin de la cause.\n\nUtilisez `*args, **kwargs` dans l'enveloppe pour qu'elle fonctionne avec n'importe quelle signature, et renvoyez toujours le résultat de la fonction enveloppée. Oublier `return` est le bogue classique qui fait renvoyer `None` à toutes les fonctions décorées.\n\n## Décorateurs avec arguments\n\nPour écrire `@retry(times=3)`, il faut une couche de plus. `retry(times=3)` est un appel qui renvoie le véritable décorateur.\n\n```python\nimport functools, time\n\ndef retry(times=3, delay=0.5, exceptions=(ConnectionError, TimeoutError)):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            for attempt in range(1, times + 1):\n                try:\n                    return func(*args, **kwargs)\n                except exceptions as exc:\n                    if attempt == times:\n                        raise                      # out of attempts: surface it\n                    wait = delay * 2 ** (attempt - 1)   # exponential backoff\n                    print(f\"attempt {attempt} failed ({exc}); retrying in {wait}s\")\n                    time.sleep(wait)\n        return wrapper\n    return decorator\n\ncalls = {\"n\": 0}\n\n@retry(times=3, delay=0.01)\ndef flaky_api():\n    calls[\"n\"] += 1\n    if calls[\"n\"] < 3:\n        raise ConnectionError(\"upstream reset\")\n    return \"ok\"\n\nprint(flaky_api())\n```\n\n```text\nattempt 1 failed (upstream reset); retrying in 0.01s\nattempt 2 failed (upstream reset); retrying in 0.02s\nok\n```\n\nTrois décisions de ce code méritent d'être reprises. Premièrement, ne réessayez que des **exceptions précises** qui sont transitoires ; réessayer une `ValueError` ne fait que répéter un bogue. Deuxièmement, relancez l'exception d'origine à la dernière tentative, avec un `raise` nu, pour que la trace d'appels reste intacte. Troisièmement, utilisez un backoff exponentiel pour ne pas martyriser un service en difficulté. En production, ajoutez une gigue aléatoire pour que de nombreux clients ne réessaient pas tous en même temps, et assurez-vous que l'opération est **idempotente** ; réessayer un paiement sans clé d'idempotence peut débiter deux fois.\n\n> Astuce : Faites de la fonction de pause un paramètre (`sleep=time.sleep`) pour que les tests puissent passer une fausse fonction et s'exécuter instantanément. Les tests qui dorment réellement sont lents et instables.\n\n## Décorateurs à base de classes et empilement\n\nQuand un décorateur a besoin d'un état, une classe avec `__call__` peut être plus claire que des fermetures. Les décorateurs peuvent aussi s'empiler ; ils s'appliquent de bas en haut.\n\n```python\n@timed\n@retry(times=2)\ndef sync_orders(): ...\n# equivalent to: sync_orders = timed(retry(times=2)(sync_orders))\n```\n\nIci, `timed` mesure le temps total, réessais compris. Inversez l'ordre et il chronométrerait chaque tentative séparément ; l'ordre est une décision de conception, réfléchissez-y.\n\n## Décorer des méthodes et garder la signature fidèle\n\nComme l'enveloppe prend `*args`, elle fonctionne aussi sur les méthodes ; `self` est simplement le premier argument positionnel. Pour les vérificateurs de types, annotez avec `ParamSpec` et `TypeVar` (traités dans le chapitre suivant) afin que les fonctions décorées conservent leur signature au lieu de devenir `Callable[..., Any]`.\n\n## Décorateurs d'enregistrement\n\nUn décorateur n'a pas besoin d'envelopper quoi que ce soit. Il peut enregistrer la fonction et la renvoyer inchangée, ce qui est la manière dont la plupart des systèmes de plugins et des frameworks web associent des noms à des gestionnaires.\n\n```python\nHANDLERS = {}\n\ndef handler(event_type):\n    def register(func):\n        HANDLERS[event_type] = func\n        return func          # unchanged\n    return register\n\n@handler(\"user.created\")\ndef send_welcome(event): ...\n```\n\n> Erreur : Décorer avec une valeur par défaut mutable ou un état partagé par accident. Un compteur défini dans la fonction décoratrice externe n'est partagé par toutes les fonctions décorées que si vous l'y placez ; créez l'état propre à chaque fonction dans `decorator(func)`, pas au-dessus.\n\n## Résumé\n\nUn décorateur est une fonction qui prend une fonction et en renvoie une. Utilisez `functools.wraps` à chaque fois, transmettez `*args, **kwargs`, renvoyez le résultat, et ajoutez un niveau d'imbrication quand le décorateur prend des paramètres. Gardez les décorateurs petits et à responsabilité unique, et injectez les collaborateurs comme `sleep` pour qu'ils restent testables."
 },
 "lesson:pyp-context-managers-datamodel": {
  "title": "Gestionnaires de contexte et modèle de données",
  "summary": "Les gestionnaires de contexte garantissent le nettoyage, et les méthodes spéciales (dunder) permettent à vos classes de s'intégrer à la syntaxe de Python.",
  "body": "## Un nettoyage qu'on ne peut pas oublier\n\nChaque ressource a un cycle de vie : les fichiers sont ouverts puis fermés, les verrous sont acquis puis libérés, les transactions commencent puis sont validées ou annulées. Le code qui compte sur le fait de penser à appeler `close()` fuit dans le cas défavorable. L'instruction `with` lie le nettoyage à un bloc de code, de sorte qu'il s'exécute même si une exception est levée.\n\n## Le protocole : __enter__ et __exit__\n\n```python\nimport time\n\nclass Timer:\n    def __init__(self, label, clock=time.perf_counter):\n        self.label = label\n        self.clock = clock\n        self.elapsed = None\n\n    def __enter__(self):\n        self.start = self.clock()\n        return self                    # bound by \"as\"\n\n    def __exit__(self, exc_type, exc, tb):\n        self.elapsed = self.clock() - self.start\n        print(f\"{self.label}: {self.elapsed:.3f}s\")\n        return False                   # do not swallow exceptions\n\nwith Timer(\"load\") as t:\n    sum(range(1_000_000))\n```\n\n```text\nload: 0.021s\n```\n\n(Le nombre sera différent sur votre machine.) `__exit__` reçoit le type de l'exception, sa valeur et la trace d'appels, ou trois valeurs `None` en cas de succès. Renvoyer une valeur « vraie » **supprime** l'exception. C'est parfois ce que l'on veut (un utilitaire de type `suppress`) mais c'est dangereux par défaut ; renvoyez donc `False` ou `None` sauf raison claire.\n\nRemarquez l'horloge `clock` injectée. Un minuteur qui code en dur `time.perf_counter` ne peut pas être testé de façon déterministe ; un minuteur qui accepte une horloge peut être piloté par une fausse horloge dans les tests.\n\n## contextlib.contextmanager\n\nUne classe est lourde quand tout ce que vous voulez, c'est préparer, céder, démonter. Le décorateur `@contextmanager` transforme un générateur en gestionnaire de contexte. Le code avant `yield` correspond à `__enter__` ; le code après correspond à `__exit__`.\n\n```python\nfrom contextlib import contextmanager\n\n@contextmanager\ndef transaction(conn):\n    try:\n        yield conn\n    except Exception:\n        conn.rollback()\n        raise\n    else:\n        conn.commit()\n```\n\n> Important : Entourez le `yield` d'un `try/finally` (ou `try/except`) quand le nettoyage doit s'exécuter en cas d'erreur. Si le corps lève une exception, elle est injectée dans votre générateur à la ligne du `yield` ; sans `try`, le code après `yield` ne s'exécute jamais.\n\n## Outils utiles de contextlib\n\n- `suppress(FileNotFoundError)` ignore proprement une exception précise.\n- `ExitStack` gère un nombre dynamique de contextes, par exemple ouvrir tous les fichiers d'une liste en garantissant qu'ils sont tous fermés.\n- `redirect_stdout` capture la sortie affichée, ce qui est pratique dans les tests.\n- `closing(obj)` appelle `.close()` pour les objets qui en ont une mais ne sont pas des gestionnaires de contexte.\n\n```python\nfrom contextlib import ExitStack\n\ndef merge(paths):\n    with ExitStack() as stack:\n        files = [stack.enter_context(open(p)) for p in paths]\n        for f in files:\n            yield from f\n```\n\nSi l'ouverture du troisième fichier échoue, les deux premiers sont tout de même fermés. Le faire à la main exige un enchevêtrement de blocs `try` imbriqués.\n\n## Le modèle de données : les méthodes dunder\n\nLa syntaxe de Python est un ensemble de points d'accroche. `len(x)` appelle `x.__len__()`, `x[i]` appelle `__getitem__`, `a + b` appelle `__add__`, `with` appelle `__enter__`. Les implémenter donne à vos classes un aspect natif.\n\n```python\nclass Page:\n    def __init__(self, items):\n        self._items = list(items)\n\n    def __len__(self):\n        return len(self._items)\n\n    def __getitem__(self, index):\n        return self._items[index]\n\n    def __repr__(self):\n        return f\"Page({self._items!r})\"\n\np = Page([\"a\", \"b\", \"c\"])\nprint(len(p), p[1], list(p), \"b\" in p)\nprint(p)\n```\n\n```text\n3 b ['a', 'b', 'c'] True\nPage(['a', 'b', 'c'])\n```\n\nEn définissant seulement `__len__` et `__getitem__`, nous avons obtenu gratuitement l'itération et `in`, grâce à l'ancien protocole de séquence.\n\n## repr, eq et hash\n\n- Définissez toujours `__repr__` ; c'est ce que vous voyez dans les journaux et les débogueurs. Visez quelque chose qui ressemble à l'appel du constructeur.\n- `__str__` est la version conviviale pour les utilisateurs finaux ; en son absence, `str()` se rabat sur `__repr__`.\n- Si vous définissez `__eq__`, Python met `__hash__` à `None`, ce qui rend les instances non hachables. Définissez les deux de façon cohérente, ou utilisez une dataclass figée, qui gère cela correctement.\n- Renvoyez `NotImplemented` (sans lever d'exception) depuis les opérateurs binaires lorsque l'autre type n'est pas pris en charge, afin que Python puisse essayer l'opération réfléchie.\n\n```python\nclass Money:\n    def __init__(self, cents):\n        self.cents = cents\n    def __add__(self, other):\n        if not isinstance(other, Money):\n            return NotImplemented\n        return Money(self.cents + other.cents)\n    def __eq__(self, other):\n        return isinstance(other, Money) and self.cents == other.cents\n    def __hash__(self):\n        return hash(self.cents)\n    def __repr__(self):\n        return f\"Money({self.cents})\"\n\nprint(Money(150) + Money(250))\nprint(Money(5) == Money(5), len({Money(5), Money(5)}))\n```\n\n```text\nMoney(400)\nTrue 1\n```\n\n> Erreur : Surcharger les opérateurs par coquetterie. `a + b` doit signifier quelque chose d'évident. Si un lecteur a besoin de la définition de la classe pour deviner ce que fait `+`, utilisez plutôt une méthode nommée.\n\nLe modèle de données est la raison pour laquelle des bibliothèques comme pandas et Django paraissent naturelles : elles implémentent ces points d'accroche. Utilisez-le pour les types qui se comportent réellement comme des types natifs : collections, nombres, ressources. Pour tout le reste, de simples méthodes sont plus claires."
 },
 "lesson:pyp-type-hints": {
  "title": "Annotations de types : Optional, génériques et Protocol",
  "summary": "Les annotations de types transforment des contrats implicites en contrats vérifiables, et détectent toute une classe de bogues avant l'exécution.",
  "body": "## Ce que sont les annotations, et ce qu'elles ne sont pas\n\nLes annotations de types sont des annotations que Python stocke mais n'applique pas. Leur valeur vient des outils : un vérificateur comme mypy ou pyright les lit et signale les incohérences en CI, et les éditeurs les utilisent pour l'autocomplétion et le refactoring sûr. Dans une base de code à plusieurs contributeurs, les annotations sont une documentation qui ne peut pas devenir obsolète en silence.\n\nL'approche pragmatique : annotez chaque signature de fonction publique et chaque attribut de classe, laissez l'inférence gérer les variables locales, et exécutez un vérificateur en CI. Inutile de viser 100 % de couverture dès le premier jour ; commencez par les modules qui changent le plus.\n\n```python\ndef total_cents(prices: list[float], tax_rate: float = 0.0) -> int:\n    return round(sum(prices) * (1 + tax_rate) * 100)\n```\n\nDepuis Python 3.9, vous pouvez écrire directement `list[float]` et `dict[str, int]` ; depuis 3.10, `int | None` remplace `Optional[int]`.\n\n## Optional signifie « peut valoir None »\n\n`str | None` est l'annotation la plus précieuse, car `None` est la source du plantage d'exécution le plus courant en Python. Le vérificateur vous oblige à le gérer.\n\n```python\ndef find_user(user_id: int) -> dict | None:\n    return USERS.get(user_id)\n\nuser = find_user(7)\nprint(user[\"name\"])      # checker error: user may be None\nif user is not None:\n    print(user[\"name\"])  # fine: narrowed to dict\n```\n\n> Erreur : Écrire `name: str = None`. C'est un mensonge : le type dit str mais la valeur est None. Écrivez `name: str | None = None` et gérez les deux cas.\n\n## Génériques : écrire la logique une seule fois\n\nQuand une fonction marche pour n'importe quel type d'élément mais relie l'entrée à la sortie, utilisez une `TypeVar`. Une fonction qui renvoie le premier élément doit renvoyer le type de ce qui se trouve à l'intérieur :\n\n```python\nfrom typing import TypeVar, Sequence\n\nT = TypeVar(\"T\")\n\ndef first_or(items: Sequence[T], default: T) -> T:\n    return items[0] if items else default\n\nn = first_or([1, 2, 3], 0)       # checker infers int\ns = first_or([\"a\"], \"\")          # checker infers str\n```\n\nPython 3.12 ajoute une syntaxe plus courte, `def first_or[T](items: Sequence[T], default: T) -> T`, avec la même signification. Les classes génériques fonctionnent de la même manière : `class Repository(Generic[T])` vous donne un `Repository[User]` dont le vérificateur sait qu'il renvoie des objets `User`.\n\nPréférez des types de paramètres abstraits et des types de retour concrets. Acceptez `Sequence`, `Iterable` ou `Mapping` pour que les appelants puissent passer ce qu'ils ont ; renvoyez une `list` ou un `dict` pour qu'ils sachent ce qu'ils reçoivent.\n\n## Protocol : le typage structurel\n\nL'héritage oblige chaque implémentation à importer et à dériver votre classe de base. Un `Protocol` décrit au contraire la **forme** qu'un objet doit avoir, et tout ce qui y correspond est accepté. C'est du duck typing statique, excellent pour le découplage.\n\n```python\nfrom typing import Protocol\n\nclass Notifier(Protocol):\n    def send(self, to: str, message: str) -> None: ...\n\nclass EmailNotifier:\n    def send(self, to: str, message: str) -> None:\n        print(f\"email to {to}: {message}\")\n\nclass FakeNotifier:\n    def __init__(self) -> None:\n        self.sent: list[tuple[str, str]] = []\n    def send(self, to: str, message: str) -> None:\n        self.sent.append((to, message))\n\ndef alert_oncall(notifier: Notifier, text: str) -> None:\n    notifier.send(\"oncall@example.com\", text)\n\nalert_oncall(EmailNotifier(), \"disk full\")\nfake = FakeNotifier()\nalert_oncall(fake, \"disk full\")\nprint(fake.sent)\n```\n\n```text\nemail to oncall@example.com: disk full\n[('oncall@example.com', 'disk full')]\n```\n\nAucune des deux classes ne mentionne `Notifier`, et pourtant les deux passent la vérification de types. La fonction dépend d'une toute petite interface qui vous appartient, de sorte que les tests injectent un faux objet sans bibliothèque de mocks.\n\n> Astuce : Définissez les protocoles à l'endroit où ils sont utilisés (dans le module qui les consomme), et limitez-les à une ou deux méthodes. Les petits protocoles sont faciles à satisfaire et difficiles à mal utiliser.\n\n## Autres annotations à connaître\n\n- `Callable[[int, str], bool]` type les paramètres de fonction, comme les rappels et les stratégies.\n- `Literal[\"json\", \"csv\"]` restreint une valeur à des constantes précises et permet une vérification exhaustive.\n- `TypedDict` décrit les clés d'un dictionnaire issu de JSON, quand vous ne pouvez pas encore le convertir en classe.\n- `Final` marque un nom qui ne doit pas être réaffecté.\n- `Any` désactive le vérificateur pour cette valeur. Utilisez `object` quand vous voulez dire « n'importe quoi, mais je vérifierai avant d'utiliser ».\n\n## Utiliser un vérificateur de façon pragmatique\n\nExécutez `mypy --strict` sur le nouveau code, et une configuration plus souple sur le code hérité, avec des dérogations par module dans `pyproject.toml`. Considérez `# type: ignore` comme un marqueur de dette : ajoutez toujours le code d'erreur précis et un commentaire expliquant pourquoi. Quand une bibliothèque tierce n'a pas d'annotations, il existe souvent un paquet de stubs (nommé `types-<library>`).\n\nRappelez-vous que les annotations ne coûtent rien à l'exécution, mais ne protègent rien non plus à l'exécution. Les données qui franchissent une frontière de confiance, comme le JSON d'une requête, exigent toujours une vraie validation ; les annotations ne décrivent que ce que vous croyez s'être produit."
 },
 "lesson:pyp-dataclasses-enums": {
  "title": "Dataclasses, enums et immutabilité",
  "summary": "Les dataclasses figées et les enums vous donnent des objets métier validés et auto-documentés, avec presque aucun code répétitif.",
  "body": "## Supprimer le code répétitif\n\nUne classe ordinaire qui contient des données a besoin de `__init__`, `__repr__` et `__eq__`, fastidieux et faciles à mal écrire de manière subtile. Le décorateur `@dataclass` les génère à partir des champs annotés.\n\n```python\nfrom dataclasses import dataclass, field\n\n@dataclass\nclass Job:\n    name: str\n    retries: int = 3\n    tags: list[str] = field(default_factory=list)\n\nj = Job(\"nightly-export\")\nprint(j)\nprint(j == Job(\"nightly-export\"))\n```\n\n```text\nJob(name='nightly-export', retries=3, tags=[])\nTrue\n```\n\n> Erreur : Utiliser une valeur par défaut mutable comme `tags: list[str] = []`. Les dataclasses la refusent avec une ValueError, car chaque instance partagerait la même liste. Utilisez `field(default_factory=list)`.\n\n## Dataclasses figées et immutabilité\n\nL'état partagé mutable est une cause majeure de bogues : quelque chose modifie l'objet alors qu'une autre partie du programme le suppose stable. `@dataclass(frozen=True)` fait lever `FrozenInstanceError` à l'affectation et, avec `eq=True`, génère `__hash__`, de sorte que les instances peuvent servir de clés de dictionnaire ou d'éléments d'ensemble.\n\n```python\n@dataclass(frozen=True)\nclass Endpoint:\n    host: str\n    port: int = 443\n\ne = Endpoint(\"api.example.com\")\ntry:\n    e.port = 80\nexcept Exception as exc:\n    print(type(exc).__name__)\n\nfrom dataclasses import replace\nstaging = replace(e, host=\"staging.example.com\")\nprint(staging)\n```\n\n```text\nFrozenInstanceError\nEndpoint(host='staging.example.com', port=443)\n```\n\n`replace()` crée une copie modifiée, c'est la manière immuable de « changer » une valeur. Notez que le gel est superficiel : une dataclass figée contenant une liste autorise encore `obj.items.append(...)`. Pour une véritable immutabilité, stockez un `tuple` ou un `frozenset`.\n\n## Validation avec __post_init__\n\nLe `__init__` généré appelle ensuite `__post_init__`, qui est l'endroit où valider et normaliser. Échouer dès la construction signifie qu'un objet invalide ne peut jamais exister.\n\n```python\n@dataclass(frozen=True)\nclass Settings:\n    port: int\n    hosts: tuple[str, ...] = ()\n\n    def __post_init__(self):\n        if not 1 <= self.port <= 65535:\n            raise ValueError(f\"port out of range: {self.port}\")\n```\n\nDans une classe figée, pour normaliser un champ dans `__post_init__`, vous devez contourner le gel avec `object.__setattr__(self, \"name\", value)`. Cela a l'air d'un contournement, mais c'est l'approche documentée, et elle est acceptable si elle n'est utilisée que dans post-init.\n\n## Charger la configuration dans des objets typés\n\nUn schéma réaliste : analyser le fichier de configuration en dictionnaire, puis le convertir une seule fois en dataclass figée au démarrage. Le reste du code reçoit un objet validé, et non un dictionnaire approximatif plein de clés textuelles.\n\n```python\n@dataclass(frozen=True)\nclass DbConfig:\n    host: str\n    port: int = 5432\n    pool_size: int = 5\n\n    @classmethod\n    def from_dict(cls, data: dict) -> \"DbConfig\":\n        return cls(**data)      # unknown keys raise TypeError: good\n\ncfg = DbConfig.from_dict({\"host\": \"db.internal\", \"pool_size\": 10})\nprint(cfg)\n```\n\n```text\nDbConfig(host='db.internal', port=5432, pool_size=10)\n```\n\nLes fautes de frappe dans les clés de configuration échouent bruyamment au démarrage au lieu d'être ignorées en silence en production.\n\n## Enums : un ensemble fermé de choix\n\nDes chaînes comme `\"pending\"` éparpillées dans le code invitent à des fautes de frappe qu'aucun outil ne détecte. Une `Enum` rend les valeurs autorisées explicites et vérifiables.\n\n```python\nfrom enum import Enum\n\nclass Status(Enum):\n    PENDING = \"pending\"\n    ACTIVE = \"active\"\n    CLOSED = \"closed\"\n\nprint(Status(\"active\"))\nprint(Status.ACTIVE.value)\nprint([s.name for s in Status])\ntry:\n    Status(\"archived\")\nexcept ValueError as exc:\n    print(exc)\n```\n\n```text\nStatus.ACTIVE\nactive\n['PENDING', 'ACTIVE', 'CLOSED']\n'archived' is not a valid Status\n```\n\nConvertir un texte externe avec `Status(value)` fait aussi office de validation. Comparez les membres avec `is` ou `==`, jamais par leur valeur textuelle. Utilisez `StrEnum` (3.11+) quand les membres doivent se comporter comme des chaînes, par exemple lors de la sérialisation en JSON, et `auto()` quand les valeurs importent peu.\n\n## Quoi utiliser et quand\n\n- **dataclass** : données structurées avec un comportement limité. Prenez `frozen=True` par défaut, sauf raison de muter.\n- **NamedTuple** : enregistrements légers, immuables et dépaquetables, comme une paire `(lat, lon)`.\n- **TypedDict** : décrire les dictionnaires reçus de l'extérieur.\n- **classe ordinaire** : quand l'objet gère des ressources ou des invariants complexes.\n\n> Astuce : Ajoutez `slots=True` (3.10+) à une dataclass que vous créez en grand nombre. Cela réduit la mémoire par instance et bloque les fautes de frappe accidentelles sur les attributs.\n\nDes valeurs immuables, construites validées et transmises librement, éliminent des catégories entières de code défensif et rendent les programmes concurrents beaucoup plus faciles à raisonner."
 },
 "lesson:pyp-project-structure": {
  "title": "Organisation du projet, dépendances et composition",
  "summary": "Des paquets propres, des environnements isolés et une conception par composition gardent une base de code facile à faire évoluer.",
  "body": "## Une organisation qui passe à l'échelle\n\nUn projet de production typique ressemble à ceci :\n\n```text\norders-service/\n  pyproject.toml\n  README.md\n  src/\n    orders/\n      __init__.py\n      config.py\n      domain.py\n      storage.py\n      api.py\n      __main__.py\n  tests/\n    test_domain.py\n    test_api.py\n```\n\nL'organisation `src/` vous oblige à installer le paquet avant de l'importer, ce qui révèle les erreurs de packaging qu'une organisation à plat dissimule (comme des tests qui ne passent que parce que le répertoire de travail se trouvait par hasard dans le chemin). Gardez les tests hors du paquet, en reproduisant sa structure.\n\nRegroupez les modules par **responsabilité**, pas par type : `domain.py` contient les règles métier sans entrées/sorties, `storage.py` dialogue avec la base de données, `api.py` gère le HTTP. Les dépendances doivent pointer vers l'intérieur : l'API dépend du domaine ; le domaine ne dépend de rien.\n\n> Erreur : Les imports circulaires (`a` importe `b`, `b` importe `a`). Ils signalent un défaut de conception. Déplacez l'élément commun dans un troisième module, ou dépendez d'un Protocol plutôt que de la classe concrète.\n\n## Environnements virtuels et pyproject.toml\n\nUn **environnement virtuel** est un répertoire isolé contenant ses propres liens vers l'interpréteur Python et ses propres paquets installés. En avoir un par projet évite les conflits de versions entre applications. Le déroulement dans un terminal :\n\n```text\npython -m venv .venv\nsource .venv/bin/activate\npip install -e \".[dev]\"\n```\n\n`pyproject.toml` est l'unique source de vérité pour les métadonnées du projet, les dépendances et la configuration des outils :\n\n```text\n[project]\nname = \"orders-service\"\nversion = \"1.4.0\"\nrequires-python = \">=3.11\"\ndependencies = [\"httpx>=0.27,<1.0\"]\n\n[project.optional-dependencies]\ndev = [\"pytest\", \"mypy\", \"ruff\"]\n\n[tool.pytest.ini_options]\ntestpaths = [\"tests\"]\n```\n\nDéclarez des **intervalles** pour les bibliothèques (afin qu'elles restent compatibles avec les autres) mais **épinglez des versions exactes** pour les applications que vous déployez, à l'aide d'un fichier de verrouillage généré par un outil comme pip-tools, uv ou Poetry. Des installations reproductibles signifient que la version que vous avez testée est celle que vous livrez. Séparez les dépendances d'exécution de celles de développement, et gardez la liste d'exécution courte, car chaque dépendance est un risque pour la sécurité et la maintenance.\n\n## La composition plutôt que l'héritage\n\nL'héritage couple une sous-classe aux détails internes de son parent, et les hiérarchies profondes deviennent fragiles. La composition construit le comportement en donnant des collaborateurs à un objet.\n\n```python\nclass OrderService:\n    def __init__(self, repo, notifier, clock):\n        self._repo = repo\n        self._notifier = notifier\n        self._clock = clock\n\n    def place(self, order):\n        order.placed_at = self._clock()\n        self._repo.save(order)\n        self._notifier.send(order.email, \"Order received\")\n```\n\nCette classe ne sait pas si `repo` est PostgreSQL ou un dictionnaire, ni si `notifier` envoie un e-mail ou enregistre les appels. C'est l'idée d'**inversion des dépendances** de SOLID : la politique de haut niveau dépend d'abstractions (un Protocol, vu dans les leçons précédentes), et les détails concrets sont fournis de l'extérieur, généralement à un seul endroit appelé racine de composition, comme `main()`.\n\nLes autres principes SOLID se traduisent bien en Python, concrètement :\n\n- **Responsabilité unique** : un module ou une classe n'a qu'une seule raison de changer. Si sa description exige « et », découpez-le.\n- **Ouvert/fermé** : ajoutez du comportement en ajoutant du code (un nouveau plugin) plutôt qu'en modifiant une chaîne `if/elif` qui grossit.\n- **Ségrégation des interfaces** : de petits protocoles d'une ou deux méthodes.\n- **Substitution de Liskov** : toute implémentation d'un protocole doit être utilisable là où le protocole est attendu, sans surprise.\n\n## Un registre de plugins\n\nLe principe ouvert/fermé en pratique : un registre d'exporteurs auquel de nouveaux formats s'ajoutent sans toucher au répartiteur.\n\n```python\nEXPORTERS = {}\n\ndef exporter(name):\n    def register(cls):\n        EXPORTERS[name] = cls\n        return cls\n    return register\n\n@exporter(\"csv\")\nclass CsvExporter:\n    def export(self, rows):\n        return \"\\n\".join(\",\".join(map(str, r)) for r in rows)\n\ndef export(name, rows):\n    try:\n        cls = EXPORTERS[name]\n    except KeyError:\n        raise ValueError(f\"unknown exporter {name!r}; known: {sorted(EXPORTERS)}\") from None\n    return cls().export(rows)\n\nprint(export(\"csv\", [(1, 2), (3, 4)]))\n```\n\n```text\n1,2\n3,4\n```\n\nAjouter un exporteur JSON revient à écrire une classe décorée. Le message d'erreur utile qui liste les noms connus est un petit détail qui fait gagner un vrai temps de débogage.\n\n## Restez proportionné\n\n> Important : Ne construisez pas d'abstractions avant d'avoir deux implémentations réelles. Un Protocol avec une seule implémentation et sans double de test n'est que de l'indirection. Commencez concret, extrayez une interface quand le second usage apparaît.\n\nUne bonne structure se juge au coût du prochain changement : changer de base de données, ajouter un format d'export, tester des règles métier sans réseau. La composition, les petites interfaces et une configuration typée et validée sont les habitudes qui maintiennent ce coût bas."
 },
 "lesson:pyp-testing-pytest": {
  "title": "Tester avec pytest : fixtures, parametrize et mocks",
  "summary": "Les bons tests sont petits, déterministes et isolent votre logique des dépendances lentes ou instables.",
  "body": "## À quoi servent les tests\n\nLes tests permettent de modifier le code de production sans crainte. Une bonne suite est rapide (des secondes, pas des minutes), déterministe (même résultat à chaque exécution) et ciblée (un échec vous dit où est le bogue). La façon la plus courante dont les suites se dégradent, ce sont des tests lents et instables qui dépendent du réseau, de l'horloge ou d'un état partagé ; l'essentiel du métier consiste donc à **isoler** votre logique de ces éléments.\n\n## Bases de pytest\n\npytest découvre les fichiers nommés `test_*.py` et les fonctions nommées `test_*`. Vous écrivez de simples `assert` ; en cas d'échec, pytest affiche les valeurs des deux côtés.\n\n```python\n# tests/test_pricing.py\nfrom orders.pricing import apply_discount\n\ndef test_discount_reduces_price():\n    assert apply_discount(1000, percent=10) == 900\n\ndef test_discount_rejects_negative_percent():\n    import pytest\n    with pytest.raises(ValueError, match=\"percent\"):\n        apply_discount(1000, percent=-5)\n```\n\nStructurez chaque test en **arranger, agir, vérifier** : préparer les entrées, appeler une seule chose, contrôler le résultat. Un comportement par test, et nommez les tests d'après le comportement (`test_expired_token_is_rejected`) pour qu'un nom en échec se lise comme un rapport de bogue.\n\n## Parametrize : plusieurs cas, un seul test\n\nQuand la logique est la même et que seules les données varient, ne copiez-collez pas les tests.\n\n```python\nimport pytest\n\n@pytest.mark.parametrize(\n    \"raw, expected\",\n    [\n        (\"10\", 10),\n        (\" 7 \", 7),\n        (\"0\", 0),\n    ],\n)\ndef test_parse_int(raw, expected):\n    assert parse_int(raw) == expected\n```\n\nChaque ligne s'exécute comme un test distinct avec son propre succès ou échec, de sorte qu'un cas en échec ne masque pas les autres. Ajoutez des cas limites comme les chaînes vides, les bornes et l'unicode ; c'est là que se cachent les bogues.\n\n## Fixtures : une préparation réutilisable\n\nUne fixture est une fonction qui fournit une dépendance aux tests qui la nomment en paramètre. Le code après `yield` est le démontage.\n\n```python\nimport pytest\n\n@pytest.fixture\ndef repo():\n    r = InMemoryRepo()\n    r.save(Order(id=1, total=500))\n    yield r\n    r.clear()\n\ndef test_find_order(repo):\n    assert repo.get(1).total == 500\n```\n\nLes fixtures remplacent les méthodes setUp/tearDown des anciens frameworks, se composent (une fixture peut en demander une autre) et ont des portées : `function` (par défaut, neuve à chaque test), `module` ou `session` pour les préparations coûteuses. Préférez la portée par défaut ; l'état partagé entre tests est la racine des échecs dépendant de l'ordre. Les fixtures intégrées comprennent `tmp_path` (un répertoire jetable), `monkeypatch` et `capsys` (sortie capturée).\n\n> Astuce : Placez les fixtures partagées dans `tests/conftest.py` ; pytest le charge automatiquement, sans import nécessaire.\n\n## Doublures de test et mocks\n\nVotre fonction `charge_customer` ne doit pas appeler une vraie API de paiement dans un test. Remplacez la dépendance par une doublure. Si vous avez conçu avec la composition (chapitre précédent), la doublure la plus simple est un faux écrit à la main et passé en paramètre :\n\n```python\nclass FakeGateway:\n    def __init__(self):\n        self.charges = []\n    def charge(self, customer_id, cents):\n        self.charges.append((customer_id, cents))\n        return \"ok\"\n\ndef test_checkout_charges_total():\n    gateway = FakeGateway()\n    checkout(gateway, customer_id=7, cart=[300, 200])\n    assert gateway.charges == [(7, 500)]\n```\n\nQuand vous ne pouvez pas injecter, utilisez `unittest.mock` ou `monkeypatch` de pytest pour remplacer un attribut le temps d'un test :\n\n```python\nfrom unittest.mock import Mock\n\ndef test_retries_on_timeout():\n    api = Mock()\n    api.get.side_effect = [TimeoutError(), {\"id\": 1}]   # fail once, then succeed\n    result = fetch_with_retry(api, \"/users/1\", sleep=lambda s: None)\n    assert result == {\"id\": 1}\n    assert api.get.call_count == 2\n\ndef test_clock_is_frozen(monkeypatch):\n    monkeypatch.setattr(\"orders.service.time.time\", lambda: 1_700_000_000)\n    assert make_receipt().timestamp == 1_700_000_000\n```\n\n`side_effect` avec une liste renvoie ou lève chaque élément à tour de rôle, ce qui est parfait pour simuler des services instables. Patchez le nom **là où il est recherché** (dans le module qui l'utilise), pas là où il est défini ; c'est l'erreur de mock la plus courante.\n\n> Erreur : Abuser des mocks. Si un test remplace chaque collaborateur et vérifie l'ordre des appels, il reproduit l'implémentation et casse à chaque refactoring sans détecter de bogue. Mockez aux frontières (réseau, disque, horloge) et utilisez de vrais objets pour votre propre logique.\n\n## Quoi tester, et combien\n\nVisez la plupart des tests sur la logique pure (tests unitaires rapides), un nombre plus restreint sur des composants qui travaillent ensemble avec une vraie base de données ou un fichier dans un répertoire temporaire (tests d'intégration), et très peu de bout en bout. Testez le comportement via l'interface publique plutôt que via les assistants privés. Ajoutez toujours un test de non-régression quand vous corrigez un bogue : reproduisez d'abord l'échec, puis corrigez.\n\nLes outils de couverture indiquent quelles lignes ont été exécutées, pas si les assertions ont un sens. Considérez un chiffre comme 85 % comme un détecteur de fumée pour les zones non testées, pas comme un objectif en soi.\n\n## L'exécuter\n\n```text\npytest -q                      # run everything\npytest tests/test_pricing.py   # one file\npytest -k \"discount\"           # tests matching a name\npytest -x --lf                 # stop at first failure, rerun last failures\n```\n\nIntégrez la suite à la CI pour qu'aucun changement ne soit fusionné en rouge. Dans les exercices de ce cours, vous utiliserez de simples instructions assert dans des fonctions ordinaires ; les habitudes (arranger, agir, vérifier, injecter les dépendances) s'appliquent directement."
 },
 "lesson:pyp-errors-logging": {
  "title": "Stratégie de gestion des erreurs et journalisation structurée",
  "summary": "Des hiérarchies d'exceptions personnalisées et des journaux structurés rendent les pannes diagnosticables au lieu de mystérieuses.",
  "body": "## Décider qui gère une erreur\n\nChaque exception doit être gérée au niveau qui sait quoi en faire. Le code de bas niveau (un analyseur, un wrapper de base de données) ne peut généralement pas décider ; il doit lever l'exception. Le sommet d'une opération, comme un gestionnaire de requête ou un exécuteur de tâches, décide : renvoyer un 4xx, réessayer, alerter ou quitter. Attraper une exception au fond de la pile uniquement pour l'afficher et continuer transforme une panne bruyante en corruption silencieuse des données.\n\n> Erreur : `except Exception: pass`. Cela masque les bogues, y compris les fautes de frappe qui lèvent NameError. Attrapez l'exception la plus étroite que vous pouvez gérer de façon pertinente, et si vous devez attraper largement (à une frontière de haut niveau), journalisez avec la trace d'appels.\n\n## Hiérarchies d'exceptions personnalisées\n\nDéfinissez une exception de base pour votre application, puis des sous-classes pour les catégories que les appelants pourraient traiter différemment.\n\n```python\nclass OrderError(Exception):\n    \"Base class for everything this package raises on purpose.\"\n\nclass ValidationError(OrderError):\n    pass\n\nclass PaymentDeclined(OrderError):\n    def __init__(self, order_id, reason):\n        super().__init__(f\"order {order_id} declined: {reason}\")\n        self.order_id = order_id\n        self.reason = reason\n\nclass UpstreamError(OrderError):\n    def __init__(self, message, status=None):\n        super().__init__(message)\n        self.status = status\n\n    @property\n    def retryable(self):\n        return self.status is None or self.status >= 500\n```\n\nLes appelants peuvent désormais écrire `except PaymentDeclined` pour un cas précis ou `except OrderError` pour toute défaillance venant de votre code, tandis que les véritables bogues (`KeyError`, `TypeError`) restent distinguables. Transportez des **données** dans l'exception (identifiant de commande, statut) plutôt que de forcer les gestionnaires à analyser des messages textuels.\n\n## Traduire aux frontières, conserver la cause\n\nQuand une erreur de bas niveau traverse une couche, convertissez-la en quelque chose de significatif pour l'appelant, mais conservez l'original avec `raise ... from`.\n\n```python\ndef load_user(client, user_id):\n    try:\n        return client.get(f\"/users/{user_id}\")\n    except ConnectionError as exc:\n        raise UpstreamError(\"user service unreachable\") from exc\n```\n\nLa trace d'appels montre alors les deux : « The above exception was the direct cause of the following exception ». N'utilisez `from None` que lorsque l'original ajoute du bruit, par exemple pour traduire une `KeyError` en un message plus parlant.\n\n## try, except, else, finally\n\n- `else` ne s'exécute que si aucune exception n'est survenue ; placez-y le code qui ne doit pas être protégé par le `except`.\n- `finally` s'exécute toujours ; utilisez-le (ou un gestionnaire de contexte) pour le nettoyage.\n- Un `raise` nu dans un `except` relance l'exception active avec sa trace d'appels intacte.\n\n```python\ntry:\n    value = int(raw)\nexcept ValueError:\n    value = None\nelse:\n    audit.record(value)     # an error here is not misreported as a parse error\n```\n\nPréférez demander moins la permission : l'EAFP (« easier to ask forgiveness than permission », il est plus facile de demander pardon que la permission) consiste à tenter l'opération et à attraper l'échec, ce qui évite aussi les conditions de concurrence entre une vérification et l'action.\n\n## Journalisation : niveaux et loggers\n\nN'utilisez jamais `print` dans des services. Le module `logging` vous donne des niveaux, des destinations et du contexte. Créez un logger par module avec `logging.getLogger(__name__)`, et configurez les gestionnaires **une seule fois**, dans le point d'entrée de l'application, jamais dans le code d'une bibliothèque.\n\n- `DEBUG` : détails pour les développeurs, désactivé en production.\n- `INFO` : étapes normales (tâche démarrée, 120 lignes traitées).\n- `WARNING` : inattendu mais géré (nouvel essai, repli utilisé).\n- `ERROR` : une opération a échoué.\n- `CRITICAL` : le service ne peut pas continuer.\n\n```python\nimport logging\nlog = logging.getLogger(__name__)\n\ndef process(order_id):\n    log.info(\"processing order\", extra={\"order_id\": order_id})\n    try:\n        charge(order_id)\n    except PaymentDeclined:\n        log.warning(\"payment declined\", extra={\"order_id\": order_id})\n    except Exception:\n        log.exception(\"unexpected failure\", extra={\"order_id\": order_id})\n        raise\n```\n\n`log.exception` journalise au niveau ERROR et ajoute la trace d'appels ; appelez-la dans un bloc `except`. Passez les valeurs en arguments (`log.info(\"got %s rows\", n)`) plutôt qu'avec des f-strings, afin que le formatage soit ignoré lorsque le niveau est désactivé. Ne journalisez pas **et** ne relancez pas à chaque couche, sinon une seule défaillance produit dix entrées de journal ; journalisez là où vous gérez l'erreur.\n\n## Journalisation structurée\n\nLes journaux en texte brut sont lisibles par les humains mais difficiles pour les machines. Quand des milliers de lignes par minute alimentent une plateforme de journaux, vous voulez filtrer par `order_id=812` ou compter `level=ERROR` par service. Émettez donc du **JSON, un objet par ligne**, avec des noms de champs cohérents.\n\n```python\nimport json, logging\n\nclass JsonFormatter(logging.Formatter):\n    def format(self, record):\n        payload = {\n            \"level\": record.levelname,\n            \"logger\": record.name,\n            \"message\": record.getMessage(),\n        }\n        for key in (\"order_id\", \"duration_ms\"):\n            if hasattr(record, key):\n                payload[key] = getattr(record, key)\n        return json.dumps(payload)\n\nhandler = logging.StreamHandler()\nhandler.setFormatter(JsonFormatter())\nlogging.basicConfig(level=logging.INFO, handlers=[handler])\nlogging.getLogger(\"orders\").info(\"shipped\", extra={\"order_id\": 812})\n```\n\n```text\n{\"level\": \"INFO\", \"logger\": \"orders\", \"message\": \"shipped\", \"order_id\": 812}\n```\n\nIncluez aussi un **identifiant de corrélation** (un identifiant de requête transmis le long de la chaîne d'appels, généralement stocké dans une `contextvars.ContextVar`) afin de pouvoir reconstituer tout ce qui s'est passé pour une requête à travers les services.\n\n> Important : Ne journalisez jamais de secrets ni de données personnelles : mots de passe, jetons, numéros de carte complets. Masquez avant de journaliser, et considérez le stockage des journaux comme moins protégé que votre base de données."
 },
 "lesson:pyp-config-defensive": {
  "title": "Configuration, secrets et programmation défensive",
  "summary": "Gardez la configuration hors du code, les secrets hors des journaux, et validez tout ce qui franchit une frontière.",
  "body": "## Séparer la configuration du code\n\nLe même build doit tourner en développement, en préproduction et en production, en ne différant que par la configuration : URL de base de données, indicateurs de fonctionnalités, délais d'expiration. C'est le principe des twelve-factor, et sa mise en œuvre pratique consiste en des **variables d'environnement** lues une fois au démarrage dans un objet typé.\n\n```python\nimport os\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Settings:\n    database_url: str\n    timeout_s: float = 5.0\n    debug: bool = False\n\n    @classmethod\n    def from_env(cls, env=os.environ):\n        missing = [k for k in (\"DATABASE_URL\",) if k not in env]\n        if missing:\n            raise RuntimeError(f\"missing required environment variables: {missing}\")\n        return cls(\n            database_url=env[\"DATABASE_URL\"],\n            timeout_s=float(env.get(\"TIMEOUT_S\", \"5\")),\n            debug=env.get(\"DEBUG\", \"\").lower() in {\"1\", \"true\", \"yes\"},\n        )\n\nsettings = Settings.from_env({\"DATABASE_URL\": \"postgres://db/app\", \"DEBUG\": \"true\"})\nprint(settings)\n```\n\n```text\nSettings(database_url='postgres://db/app', timeout_s=5.0, debug=True)\n```\n\nTrois détails méritent l'attention. L'environnement est un **paramètre** (`env=os.environ`) pour que les tests passent un simple dictionnaire. Les variables d'environnement sont toujours des chaînes, donc convertissez explicitement ; `bool(\"false\")` vaut `True`, un bogue classique. Et le code **échoue au démarrage** si une valeur obligatoire manque, ce qui est bien préférable à un plantage à 3 h du matin sur la première requête qui en a besoin.\n\nUne approche par couches fonctionne bien : valeurs par défaut dans le code, puis un fichier de configuration pour les réglages non sensibles, puis les variables d'environnement qui remplacent les deux. Quelles que soient les sources, produisez un seul objet validé et immuable et transmettez-le ; évitez de lire `os.environ` partout dans la base de code.\n\n## Secrets\n\nLes secrets sont les clés d'API, les mots de passe, les clés de signature et les jetons. Les règles sont simples et non négociables :\n\n- **Ne les versionnez jamais**, même dans un dépôt privé ou « temporairement ». L'historique est éternel. Si l'un d'eux fuit, changez-le ; supprimer le commit ne suffit pas.\n- Injectez-les à l'exécution via des variables d'environnement ou un gestionnaire de secrets fourni par votre plateforme.\n- Gardez les fichiers `.env` utilisés en développement local dans `.gitignore`, et versionnez un `.env.example` avec de fausses valeurs pour documenter ce qui est nécessaire.\n- Cachez-les des journaux et des repr. Une dataclass figée affiche chaque champ dans `repr`, qui finit dans les journaux. Excluez les champs sensibles :\n\n```python\nfrom dataclasses import dataclass, field\n\n@dataclass(frozen=True)\nclass Credentials:\n    user: str\n    password: str = field(repr=False)\n\nprint(Credentials(\"svc\", \"hunter2\"))\n```\n\n```text\nCredentials(user='svc')\n```\n\n- Donnez à chaque service le moindre privilège dont il a besoin, et rendez les secrets renouvelables en les lisant au démarrage (ou à l'actualisation) plutôt qu'en les intégrant aux images.\n\n## Programmation défensive aux frontières\n\nNe faites confiance à rien de ce qui franchit une frontière : saisies utilisateur, corps HTTP, fichiers, variables d'environnement, réponses d'autres services. Validez **une seule fois, en périphérie**, convertissez en objets internes typés, puis laissez l'intérieur de votre programme supposer que ces invariants sont respectés.\n\n```python\ndef parse_quantity(raw):\n    try:\n        qty = int(raw)\n    except (TypeError, ValueError):\n        raise ValidationError(f\"quantity must be an integer, got {raw!r}\") from None\n    if not 1 <= qty <= 1000:\n        raise ValidationError(f\"quantity out of range: {qty}\")\n    return qty\n```\n\nDes habitudes pratiques qui paient :\n\n- **Échouez tôt et bruyamment.** Une erreur au moment de la faute coûte peu ; des données corrompues découvertes la semaine suivante coûtent cher.\n- **Utilisez des délais d'expiration partout** où vous appelez l'extérieur. Un appel réseau sans délai peut bloquer un worker indéfiniment.\n- **N'utilisez jamais d'arguments par défaut mutables.** `def add(item, bucket=[])` partage une même liste entre les appels. Utilisez `None` et créez la liste à l'intérieur.\n- **Évitez `assert` pour la validation.** Les assertions sont supprimées quand Python s'exécute avec `-O`. Utilisez-les pour les invariants internes et les tests, et levez de vraies exceptions pour les contrôles d'entrée.\n- **Rendez les opérations idempotentes** quand des réessais sont possibles, pour que les répéter soit inoffensif.\n- **Préférez l'explicite à l'astucieux** : `dict.get` avec une valeur par défaut, `pathlib` plutôt que la concaténation de chemins en chaînes, requêtes paramétrées plutôt que SQL construit par chaînes.\n\n> Erreur : Construire du SQL avec des f-strings. `f\"SELECT * FROM users WHERE name = '{name}'\"` est une vulnérabilité d'injection. Passez les valeurs en paramètres : `cur.execute(\"SELECT * FROM users WHERE name = %s\", (name,))`.\n\n## Dégrader avec élégance\n\nDécidez à l'avance de ce qui se passe quand une dépendance tombe. Pouvez-vous servir des données en cache ? Omettre le widget de recommandations tout en affichant la page de commande ? Renvoyer un 503 clair avec une indication de réessai ? Les disjoncteurs, les solutions de repli et les files bornées expriment tous la même idée : une défaillance partielle ne doit pas devenir une panne totale. Mettez ces décisions par écrit, testez les chemins d'échec avec des faux qui lèvent des exceptions, et votre fiabilité viendra de la conception plutôt que de la chance."
 },
 "lesson:pyp-measure-structures": {
  "title": "Mesurer d'abord : profilage, complexité et structures de données",
  "summary": "Trouvez le vrai goulot d'étranglement par la mesure, puis corrigez-le avec un meilleur algorithme ou une meilleure structure de données.",
  "body": "## Règle numéro un : mesurer\n\nLes programmeurs sont notoirement mauvais pour deviner où passe le temps. La boucle disciplinée est la suivante : définir un objectif de performance, mesurer, trouver le point chaud, changer une seule chose, mesurer à nouveau. Sans la première et la dernière mesure, vous ne faites que réarranger le code.\n\n## Micro-benchmarks avec timeit\n\n`timeit` exécute un extrait de nombreuses fois et évite les erreurs de chronométrage courantes. Utilisez-le pour comparer deux petites alternatives.\n\n```python\nimport timeit\n\nsetup = \"data = list(range(10_000)); s = set(data)\"\nprint(\"list:\", timeit.timeit(\"9_999 in data\", setup=setup, number=2_000))\nprint(\"set: \", timeit.timeit(\"9_999 in s\", setup=setup, number=2_000))\n```\n\n```text\nlist: 0.21\nset:  0.0001\n```\n\n(Vos chiffres seront différents ; c'est le rapport qui est instructif.) Utilisez `timeit.repeat` et prenez le **minimum**, car les exécutions plus lentes reflètent le bruit d'autres processus plutôt que votre code.\n\n## Profiler des programmes entiers avec cProfile\n\nQuand vous ne savez pas où passe le temps, utilisez un profileur. `cProfile` enregistre combien de fois chaque fonction est appelée et combien de temps elle prend.\n\n```python\nimport cProfile, pstats\n\ndef main():\n    build_report(load_orders())\n\nprofiler = cProfile.Profile()\nprofiler.runcall(main)\npstats.Stats(profiler).sort_stats(\"cumulative\").print_stats(10)\n```\n\nou depuis un terminal : `python -m cProfile -s cumulative app.py`. Lisez la sortie en gardant deux colonnes en tête : **tottime** (temps passé dans la fonction elle-même) et **cumtime** (en incluant tout ce qu'elle appelle). Une fonction avec un énorme cumtime mais un petit tottime n'est qu'une appelante ; descendez plus bas. Une toute petite fonction avec des millions d'appels et un grand tottime est votre boucle chaude. Pour les questions de mémoire, `tracemalloc` indique quelles lignes allouent le plus.\n\n> Astuce : Profilez avec des données réalistes. Une requête rapide sur dix lignes ne vous apprend rien sur dix millions.\n\n## La complexité algorithmique en pratique\n\nLa notation grand O décrit comment le coût croît avec la taille de l'entrée. Les facteurs constants comptent pour les petites entrées, mais pour des données à l'échelle de la production, c'est la forme de la courbe qui domine.\n\n- **O(1)** : recherche dans un dict ou un set, ajout à une liste, retraits d'un `deque` aux deux extrémités.\n- **O(log n)** : recherche dichotomique avec `bisect`, ajout et retrait dans un tas.\n- **O(n)** : parcourir une liste, `x in list`, `list.insert(0, x)`.\n- **O(n log n)** : `sorted`.\n- **O(n^2)** : boucles imbriquées sur les mêmes données, le coupable habituel quand « ça marchait bien en test ».\n\nUn exemple réaliste : rapprocher 50 000 commandes de 50 000 clients.\n\n```python\n# O(n * m): scans the whole customer list for every order\ndef match_slow(orders, customers):\n    return [o for o in orders if o[\"customer_id\"] in [c[\"id\"] for c in customers]]\n\n# O(n + m): build a set once, then constant-time lookups\ndef match_fast(orders, customers):\n    ids = {c[\"id\"] for c in customers}\n    return [o for o in orders if o[\"customer_id\"] in ids]\n```\n\nLa première version reconstruit aussi la liste interne pour chaque commande. Sortir le travail de la boucle et remplacer une liste par un ensemble donne souvent une amélioration d'un facteur 1000 sans la moindre astuce.\n\n## Structures de données de la bibliothèque standard\n\nChoisir le bon conteneur est l'optimisation la moins chère qui soit.\n\n- `collections.deque` : ajouts et retraits rapides aux deux extrémités. Utilisez-le pour les files ; `list.pop(0)` est en O(n). `deque(maxlen=100)` conserve automatiquement une fenêtre glissante des 100 derniers éléments.\n- `collections.Counter` : compter des éléments hachables, avec `most_common(n)`.\n- `collections.defaultdict` : regrouper sans le code répétitif `if key not in d`.\n- `heapq` : une file de priorité. `heapq.nlargest(3, items, key=...)` trouve les premiers éléments sans tout trier.\n- `bisect` : recherche dichotomique dans des listes triées, pour les recherches et pour insérer en conservant l'ordre.\n\n```python\nimport heapq, bisect\nfrom collections import Counter, defaultdict, deque\n\nlatencies = [120, 80, 400, 95, 310, 150]\nprint(heapq.nlargest(3, latencies))\n\nrecent = deque(maxlen=3)\nfor value in latencies:\n    recent.append(value)\nprint(list(recent))\n\nbreaks = [60, 70, 80, 90]\nprint(\"FDCBA\"[bisect.bisect_right(breaks, 85)])\n\nby_status = defaultdict(list)\nfor code, path in [(500, \"/a\"), (404, \"/b\"), (500, \"/c\")]:\n    by_status[code].append(path)\nprint(dict(by_status), Counter(c for c, _ in [(500, 1), (404, 2), (500, 3)]).most_common(1))\n```\n\n```text\n[400, 310, 150]\n[95, 310, 150]\nB\n{500: ['/a', '/c'], 404: ['/b']} [(500, 2)]\n```\n\n## Gains faciles dans le Python de tous les jours\n\n- Construisez les chaînes avec `\"\".join(parts)`, pas avec des `+=` répétés dans une boucle.\n- Utilisez les compréhensions et les fonctions intégrées (`sum`, `any`, `max`) plutôt que des boucles manuelles ; elles s'exécutent en C.\n- N'évitez les recherches d'attributs et appels de fonction répétés dans la boucle la plus interne qu'une fois que le profileur y pointe.\n- Pour du calcul numérique sur de grands tableaux, passez à NumPy plutôt que d'ajuster du Python pur.\n- Sortez des boucles le travail invariant (compiler une regex, analyser la configuration) : `pattern = re.compile(...)` une seule fois.\n\n> Erreur : Optimiser avant de profiler. La lisibilité est une fonctionnalité ; ne la sacrifiez que pour un gain mesuré et significatif, et laissez un commentaire avec la mesure pour que le prochain lecteur sache pourquoi le code est inhabituel."
 },
 "lesson:pyp-caching-concurrency": {
  "title": "Cache et concurrence : threads, processus, asyncio",
  "summary": "Mettez en cache les résultats purs avec lru_cache et adaptez le modèle de concurrence selon que vous attendez ou que vous calculez.",
  "body": "## Mise en cache avec functools.lru_cache\n\nSi une fonction est **pure** (mêmes arguments, toujours même résultat, aucun effet de bord) et appelée de façon répétée avec les mêmes entrées, mémorisez les réponses. `lru_cache` le fait avec un cache borné qui évince les entrées les moins récemment utilisées.\n\n```python\nfrom functools import lru_cache\n\ncalls = 0\n\n@lru_cache(maxsize=256)\ndef exchange_rate(currency):\n    global calls\n    calls += 1\n    return {\"EUR\": 1.08, \"GBP\": 1.27}.get(currency, 1.0)   # imagine an API call\n\nfor c in [\"EUR\", \"GBP\", \"EUR\", \"EUR\"]:\n    exchange_rate(c)\nprint(calls, exchange_rate.cache_info())\n```\n\n```text\n2 CacheInfo(hits=2, misses=2, maxsize=256, currsize=2)\n```\n\n`cache_info()` affiche les succès et les échecs, ce qui permet de vérifier que le cache mérite sa place, et `cache_clear()` le réinitialise. Règles à suivre :\n\n- Les arguments doivent être **hachables** (pas de listes ni de dicts).\n- Définissez toujours un `maxsize` pour les espaces d'entrée non bornés. `maxsize=None` grossit indéfiniment et constitue une fuite de mémoire quand les clés sont contrôlées par l'utilisateur.\n- Ne mettez jamais en cache des fonctions à effets de bord, et méfiez-vous des données qui deviennent périmées : les taux de change évoluent. Pour l'expiration, stockez un horodatage avec la valeur, ou utilisez une bibliothèque qui gère la durée de vie.\n- Sur les méthodes, le cache conserve une référence à `self`, ce qui maintient les instances en vie. Préférez mettre en cache des fonctions de niveau module.\n\n## Comprendre le GIL\n\nCPython possède un **verrou global de l'interpréteur** (GIL, Global Interpreter Lock) : un seul thread exécute du bytecode Python à la fois. Cela rend la gestion de la mémoire simple et sûre, mais avec une conséquence : les threads n'accélèrent pas le code Python pur limité par le processeur. Le verrou est libéré pendant qu'un thread attend des entrées/sorties (réseau, disque, pause) et dans de nombreuses extensions C, donc les threads aident quand le travail consiste surtout à attendre. (Les versions récentes de Python proposent une compilation optionnelle sans GIL (free-threaded), mais les conseils courants ci-dessous restent valables pour la plupart des déploiements.)\n\n## Choisir le modèle\n\nCommencez par classer la charge de travail.\n\n- **Limitée par les E/S** : surtout en attente de réseaux, de bases de données, de disques. Exemples : appeler 200 API, télécharger des fichiers.\n- **Limitée par le processeur** : surtout du calcul. Exemples : redimensionnement d'images, analyse et hachage de grosses données, calcul numérique.\n\nPuis choisissez :\n\n- **threading / ThreadPoolExecutor** : travail limité par les E/S avec des bibliothèques bloquantes. Simple, surcoût modéré, mémoire partagée (il faut donc protéger les données partagées avec des verrous ou, mieux, éviter le partage).\n- **asyncio** : travail limité par les E/S à forte concurrence (des milliers de connexions) avec des bibliothèques compatibles async. Un seul thread, bascule coopérative au niveau des `await`. Surcoût le plus faible par tâche, mais toute la chaîne d'appels doit être async, et un seul appel bloquant paralyse tout.\n- **multiprocessing / ProcessPoolExecutor** : travail limité par le processeur. Processus distincts, GIL distincts, vrai parallélisme, mais les données doivent être sérialisées (pickle) entre processus et le démarrage a un coût.\n\n```python\nfrom concurrent.futures import ThreadPoolExecutor\nimport urllib.request\n\ndef fetch(url):\n    with urllib.request.urlopen(url, timeout=5) as resp:\n        return resp.status\n\nwith ThreadPoolExecutor(max_workers=16) as pool:\n    statuses = list(pool.map(fetch, urls))     # 16 requests in flight at once\n```\n\nRemplacez par `ProcessPoolExecutor` pour les fonctions gourmandes en calcul et la même interface `map` s'applique, ce qui permet d'essayer les deux et de mesurer facilement.\n\n## Un exemple avec asyncio\n\nLe même travail avec asyncio, en utilisant un sémaphore pour plafonner la concurrence afin de ne pas submerger le service cible :\n\n```python\nimport asyncio\n\nasync def fetch(client, url, sem):\n    async with sem:                       # at most 10 at a time\n        response = await client.get(url, timeout=5)\n        return response.status_code\n\nasync def main(urls):\n    sem = asyncio.Semaphore(10)\n    async with make_client() as client:\n        return await asyncio.gather(*(fetch(client, u, sem) for u in urls))\n\nstatuses = asyncio.run(main(urls))\n```\n\n`await` marque les points où la tâche peut se mettre en pause et laisser les autres s'exécuter. Utiliser `time.sleep` ou un pilote de base de données bloquant dans une coroutine fige toute la boucle d'événements ; utilisez `await asyncio.sleep` et des bibliothèques async, ou envoyez les appels bloquants dans un thread avec `asyncio.to_thread`.\n\n> Important : Bornez toujours la concurrence et définissez toujours des délais d'expiration. Un nombre illimité de tâches contre une dépendance lente épuise la mémoire et les sockets, et l'absence de délai transforme un appel lent en service bloqué.\n\n## État partagé et conditions de concurrence\n\nLes threads qui modifient des données partagées peuvent s'entrelacer au milieu d'une opération. `counter += 1` est une lecture, une addition et une écriture ; deux threads peuvent lire la même valeur et perdre une mise à jour. Protégez l'état partagé avec `threading.Lock` ou, mieux, communiquez via une `queue.Queue`, qui est sûre vis-à-vis des threads, et gardez privées les données de chaque worker. Les processus évitent le problème en ne partageant aucune mémoire, au prix de la sérialisation des messages.\n\n> Erreur : Recourir d'abord à la concurrence. Corrigez l'algorithme et ajoutez du cache avant d'ajouter des threads ; la concurrence multiplie la complexité, rend les bogues non déterministes et sauve rarement une boucle en O(n^2).\n\n## Raccourci de décision\n\nAttente de nombreux appels réseau avec des bibliothèques ordinaires : threads. Des milliers de connexions ou un framework async : asyncio. Calcul intensif : processus, ou une bibliothèque vectorisée comme NumPy. En cas de doute : mesurez un petit prototype avec une charge réaliste."
 },
 "lesson:pyp-capstone-service": {
  "title": "Projet final : concevoir un petit service de production",
  "summary": "Réunissez structure, configuration, journalisation, tests et liste de contrôle de déploiement dans un seul petit service.",
  "body": "## Le scénario\n\nOn vous demande de construire un **relais de webhooks** : il reçoit des événements d'un fournisseur de paiement via HTTP, valide une signature, stocke l'événement et le transmet à des consommateurs internes avec des réessais. C'est petit, mais cela touche à tout ce que ce cours a couvert. Voici comment un ingénieur expérimenté l'organise.\n\n## Structure : un cœur pur, des bords minces\n\n```text\nrelay/\n  pyproject.toml\n  Dockerfile\n  src/relay/\n    config.py      # frozen Settings dataclass, from_env()\n    logging_setup.py\n    domain.py      # Event dataclass, signature check, routing rules (pure)\n    forwarder.py   # retry + HTTP client wrapper\n    store.py       # persistence behind a Protocol\n    app.py         # HTTP handlers, wiring\n    __main__.py    # composition root\n  tests/\n    test_domain.py\n    test_forwarder.py\n    test_app.py\n```\n\nL'idée clé est un **cœur pur** : `domain.py` n'a ni réseau, ni horloge, ni état global, ce qui le rend trivial à tester de façon exhaustive. Tout ce qui a des effets de bord se trouve en périphérie, derrière de petites interfaces.\n\n```python\n# domain.py\nimport hashlib, hmac\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Event:\n    id: str\n    type: str\n    payload: dict\n\ndef valid_signature(secret: bytes, body: bytes, header: str) -> bool:\n    expected = hmac.new(secret, body, hashlib.sha256).hexdigest()\n    return hmac.compare_digest(expected, header)    # constant-time compare\n```\n\nNotez `hmac.compare_digest` : comparer des secrets avec `==` divulgue des informations de temps. Ce genre de détail de sécurité fait partie de la qualité de production.\n\n## La racine de composition\n\nTout le câblage se fait à un seul endroit, de sorte que le reste du code reçoit ses dépendances par argument.\n\n```python\n# __main__.py\ndef main():\n    settings = Settings.from_env()\n    configure_logging(settings.log_level)\n    store = SqlStore(settings.database_url)\n    forwarder = Forwarder(settings.targets, timeout=settings.timeout_s)\n    app = build_app(settings, store, forwarder)\n    serve(app, port=settings.port)\n```\n\nDans les tests, vous appelez `build_app(Settings(...), FakeStore(), FakeForwarder())` et n'avez jamais besoin d'une base de données ni du réseau.\n\n## Configuration et journalisation\n\nLes réglages sont chargés une seule fois au démarrage depuis les variables d'environnement, validés immédiatement, et sont immuables. La clé secrète de signature arrive par l'environnement, jamais par le dépôt, et est exclue de `repr`. La journalisation est configurée une seule fois dans `main`, et émet des lignes JSON avec `event_id`, `type` et un identifiant de corrélation par requête. Vous journalisez au niveau INFO quand un événement est accepté et transmis, WARNING lors d'un réessai, et ERROR avec une trace d'appels quand la transmission échoue définitivement. Vous ne journalisez jamais la charge utile brute, qui peut contenir des données personnelles.\n\n## Décisions de fiabilité\n\nMettez-les par écrit avant de coder ; elles constituent la conception.\n\n- **Idempotence** : les fournisseurs renvoient les événements. Stockez l'identifiant de l'événement avec une contrainte d'unicité, et traitez un doublon comme un succès pour que les effets en aval ne se produisent qu'une fois.\n- **Réessais** : le transmetteur réessaie les erreurs transitoires avec un backoff exponentiel et de la gigue, jusqu'à une limite, en utilisant le décorateur du premier chapitre. Passé la limite, l'événement va dans une table de lettres mortes (dead-letter) pour une relecture manuelle plutôt que d'être perdu.\n- **Délais d'expiration** : chaque appel sortant en a un. Le gestionnaire entrant répond rapidement (accuser réception, puis traiter) pour que le fournisseur n'expire pas et ne renvoie pas l'événement.\n- **Contre-pression** : une file bornée entre la réception et la transmission ; quand elle est pleine, renvoyez 503 pour que l'émetteur réessaie plus tard.\n- **Contrôles de santé** : un point d'accès `/healthz` pour la vivacité et un point d'accès `/readyz` qui vérifie la base de données, afin que l'orchestrateur n'achemine le trafic que vers des instances saines.\n- **Arrêt propre** : à la réception de SIGTERM, cesser d'accepter des requêtes, terminer le travail en cours, puis quitter.\n\n## Stratégie de test\n\nLes tests unitaires couvrent `domain.py` de façon exhaustive avec la paramétrisation (signatures valides, altérées et malformées). Le transmetteur est testé avec un faux client HTTP dont le `side_effect` simule des défaillances, et un `sleep` injecté pour que le test de réessai s'exécute instantanément. Une poignée de tests d'intégration utilisent un vrai SQLite ou une base temporaire via une fixture. Un test de fumée démarre l'application et appelle `/healthz`. La CI exécute `ruff`, `mypy` et `pytest` à chaque push.\n\n## Liste de contrôle de déploiement\n\n```text\n[ ] Dependencies pinned in a lock file; image built from it\n[ ] Runs as a non-root user in a slim container image\n[ ] All configuration from environment variables; no secrets in the image\n[ ] Logs go to stdout as JSON; nothing written to local disk\n[ ] Health and readiness endpoints respond\n[ ] Timeouts on every outbound call; concurrency bounded\n[ ] Metrics: request count, error count, forwarding latency, queue depth\n[ ] Alerts on error rate and dead-letter growth\n[ ] Migrations are backward compatible with the previous release\n[ ] Rollback plan tested; deploy is automated\n[ ] README explains how to run, test, and operate it\n```\n\n> Astuce : Livrez la plus petite chose observable. Si vous ne pouvez pas voir les taux d'erreur et la latence, vous ne pouvez pas exploiter le service, quelle que soit la qualité du code.\n\n## Et ensuite\n\nVous disposez maintenant de la boîte à outils : pipelines paresseux, décorateurs, gestionnaires de contexte, modèles typés et immuables, composition, tests avec des faux, journaux structurés, performances mesurées et concurrence raisonnée. La compétence qui reste est le jugement : choisir la conception la plus simple qui répond aux besoins d'aujourd'hui tout en gardant le prochain changement peu coûteux. Lisez le code de production des autres, relisez attentivement les pull requests et écrivez les compromis qui sous-tendent vos décisions ; c'est cette habitude qui distingue l'ingénierie professionnelle d'un code qui fonctionne simplement."
 },
 "exercise:pyp-log-stream-generator": {
  "title": "Traiter un journal en flux avec un pipeline de générateurs",
  "instructions": "## Énoncé\n\nVous construisez un minuscule analyseur de journaux qui doit fonctionner sur des fichiers trop volumineux pour la mémoire. Chaque ligne de journal ressemble à `ERROR db connection timed out` (un niveau, puis un message). Construisez trois étapes paresseuses.\n\nCréez ces trois fonctions :\n\n- `parse_events(lines)` : un **générateur** qui prend n'importe quel itérable de chaînes et produit des tuples `(level, message)`. Le niveau est le premier mot, en majuscules. Le message est le reste de la ligne, sans espaces superflus en début et fin. Les lignes vides ou ne contenant que des espaces sont ignorées.\n- `filter_level(events, level)` : un générateur qui ne produit que les événements dont le niveau est égal à `level` (comparaison insensible à la casse).\n- `take(n, iterable)` : renvoie une **liste** des `n` premiers éléments sans consommer plus de `n` éléments de l'itérable.\n\nCréez ensuite une variable `first_errors` contenant `take(2, filter_level(parse_events(sample), \"error\"))` en utilisant la liste `sample` fournie.\n\nN'appelez pas `list()` sur toute l'entrée ; les étapes doivent rester paresseuses.",
  "hints": [
   "Découpez avec line.partition(' ') pour obtenir le niveau et le reste en une seule étape.",
   "Une fonction génératrice utilise yield au lieu de return ; les lignes vides passent simplement par `continue`.",
   "itertools.islice(iterable, n) prend au plus n éléments de façon paresseuse ; enveloppez-le dans list()."
  ]
 },
 "exercise:pyp-retry-decorator": {
  "title": "Mini-projet : un décorateur de réessai pour des appels d'API instables",
  "instructions": "## Scénario\n\nVotre service appelle une API tierce qui réinitialise parfois les connexions. Écrivez un décorateur `retry` réutilisable pour que les sites d'appel restent propres.\n\nCréez `retry(times=3, delay=1.0, exceptions=(Exception,), sleep=time.sleep)` avec ces règles :\n\n- `times` est le nombre **total** de tentatives (donc `times=3` signifie un appel plus jusqu'à deux réessais).\n- Seules les exceptions listées dans `exceptions` sont réessayées. Toute autre exception se propage immédiatement.\n- Entre les tentatives, appelez `sleep(wait)` où wait utilise un backoff exponentiel : `delay`, puis `delay * 2`, puis `delay * 4`, et ainsi de suite. Ne dormez pas après la dernière tentative échouée.\n- Si toutes les tentatives échouent, relancez la **dernière** exception.\n- Renvoyez le résultat de la fonction enveloppée en cas de succès.\n- Utilisez `functools.wraps` pour que la fonction décorée conserve son `__name__` et son `__doc__`.\n\nLe paramètre `sleep` existe pour que les tests puissent injecter un faux ; n'appelez pas `time.sleep` directement dans l'enveloppe.",
  "hints": [
   "La fabrique de décorateur a trois couches : retry(...) -> decorator(func) -> wrapper(*args, **kwargs).",
   "Bouclez avec `for attempt in range(1, times + 1)` ; à la dernière tentative, utilisez un `raise` nu au lieu de dormir.",
   "Le backoff de la tentative k (en commençant à 1) est delay * 2 ** (k - 1)."
  ]
 },
 "exercise:pyp-config-dataclass": {
  "title": "Charger la configuration dans une dataclass figée",
  "instructions": "## Énoncé\n\nVotre service lit ses réglages depuis un dictionnaire (tel qu'analysé depuis un fichier de configuration). Transformez-le en un objet validé et immuable.\n\nCréez :\n\n- `LogLevel` : une `Enum` avec les membres `DEBUG`, `INFO`, `WARNING`, `ERROR`, dont les valeurs sont les chaînes en minuscules `\"debug\"`, `\"info\"`, `\"warning\"`, `\"error\"`.\n- `AppConfig` : une dataclass **figée** avec les champs `name: str`, `port: int = 8080`, `log_level: LogLevel = LogLevel.INFO`, `allowed_hosts: tuple = ()`.\n- `AppConfig.__post_init__` lève `ValueError` si `name` est vide ou si `port` n'est pas compris entre 1 et 65535.\n- `AppConfig.from_dict(data)` : une méthode de classe qui construit un `AppConfig` à partir d'un dict. Si `log_level` est présent, c'est une chaîne qui doit être convertie avec `LogLevel(...)` ; si `allowed_hosts` est présent, ce peut être une liste qu'il faut convertir en tuple. Les clés inconnues doivent lever `ValueError`.\n\nEnfin, créez `config = AppConfig.from_dict({\"name\": \"orders\", \"log_level\": \"warning\", \"allowed_hosts\": [\"a.example.com\"]})`.",
  "hints": [
   "Décorez avec @dataclass(frozen=True) et donnez une annotation de type à chaque champ.",
   "dataclasses.fields(cls) liste les noms de champs, ce qui permet de détecter les clés inconnues.",
   "Copiez le dict avant de le modifier pour ne pas muter les données de l'appelant."
  ]
 },
 "exercise:pyp-plugin-registry": {
  "title": "Mini-projet : un registre de plugins par composition",
  "instructions": "## Scénario\n\nUn outil de reporting doit exporter des lignes dans plusieurs formats, et les collègues ajoutent souvent de nouveaux formats. Construisez un registre pour qu'ajouter un format n'oblige jamais à modifier le répartiteur.\n\nCréez :\n\n- `EXPORTERS` : un dict associant un nom de format à une classe d'exporteur.\n- `register(name)` : une fabrique de décorateur qui stocke la classe dans `EXPORTERS[name]` et renvoie la classe inchangée.\n- `CsvExporter` enregistré sous `\"csv\"` et `JsonExporter` enregistré sous `\"json\"`. Chacun a une méthode `export(rows)` où `rows` est une liste de dicts partageant les mêmes clés. Sortie CSV : une ligne d'en-tête avec les clés (dans l'ordre des clés de la première ligne) puis une ligne par enregistrement, jointes avec `\"\\n\"`, valeurs séparées par des virgules, sans saut de ligne final. Sortie JSON : `json.dumps(rows, sort_keys=True)`.\n- `get_exporter(name)` : renvoie une nouvelle instance de la classe enregistrée. Pour un nom inconnu, levez `ValueError` dont le message contient le nom inconnu.\n- `ReportService` : construit avec un objet exporteur (composition), avec une méthode `run(rows)` qui renvoie la sortie de l'exporteur, ou `\"\"` quand `rows` est vide, sans appeler l'exporteur.",
  "hints": [
   "Le décorateur doit renvoyer cls pour que la classe reste utilisable par son propre nom.",
   "Construisez le CSV avec une liste de lignes et '\\n'.join(lines) ; appliquez str() à chaque valeur.",
   "Utilisez try/except KeyError dans get_exporter et levez ValueError from None."
  ]
 },
 "exercise:pyp-exception-hierarchy": {
  "title": "Construire une hiérarchie d'exceptions et traduire les erreurs",
  "instructions": "## Énoncé\n\nUn client de tarification dialogue avec un service peu fiable. Vous allez définir une petite hiérarchie d'exceptions et une fonction qui traduit les défaillances de bas niveau en erreurs applicatives significatives.\n\nCréez :\n\n- `AppError(Exception)` : classe de base pour tout ce que vous levez volontairement.\n- `ValidationError(AppError)`, `NotFoundError(AppError)`.\n- `UpstreamError(AppError)` avec `__init__(self, message, status=None)` qui stocke `self.status`, et une propriété `retryable` qui vaut `True` quand `status` est `None` ou `>= 500`, sinon `False`.\n- `fetch_price(client, sku)` :\n  - Si `sku` n'est pas une chaîne non vide, levez `ValidationError`.\n  - Appelez `client.get(sku)`, qui renvoie un dict comme `{\"status\": 200, \"price\": 499}` ou lève `ConnectionError`.\n  - `ConnectionError` devient `UpstreamError(\"price service unreachable\")` levée **depuis** (from) l'exception d'origine.\n  - Le statut `200` renvoie le `price` ; `404` lève `NotFoundError` ; tout autre statut lève `UpstreamError` avec ce statut.\n- `price_or_default(client, sku, default)` : renvoie `default` uniquement quand `NotFoundError` survient. Toute autre erreur doit se propager.",
  "hints": [
   "Faites hériter chaque exception personnalisée de AppError pour que les appelants puissent attraper toute la famille.",
   "`raise UpstreamError(...) from exc` conserve l'original dans __cause__.",
   "Dans price_or_default, utilisez uniquement `except NotFoundError:` ; n'attrapez ni AppError ni Exception."
  ]
 },
 "exercise:pyp-structured-logging": {
  "title": "Mini-projet : journalisation JSON avec masquage des secrets",
  "instructions": "## Scénario\n\nVotre équipe veut un objet JSON par ligne de journal et la garantie que les secrets n'atteignent jamais les journaux. Un `ListHandler` est fourni pour que la sortie puisse être capturée sans affichage.\n\nCréez :\n\n- `redact(data)` : renvoie un **nouveau** dict dans lequel toute valeur dont la clé (comparée sans tenir compte de la casse) figure dans `SENSITIVE = {\"password\", \"token\", \"api_key\", \"secret\"}` est remplacée par la chaîne `\"***\"`. Elle doit descendre récursivement dans les dicts imbriqués et ne doit pas modifier l'entrée.\n- `JsonFormatter(logging.Formatter)` : `format(record)` renvoie `json.dumps(payload, sort_keys=True)` où payload contient `level` (levelname), `logger` (nom de l'enregistrement), `message` (`record.getMessage()`), ainsi que chaque champ **supplémentaire** passé via `extra=` (attributs de l'enregistrement qui ne sont pas des attributs standard de `LogRecord`), passés par `redact`. Une aide `STANDARD_ATTRS` est fournie.\n- `build_logger(name, sink)` : renvoie un logger nommé `name` au niveau INFO avec `propagate = False`, avec exactement un `ListHandler(sink)` utilisant votre `JsonFormatter`. L'appeler deux fois avec le même nom ne doit pas ajouter un second gestionnaire.",
  "hints": [
   "Parcourez data.items() ; pour les valeurs de type dict imbriqué, appelez redact récursivement.",
   "Les champs supplémentaires sont les clés de record.__dict__ qui ne sont pas dans STANDARD_ATTRS.",
   "Dans build_logger, videz logger.handlers avant d'ajouter le gestionnaire pour que les appels répétés ne dupliquent pas les lignes."
  ]
 },
 "exercise:pyp-timer-cache": {
  "title": "Un gestionnaire de contexte de chronométrage, un cache et bisect",
  "instructions": "## Énoncé\n\nConstruisez trois petits utilitaires de performance. Le temps ne doit jamais dépendre de l'horloge réelle, donc le minuteur prend une fonction d'horloge injectée.\n\nCréez :\n\n- `Timer` : une classe de gestionnaire de contexte. `Timer(clock)` stocke une fonction `clock` sans argument qui renvoie l'heure courante sous forme de nombre. À `__enter__`, elle enregistre `clock()` et renvoie le minuteur. À `__exit__`, elle affecte `self.elapsed = clock() - start`, même si le bloc a levé une exception, et ne doit **pas** supprimer les exceptions.\n- `slow_square(n)` : décorée avec `functools.lru_cache(maxsize=None)`. Elle incrémente `COMPUTE_CALLS[\"n\"]` chaque fois que le corps s'exécute réellement et renvoie `n * n`.\n- `cache_report()` : renvoie le tuple `(hits, misses)` du cache de `slow_square`.\n- `grade(score)` : utilisez `bisect.bisect_right` sur `BREAKPOINTS = [60, 70, 80, 90]` pour choisir une lettre dans `\"FDCBA\"`. Ainsi 59 donne `\"F\"`, 60 donne `\"D\"`, 85 donne `\"B\"`, 90 et plus donne `\"A\"`.",
  "hints": [
   "Stockez l'heure de départ dans __enter__ et calculez la différence dans __exit__ ; renvoyez False depuis __exit__.",
   "@functools.lru_cache(maxsize=None) se place directement au-dessus de `def slow_square`.",
   "cache_info() est un tuple nommé avec .hits et .misses ; bisect_right renvoie un indice dans 'FDCBA'."
  ]
 },
 "exercise:pyp-rate-limiter": {
  "title": "Mini-projet : un limiteur de débit à seau de jetons",
  "instructions": "## Scénario\n\nVotre client d'API doit rester sous la limite de débit d'un fournisseur. Implémentez un seau de jetons (token bucket) dont l'horloge est injectée, pour pouvoir le tester sans attendre.\n\nCréez `TokenBucket(capacity, refill_per_sec, clock)` :\n\n- Il démarre **plein** avec `capacity` jetons. `clock()` renvoie l'heure courante en secondes.\n- Les jetons se rechargent en continu à raison de `refill_per_sec` par seconde, sans jamais dépasser `capacity`.\n- `allow(cost=1)` recharge d'abord selon le temps écoulé, puis renvoie `True` et retire `cost` jetons s'il y en a assez ; sinon renvoie `False` et ne retire rien.\n- `wait_time(cost=1)` renvoie le nombre de secondes avant que `cost` jetons soient disponibles (`0` s'ils le sont déjà), après recharge.\n- Une propriété `tokens` renvoie le nombre actuel de jetons après recharge.\n\nLevez `ValueError` dans `__init__` si `capacity` ou `refill_per_sec` n'est pas strictement positif.",
  "hints": [
   "Conservez l'horodatage de la dernière recharge ; chaque appel ajoute (now - last) * rate puis met à jour last.",
   "Plafonnez avec min(self.capacity, ...) pour que le temps d'inactivité ne puisse pas accumuler une rafale illimitée.",
   "wait_time correspond aux jetons manquants divisés par le débit de recharge."
  ]
 },
 "question:pyp-q-gen-call": {
  "prompt": "Que se passe-t-il quand vous appelez une fonction qui contient `yield` ?",
  "explanation": "Appeler une fonction génératrice ne fait que créer l'objet générateur. L'exécution démarre au premier appel de next() et se met en pause à chaque yield.",
  "options": [
   "Elle renvoie un objet générateur et le corps ne s'exécute pas avant le premier next()",
   "Elle exécute le corps jusqu'au premier yield et renvoie cette valeur",
   "Elle exécute tout le corps et renvoie une liste des valeurs produites",
   "Elle lève StopIteration immédiatement"
  ]
 },
 "question:pyp-q-wraps": {
  "prompt": "Quel est le principal effet d'un oubli de functools.wraps dans un décorateur ?",
  "explanation": "Sans wraps, l'enveloppe garde son propre nom et sa docstring, ce qui nuit aux journaux, au débogage et à l'introspection. La gestion des arguments n'est pas affectée.",
  "options": [
   "La fonction décorée ne peut plus accepter d'arguments nommés",
   "La fonction décorée perd son __name__ et son __doc__ d'origine",
   "Le décorateur s'exécute deux fois à chaque appel",
   "Python lève une SyntaxError à l'import"
  ]
 },
 "question:pyp-q-exit-true": {
  "prompt": "Dans un gestionnaire de contexte à base de classe, que fait le fait de renvoyer True depuis __exit__ ?",
  "explanation": "Une valeur de retour vraie depuis __exit__ indique à Python que l'exception a été gérée, donc elle est avalée. Renvoyez False ou None, sauf si la suppression est l'objectif explicite.",
  "options": [
   "Elle relance l'exception avec une trace d'appels plus propre",
   "Elle fait s'exécuter __exit__ une seconde fois",
   "Elle supprime l'exception levée dans le bloc with",
   "Elle ferme deux fois la ressource sous-jacente"
  ]
 },
 "question:pyp-q-cm-finally": {
  "prompt": "Pourquoi le yield d'une fonction @contextmanager se place-t-il généralement dans un try/finally ?",
  "explanation": "Si le corps lève une exception, elle apparaît à la ligne du yield. Le code après yield ne s'exécute que si vous l'attrapez ou utilisez finally.",
  "options": [
   "yield ne peut pas être utilisé en dehors d'un bloc try",
   "Cela fait s'exécuter le générateur plus vite",
   "Cela permet de réutiliser le gestionnaire de contexte de nombreuses fois",
   "Les exceptions du corps du with sont injectées au niveau du yield, donc le nettoyage qui le suit serait sinon ignoré"
  ]
 },
 "question:pyp-q-gen-twice": {
  "prompt": "Un objet générateur peut être parcouru deux fois, et la seconde boucle produit de nouveau les mêmes éléments.",
  "explanation": "Les générateurs sont épuisés après un passage ; la seconde boucle ne produit rien. Recréez le générateur ou construisez une liste.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyp-q-eq-hash": {
  "prompt": "Si une classe définit __eq__ mais pas __hash__, ses instances deviennent non hachables.",
  "explanation": "Python met __hash__ à None quand __eq__ est défini sans __hash__, donc les instances ne peuvent ni entrer dans des ensembles ni servir de clés de dictionnaire.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyp-q-co-lazy": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "Le corps ne s'exécute qu'au premier next(). Donc « start » s'affiche d'abord, puis « a » et 1, puis « b » et 2.",
  "options": [
   "start\na\na\nb\n1\n2",
   "start\na\n1\nb\n2",
   "a\nstart\n1\nb\n2",
   "start\n1\n2"
  ]
 },
 "question:pyp-q-co-stack": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "Les décorateurs s'appliquent de bas en haut : tag(\"i\") enveloppe donc d'abord le texte, puis tag(\"b\") enveloppe ce résultat, ce qui donne <b><i>hi</i></b>.",
  "options": [
   "<i><b>hi</b></i>",
   "<b>hi</b>",
   "<b><i>hi</i></b>",
   "<b><i>hi</b></i>"
  ]
 },
 "question:pyp-q-optional": {
  "prompt": "Quelle annotation indique correctement qu'un paramètre peut être une chaîne ou None ?",
  "explanation": "Utilisez une union avec None (ou Optional[str]). Écrire str = None ment au vérificateur sur la valeur par défaut.",
  "options": [
   "name: str = None",
   "name: str | None = None",
   "name: Optional = str",
   "name: str or None = None"
  ]
 },
 "question:pyp-q-protocol": {
  "prompt": "Quel est le principal avantage d'un typing.Protocol par rapport à une classe de base abstraite ?",
  "explanation": "Les protocoles sont structurels : tout objet dont les méthodes correspondent passe la vérification de types. Cela découple les modules et rend les faux de test triviaux.",
  "options": [
   "Il impose l'interface à l'exécution à chaque appel",
   "Il rend les appels de méthodes plus rapides",
   "Les implémentations le satisfont en ayant les bonnes méthodes, sans héritage ni import nécessaire",
   "Il autorise l'héritage multiple, que les ABC interdisent"
  ]
 },
 "question:pyp-q-default-factory": {
  "prompt": "Pourquoi une dataclass rejette-t-elle `tags: list[str] = []` ?",
  "explanation": "Une valeur par défaut mutable est créée une seule fois et partagée. Utilisez field(default_factory=list) pour que chaque instance ait sa propre liste.",
  "options": [
   "Une seule liste serait partagée par toutes les instances",
   "Les listes ne peuvent pas être annotées dans les dataclasses",
   "Les valeurs par défaut doivent être des nombres immuables",
   "La liste serait copiée à chaque accès à l'attribut"
  ]
 },
 "question:pyp-q-di": {
  "prompt": "Dans un OrderService qui reçoit son dépôt et son notificateur dans __init__, quel principe de conception est appliqué ?",
  "explanation": "Les collaborateurs sont fournis de l'extérieur et utilisés via de petites interfaces, de sorte que les implémentations peuvent être remplacées et simulées dans les tests.",
  "options": [
   "L'héritage d'une classe de base commune",
   "Le patron singleton",
   "L'évaluation paresseuse",
   "L'inversion des dépendances par composition"
  ]
 },
 "question:pyp-q-frozen-shallow": {
  "prompt": "Une dataclass figée avec un champ de type liste empêche d'appeler .append() sur cette liste.",
  "explanation": "Frozen ne bloque que la réaffectation des attributs. L'objet liste lui-même reste mutable ; utilisez un tuple pour une vraie immutabilité.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyp-q-hints-runtime": {
  "prompt": "Les annotations de types sont imposées par l'interpréteur Python, qui lève TypeError quand un mauvais type est passé.",
  "explanation": "L'interpréteur ignore les annotations à l'exécution. Des vérificateurs comme mypy et pyright les appliquent de façon statique.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyp-q-co-enum": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "Color(\"g\") recherche par valeur et renvoie GREEN ; .name vaut \"GREEN\". RED.value vaut \"r\". L'enum a 2 membres.",
  "options": [
   "g r 2",
   "GREEN r 2",
   "GREEN RED 2",
   "Color.GREEN r 2"
  ]
 },
 "question:pyp-q-co-replace": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "replace renvoie un nouvel objet et laisse l'original intact. Les deux diffèrent par y, donc ils ne sont pas égaux.",
  "options": [
   "P(x=1, y=0) P(x=1, y=5) False",
   "P(x=1, y=0) P(x=1, y=0) True",
   "P(x=1, y=5) P(x=1, y=5) True",
   "P(x=1, y=0) P(x=1, y=5) True"
  ]
 },
 "question:pyp-q-fixture-scope": {
  "prompt": "Pourquoi la portée function par défaut est-elle le meilleur choix pour la plupart des fixtures pytest ?",
  "explanation": "L'état partagé entre tests provoque des échecs dépendant de l'ordre. N'utilisez des portées plus larges que pour des préparations coûteuses et en lecture seule.",
  "options": [
   "Chaque test reçoit un état neuf, donc les tests ne peuvent pas s'influencer",
   "Cela fait s'exécuter les fixtures en parallèle automatiquement",
   "Cela met en cache le résultat de la fixture pour toute la session",
   "Cela empêche la fixture d'utiliser yield"
  ]
 },
 "question:pyp-q-patch-where": {
  "prompt": "Quand vous utilisez monkeypatch ou mock.patch pour remplacer `time.time`, où faut-il patcher le nom ?",
  "explanation": "Patcher remplace un nom dans un espace de noms. Le code testé utilise le nom de son propre module, donc patchez à cet endroit.",
  "options": [
   "Uniquement dans le module de la bibliothèque standard qui le définit",
   "Dans le module où il est recherché et utilisé",
   "Dans le fichier de test lui-même, à l'import",
   "Peu importe, n'importe quel emplacement convient"
  ]
 },
 "question:pyp-q-raise-from": {
  "prompt": "Qu'accomplit `raise UpstreamError(\"down\") from exc` ?",
  "explanation": "Le chaînage garde la cause première visible tout en présentant une erreur de niveau métier à l'appelant.",
  "options": [
   "Il supprime exc pour qu'elle ne soit jamais affichée",
   "Il réessaie une fois l'opération échouée",
   "Il enregistre l'exception d'origine dans __cause__ pour que les deux apparaissent dans la trace d'appels",
   "Il convertit exc en sous-classe de UpstreamError"
  ]
 },
 "question:pyp-q-env-bool": {
  "prompt": "Quelle est la façon la plus sûre de lire un indicateur booléen depuis une variable d'environnement ?",
  "explanation": "Les valeurs d'environnement sont des chaînes, et bool(\"false\") vaut True. Une analyse explicite évite ce piège.",
  "options": [
   "bool(os.environ[\"DEBUG\"])",
   "int(os.environ[\"DEBUG\"])",
   "os.environ[\"DEBUG\"] is True",
   "Comparer la chaîne en minuscules à un ensemble de valeurs vraies acceptées"
  ]
 },
 "question:pyp-q-except-pass": {
  "prompt": "Attraper `Exception` et ne rien faire est acceptable comme stratégie par défaut, car cela maintient le service en marche.",
  "explanation": "Avaler toutes les exceptions masque les bogues et corrompt les données en silence. Attrapez de façon ciblée, et journalisez avec la trace d'appels aux frontières de haut niveau.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyp-q-assert-validate": {
  "prompt": "Utiliser `assert` pour valider une saisie utilisateur est risqué, car les assertions sont supprimées quand Python s'exécute avec -O.",
  "explanation": "Le mode optimisé supprime les instructions assert, donc les contrôles d'entrée doivent lever de vraies exceptions.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyp-q-co-hier": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "NotFound est attrapée par le gestionnaire d'AppError, qui renvoie le nom de sa classe. Le bloc finally s'exécute avant que le retour n'atteigne l'appelant, donc le nettoyage s'affiche en premier.",
  "options": [
   "cleanup\nNotFound",
   "cleanup\nAppError",
   "NotFound",
   "value\ncleanup"
  ]
 },
 "question:pyp-q-co-logging": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "Le niveau est WARNING, donc INFO est ignoré. WARNING et ERROR sont affichés avec le format donné et l'argument %s renseigné.",
  "options": [
   "INFO:a\nWARNING:b 1\nERROR:c",
   "WARNING:b 1\nERROR:c",
   "WARNING:b 1",
   "ERROR:c"
  ]
 },
 "question:pyp-q-timeit-min": {
  "prompt": "Lorsque l'on répète un benchmark avec timeit.repeat, quelle statistique représente le mieux le code lui-même ?",
  "explanation": "Le bruit ne fait qu'ajouter du temps. L'exécution la plus rapide est l'estimation la plus proche du coût réel du code.",
  "options": [
   "Le minimum, car les exécutions plus lentes reflètent surtout les interférences d'autres processus",
   "La moyenne, car elle utilise toutes les données",
   "Le maximum, par prudence",
   "La dernière exécution, car le cache est chaud"
  ]
 },
 "question:pyp-q-gil": {
  "prompt": "Que signifie le GIL pour une fonction Python pure limitée par le processeur exécutée dans quatre threads ?",
  "explanation": "Le GIL sérialise l'exécution du bytecode. Utilisez des processus ou des bibliothèques vectorisées pour le travail limité par le processeur.",
  "options": [
   "Elle s'exécute quatre fois plus vite sur quatre cœurs",
   "Elle ne sera pas plus rapide que dans un seul thread, car un seul thread exécute du bytecode à la fois",
   "Elle lève une erreur sauf si des verrous sont utilisés",
   "Elle n'est plus rapide que sous Linux"
  ]
 },
 "question:pyp-q-cache-maxsize": {
  "prompt": "Pourquoi lru_cache(maxsize=None) est-il risqué pour une fonction indexée par des valeurs fournies par l'utilisateur ?",
  "explanation": "Sans borne, chaque argument distinct reste en cache pour toujours. Choisissez un maxsize adapté à votre budget mémoire.",
  "options": [
   "Il désactive la mise en cache pour les arguments de type chaîne",
   "Il fait s'exécuter la fonction dans un thread séparé",
   "Le cache grossit sans limite et se comporte comme une fuite de mémoire",
   "Il interdit d'appeler cache_info()"
  ]
 },
 "question:pyp-q-queue-structure": {
  "prompt": "Vous avez besoin d'une file dont on retire des éléments en tête des milliers de fois par seconde. Quelle structure convient le mieux ?",
  "explanation": "deque retire à chaque extrémité en O(1). list.pop(0) décale tous les éléments restants, pour un coût en O(n).",
  "options": [
   "list avec pop(0)",
   "set",
   "tuple",
   "collections.deque"
  ]
 },
 "question:pyp-q-async-block": {
  "prompt": "Appeler time.sleep(5) dans une coroutine asyncio ne met en pause que cette coroutine pendant que les autres continuent.",
  "explanation": "time.sleep bloque tout le thread de la boucle d'événements. Utilisez await asyncio.sleep ou exécutez le code bloquant dans un thread.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyp-q-profile-first": {
  "prompt": "Vous devriez profiler avec des données réalistes avant d'optimiser, car le goulot d'étranglement n'est souvent pas là où on l'attend.",
  "explanation": "La mesure trouve le vrai point chaud ; les suppositions optimisent fréquemment du code qui compte à peine.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:pyp-q-co-cache": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "f(1) se calcule une fois puis est servi depuis le cache. Les résultats sont 2 + 2 + 3 = 7, affichés après les deux calculs.",
  "options": [
   "compute 1\ncompute 1\ncompute 2\n7",
   "compute 1\ncompute 2\n7",
   "compute 1\ncompute 2\n5",
   "compute 2\ncompute 1\n7"
  ]
 },
 "question:pyp-q-co-heap": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "heappop renvoie le plus petit élément, 1. Les deux plus petits restants sont 2 et 4. Le deque a maxlen 3, donc ajouter 4 supprime l'élément le plus ancien.",
  "options": [
   "1 [2, 5] [2, 3, 4]",
   "5 [1, 2] [1, 2, 3]",
   "1 [2, 4] [2, 3, 4]",
   "1 [2, 4] [1, 2, 3, 4]"
  ]
 }
};
