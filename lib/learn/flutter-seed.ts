import type { Chapter, Course, Exercise, Lesson, Technology, TerminalStep } from './types.ts';

// Original course content, written for this site. Published on first load; an admin can unpublish or edit anything.
export const FLUTTER_TECH: Technology = { id: 'flutter', name: 'Flutter', category: 'mobile', order: 10, status: 'published' };

export const FLUTTER_COURSE: Course = {
  id: 'flutter-mobile-basics', techId: 'flutter', title: 'Flutter: Build Your First Mobile App', category: 'mobile', difficulty: 'beginner', minutes: 150, order: 2, status: 'published',
  description: 'Set up Flutter, learn how screens are built from widgets, then finish with a real project: a to-do list app. You practise the same terminal commands working developers use every day.',
  objectives: ['Install Flutter and fix common setup problems', 'Build screens from widgets and update them with state', 'Use the terminal for projects, packages, analysis, git, tests and builds', 'Plan, build and ship a small to-do app'],
};

const ch = (id: string, order: number, title: string, description: string, objectives: string[]): Chapter =>
  ({ id, courseId: FLUTTER_COURSE.id, title, description, objectives, order, status: 'published', requiredExercises: [] });
export const FLUTTER_CHAPTERS: Chapter[] = [
  ch('f-setup', 1, 'Set up your tools', 'What Flutter is, how to install it, and how to find and fix setup problems with flutter doctor.',
    ['Explain what Flutter and Dart are', 'Install the SDK and an editor', 'Read the output of flutter doctor', 'Create and inspect a new project']),
  ch('f-widgets', 2, 'Widgets, state and packages', 'Build screens from widgets, make them react to taps, and add packages from the terminal.',
    ['Describe the widget tree', 'Use StatelessWidget and StatefulWidget', 'Show a list that the user can change', 'Add packages and run the analyzer']),
  ch('f-project', 3, 'Final practical project: a to-do list app', 'Plan and build a to-do app with a list, an add-task screen and saved data, then test, commit and build it like a professional.',
    ['Break an app into screens and data', 'Save tasks on the device', 'Use git to keep a history of your work', 'Fix a failing test and build an APK']),
];

const L = (id: string, chapterId: string, order: number, title: string, summary: string, body: string): Lesson =>
  ({ id, chapterId, order, title, summary, body, status: 'published' });

