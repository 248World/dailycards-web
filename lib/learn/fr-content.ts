// French text for the built-in courses. Written by AI and not yet proofread by a person; it is stored as approved translations
// the first time the site starts, and an admin can edit or take any item back under "French translations".
// Keys are "kind:id". Code blocks are identical to the English (checked by tests).
import type { Val } from './translations.ts';

export const FR_CONTENT: Record<string, Record<string, Val>> = {
 "lesson:what-is-javascript": {
  "title": "Qu'est-ce que JavaScript ?",
  "summary": "Le langage du web, et bien plus encore.",
  "body": "\nJavaScript est un langage de programmation. Un langage de programmation est une manière de donner à un ordinateur des instructions précises. JavaScript a été créé pour que les pages web réagissent aux actions des utilisateurs, et aujourd'hui c'est l'un des langages les plus utilisés au monde.\n\n## Où JavaScript s'exécute\n\nVous rencontrerez JavaScript à trois endroits principaux :\n\n- **Dans le navigateur.** Il rend les pages interactives : menus, formulaires, animations et jeux.\n- **Sur les serveurs.** Avec un outil appelé Node.js, JavaScript peut s'exécuter en dehors du navigateur et faire fonctionner des sites web et des API.\n- **Dans les applications.** Des frameworks permettent aussi de créer avec lui des applications mobiles et de bureau.\n\n## À quoi ça ressemble\n\nVoici une instruction JavaScript complète. Elle demande à l'ordinateur d'afficher un message :\n\n```javascript\nconsole.log(\"Hello, DailyCards!\");\n```\n\n> Astuce : ne vous inquiétez pas si vous ne comprenez pas encore chaque caractère. Vous apprendrez chaque élément dans les prochaines leçons.\n\n## JavaScript n'est pas Java\n\nLes noms se ressemblent, mais les deux langages n'ont aucun lien. Ils ont été nommés ainsi pour des raisons marketing dans les années 1990. Apprendre l'un ne vous apprend pas l'autre.\n\n## Résumé\n\nJavaScript est un langage qui permet de dire aux ordinateurs quoi faire. Il s'exécute dans les navigateurs, sur les serveurs et dans les applications, et c'est un excellent premier langage à apprendre.\n"
 },
 "lesson:how-javascript-works": {
  "title": "Comment fonctionne JavaScript",
  "summary": "Du code que vous écrivez au résultat que vous voyez.",
  "body": "\nQuand vous écrivez du JavaScript, vous écrivez du texte brut. Quelque chose doit lire ce texte et exécuter les instructions. Ce quelque chose s'appelle un **moteur**.\n\n## Le moteur\n\nChaque navigateur contient un moteur JavaScript. Chrome utilise un moteur appelé V8, et Node.js utilise aussi V8. Le moteur lit votre code, le transforme en instructions que l'ordinateur comprend, puis les exécute.\n\n## Une ligne à la fois\n\nJavaScript exécute vos instructions de haut en bas, dans l'ordre :\n\n```javascript\nconsole.log(\"First\");\nconsole.log(\"Second\");\nconsole.log(\"Third\");\n```\n\nLa sortie respecte toujours cet ordre :\n\n```text\nFirst\nSecond\nThird\n```\n\n## Les erreurs\n\nSi le moteur trouve quelque chose qu'il ne comprend pas, il s'arrête et signale une erreur. Lire les messages d'erreur est une compétence à acquérir, et c'est le moyen le plus rapide d'apprendre.\n\n> Erreur : oublier un guillemet ou une parenthèse fermante est l'erreur la plus courante chez les débutants. Le moteur signalera une « SyntaxError ».\n\n## Résumé\n\n- Le moteur lit votre texte et l'exécute.\n- Les instructions s'exécutent dans l'ordre, de haut en bas.\n- Les erreurs sont des messages qui vous indiquent quoi corriger.\n"
 },
 "lesson:setting-up": {
  "title": "Mettre en place l'environnement de développement",
  "summary": "Tout ce dont vous avez besoin est déjà sur votre ordinateur.",
  "body": "\nPour écrire du JavaScript, il vous faut deux choses : un endroit où **écrire** le code et un endroit où l'**exécuter**. Vous pouvez commencer sans rien installer.\n\n## Option 1 : la console du navigateur\n\nChaque navigateur moderne propose des outils de développement avec une console qui exécute du JavaScript.\n\n- Ouvrez n'importe quelle page dans Chrome, Edge ou Firefox.\n- Appuyez sur **F12** (ou faites un clic droit et choisissez Inspecter), puis ouvrez l'onglet **Console**.\n- Saisissez une ligne de JavaScript et appuyez sur Entrée.\n\n```javascript\n2 + 2\n```\n\nLa console répond `4`.\n\n## Option 2 : un éditeur de code et Node.js\n\nPour des programmes plus importants, vous voudrez une installation plus complète :\n\n- **Visual Studio Code** est un éditeur de code gratuit.\n- **Node.js** (disponible sur nodejs.org) permet d'exécuter des fichiers JavaScript depuis un terminal.\n\nAprès avoir installé Node.js, vérifiez qu'il fonctionne en exécutant ceci dans un terminal :\n\n```bash\nnode --version\n```\n\n> Important : installez la version marquée « LTS ». C'est le choix le plus stable pour apprendre.\n\n## Résumé\n\nVous pouvez commencer dès aujourd'hui dans la console du navigateur. Installez Visual Studio Code et Node.js quand vous serez prêt à travailler avec des fichiers et des projets plus grands.\n"
 },
 "lesson:first-program": {
  "title": "Votre premier programme JavaScript",
  "summary": "Écrivez un fichier, exécutez-le et regardez le résultat.",
  "body": "\nIl est temps d'écrire un vrai programme. Créez un fichier nommé `hello.js` et mettez-y ceci :\n\n```javascript\n// This line is a comment. The computer ignores it.\nconsole.log(\"Hello, world!\");\nconsole.log(\"I am learning JavaScript.\");\n```\n\n## L'exécuter\n\nOuvrez un terminal dans le même dossier et exécutez :\n\n```bash\nnode hello.js\n```\n\nVous verrez :\n\n```text\nHello, world!\nI am learning JavaScript.\n```\n\n## Le rôle de chaque élément\n\n- `console.log(...)` affiche ce qui se trouve entre les parenthèses.\n- Le texte doit être placé entre guillemets, comme `\"Hello\"`. Un texte entre guillemets s'appelle une **chaîne de caractères**.\n- Chaque instruction peut se terminer par un point-virgule `;`.\n- Tout ce qui suit `//` est un **commentaire**, une note destinée aux humains.\n\n## À vous de jouer\n\nModifiez les messages, ajoutez une troisième ligne `console.log` et exécutez à nouveau le fichier. Faire de petites modifications et observer le résultat est le moyen le plus rapide d'apprendre.\n\n> Astuce : si rien ne s'affiche, vérifiez que votre terminal se trouve dans le dossier qui contient `hello.js`.\n\n## Résumé\n\nUn programme est un fichier texte d'instructions. `console.log` affiche une valeur, et `node` exécute le fichier.\n"
 },
 "lesson:variables": {
  "title": "Les variables",
  "summary": "Des boîtes nommées qui contiennent des valeurs.",
  "body": "\nLes programmes ont besoin de mémoriser des choses : un nom, un score, un prix. Une **variable** est un emplacement nommé pour conserver une valeur.\n\n## Créer une variable\n\n```javascript\nlet score = 10;\nconsole.log(score);\n```\n\nCela se lit ainsi : créer une variable appelée `score` et y mettre la valeur `10`. La deuxième ligne affiche `10`.\n\n## Modifier une valeur\n\nL'intérêt d'une variable, c'est que sa valeur peut changer :\n\n```javascript\nlet score = 10;\nscore = score + 5;\nconsole.log(score); // 15\n```\n\n## Règles de nommage\n\n- Utilisez des lettres, des chiffres, `_` et `$`, et ne commencez pas par un chiffre.\n- Les noms sont sensibles à la casse : `score` et `Score` sont deux variables différentes.\n- Choisissez des noms clairs. `totalPrice` vaut mieux que `tp`.\n- Le style habituel est le camelCase : le premier mot est en minuscules et chaque nouveau mot commence par une majuscule.\n\n> Erreur : utiliser une variable avant de l'avoir créée provoque une « ReferenceError ».\n\n## Résumé\n\nUne variable stocke une valeur sous un nom. Vous pouvez la lire, et vous pouvez la modifier.\n"
 },
 "lesson:let-const-var": {
  "title": "let, const et var",
  "summary": "Trois façons de déclarer une variable, et laquelle choisir.",
  "body": "\nJavaScript possède trois mots-clés pour créer des variables. Ils se comportent différemment, il est donc utile de savoir pourquoi le code moderne en préfère deux.\n\n## const : une valeur qui n'est pas réaffectée\n\n```javascript\nconst siteName = \"DailyCards\";\nsiteName = \"Other\"; // TypeError: Assignment to constant variable.\n```\n\nUtilisez `const` par défaut. Cela indique aux lecteurs, et au moteur, que ce nom pointera toujours vers la même valeur.\n\n## let : une valeur qui va changer\n\n```javascript\nlet lives = 3;\nlives = lives - 1;\n```\n\nUtilisez `let` quand vous savez que vous réaffecterez la variable plus tard.\n\n## var : l'ancienne méthode\n\n`var` est la façon dont on créait les variables avant 2015. Ses règles sur les endroits où une variable est visible sont surprenantes, ce qui provoque des bugs. Vous le trouverez dans du code plus ancien, mais vous ne devriez pas l'utiliser dans du nouveau code.\n\n## Guide rapide\n\n- Commencez avec `const`.\n- Passez à `let` seulement quand la valeur doit changer.\n- Évitez `var`.\n\n> Important : `const` vous empêche de réaffecter le nom. Cela ne rend pas toutes les valeurs figées, ce que vous verrez plus tard avec les tableaux et les objets.\n\n## Résumé\n\nPréférez `const`, utilisez `let` si nécessaire, et reconnaissez `var` dans le code ancien.\n"
 },
 "lesson:data-types": {
  "title": "Les types de données",
  "summary": "Les sortes de valeurs que JavaScript peut contenir.",
  "body": "\nChaque valeur a un **type**. Le type détermine ce que vous pouvez faire avec la valeur. Voici les types de base, appelés **primitifs**.\n\n## Les types primitifs\n\n- **string** (chaîne de caractères) : du texte, comme `\"hello\"`\n- **number** (nombre) : des nombres entiers et décimaux, comme `42` ou `3.14`\n- **boolean** (booléen) : `true` ou `false`\n- **undefined** : une variable qui n'a pas encore de valeur\n- **null** : une valeur qui signifie « rien, volontairement »\n- **bigint** et **symbol** : des types avancés dont vous aurez rarement besoin au début\n\n## Vérifier un type\n\nL'opérateur `typeof` vous indique le type d'une valeur :\n\n```javascript\nconsole.log(typeof \"hello\"); // \"string\"\nconsole.log(typeof 42);      // \"number\"\nconsole.log(typeof true);    // \"boolean\"\nlet x;\nconsole.log(typeof x);       // \"undefined\"\n```\n\n## Les chaînes et les nombres se comportent différemment\n\n```javascript\nconsole.log(2 + 3);     // 5\nconsole.log(\"2\" + \"3\"); // \"23\"\n```\n\nAvec des nombres, `+` additionne. Avec des chaînes de caractères, `+` les assemble.\n\n> Erreur : oublier que `\"5\"` entre guillemets est du texte et non un nombre conduit à des résultats comme `\"23\"` au lieu de `5`.\n\n## Résumé\n\nLes valeurs ont des types. Utilisez `typeof` pour en vérifier un, et souvenez-vous que le type change ce que fait un opérateur.\n"
 },
 "lesson:type-conversion": {
  "title": "La conversion de type",
  "summary": "Transformer un type de valeur en un autre.",
  "body": "\nParfois, vous avez une valeur d'un type et vous en avez besoin d'un autre. Par exemple, un texte saisi par un utilisateur est toujours une chaîne de caractères, même s'il ressemble à un nombre.\n\n## Convertir en nombre\n\n```javascript\nconst age = \"25\";\nconst ageNumber = Number(age);\nconsole.log(ageNumber + 1); // 26\n```\n\nSi le texte n'est pas un nombre valide, vous obtenez `NaN`, qui signifie « Not a Number » (pas un nombre) :\n\n```javascript\nconsole.log(Number(\"hello\")); // NaN\n```\n\n## Convertir en chaîne de caractères\n\n```javascript\nconst score = 90;\nconsole.log(String(score) + \" points\"); // \"90 points\"\n```\n\n## Convertir en booléen\n\n```javascript\nconsole.log(Boolean(0));     // false\nconsole.log(Boolean(\"\"));    // false\nconsole.log(Boolean(\"hi\"));  // true\n```\n\nLes valeurs qui deviennent `false` sont dites **falsy** : `0`, `\"\"`, `null`, `undefined`, `NaN` et `false` lui-même. Toutes les autres sont **truthy**.\n\n## La conversion automatique\n\nJavaScript convertit parfois les valeurs à votre place, ce qu'on appelle la **coercition** :\n\n```javascript\nconsole.log(\"5\" * 2); // 10\nconsole.log(\"5\" + 2); // \"52\"\n```\n\nLes résultats diffèrent parce que `*` ne fonctionne que sur des nombres, alors que `+` assemble aussi des chaînes.\n\n> Astuce : convertissez volontairement avec `Number()` et `String()` plutôt que de compter sur la coercition. Votre code devient plus facile à lire et plus fiable.\n\n## Résumé\n\nUtilisez `Number()`, `String()` et `Boolean()` pour convertir explicitement, et méfiez-vous de `NaN` et de la coercition automatique.\n"
 },
 "lesson:what-is-flutter": {
  "title": "Qu'est-ce que Flutter ?",
  "summary": "Un kit d'outils pour créer des applications pour téléphones, le web et ordinateurs de bureau à partir d'une seule base de code.",
  "body": "## Une base de code, plusieurs écrans\n\nFlutter est un kit d'outils de Google pour créer des interfaces utilisateur. Vous écrivez un seul programme, et il fonctionne sur les téléphones Android, les iPhone, le web et les ordinateurs de bureau. Vous l'écrivez dans un langage appelé **Dart**, facile à lire si vous avez déjà vu JavaScript, Java ou C#.\n\n## Comment il dessine\n\nLa plupart des frameworks mobiles demandent au téléphone d'afficher ses propres boutons et menus. Flutter fait autrement : il dessine lui-même chaque pixel. C'est pourquoi une application a le même aspect sur deux téléphones différents, et pourquoi les animations restent fluides.\n\n## Tout est widget\n\nUn écran dans Flutter est construit à partir de petits éléments appelés **widgets** : du texte, des boutons, des marges, une liste, une page entière. Vous placez des widgets dans d'autres widgets, comme des boîtes dans des boîtes. Vous apprendrez cela en détail au chapitre 2.\n\n## Ce dont vous avez besoin\n\n- Un ordinateur (Windows, macOS ou Linux) avec quelques gigaoctets d'espace libre\n- Le SDK Flutter, que vous installerez dans la prochaine leçon\n- Un éditeur de code tel que Visual Studio Code ou Android Studio\n- Un endroit où exécuter votre application : un émulateur de téléphone, un vrai téléphone, ou simplement un navigateur web\n\n> Astuce : vous n'avez pas besoin d'un téléphone pour commencer. Flutter peut exécuter votre application dans Chrome, vous pouvez donc suivre tout le cours sur un seul ordinateur portable.\n\n## Pourquoi un terminal ?\n\nLe travail professionnel avec Flutter se fait en partie dans un éditeur et en partie dans le terminal. Vous créez des projets, ajoutez des paquets, vérifiez votre code, lancez des tests et compilez votre application avec de courtes commandes. Ce cours propose une pratique guidée du terminal dans chaque chapitre, avec les mêmes commandes que vous utiliserez sur un vrai projet."
 },
 "lesson:install-and-doctor": {
  "title": "Installer Flutter et lancer flutter doctor",
  "summary": "Installez le SDK, puis utilisez flutter doctor pour repérer tout ce qui manque.",
  "body": "## Les étapes d'installation\n\n1. Téléchargez le SDK Flutter depuis le site officiel de Flutter et décompressez-le à un endroit dont vous vous souviendrez.\n2. Ajoutez son dossier `bin` à votre **PATH**, afin que le terminal trouve la commande `flutter`.\n3. Installez un éditeur et son extension Flutter.\n4. Ouvrez un terminal et lancez le doctor.\n\n## Le doctor\n\n`flutter doctor` vérifie votre ordinateur et vous indique ce qui est prêt et ce qui manque.\n\n```bash\nflutter doctor\n```\n\nChaque ligne commence par un symbole :\n\n- `[✓]` cet élément est prêt\n- `[!]` cela fonctionne, mais quelque chose demande votre attention\n- `[✗]` il est absent ou défaillant\n\nSous chaque problème, le doctor vous dit quoi faire. **Lisez d'abord ce message.** Il indique souvent la commande exacte à exécuter.\n\n## Les problèmes que vous rencontrerez\n\n- **Licences Android non acceptées.** Lancez `flutter doctor --android-licenses` et acceptez chaque question.\n- **flutter: command not found.** Votre PATH n'est pas configuré, ou vous avez ouvert le terminal avant de le modifier. Fermez le terminal et ouvrez-en un nouveau.\n- **Aucun appareil.** Démarrez un émulateur ou branchez un téléphone, puis lancez `flutter devices`.\n\n> Erreur : chercher sur internet une erreur avant d'avoir lu le message du doctor lui-même. La réponse se trouve souvent une ligne plus loin.\n\n## Votre premier projet\n\n```bash\nflutter create todo_app\ncd todo_app\nflutter run\n```\n\n`flutter create` construit une application d'exemple fonctionnelle dans un nouveau dossier. `flutter run` la démarre. Dans la pratique ci-dessous, vous réaliserez ces étapes et corrigerez un problème de configuration en chemin."
 },
 "lesson:everything-is-a-widget": {
  "title": "Tout est widget",
  "summary": "Construisez un écran à partir de widgets imbriqués et voyez les changements instantanément grâce au hot reload.",
  "body": "## L'arbre de widgets\n\nVotre écran est un arbre. Tout en haut se trouve l'application, à l'intérieur une page, dans celle-ci une colonne, et dedans du texte et un bouton. Chaque boîte est un widget.\n\n```dart\nimport 'package:flutter/material.dart';\n\nvoid main() => runApp(const MyApp());\n\nclass MyApp extends StatelessWidget {\n  const MyApp({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      home: Scaffold(\n        appBar: AppBar(title: const Text('Hello Flutter')),\n        body: const Center(child: Text('My first screen')),\n      ),\n    );\n  }\n}\n```\n\nLisez-le de l'extérieur vers l'intérieur : `MaterialApp` est l'application, `Scaffold` est une page avec une barre supérieure, `Center` place son enfant au milieu, et `Text` affiche des mots.\n\n## Les widgets de mise en page\n\n- `Column` et `Row` placent leurs enfants en ligne\n- `Padding` ajoute de l'espace autour d'un enfant\n- `Container` ajoute de la couleur, une taille et des bordures\n- `ListView` crée une liste défilante\n\n## Hot reload\n\nPendant que `flutter run` tourne, enregistrez un fichier et appuyez sur **r** dans le terminal. Flutter met à jour l'application en cours d'exécution en un instant, en conservant votre position à l'écran. Cette boucle rapide est le grand atout du travail avec Flutter.\n\n> Astuce : modifiez le texte, enregistrez, appuyez sur r et regardez la mise à jour. Les petites expériences apprennent plus que la lecture.\n\n## const\n\nVous verrez `const` devant de nombreux widgets. Cela indique à Dart que le widget ne change jamais, afin que Flutter puisse le réutiliser. L'analyseur (prochaine leçon) vous le rappellera si vous l'oubliez."
 },
 "lesson:state-and-lists": {
  "title": "État, listes et paquets",
  "summary": "Faites réagir un écran aux appuis avec setState, affichez une liste et ajoutez un paquet.",
  "body": "## Stateless et stateful\n\nUn **StatelessWidget** affiche toujours la même chose. Un **StatefulWidget** peut changer : un compteur, une case à cocher, une liste de tâches. Il conserve ses données changeantes dans un objet d'*état* et appelle `setState` chaque fois que les données changent, ce qui redessine l'écran.\n\n```dart\nclass CounterPage extends StatefulWidget {\n  const CounterPage({super.key});\n\n  @override\n  State<CounterPage> createState() => _CounterPageState();\n}\n\nclass _CounterPageState extends State<CounterPage> {\n  int count = 0;\n\n  @override\n  Widget build(BuildContext context) {\n    return ElevatedButton(\n      onPressed: () => setState(() => count++),\n      child: Text('Tapped $count times'),\n    );\n  }\n}\n```\n\n> Important : modifiez les données **à l'intérieur** de setState. Si vous les modifiez en dehors, l'écran ne sera pas mis à jour.\n\n## Une liste que l'utilisateur peut modifier\n\n```dart\nclass Task {\n  Task(this.title, {this.done = false});\n  final String title;\n  bool done;\n}\n\n// inside a State class:\nfinal tasks = [Task('Buy groceries'), Task('Wash dishes')];\n\nWidget buildList() {\n  return ListView.builder(\n    itemCount: tasks.length,\n    itemBuilder: (context, i) {\n      final task = tasks[i];\n      return CheckboxListTile(\n        title: Text(task.title),\n        value: task.done,\n        onChanged: (v) => setState(() => task.done = v ?? false),\n      );\n    },\n  );\n}\n```\n\n`ListView.builder` ne construit que les lignes visibles à l'écran, il reste donc rapide même avec des milliers d'éléments.\n\n## Les paquets\n\nD'autres développeurs publient du code prêt à l'emploi sous forme de **paquets**. Vous en ajoutez un depuis le terminal :\n\n```bash\nflutter pub add shared_preferences\n```\n\nCela modifie `pubspec.yaml` et télécharge le paquet. Si un collègue vous donne un projet et qu'il manque des paquets, lancez `flutter pub get`. Avant d'exécuter, `flutter analyze` vérifie votre code à la recherche d'erreurs et de problèmes de style, et `dart fix --apply` en répare beaucoup automatiquement.\n\n> Erreur : modifier pubspec.yaml à la main et oublier de lancer flutter pub get. L'application échoue alors avec « package not found »."
 },
 "lesson:project-plan": {
  "title": "Plan du projet : une application de liste de tâches",
  "summary": "Découpez l'application en écrans, données et étapes avant d'écrire du code.",
  "body": "## Ce que vous allez construire\n\nUne application de tâches en trois parties :\n\n1. **Écran d'accueil.** Il affiche la date du jour, les tâches restant à faire, et une section « Terminées » à part. Appuyer sur la case à cocher déplace une tâche de l'une à l'autre. Un grand bouton en bas permet d'ajouter une tâche.\n2. **Écran d'ajout de tâche.** Un formulaire avec un titre, une catégorie (choisissez une icône dans une rangée, comme maison, travail ou personnel), une date, une heure et des notes facultatives. Un bouton Enregistrer stocke la tâche.\n3. **Détails de la tâche.** Appuyer sur une tâche ouvre un panneau en bas de l'écran avec son titre, sa date, son heure et ses notes.\n\n## Planifier avant de coder\n\nLes professionnels découpent d'abord un projet. Commencez par les données :\n\n```dart\nclass Task {\n  Task({required this.id, required this.title, this.category = 'personal', this.notes = '', required this.when, this.done = false});\n\n  final String id;\n  final String title;\n  final String category;\n  final String notes;\n  final DateTime when;\n  bool done;\n\n  Map<String, dynamic> toJson() => {\n        'id': id, 'title': title, 'category': category,\n        'notes': notes, 'when': when.toIso8601String(), 'done': done,\n      };\n\n  factory Task.fromJson(Map<String, dynamic> j) => Task(\n        id: j['id'] as String, title: j['title'] as String,\n        category: j['category'] as String, notes: j['notes'] as String,\n        when: DateTime.parse(j['when'] as String), done: j['done'] as bool,\n      );\n}\n```\n\n`toJson` et `fromJson` transforment une tâche en texte et inversement, ce qui vous permet d'enregistrer une liste de tâches sur le téléphone avec le paquet `shared_preferences`.\n\n## Dossiers suggérés\n\n- `lib/models/task.dart` la classe Task\n- `lib/storage/task_store.dart` charge et enregistre les tâches\n- `lib/screens/home_screen.dart`, `add_task_screen.dart`\n- `lib/widgets/task_tile.dart` une ligne de la liste\n- `test/task_test.dart` tests automatisés\n\n## Étapes\n\n- [ ] Projet créé, s'exécute dans Chrome\n- [ ] Classe Task avec tests\n- [ ] Écran d'accueil avec une liste codée en dur\n- [ ] La case à cocher déplace les tâches vers Terminées\n- [ ] Écran d'ajout de tâche avec validation (un titre est obligatoire)\n- [ ] Tâches enregistrées et restaurées au redémarrage de l'application\n- [ ] Validé dans git et compilé en APK\n\n> Astuce : terminez une étape, faites un commit, puis passez à la suivante. De petits commits permettent d'annuler facilement les erreurs."
 },
 "lesson:build-and-ship": {
  "title": "Tester, valider et compiler",
  "summary": "Utilisez les tests, git et une version de production comme le fait une vraie équipe.",
  "body": "## Les tests détectent les erreurs tôt\n\n```dart\nimport 'package:flutter_test/flutter_test.dart';\nimport 'package:todo_app/models/task.dart';\n\nvoid main() {\n  test('task titles keep their capital letters', () {\n    final t = Task(id: '1', title: 'Buy milk', when: DateTime(2026, 1, 1));\n    expect(t.title, 'Buy milk');\n  });\n}\n```\n\nLancez tous les tests avec `flutter test`, ou un seul fichier avec `flutter test test/task_test.dart`. Quand un test échoue, la sortie indique ce qu'il **attendait** et ce qu'il a **réellement obtenu**. C'est l'indice qui mène au bogue.\n\n## Git conserve un historique\n\n```bash\ngit init\ngit add .\ngit commit -m \"Initial todo app\"\n```\n\nUn commit est un instantané enregistré auquel vous pouvez revenir. Écrivez des messages courts qui disent ce qui a changé. Après avoir corrigé un bogue, faites un nouveau commit avec `git commit -am \"Fix title casing\"`.\n\n## Construire quelque chose à partager\n\n```bash\nflutter build apk\n```\n\nCela crée un fichier d'application Android que vous pouvez envoyer à des testeurs. Les builds iOS d'Apple nécessitent un Mac et un compte développeur Apple, c'est pourquoi beaucoup d'équipes compilent pour iOS sur un Mac ou via un service cloud.\n\n## La boucle professionnelle\n\n1. Faites un petit changement\n2. Lancez `flutter analyze` et `flutter test`\n3. Exécutez l'application et essayez-la à la main\n4. Faites un commit\n5. Recommencez\n\n> Important : ne sautez jamais les tests sous prétexte que « ça a l'air correct ». La pratique finale contient un test qui échoue volontairement. Lire l'échec est la compétence que l'on travaille."
 },
 "exercise:hello-world": {
  "title": "Votre premier programme",
  "instructions": "## La tâche\n\nÉcrivez un programme qui affiche le message `Hello, DailyCards!` dans la console.\n\n- Utilisez `console.log(...)`.\n- Le message est du texte, mettez-le donc entre guillemets.\n\n> Astuce : appuyez sur **Lancer les tests** chaque fois que vous voulez vérifier votre travail.",
  "hints": [
   "console.log affiche tout ce que vous placez entre ses parenthèses.",
   "Les valeurs de type texte doivent être entourées de guillemets, par exemple console.log(\"Hi\")."
  ]
 },
 "exercise:declare-variables": {
  "title": "Déclarer deux variables",
  "instructions": "## La tâche\n\nCréez deux variables :\n\n1. `name` - une **constante** qui contient votre prénom sous forme de texte.\n2. `score` - une variable qui contient le nombre `0` et qui **peut changer plus tard**.\n\nAffichez ensuite une ligne qui utilise les deux, par exemple `Ada has 0 points`.\n\n> Important : utilisez `const` pour les valeurs qui ne changent jamais et `let` pour celles qui changeront.",
  "hints": [
   "const name = \"...\" crée une valeur qui ne peut pas être réaffectée.",
   "Utilisez let pour score, car le test va lui ajouter une valeur."
  ]
 },
 "exercise:convert-to-number": {
  "title": "Convertir du texte en nombre",
  "instructions": "## La tâche (entraînement facultatif)\n\nÉcrivez une fonction `toNumber(text)` qui transforme un texte comme `\"42\"` en le nombre `42`.\n\nSi le texte n'est pas un nombre, retournez `NaN`.",
  "hints": [
   "La fonction native Number() convertit du texte en nombre."
  ]
 },
 "exercise:flutter-setup-lab": {
  "title": "Réparer une installation défectueuse et créer un projet",
  "instructions": "## Scénario\n\nVous venez d'installer Flutter sur un nouvel ordinateur portable et vous voulez démarrer un projet. Quelque chose ne va pas dans l'installation. Suivez les étapes dans le terminal : diagnostiquez le problème, corrigez-le, puis créez votre projet.\n\nLe terminal est un entraînement guidé : saisissez la vraie commande pour chaque étape.",
  "stepTasks": [
   "Vérifiez que votre ordinateur est prêt pour Flutter.",
   "Le doctor a trouvé un problème. Lisez son message et exécutez la commande qu'il suggère.",
   "Relancez la vérification pour confirmer que le problème a disparu.",
   "Créez un nouveau projet nommé todo_app.",
   "Placez-vous dans le dossier du projet.",
   "Listez les appareils sur lesquels Flutter peut exécuter votre application."
  ],
  "stepHints": [
   "L'outil qui vérifie votre installation s'appelle doctor.",
   "Le doctor a affiché la commande exacte, qui commence par flutter doctor.",
   "",
   "flutter create suivi du nom du projet.",
   "cd signifie \"change directory\" (changer de dossier).",
   "La commande est flutter suivi du mot qui désigne le matériel sur lequel on peut exécuter."
  ],
  "stepWrong": [
   "",
   "Relisez le message du doctor : il indique la commande exacte à exécuter.",
   "",
   "",
   "",
   ""
  ]
 },
 "exercise:flutter-first-app": {
  "title": "Les paquets et l'analyseur",
  "instructions": "## Scénario\n\nVous êtes dans le projet `todo_app`. Ajoutez un paquet, réparez les paquets manquants d'un collègue, éliminez les avertissements, puis lancez l'application. C'est une journée ordinaire de travail avec Flutter.",
  "stepTasks": [
   "Ajoutez le paquet shared_preferences, qui enregistre de petites quantités de données sur le téléphone.",
   "Un collègue a récupéré votre code et voit \"package not found\". Téléchargez tous les paquets listés dans pubspec.yaml.",
   "Vérifiez que le code ne contient pas de problèmes avant de l'exécuter.",
   "L'analyseur a trouvé un problème corrigeable. Demandez à Dart d'appliquer les corrections automatiques.",
   "Relancez l'analyseur pour confirmer que tout est propre.",
   "Démarrez l'application dans Chrome.",
   "Vous avez modifié un fichier et l'avez enregistré. Appuyez sur la touche qui recharge à chaud l'application en cours d'exécution (saisissez-la et appuyez sur Entrée)."
  ],
  "stepHints": [
   "flutter pub add, puis le nom du paquet.",
   "Le mot get.",
   "analyze",
   "dart fix a une option qui signifie appliquer.",
   "",
   "flutter run avec -d et le nom de l'appareil donné par flutter devices.",
   "C'est une seule lettre, indiquée dans la liste des commandes clavier."
  ],
  "stepWrong": [
   "",
   "Cette étape consiste à télécharger ce que pubspec.yaml liste déjà, pas à ajouter quelque chose de nouveau.",
   "",
   "",
   "",
   "",
   ""
  ]
 },
 "exercise:flutter-ship-project": {
  "title": "Valider, corriger un test en échec et compiler",
  "instructions": "## Scénario\n\nVotre application de liste de tâches fonctionne. Avant de la partager, faites ce que font les professionnels : conservez un historique avec git, faites passer les tests et compilez un fichier pour vos testeurs. Un test va échouer. Lisez l'échec pour trouver le problème.",
  "stepTasks": [
   "Démarrez le contrôle de version pour le projet.",
   "Ajoutez tous les fichiers à l'index pour votre premier commit.",
   "Enregistrez le premier instantané avec un message.",
   "Exécutez les tests automatisés du projet.",
   "Un test a échoué : le titre a perdu sa majuscule. Supposez que vous avez corrigé le code. Exécutez uniquement le fichier en échec, test/task_test.dart.",
   "Validez la correction en une seule commande, avec un message.",
   "Compilez un fichier de version Android pour vos testeurs."
  ],
  "stepHints": [
   "git, puis le mot qui sert à démarrer un dépôt.",
   "git add, puis un point pour \"tout ce qui se trouve ici\".",
   "git commit -m \"votre message\"",
   "flutter test",
   "flutter test suivi du chemin du fichier.",
   "git commit a une option qui ajoute à l'index les fichiers suivis et prend un message.",
   "flutter build, puis le type de fichier Android."
  ],
  "stepWrong": [
   "",
   "",
   "",
   "",
   "Exécutez uniquement le fichier en échec, avec son chemin après flutter test.",
   "",
   ""
  ]
 },
 "question:js-what": {
  "prompt": "Quelle affirmation décrit le mieux JavaScript ?",
  "explanation": "JavaScript est un langage de programmation. Ce n'est ni un langage de mise en forme, ni une base de données, ni une version de Java.",
  "options": [
   "Un langage pour donner des instructions précises aux ordinateurs, très utilisé sur le web",
   "Un langage qui sert uniquement à définir les couleurs d'une page",
   "Une base de données qui stocke des comptes utilisateurs",
   "Une version plus récente de Java"
  ]
 },
 "question:js-java": {
  "prompt": "JavaScript et Java sont le même langage.",
  "explanation": "Ce sont deux langages sans rapport, qui ont simplement des noms proches.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:js-node": {
  "prompt": "Quel outil permet d'exécuter JavaScript en dehors du navigateur, par exemple sur un serveur ?",
  "explanation": "Node.js exécute JavaScript en dehors du navigateur et utilise le même moteur V8 que Chrome.",
  "options": [
   "Node.js",
   "CSS",
   "Un tableur",
   "Une police web"
  ]
 },
 "question:js-order": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "Les instructions s'exécutent de haut en bas, l'une après l'autre.",
  "options": [
   "First, puis Second, sur des lignes séparées",
   "Second, puis First",
   "Uniquement Second",
   "Rien, cela provoque une erreur"
  ]
 },
 "question:js-f12": {
  "prompt": "Sur la plupart des ordinateurs, quelle touche ouvre les outils de développement du navigateur ?",
  "explanation": "F12 ouvre les outils de développement, où l'onglet Console exécute du JavaScript.",
  "options": [
   "F12",
   "F1",
   "Échap",
   "Tab"
  ]
 },
 "question:js-notfound": {
  "prompt": "Vous saisissez node --version dans un terminal et il indique que la commande n'est pas reconnue. Quelle est la raison la plus probable ?",
  "explanation": "Le terminal ne trouve aucun programme nommé node : il n'a pas été installé, ou son dossier est absent du chemin (path).",
  "options": [
   "Node.js n'est pas installé, ou n'est pas dans le chemin du système",
   "Votre fichier JavaScript contient trop de commentaires",
   "Le navigateur est fermé",
   "JavaScript ne fonctionne que sur les pages web"
  ]
 },
 "question:js-comment": {
  "prompt": "Tout ce qui suit // sur une ligne est ignoré par le moteur JavaScript.",
  "explanation": "Le texte après // est un commentaire, une note destinée aux humains que le moteur ignore.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:js-engine": {
  "prompt": "À quoi sert un moteur JavaScript ?",
  "explanation": "Le moteur lit le texte de votre programme et l'exécute.",
  "options": [
   "Il lit votre code et exécute ses instructions",
   "Il conçoit la mise en page",
   "Il stocke votre code sur internet",
   "Il transforme JavaScript en Java"
  ]
 },
 "question:v-const": {
  "prompt": "Quel mot-clé faut-il utiliser par défaut pour une valeur qui ne sera pas réaffectée ?",
  "explanation": "Commencez par const et passez à let uniquement quand la valeur doit changer.",
  "options": [
   "const",
   "var",
   "let",
   "static"
  ]
 },
 "question:v-score": {
  "prompt": "Qu'affiche ce programme ?",
  "explanation": "Une variable let peut être modifiée. score devient 10 + 5, soit 15.",
  "options": [
   "15",
   "10",
   "105",
   "Cela provoque une erreur"
  ]
 },
 "question:v-reassign": {
  "prompt": "Une variable déclarée avec const peut recevoir une nouvelle valeur plus tard.",
  "explanation": "Affecter une valeur à une variable const lève une TypeError.",
  "options": [
   "Vrai",
   "Faux"
  ]
 },
 "question:v-plus": {
  "prompt": "Qu'affiche ceci ?",
  "explanation": "Avec des chaînes de caractères, + assemble les textes, donc le résultat est la chaîne \"23\".",
  "options": [
   "\"23\"",
   "5",
   "\"5\"",
   "NaN"
  ]
 },
 "question:v-typeof": {
  "prompt": "Que renvoie typeof 42 ?",
  "explanation": "JavaScript n'a qu'un seul type de nombre pour les entiers et les décimaux, donc typeof 42 vaut \"number\".",
  "options": [
   "\"number\"",
   "\"string\"",
   "\"integer\"",
   "\"digit\""
  ]
 },
 "question:v-nan": {
  "prompt": "Que donne Number(\"hello\") ?",
  "explanation": "Un texte qui n'est pas un nombre valide se convertit en NaN, c'est-à-dire \"Not a Number\" (pas un nombre).",
  "options": [
   "NaN",
   "0",
   "null",
   "Une erreur qui arrête le programme"
  ]
 },
 "question:v-convert": {
  "prompt": "Un formulaire transmet à votre code le texte \"25\". Vous voulez ajouter 1 et obtenir 26. Que devez-vous faire ?",
  "explanation": "Ajouter 1 au texte \"25\" les assemblerait en \"251\". Convertissez d'abord en nombre, puis additionnez.",
  "options": [
   "La convertir avec Number() avant d'additionner",
   "Ajouter 1 directement, car JavaScript convertit toujours le texte",
   "Mettre le 1 entre guillemets",
   "Utiliser String() sur le texte"
  ]
 },
 "question:v-star": {
  "prompt": "Qu'affiche ceci ?",
  "explanation": "L'opérateur * ne fonctionne que sur des nombres : \"5\" est donc converti en 5 et le résultat est le nombre 10.",
  "options": [
   "10",
   "\"52\"",
   "\"10\"",
   "NaN"
  ]
 },
 "course:javascript-fundamentals": {
  "title": "Les bases de JavaScript",
  "description": "Découvrez ce qu'est JavaScript, installez vos outils et écrivez vos premiers programmes avec des variables et des types de données.",
  "objectives": [
   "Expliquer ce qu'est JavaScript et où il s'exécute",
   "Exécuter du JavaScript dans le navigateur et avec Node.js",
   "Stocker des données dans des variables avec let et const",
   "Reconnaître les principaux types de données et convertir de l'un à l'autre"
  ]
 },
 "course:flutter-mobile-basics": {
  "title": "Flutter : créez votre première application mobile",
  "description": "Installez Flutter, découvrez comment les écrans sont construits à partir de widgets, puis terminez par un vrai projet : une application de liste de tâches. Vous vous entraînez avec les mêmes commandes de terminal que celles des développeurs au quotidien.",
  "objectives": [
   "Installer Flutter et résoudre les problèmes d'installation courants",
   "Construire des écrans à partir de widgets et les mettre à jour grâce à l'état",
   "Utiliser le terminal pour les projets, les paquets, l'analyse, git, les tests et les compilations",
   "Planifier, construire et publier une petite application de tâches"
  ]
 },
 "chapter:js-intro": {
  "title": "Introduction à JavaScript",
  "description": "Ce qu'est JavaScript, comment il s'exécute, et comment écrire et lancer votre premier programme.",
  "objectives": [
   "Décrire à quoi sert JavaScript",
   "Expliquer comment un navigateur exécute JavaScript",
   "Mettre en place un environnement de développement simple",
   "Écrire et exécuter un premier programme"
  ]
 },
 "chapter:js-variables": {
  "title": "Variables et types de données",
  "description": "Comment les programmes mémorisent des informations, et les types de valeurs avec lesquels JavaScript travaille.",
  "objectives": [
   "Déclarer des variables avec let et const",
   "Choisir entre let, const et var",
   "Identifier les types de données primitifs",
   "Convertir des valeurs d'un type à un autre"
  ]
 },
 "chapter:f-setup": {
  "title": "Installer vos outils",
  "description": "Ce qu'est Flutter, comment l'installer, et comment repérer et résoudre les problèmes d'installation avec flutter doctor.",
  "objectives": [
   "Expliquer ce que sont Flutter et Dart",
   "Installer le SDK et un éditeur",
   "Lire le résultat de flutter doctor",
   "Créer et examiner un nouveau projet"
  ]
 },
 "chapter:f-widgets": {
  "title": "Widgets, état et paquets",
  "description": "Construisez des écrans à partir de widgets, faites-les réagir aux appuis et ajoutez des paquets depuis le terminal.",
  "objectives": [
   "Décrire l'arbre de widgets",
   "Utiliser StatelessWidget et StatefulWidget",
   "Afficher une liste que l'utilisateur peut modifier",
   "Ajouter des paquets et lancer l'analyseur"
  ]
 },
 "chapter:f-project": {
  "title": "Projet pratique final : une application de liste de tâches",
  "description": "Planifiez et construisez une application de tâches avec une liste, un écran d'ajout et des données enregistrées, puis testez-la, validez-la et compilez-la comme un professionnel.",
  "objectives": [
   "Découper une application en écrans et en données",
   "Enregistrer des tâches sur l'appareil",
   "Utiliser git pour conserver un historique de votre travail",
   "Corriger un test en échec et compiler un APK"
  ]
 }
};