export const FLUTTER_LESSONS: Lesson[] = [
  L('what-is-flutter', 'f-setup', 1, 'What is Flutter?', 'A toolkit for building apps for phones, the web and desktop from one codebase.', `## One codebase, many screens

Flutter is a toolkit from Google for building user interfaces. You write one program and it runs on Android phones, iPhones, the web, and desktop computers. You write it in a language called **Dart**, which is easy to read if you have seen JavaScript, Java or C#.

## How it draws

Most mobile frameworks ask the phone to show its own buttons and menus. Flutter does something different: it draws every pixel itself. That is why an app looks the same on two different phones, and why animations stay smooth.

## Everything is a widget

A screen in Flutter is built from small pieces called **widgets**: text, buttons, padding, a list, a whole page. You put widgets inside other widgets, like boxes inside boxes. You will learn this properly in chapter 2.

## What you need

- A computer (Windows, macOS or Linux) with a few gigabytes of free space
- The Flutter SDK, which you will install in the next lesson
- A code editor such as Visual Studio Code or Android Studio
- Somewhere to run your app: a phone emulator, a real phone, or just a web browser

> Tip: You do not need a phone to start. Flutter can run your app in Chrome, so you can learn the whole course on one laptop.

## Why a terminal?

Professional Flutter work happens partly in an editor and partly in the terminal. You create projects, add packages, check your code, run tests and build your app with short commands. This course has guided terminal practice in every chapter, using the same commands you will use on a real project.`),

  L('install-and-doctor', 'f-setup', 2, 'Install Flutter and run flutter doctor', 'Install the SDK, then use flutter doctor to find anything missing.', `## The installation steps

1. Download the Flutter SDK from the official Flutter website and unzip it somewhere you will remember.
2. Add its \`bin\` folder to your **PATH**, so the terminal can find the \`flutter\` command.
3. Install an editor and its Flutter extension.
4. Open a terminal and run the doctor.

## The doctor

\`flutter doctor\` checks your computer and tells you what is ready and what is missing.

\`\`\`bash
flutter doctor
\`\`\`

Each line starts with a symbol:

- \`[✓]\` this part is ready
- \`[!]\` it works, but something needs attention
- \`[✗]\` it is missing or broken

Under every problem, the doctor tells you what to do. **Read that message first.** It usually names the exact command to run.

## Problems you will meet

- **Android licenses not accepted.** Run \`flutter doctor --android-licenses\` and accept each question.
- **flutter: command not found.** Your PATH is not set, or you opened the terminal before changing it. Close the terminal and open a new one.
- **No devices.** Start an emulator or plug in a phone, then run \`flutter devices\`.

> Mistake: Searching the internet for an error before reading the doctor's own message. The answer is often one line away.

## Your first project

\`\`\`bash
flutter create todo_app
cd todo_app
flutter run
\`\`\`

\`flutter create\` builds a working sample app in a new folder. \`flutter run\` starts it. In the practice below you will do these steps, and fix a setup problem on the way.`),

  L('everything-is-a-widget', 'f-widgets', 1, 'Everything is a widget', 'Build a screen from nested widgets and see changes instantly with hot reload.', `## The widget tree

Your screen is a tree. At the top is the app, inside it a page, inside that a column, inside that some text and a button. Each box is a widget.

\`\`\`dart
import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('Hello Flutter')),
        body: const Center(child: Text('My first screen')),
      ),
    );
  }
}
\`\`\`

Read it from the outside in: \`MaterialApp\` is the app, \`Scaffold\` is a page with a top bar, \`Center\` puts its child in the middle, and \`Text\` shows words.

## Layout widgets

- \`Column\` and \`Row\` place children in a line
- \`Padding\` adds space around a child
- \`Container\` adds colour, size and borders
- \`ListView\` makes a scrolling list

## Hot reload

While \`flutter run\` is going, save a file and press **r** in the terminal. Flutter updates the running app in a moment, keeping your place on the screen. This fast loop is the best thing about working in Flutter.

> Tip: Change the text, save, press r, and watch it update. Small experiments teach more than reading.

## const

You will see \`const\` in front of many widgets. It tells Dart that the widget never changes, so Flutter can reuse it. The analyzer (next lesson) will remind you when you forget.`),

  L('state-and-lists', 'f-widgets', 2, 'State, lists and packages', 'Make a screen react to taps with setState, show a list, and add a package.', `## Stateless and stateful

A **StatelessWidget** shows the same thing every time. A **StatefulWidget** can change: a counter, a checkbox, a list of tasks. It keeps its changing data in a *state* object and calls \`setState\` whenever the data changes, so the screen redraws.

\`\`\`dart
class CounterPage extends StatefulWidget {
  const CounterPage({super.key});

  @override
  State<CounterPage> createState() => _CounterPageState();
}

class _CounterPageState extends State<CounterPage> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: () => setState(() => count++),
      child: Text('Tapped $count times'),
    );
  }
}
\`\`\`

> Important: Change the data **inside** setState. If you change it outside, the screen will not update.

## A list the user can change

\`\`\`dart
class Task {
  Task(this.title, {this.done = false});
  final String title;
  bool done;
}

// inside a State class:
final tasks = [Task('Buy groceries'), Task('Wash dishes')];

Widget buildList() {
  return ListView.builder(
    itemCount: tasks.length,
    itemBuilder: (context, i) {
      final task = tasks[i];
      return CheckboxListTile(
        title: Text(task.title),
        value: task.done,
        onChanged: (v) => setState(() => task.done = v ?? false),
      );
    },
  );
}
\`\`\`

\`ListView.builder\` only builds the rows that are on screen, so it stays fast even with thousands of items.

## Packages

Other developers publish ready-made code as **packages**. You add one from the terminal:

\`\`\`bash
flutter pub add shared_preferences
\`\`\`

This edits \`pubspec.yaml\` and downloads the package. If a teammate gives you a project and packages are missing, run \`flutter pub get\`. Before running, \`flutter analyze\` checks your code for mistakes and style problems, and \`dart fix --apply\` repairs many of them automatically.

> Mistake: Editing pubspec.yaml by hand and forgetting to run flutter pub get. The app then fails with "package not found".`),

  L('project-plan', 'f-project', 1, 'Project plan: a to-do list app', 'Break the app into screens, data and milestones before writing code.', `## What you are building

A to-do app with three parts:

1. **Home screen.** Shows today's date, the tasks still to do, and a separate "Completed" section. Tapping the checkbox moves a task between the two. A big button at the bottom adds a task.
2. **Add task screen.** A form with a title, a category (pick one icon from a row, such as home, work or personal), a date, a time and optional notes. A Save button stores the task.
3. **Task details.** Tapping a task opens a panel at the bottom of the screen with its title, date, time and notes.

## Plan before you code

Professionals break a project down first. Start with the data:

\`\`\`dart
class Task {
  Task({required this.id, required this.title, this.category = 'personal', this.notes = '', required this.when, this.done = false});

  final String id;
  final String title;
  final String category;
  final String notes;
  final DateTime when;
  bool done;

  Map<String, dynamic> toJson() => {
        'id': id, 'title': title, 'category': category,
        'notes': notes, 'when': when.toIso8601String(), 'done': done,
      };

  factory Task.fromJson(Map<String, dynamic> j) => Task(
        id: j['id'] as String, title: j['title'] as String,
        category: j['category'] as String, notes: j['notes'] as String,
        when: DateTime.parse(j['when'] as String), done: j['done'] as bool,
      );
}
\`\`\`

\`toJson\` and \`fromJson\` turn a task into text and back, so you can save a list of tasks on the phone with the \`shared_preferences\` package.

## Suggested folders

- \`lib/models/task.dart\` the Task class
- \`lib/storage/task_store.dart\` loads and saves tasks
- \`lib/screens/home_screen.dart\`, \`add_task_screen.dart\`
- \`lib/widgets/task_tile.dart\` one row in the list
- \`test/task_test.dart\` automated tests

## Milestones

- [ ] Project created, runs in Chrome
- [ ] Task class with tests
- [ ] Home screen with a hard-coded list
- [ ] Checkbox moves tasks to Completed
- [ ] Add task screen with validation (a title is required)
- [ ] Tasks saved and restored when the app restarts
- [ ] Committed to git and built as an APK

> Tip: Finish one milestone, commit it, then start the next. Small commits make mistakes easy to undo.`),

  L('build-and-ship', 'f-project', 2, 'Test, commit and build', 'Use tests, git and a release build the way a real team does.', `## Tests catch mistakes early

\`\`\`dart
import 'package:flutter_test/flutter_test.dart';
import 'package:todo_app/models/task.dart';

void main() {
  test('task titles keep their capital letters', () {
    final t = Task(id: '1', title: 'Buy milk', when: DateTime(2026, 1, 1));
    expect(t.title, 'Buy milk');
  });
}
\`\`\`

Run all tests with \`flutter test\`, or one file with \`flutter test test/task_test.dart\`. When a test fails, the output tells you what it **expected** and what it **actually got**. That is the clue to the bug.

## Git keeps a history

\`\`\`bash
git init
git add .
git commit -m "Initial todo app"
\`\`\`

A commit is a saved snapshot you can return to. Write short messages that say what changed. After fixing a bug, commit again with \`git commit -am "Fix title casing"\`.

## Build something to share

\`\`\`bash
flutter build apk
\`\`\`

This creates an Android app file you can send to testers. Apple's iOS builds need a Mac and an Apple developer account, so many teams build iOS on a Mac or a cloud service.

## The professional loop

1. Make a small change
2. Run \`flutter analyze\` and \`flutter test\`
3. Run the app and try it by hand
4. Commit
5. Repeat

> Important: Never skip the tests because "it looks fine". The final practice has a test that fails on purpose. Reading the failure is the skill being practised.`),
];

const step = (task: string, accept: string[], output: string, hint?: string, wrong?: string): TerminalStep =>
  ({ task, accept, output, ...(hint ? { hint } : {}), ...(wrong ? { wrong } : {}) });

const ex = (id: string, chapterId: string, order: number, title: string, instructions: string, steps: TerminalStep[]): Exercise =>
  ({ id, chapterId, order, title, instructions, steps, kind: 'terminal', language: 'javascript', starter: '', solution: '', hints: [], tests: [], required: true, status: 'published' });

export const FLUTTER_EXERCISES: Exercise[] = [
  ex('flutter-setup-lab', 'f-setup', 1, 'Fix a broken setup and create a project',
    '## Scenario\n\nYou have just installed Flutter on a new laptop and want to start a project. Something is not quite right with the setup. Work through the steps in the terminal: diagnose the problem, fix it, then create your project.\n\nThe terminal is a guided practice: type the real command for each step.', [
      step('Check that your computer is ready for Flutter.', ['flutter doctor'],
        'Doctor summary (to see all details, run flutter doctor -v):\n[✓] Flutter (Channel stable)\n[!] Android toolchain - develop for Android devices\n    ✗ Android license status unknown.\n      Run `flutter doctor --android-licenses` to accept the SDK licenses.\n[✓] Connected device (1 available)\n\n! Doctor found issues in 1 category.', 'The tool that checks your setup is called doctor.'),
      step('The doctor found a problem. Read its message and run the command it suggests.', ['flutter doctor --android-licenses'],
        'All SDK package licenses accepted.', 'The doctor printed the exact command, starting with flutter doctor.', "Read the doctor's message again: it names the exact command to run."),
      step('Run the check again to confirm the problem is gone.', ['flutter doctor'], 'Doctor summary (to see all details, run flutter doctor -v):\n[✓] Flutter (Channel stable)\n[✓] Android toolchain - develop for Android devices\n[✓] Connected device (1 available)\n\n• No issues found!'),
      step('Create a new project called todo_app.', ['flutter create todo_app', 'flutter create --org * todo_app'],
        'Creating project todo_app...\nAll done!\nIn order to run your application, type:\n\n  $ cd todo_app\n  $ flutter run', 'flutter create followed by the project name.'),
      step('Move into the project folder.', ['cd todo_app'], '', 'cd means "change directory".'),
      step('List the devices Flutter can run your app on.', ['flutter devices'],
        'Found 2 connected devices:\n  Android Emulator (mobile) • emulator-5554 • android-x64\n  Chrome (web)              • chrome        • web-javascript', 'The command is flutter followed by the word for hardware you can run on.'),
    ]),
  ex('flutter-first-app', 'f-widgets', 1, 'Packages and the analyzer',
    '## Scenario\n\nYou are inside the `todo_app` project. Add a package, repair a teammate\'s missing packages, clean up warnings, and run the app. This is a normal day of Flutter work.', [
      step('Add the shared_preferences package, which saves small amounts of data on the phone.', ['flutter pub add shared_preferences'], 'Resolving dependencies...\n+ shared_preferences\nChanged 1 dependency!', 'flutter pub add, then the package name.'),
      step('A teammate pulled your code and sees "package not found". Download every package listed in pubspec.yaml.', ['flutter pub get'], 'Resolving dependencies...\nGot dependencies!', 'The word get.', 'This step is about downloading what pubspec.yaml already lists, not adding something new.'),
      step('Check the code for problems before running it.', ['flutter analyze', 'dart analyze'],
        "Analyzing todo_app...\n\n   info • Use 'const' with the constructor to improve performance • lib/main.dart:20:12 • prefer_const_constructors\n\n1 issue found.", 'analyze'),
      step('The analyzer found one fixable issue. Ask Dart to apply the automatic fixes.', ['dart fix --apply'], 'Computing fixes in todo_app...\nApplied 1 fix in 1 file.', 'dart fix has a flag that means apply.'),
      step('Run the analyzer again to confirm everything is clean.', ['flutter analyze', 'dart analyze'], 'Analyzing todo_app...\nNo issues found!'),
      step('Start the app in Chrome.', ['flutter run -d chrome', 'flutter run --device-id chrome', 'flutter run -d web-server'],
        'Launching lib/main.dart on Chrome in debug mode...\nFlutter run key commands.\nr Hot reload.\nR Hot restart.\nq Quit (terminate the application on the device).', 'flutter run with -d and the device name from flutter devices.'),
      step('You edited a file and saved it. Press the key that hot reloads the running app (type it and press Enter).', ['r'], 'Performing hot reload...\nReloaded 1 of 600 libraries in 400ms.', 'It is a single letter, shown in the key commands list.'),
    ]),
  ex('flutter-ship-project', 'f-project', 1, 'Commit, fix a failing test and build',
    '## Scenario\n\nYour to-do app works. Before you share it, do what a professional does: save a history with git, make the tests pass, and build a file for your testers. One test will fail. Read the failure to find the problem.', [
      step('Start version control for the project.', ['git init'], 'Initialized empty Git repository in todo_app/.git/', 'git, then the word for starting a repository.'),
      step('Stage every file for your first commit.', ['git add .', 'git add -A', 'git add --all'], '', 'git add, then a dot for "everything here".'),
      step('Save the first snapshot with a message.', ['git commit -m **'], '[main (root-commit) 3f2a1c9] Initial todo app\n 80 files changed', 'git commit -m "your message"'),
      step('Run the project\'s automated tests.', ['flutter test'],
        '00:02 +0 -1: task titles keep their capital letters [E]\n  Expected: \'Buy milk\'\n    Actual: \'buy milk\'\n\nSome tests failed.', 'flutter test'),
      step('A test failed: the title lost its capital letter. Assume you have fixed the code. Run only the failing file, test/task_test.dart.', ['flutter test test/task_test.dart'],
        '00:01 +1: All tests passed!', 'flutter test followed by the path of the file.', 'Run just the one failing file, with its path after flutter test.'),
      step('Commit the fix in one command, with a message.', ['git commit -am **', 'git commit -a -m **'], '[main 8d4e7b2] Fix title casing\n 1 file changed, 1 insertion(+), 1 deletion(-)', 'git commit has a flag that stages tracked files and takes a message.'),
      step('Build an Android release file for your testers.', ['flutter build apk', 'flutter build apk --release'],
        "Running Gradle task 'assembleRelease'...\n✓ Built build/app/outputs/flutter-apk/app-release.apk", 'flutter build, then the Android file type.'),
    ]),
];
