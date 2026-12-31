// The built-in Python courses (beginner, intermediate, professional). Drafted with AI help and saved as unpublished drafts: an admin reviews them,
// then publishes with "Publish this course and everything in it". Every exercise's solution was run against its tests before it was included.

export const PYTHON_COURSES: Record<string, any>[] = [
 {
  "course": {
   "id": "python-beginner",
   "techId": "python",
   "title": "Python for Beginners: Build Useful Scripts",
   "description": "Learn Python from zero by building small, useful scripts: a tip calculator, receipts, a contact book, an expense tracker and a grade report. No experience needed.",
   "category": "fundamentals",
   "difficulty": "beginner",
   "objectives": [
    "Write and run simple Python scripts",
    "Store and transform data with variables, strings and numbers",
    "Make decisions and repeat work with conditions and loops",
    "Organise data using lists, tuples, dictionaries and sets",
    "Write reusable functions and use the standard library",
    "Combine everything to build small real-world tools"
   ],
   "minutes": 240,
   "order": 10,
   "status": "draft"
  },
  "chapters": [
   {
    "id": "pyb-getting-started",
    "title": "Getting Started with Python",
    "description": "Meet Python, run your first lines of code, store information in variables, and do math and text work with numbers and strings.",
    "objectives": [
     "Explain what Python is and where it is used",
     "Print messages and run a small script",
     "Create variables and recognise int, float, str and bool values",
     "Combine text and numbers with f-strings"
    ],
    "order": 1,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "pyb-decisions-loops",
    "title": "Making Decisions and Repeating Work",
    "description": "Teach your programs to choose between options and repeat tasks, using comparisons, if statements and loops.",
    "objectives": [
     "Compare values and combine conditions with and, or, not",
     "Choose between paths with if, elif and else",
     "Repeat actions with for and while loops and range()",
     "Control loops with break and continue"
    ],
    "order": 2,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "pyb-collections",
    "title": "Collections: Lists, Tuples, Dictionaries and Sets",
    "description": "Keep groups of related data together in lists, tuples, dictionaries and sets, and loop over them.",
    "objectives": [
     "Create and change lists with common methods",
     "Use tuples for fixed groups of values",
     "Store labelled data in dictionaries and loop over it",
     "Remove duplicates with sets and write simple list comprehensions"
    ],
    "order": 3,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "pyb-functions-modules",
    "title": "Functions and Organising Your Code",
    "description": "Package code into reusable functions, use the standard library, parse simple text data, and combine everything in a small project.",
    "objectives": [
     "Define functions with parameters, return values and default arguments",
     "Explain local and global scope",
     "Use math, random and datetime from the standard library",
     "Read simple text data with split and strip and build a small report"
    ],
    "order": 4,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   }
  ],
  "lessons": [
   {
    "id": "pyb-what-is-python",
    "chapterId": "pyb-getting-started",
    "title": "What Python is and what you can build with it",
    "order": 1,
    "summary": "Python is a readable, general-purpose language used for everything from spreadsheets to space missions.",
    "body": "## A language for talking to computers\n\nA computer does exactly what it is told, nothing more and nothing less. A **programming language** is the way we write those instructions down. **Python** is one of the most popular languages in the world, and it is famous for being easy to read. Many Python lines look almost like plain English.\n\nImagine you want a computer to add up the prices on a shopping receipt. In Python, that can be as short as this:\n\n```python\nprices = [2.50, 4.00, 1.25]\nprint(sum(prices))\n```\n\n```text\n7.75\n```\n\nYou do not need to understand every symbol yet. Notice how little there is: a list of prices, then an instruction to add them and show the result.\n\n## Where Python is used\n\nPython is a general-purpose language, which means it is not limited to one kind of job. Here are some real places you will find it:\n\n- **Automating boring tasks:** renaming hundreds of photos, sorting downloaded files, or filling in a repetitive spreadsheet.\n- **Websites and apps:** the code running behind the scenes of many web services is written in Python.\n- **Data and science:** people use it to analyse sales numbers, track the weather, or study medical results.\n- **Artificial intelligence:** most machine learning tools are used through Python.\n- **Small personal tools:** a tip calculator, a budget tracker, a workout log.\n\nIn this course we will focus on that last group. By the end you will have written small, useful scripts of your own: a tip calculator, a receipt printer, a contact book, an expense tracker and a grade report.\n\n## What is a script?\n\nA **script** is simply a text file full of Python instructions. When you run it, Python reads the file from top to bottom and carries out each instruction in order, one line at a time. That \"top to bottom, one at a time\" idea is the most important thing to remember. If line 3 needs a number that line 5 creates, you will get an error, because line 5 has not happened yet.\n\n## How the exercises in this course work\n\nEach lesson ends with practice. The exercises on this site run right in your browser, so you do not need to install anything to follow along. You write code in an editor, press run, and see what it prints. Tests then check your work and tell you in plain language what to fix if something is off.\n\nIf you later want to run Python on your own computer, you can install it from the official Python website and save your code in files ending with `.py`. Everything you learn here will work the same way there.\n\n> Tip: Do not try to memorise things. Programmers look up details all the time. What matters is understanding the ideas, and those come from typing code and seeing what happens.\n\n## Errors are normal\n\nYou will see error messages. Everyone does, including people who have programmed for twenty years. An error is not a failure; it is Python telling you what it could not understand, usually with a line number. Read the last line of the message first, since it describes the problem.\n\n> Mistake: Thinking an error means you are bad at this. Errors are a normal part of the process, and fixing them is how you learn.\n\n## Quick recap\n\n- Python is a readable, general-purpose language.\n- It is used for automation, websites, data, AI and small personal tools.\n- A script is a file of instructions that Python runs from top to bottom.\n- Errors are feedback, not failure.\n\nIn the next lesson you will write your first lines of code and store information in variables.\n"
   },
   {
    "id": "pyb-print-and-variables",
    "chapterId": "pyb-getting-started",
    "title": "Print, variables and basic types",
    "order": 2,
    "summary": "Show output with print(), store values in variables, and meet the four basic types: int, float, str and bool.",
    "body": "## Showing something with print\n\nThe first tool every Python learner meets is `print()`. It displays a value on the screen. The text you want to show goes inside the brackets, wrapped in quotes.\n\n```python\nprint(\"Welcome to Corner Cafe\")\nprint(\"Open daily 8am - 6pm\")\n```\n\n```text\nWelcome to Corner Cafe\nOpen daily 8am - 6pm\n```\n\nEach `print` call puts its message on a new line. Text inside quotes is called a **string**. You can use single quotes or double quotes, as long as you start and end with the same kind.\n\n## Variables: labelled boxes\n\nPrograms need to remember things. A **variable** is a name that points to a stored value, a bit like a labelled box. You create one with a single equals sign.\n\n```python\nitem = \"Latte\"\nprice = 3.75\nquantity = 2\n\nprint(item)\nprint(price)\nprint(quantity)\n```\n\n```text\nLatte\n3.75\n2\n```\n\nHere `=` does not mean \"equals\" like in maths. It means \"store the value on the right under the name on the left\". You can change a variable later by assigning again:\n\n```python\nquantity = 2\nquantity = 3\nprint(quantity)\n```\n\n```text\n3\n```\n\nOnly the latest value is kept.\n\n### Choosing good names\n\nVariable names can contain letters, digits and underscores, but cannot start with a digit or contain spaces. The convention is lowercase words joined by underscores, such as `monthly_rent` or `tip_percent`. A good name tells the reader what is inside, so `total_price` beats `x`.\n\n> Mistake: Writing `my total = 5`. Spaces are not allowed in names. Use `my_total = 5`.\n\n## The four basic types\n\nEvery value has a **type**, which describes what kind of thing it is. You will use these four constantly:\n\n- **int** is a whole number, such as `3`, `-10` or `2024`. Good for counts, like the number of items in a basket.\n- **float** is a number with a decimal point, such as `3.75`. Good for prices and measurements.\n- **str** is text, such as `\"Latte\"`. Good for names, addresses and messages.\n- **bool** is either `True` or `False`. Good for yes/no facts, like whether an order has been paid.\n\nThe built-in `type()` function tells you which one you have:\n\n```python\nprint(type(3))\nprint(type(3.75))\nprint(type(\"Latte\"))\nprint(type(True))\n```\n\n```text\n<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>\n```\n\n> Important: `\"5\"` in quotes is a string, not a number. You cannot do maths with it until you convert it. Writing `5` without quotes gives you an int.\n\n## Converting between types\n\nSometimes data arrives as text, for example when a price is typed into a form. The functions `int()`, `float()` and `str()` convert values:\n\n```python\nprice_text = \"4.50\"\nprice = float(price_text)\nprint(price * 2)\n```\n\n```text\n9.0\n```\n\n## A small real example\n\nHere is a customer record for a library card, stored in variables of different types:\n\n```python\nmember_name = \"Priya Shah\"\nbooks_borrowed = 3\nlate_fee = 1.5\ncard_active = True\n\nprint(member_name)\nprint(books_borrowed)\nprint(late_fee)\nprint(card_active)\n```\n\n```text\nPriya Shah\n3\n1.5\nTrue\n```\n\n> Tip: You can print several things at once by separating them with commas: `print(\"Books:\", books_borrowed)` shows `Books: 3`.\n\n## Quick recap\n\n- `print()` displays values.\n- A variable stores a value under a name; use `=` to assign.\n- Basic types are int, float, str and bool.\n- `type()` tells you what you have, and `int()`, `float()`, `str()` convert.\n"
   },
   {
    "id": "pyb-numbers-strings-fstrings",
    "chapterId": "pyb-getting-started",
    "title": "Numbers, strings and f-strings",
    "order": 3,
    "summary": "Do arithmetic, work with text, and build tidy messages using f-strings.",
    "body": "## Doing math\n\nPython works as a calculator. The common operators are:\n\n- `+` add, `-` subtract, `*` multiply, `/` divide\n- `//` whole-number division, `%` remainder, `**` power\n\nLet us split a restaurant bill between friends:\n\n```python\nbill = 86.40\npeople = 4\n\nprint(bill / people)\nprint(bill + 10)\nprint(7 // 2)\nprint(7 % 2)\nprint(3 ** 2)\n```\n\n```text\n21.6\n96.4\n3\n1\n9\n```\n\nNotice that `/` always gives a float, even when the answer is a whole number: `10 / 2` is `5.0`. The remainder operator `%` is handy for questions like \"is this number even?\" because `n % 2` is `0` for even numbers.\n\nPython follows the usual order of operations: multiplication and division before addition and subtraction. Use brackets to be clear.\n\n```python\nprice = 20\ntotal = price + price * 0.1\nprint(total)\n```\n\n```text\n22.0\n```\n\n### Rounding\n\nThe `round()` function tidies up numbers. `round(3.14159, 2)` gives `3.14`. This is useful for money, since floats can produce results like `0.1 + 0.2 = 0.30000000000000004`.\n\n> Tip: When working with money, round to 2 decimals before showing it to a person.\n\n## Working with strings\n\nStrings can be joined with `+` and repeated with `*`:\n\n```python\nfirst = \"Maya\"\nlast = \"Lopez\"\nprint(first + \" \" + last)\nprint(\"-\" * 20)\n```\n\n```text\nMaya Lopez\n--------------------\n```\n\nThe `len()` function counts characters, and strings come with useful **methods**, which are actions you call with a dot:\n\n```python\nname = \"  alex Kim \"\nprint(len(name))\nprint(name.strip())\nprint(name.strip().title())\nprint(name.upper())\nprint(name.replace(\"alex\", \"Sam\"))\n```\n\n```text\n11\nalex Kim\nAlex Kim\n  ALEX KIM \n  Sam Kim \n```\n\nHere `strip()` removes spaces at both ends, `title()` capitalises each word, and `replace()` swaps one piece of text for another. Strings never change in place. A method gives you a new string, so store it if you want to keep it: `name = name.strip()`.\n\nYou can also grab pieces with an **index**, where counting starts at 0:\n\n```python\nword = \"receipt\"\nprint(word[0])\nprint(word[-1])\nprint(word[0:3])\n```\n\n```text\nr\nt\nrec\n```\n\n## f-strings: the tidy way to build messages\n\nGluing text and numbers with `+` is awkward, because you must convert numbers with `str()`. An **f-string** is easier. Put the letter `f` before the opening quote, and place variables in curly braces.\n\n```python\ncustomer = \"Dana\"\ntotal = 42.5\nprint(f\"Thanks, {customer}! Your total is ${total}.\")\n```\n\n```text\nThanks, Dana! Your total is $42.5.\n```\n\nYou can put calculations in the braces, and control decimals with `:.2f`, which means \"show 2 digits after the point\":\n\n```python\nprice = 19.99\nqty = 3\nprint(f\"Subtotal: ${price * qty:.2f}\")\n```\n\n```text\nSubtotal: $59.97\n```\n\n> Mistake: Forgetting the `f` in front of the quote. Without it, Python prints the braces literally, like `{customer}`.\n\n> Important: `:.2f` formats a number for display only. It makes a nice-looking text, so do your calculations first and format last.\n\n## Quick recap\n\n- Arithmetic operators: `+ - * / // % **`.\n- Strings can be joined, repeated, indexed, and changed with methods like `strip()`, `title()` and `upper()`.\n- f-strings let you place values in text neatly, and `:.2f` fixes the decimals.\n"
   },
   {
    "id": "pyb-comparisons-if",
    "chapterId": "pyb-decisions-loops",
    "title": "Comparisons, booleans and if statements",
    "order": 1,
    "summary": "Ask yes/no questions about your data and run code only when the answer is True.",
    "body": "## Programs that make choices\n\nSo far, our code runs every line, every time. Real programs need to react. A shop gives a discount only to members. A thermostat turns on the heating only when it is cold. To do this we need two ideas: **comparisons**, which ask yes/no questions, and **if statements**, which act on the answers.\n\n## Comparisons produce booleans\n\nA comparison looks at two values and gives back a **bool**: `True` or `False`.\n\n- `==` equal to\n- `!=` not equal to\n- `<` less than, `>` greater than\n- `<=` less than or equal, `>=` greater than or equal\n\n```python\nage = 17\ncart_total = 45.0\n\nprint(age >= 18)\nprint(cart_total > 30)\nprint(age == 17)\nprint(age != 17)\n```\n\n```text\nFalse\nTrue\nTrue\nFalse\n```\n\n> Mistake: Using a single `=` when you mean to compare. `age = 18` stores a value. `age == 18` asks a question.\n\nYou can compare text too: `\"yes\" == \"yes\"` is `True`. Text comparison cares about capital letters, so `\"Yes\" == \"yes\"` is `False`. A common trick is to lower-case first: `answer.lower() == \"yes\"`.\n\n## Combining conditions\n\nUse `and`, `or` and `not` to build bigger questions:\n\n- `a and b` is True only if both are True.\n- `a or b` is True if at least one is True.\n- `not a` flips True to False and the other way round.\n\n```python\nis_member = True\ncart_total = 25.0\n\nprint(is_member and cart_total > 30)\nprint(is_member or cart_total > 30)\nprint(not is_member)\n```\n\n```text\nFalse\nTrue\nFalse\n```\n\n## The if statement\n\nAn `if` statement runs a block of code only when its condition is True. Look closely at two details: the colon at the end of the line, and the **indentation** (the spaces) at the start of the lines inside. Python uses indentation to know which lines belong to the `if`. Four spaces is the standard.\n\n```python\ncart_total = 45.0\n\nif cart_total > 30:\n    print(\"You qualify for free delivery!\")\nprint(\"Thanks for shopping.\")\n```\n\n```text\nYou qualify for free delivery!\nThanks for shopping.\n```\n\nThe last line is not indented, so it runs no matter what. If `cart_total` were 20, only \"Thanks for shopping.\" would appear.\n\n> Important: Indentation is not decoration in Python. It is part of the code. Lines that belong together must be indented by the same amount.\n\n## else: the other path\n\nAdd `else` to say what happens when the condition is False:\n\n```python\ntemperature = 8\n\nif temperature < 15:\n    print(\"Take a jacket.\")\nelse:\n    print(\"No jacket needed.\")\n```\n\n```text\nTake a jacket.\n```\n\n## A real example: movie ticket\n\nA cinema charges less for children and seniors:\n\n```python\nage = 70\nis_matinee = True\n\nif age < 12 or age >= 65:\n    price = 6\nelse:\n    price = 10\n\nif is_matinee:\n    price = price - 2\n\nprint(f\"Ticket price: ${price}\")\n```\n\n```text\nTicket price: $4\n```\n\nTwo separate `if` statements run one after the other. The first sets a base price, and the second applies a matinee discount on top.\n\n> Tip: When your condition gets long, give it a name first: `is_discounted = age < 12 or age >= 65`, then write `if is_discounted:`. It reads much better.\n\n## Quick recap\n\n- Comparison operators give True or False.\n- Combine questions with `and`, `or`, `not`.\n- `if` runs an indented block only when its condition is True; `else` covers the rest.\n- Use `==` to compare and `=` to store.\n"
   },
   {
    "id": "pyb-elif-chains",
    "chapterId": "pyb-decisions-loops",
    "title": "Choosing between many options with elif",
    "order": 2,
    "summary": "Handle three or more outcomes with if, elif and else, such as a grade report or shipping rates.",
    "body": "## When two options are not enough\n\nAn `if`/`else` pair gives you two paths. Real life often has more. A school turns a score into a letter grade: A, B, C and so on. A courier picks a shipping price by parcel weight. For these, Python has `elif`, short for \"else if\".\n\n```python\nscore = 74\n\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelif score >= 70:\n    grade = \"C\"\nelse:\n    grade = \"F\"\n\nprint(f\"Score {score} earns grade {grade}\")\n```\n\n```text\nScore 74 earns grade C\n```\n\n## How the chain works\n\nPython checks the conditions from top to bottom and runs the **first** block whose condition is True. After that block runs, the rest of the chain is skipped. Only if no condition matches does the `else` block run.\n\nThis is why order matters. Imagine we had put `score >= 70` first. A score of 95 would match it right away and be given a C. When your conditions overlap, put the strictest one first.\n\n> Mistake: Writing separate `if` statements when you meant an `elif` chain. With separate `if`s, every one is checked, so a score of 95 could trigger several of them.\n\nCompare these two versions:\n\n```python\npoints = 120\n\nif points >= 100:\n    print(\"Gold member\")\nif points >= 50:\n    print(\"Silver member\")\n```\n\n```text\nGold member\nSilver member\n```\n\nWith `elif`, only the first match runs:\n\n```python\npoints = 120\n\nif points >= 100:\n    print(\"Gold member\")\nelif points >= 50:\n    print(\"Silver member\")\n```\n\n```text\nGold member\n```\n\nChoose the style based on what you want: independent checks use separate `if`s, while \"pick exactly one\" uses `elif`.\n\n## Real example: shipping rates\n\nA small online shop charges for delivery by weight:\n\n```python\nweight_kg = 3.2\n\nif weight_kg <= 1:\n    shipping = 4.00\nelif weight_kg <= 5:\n    shipping = 7.50\nelif weight_kg <= 20:\n    shipping = 12.00\nelse:\n    shipping = None\n\nif shipping is None:\n    print(\"Too heavy to ship, please call us.\")\nelse:\n    print(f\"Shipping: ${shipping:.2f}\")\n```\n\n```text\nShipping: $7.50\n```\n\nNotice that we only check the upper limit in each step. We know a parcel reaching the second `elif` must already weigh more than 1 kg, because the first condition was False. `None` is Python's way to say \"no value\".\n\n## Nested decisions\n\nYou can put an `if` inside another `if`. This is called **nesting**. Each level is indented further.\n\n```python\nhas_account = True\npassword_ok = False\n\nif has_account:\n    if password_ok:\n        print(\"Welcome back!\")\n    else:\n        print(\"Wrong password.\")\nelse:\n    print(\"Please sign up first.\")\n```\n\n```text\nWrong password.\n```\n\nNesting is useful, but too much makes code hard to read. Often `and` does the same job more simply: `if has_account and password_ok:`.\n\n## Testing for membership\n\nThe word `in` checks whether something is found inside text or another collection:\n\n```python\nemail = \"sam@example.com\"\nif \"@\" in email:\n    print(\"Looks like an email address.\")\n```\n\n```text\nLooks like an email address.\n```\n\n> Tip: When your program does something unexpected, add a `print()` before the `if` to show the values being compared. Often you will spot the problem immediately.\n\n## Quick recap\n\n- Use `elif` to choose exactly one of several options.\n- Conditions are checked from top to bottom and the first True one wins.\n- Put the most specific condition first.\n- `in` checks whether a value appears inside text or a collection.\n"
   },
   {
    "id": "pyb-loops",
    "chapterId": "pyb-decisions-loops",
    "title": "Loops: for, while, range, break and continue",
    "order": 3,
    "summary": "Repeat work automatically, such as totalling a bill or counting down, and control loops with break and continue.",
    "body": "## Do it again, and again\n\nComputers are brilliant at repetition. If you had to add up 500 receipts by hand you would get tired. A **loop** lets a program repeat a block of code. Python has two kinds: `for` and `while`.\n\n## The for loop\n\nA `for` loop goes through a set of things one at a time. On each trip around, a variable holds the current item.\n\n```python\nfor item in [\"milk\", \"eggs\", \"bread\"]:\n    print(\"Buy\", item)\n```\n\n```text\nBuy milk\nBuy eggs\nBuy bread\n```\n\nThe block that repeats is indented, just like with `if`. The variable name (`item` here) is your choice, so pick something meaningful.\n\n### Counting with range()\n\nTo repeat something a certain number of times, use `range()`. `range(5)` produces 0, 1, 2, 3, 4. It starts at 0 and stops before the number you give. You can also give a start and a stop, and an optional step.\n\n```python\nfor day in range(1, 4):\n    print(\"Day\", day)\n\nfor n in range(10, 0, -5):\n    print(n)\n```\n\n```text\nDay 1\nDay 2\nDay 3\n10\n5\n```\n\n### Building up a total\n\nA very common pattern is to start a variable at zero and add to it inside the loop. Here is a mini receipt:\n\n```python\nprices = [3.50, 1.25, 8.00]\ntotal = 0\n\nfor price in prices:\n    total = total + price\n\nprint(f\"Total: ${total:.2f}\")\n```\n\n```text\nTotal: $12.75\n```\n\n> Tip: `total += price` is a shorthand for `total = total + price`. You will see it everywhere.\n\n## The while loop\n\nA `while` loop repeats as long as a condition stays True. Use it when you do not know in advance how many repetitions you need. For example, saving money until you reach a goal:\n\n```python\nsavings = 0\ngoal = 100\nweek = 0\n\nwhile savings < goal:\n    savings += 30\n    week += 1\n\nprint(f\"Goal reached after {week} weeks with ${savings}\")\n```\n\n```text\nGoal reached after 4 weeks with $120\n```\n\n> Mistake: Forgetting to change something inside a `while` loop so the condition can become False. The loop then runs forever. Always ask yourself, \"what makes this stop?\"\n\n## break and continue\n\nTwo keywords give you finer control:\n\n- `break` stops the loop immediately.\n- `continue` skips the rest of the current trip and moves on to the next one.\n\nImagine scanning a list of expenses. We skip refunds (negative numbers) and stop when we find a huge one that needs a manager's review:\n\n```python\nexpenses = [20, -5, 15, 500, 10]\nchecked = 0\n\nfor amount in expenses:\n    if amount < 0:\n        continue\n    if amount > 100:\n        print(\"Needs review:\", amount)\n        break\n    checked += amount\n\nprint(\"Checked total:\", checked)\n```\n\n```text\nNeeds review: 500\nChecked total: 35\n```\n\nThe `-5` was skipped by `continue`. When `500` appeared, `break` ended the loop, so the final `10` was never looked at.\n\n## Looping over text\n\nStrings are sequences of characters, so you can loop over them as well:\n\n```python\nvowels = 0\nfor letter in \"banana split\":\n    if letter in \"aeiou\":\n        vowels += 1\nprint(vowels)\n```\n\n```text\n4\n```\n\n## Quick recap\n\n- `for` goes through items; `range()` makes counting sequences.\n- `while` repeats while a condition is True, so make sure it can end.\n- Use an accumulator variable (starting at 0) to build totals.\n- `break` leaves the loop; `continue` skips to the next item.\n"
   },
   {
    "id": "pyb-lists-tuples",
    "chapterId": "pyb-collections",
    "title": "Lists and tuples",
    "order": 1,
    "summary": "Store ordered groups of items such as a shopping list, then add, remove, sort and loop over them.",
    "body": "## Why collections?\n\nImagine keeping every grocery item in its own variable: `item1`, `item2`, `item3`. It would be painful, and impossible if the list grew. A **collection** holds many values under one name. The most common one is the **list**.\n\n## Lists\n\nA list is an ordered group of values in square brackets, separated by commas.\n\n```python\nshopping = [\"milk\", \"eggs\", \"bread\"]\nprint(shopping)\nprint(len(shopping))\nprint(shopping[0])\nprint(shopping[-1])\n```\n\n```text\n['milk', 'eggs', 'bread']\n3\nmilk\nbread\n```\n\nEach item has a position called an **index**, starting at 0. A negative index counts from the end, so `-1` is the last item. Asking for an index that does not exist causes an `IndexError`.\n\n### Changing a list\n\nLists are **mutable**, meaning you can change them after creating them.\n\n```python\nshopping = [\"milk\", \"eggs\", \"bread\"]\n\nshopping.append(\"apples\")\nshopping.insert(0, \"coffee\")\nshopping.remove(\"eggs\")\nshopping[1] = \"oat milk\"\n\nprint(shopping)\n```\n\n```text\n['coffee', 'oat milk', 'bread', 'apples']\n```\n\nWhat happened step by step:\n\n- `append` adds to the end.\n- `insert(0, ...)` puts an item at position 0.\n- `remove` deletes the first matching item.\n- Assigning to an index replaces that item.\n\nOther useful tools:\n\n```python\nprices = [4.5, 2.0, 9.25, 3.0]\n\nprint(sum(prices))\nprint(max(prices))\nprint(min(prices))\nprint(sorted(prices))\nprint(9.25 in prices)\nlast = prices.pop()\nprint(last, prices)\n```\n\n```text\n18.75\n9.25\n2.0\n[2.0, 3.0, 4.5, 9.25]\nTrue\n3.0 [4.5, 2.0, 9.25]\n```\n\n`pop()` removes and returns the last item. `sorted()` gives a new sorted list, leaving the original alone, while `prices.sort()` sorts the list itself.\n\n> Mistake: Writing `shopping = shopping.append(\"tea\")`. Methods like `append` change the list and return `None`, so you would lose your list.\n\n### Slicing\n\nA slice grabs a part of a list: `items[1:3]` means from index 1 up to, but not including, index 3.\n\n```python\nweekdays = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\"]\nprint(weekdays[1:3])\nprint(weekdays[:2])\nprint(weekdays[-2:])\n```\n\n```text\n['Tue', 'Wed']\n['Mon', 'Tue']\n['Thu', 'Fri']\n```\n\n## Looping over a list\n\n```python\nexpenses = [12.5, 40.0, 7.25]\nfor amount in expenses:\n    print(f\"Paid ${amount:.2f}\")\n```\n\n```text\nPaid $12.50\nPaid $40.00\nPaid $7.25\n```\n\nWhen you need the position as well, use `enumerate`:\n\n```python\ntasks = [\"email Sam\", \"book flights\"]\nfor number, task in enumerate(tasks, start=1):\n    print(f\"{number}. {task}\")\n```\n\n```text\n1. email Sam\n2. book flights\n```\n\n## Tuples\n\nA **tuple** looks like a list but uses round brackets, and it cannot be changed after creation. Use one for a fixed group, such as a location or a date.\n\n```python\noffice = (51.5, -0.12)\nlatitude, longitude = office\nprint(latitude)\n```\n\n```text\n51.5\n```\n\nSplitting a tuple into separate variables, as on the second line, is called **unpacking**. Trying `office[0] = 10` would cause an error, which is the point: it protects data that should stay fixed.\n\n> Tip: Choose a list when the group may grow or shrink, and a tuple when the values belong together and should not change.\n\n## Quick recap\n\n- Lists are ordered, indexed from 0 and changeable.\n- Useful methods: `append`, `insert`, `remove`, `pop`, `sort`; handy functions: `len`, `sum`, `min`, `max`, `sorted`.\n- Slices pick out ranges, and `enumerate` gives numbers while looping.\n- Tuples are like lists that cannot be changed.\n"
   },
   {
    "id": "pyb-dicts-sets",
    "chapterId": "pyb-collections",
    "title": "Dictionaries and sets",
    "order": 2,
    "summary": "Look values up by name with dictionaries, like a contact book, and remove duplicates with sets.",
    "body": "## Dictionaries: look things up by name\n\nA list finds things by position. But in a contact book you do not want \"the item at index 7\". You want \"Maya's phone number\". A **dictionary** stores **key: value** pairs, so you can look up a value by its key.\n\n```python\ncontacts = {\n    \"Maya\": \"555-0101\",\n    \"Ben\": \"555-0188\",\n}\n\nprint(contacts[\"Maya\"])\n```\n\n```text\n555-0101\n```\n\nKeys are usually strings or numbers, and each key appears only once.\n\n### Adding, changing and removing\n\n```python\ncontacts[\"Zoe\"] = \"555-0123\"\ncontacts[\"Ben\"] = \"555-0999\"\ndel contacts[\"Maya\"]\nprint(contacts)\nprint(len(contacts))\n```\n\n```text\n{'Ben': '555-0999', 'Zoe': '555-0123'}\n2\n```\n\nAssigning to a new key adds a pair; assigning to an existing key replaces its value.\n\n### Safe lookups\n\nAsking for a key that does not exist raises a `KeyError`. Two safer approaches:\n\n```python\nprint(\"Ben\" in contacts)\nprint(contacts.get(\"Nina\"))\nprint(contacts.get(\"Nina\", \"not found\"))\n```\n\n```text\nTrue\nNone\nnot found\n```\n\n`get` returns `None`, or a default you choose, instead of crashing.\n\n### Looping over a dictionary\n\n```python\nstock = {\"apples\": 12, \"pears\": 0, \"plums\": 30}\n\nfor name in stock:\n    print(name)\n\nfor name, count in stock.items():\n    print(f\"{name}: {count}\")\n\nprint(list(stock.keys()))\nprint(sum(stock.values()))\n```\n\n```text\napples\npears\nplums\napples: 12\npears: 0\nplums: 30\n['apples', 'pears', 'plums']\n42\n```\n\nLooping directly gives the keys. `.items()` gives key and value together, and `.values()` gives only the values.\n\n> Tip: A dictionary is great for a record about one thing, like `{\"name\": \"Ana\", \"age\": 31, \"city\": \"Lisbon\"}`. A list of such dictionaries can represent a whole table, such as many expenses.\n\nHere is a counting pattern you will use often, tallying how many times each category appears:\n\n```python\npurchases = [\"food\", \"travel\", \"food\", \"fun\", \"food\"]\ncounts = {}\nfor category in purchases:\n    counts[category] = counts.get(category, 0) + 1\nprint(counts)\n```\n\n```text\n{'food': 3, 'travel': 1, 'fun': 1}\n```\n\n## Sets: unique items only\n\nA **set** is a collection with no duplicates and no particular order. Create one with curly braces or the `set()` function.\n\n```python\nemails = [\"a@x.com\", \"b@x.com\", \"a@x.com\", \"c@x.com\", \"b@x.com\"]\nunique = set(emails)\nprint(len(unique))\nprint(\"a@x.com\" in unique)\n```\n\n```text\n3\nTrue\n```\n\nSets are perfect for removing duplicates and for quick \"is it in there?\" checks. They can also compare groups:\n\n```python\nmonday = {\"Ana\", \"Ben\", \"Cy\"}\ntuesday = {\"Ben\", \"Cy\", \"Dee\"}\nprint(monday & tuesday)\nprint(len(monday | tuesday))\n```\n\n```text\n{'Ben', 'Cy'}\n4\n```\n\n`&` finds items in both groups, and `|` combines them. Set order may differ when printed, so never rely on it.\n\n> Mistake: Writing `{}` to make an empty set. That makes an empty dictionary. Use `set()` instead.\n\n## Quick recap\n\n- Dictionaries store key-value pairs; use `[]`, `get`, `in`, and `.items()`.\n- Sets hold unique values and are great for removing duplicates.\n- Use a list for ordered items, a dictionary for labelled data, and a set for uniqueness.\n"
   },
   {
    "id": "pyb-comprehensions",
    "chapterId": "pyb-collections",
    "title": "List comprehensions and combining collections",
    "order": 3,
    "summary": "Build new lists in one readable line, and mix lists and dictionaries to model real data such as an expense log.",
    "body": "## A shortcut for building lists\n\nSuppose you have prices without tax and want a new list with 20 percent added. With a loop, it takes several lines:\n\n```python\nprices = [10, 25, 40]\nwith_tax = []\nfor p in prices:\n    with_tax.append(p * 1.2)\nprint(with_tax)\n```\n\n```text\n[12.0, 30.0, 48.0]\n```\n\nA **list comprehension** does the same in one line:\n\n```python\nprices = [10, 25, 40]\nwith_tax = [p * 1.2 for p in prices]\nprint(with_tax)\n```\n\n```text\n[12.0, 30.0, 48.0]\n```\n\nRead it from left to right: \"give me `p * 1.2` for every `p` in `prices`\". The pattern is `[expression for item in collection]`.\n\n## Filtering with if\n\nAdd an `if` at the end to keep only some items:\n\n```python\ntemperatures = [18, 25, 31, 12, 29]\nhot_days = [t for t in temperatures if t > 24]\nprint(hot_days)\n```\n\n```text\n[25, 31, 29]\n```\n\nYou can transform and filter together:\n\n```python\nnames = [\"  ana \", \"BEN\", \"\", \"cy  \"]\nclean = [n.strip().title() for n in names if n.strip()]\nprint(clean)\n```\n\n```text\n['Ana', 'Ben', 'Cy']\n```\n\nAn empty string counts as False in an `if`, so the blank name was left out.\n\n> Tip: If a comprehension becomes hard to read, use a normal loop. Clear code is better than clever code.\n\n## Lists of dictionaries: a tiny database\n\nReal data often has several details per item. An expense tracker might keep one dictionary per expense, inside a list:\n\n```python\nexpenses = [\n    {\"item\": \"Coffee\", \"amount\": 3.5, \"category\": \"food\"},\n    {\"item\": \"Bus pass\", \"amount\": 40.0, \"category\": \"travel\"},\n    {\"item\": \"Lunch\", \"amount\": 11.0, \"category\": \"food\"},\n]\n\nfor e in expenses:\n    print(f\"{e['item']}: ${e['amount']:.2f}\")\n```\n\n```text\nCoffee: $3.50\nBus pass: $40.00\nLunch: $11.00\n```\n\nNotice the single quotes inside the f-string: the outer quotes are double, so the inner ones must differ.\n\nNow we can answer questions about the data. How much was spent on food?\n\n```python\nfood_total = sum(e[\"amount\"] for e in expenses if e[\"category\"] == \"food\")\nprint(food_total)\n```\n\n```text\n14.5\n```\n\nAnd which categories do we have?\n\n```python\ncategories = {e[\"category\"] for e in expenses}\nprint(sorted(categories))\n```\n\n```text\n['food', 'travel']\n```\n\nThe first line used a short form that sums values straight from a loop-like expression, and the second used curly braces to build a set. Both follow the same \"for ... in ...\" pattern.\n\n### Sorting by a value\n\nTo sort dictionaries, tell Python which part to use with `key`. A tiny function called a **lambda** can pick it out:\n\n```python\nbiggest_first = sorted(expenses, key=lambda e: e[\"amount\"], reverse=True)\nprint(biggest_first[0][\"item\"])\n```\n\n```text\nBus pass\n```\n\nYou can read `lambda e: e[\"amount\"]` as \"given e, hand back its amount\".\n\n> Mistake: Mixing up `e[\"amount\"]` (dictionary lookup with square brackets) and `e.amount`. Dictionaries do not use dot notation for their keys.\n\n## Quick recap\n\n- A comprehension builds a list in one line: `[expression for item in items if condition]`.\n- Lists of dictionaries model tables of records.\n- `sum`, `sorted(key=...)` and sets help you answer questions about your data.\n"
   },
   {
    "id": "pyb-functions",
    "chapterId": "pyb-functions-modules",
    "title": "Writing your own functions",
    "order": 1,
    "summary": "Wrap code in named, reusable functions with parameters, return values, default arguments and scope.",
    "body": "## Why functions?\n\nSuppose you calculate a tip in five places in your program. If the rule changes, you would have to fix all five. A **function** is a named block of code that you write once and use whenever you need it. You have already used built-in functions such as `print()` and `len()`. Now you will write your own.\n\n## Defining and calling\n\nUse the keyword `def`, a name, brackets, a colon, and an indented body.\n\n```python\ndef greet():\n    print(\"Welcome to the Book Club!\")\n\ngreet()\ngreet()\n```\n\n```text\nWelcome to the Book Club!\nWelcome to the Book Club!\n```\n\nDefining a function does not run it. The code inside only runs when you **call** it by writing its name with brackets.\n\n## Parameters\n\nParameters let a function work with different inputs. They are names listed in the brackets. The values you pass in when calling are called **arguments**.\n\n```python\ndef greet(name):\n    print(f\"Welcome, {name}!\")\n\ngreet(\"Ana\")\ngreet(\"Ben\")\n```\n\n```text\nWelcome, Ana!\nWelcome, Ben!\n```\n\n## Returning values\n\nPrinting shows something to a person. **Returning** hands a value back to the code that called the function, so it can be stored or used in further calculations.\n\n```python\ndef calculate_tip(bill, percent):\n    return bill * percent / 100\n\ntip = calculate_tip(60, 20)\nprint(tip)\nprint(calculate_tip(45, 10) + 1)\n```\n\n```text\n12.0\n5.5\n```\n\nWhen Python reaches `return`, the function ends immediately. A function without a `return` gives back `None`.\n\n> Mistake: Using `print` inside a function when you needed `return`. A printed value cannot be saved in a variable, but a returned one can.\n\n## Default arguments\n\nYou can give a parameter a default value, which is used when the caller leaves it out:\n\n```python\ndef total_with_tax(price, tax_rate=0.2):\n    return round(price * (1 + tax_rate), 2)\n\nprint(total_with_tax(50))\nprint(total_with_tax(50, 0.1))\nprint(total_with_tax(price=50, tax_rate=0.05))\n```\n\n```text\n60.0\n55.0\n52.5\n```\n\nThe last call uses **keyword arguments**, naming each value. That makes calls easier to read, and the order no longer matters. Parameters with defaults must come after those without.\n\n## Scope: where variables live\n\nA variable created inside a function is **local**: it exists only while the function runs.\n\n```python\ndef make_label(name):\n    label = \"Customer: \" + name\n    return label\n\nprint(make_label(\"Ana\"))\n# print(label) would cause a NameError\n```\n\n```text\nCustomer: Ana\n```\n\nVariables made outside any function are **global**, and a function can read them. Still, it is best to pass information in as parameters and get results out with `return`. That keeps each function self-contained and easy to test.\n\n```python\nTAX_RATE = 0.2\n\ndef add_tax(price):\n    return price * (1 + TAX_RATE)\n\nprint(add_tax(10))\n```\n\n```text\n12.0\n```\n\nWriting a constant name in capitals is a habit that tells readers \"this value does not change\".\n\n## A real example: average grade\n\n```python\ndef average(scores):\n    if len(scores) == 0:\n        return 0\n    return sum(scores) / len(scores)\n\nprint(average([80, 90, 70]))\nprint(average([]))\n```\n\n```text\n80.0\n0\n```\n\nHere the function handles an empty list safely instead of crashing with a division by zero.\n\n> Tip: Give functions verb-like names, such as `calculate_tip` or `format_receipt`, and keep each one focused on a single job.\n\n## Quick recap\n\n- `def name(parameters):` defines a function; calling it runs the body.\n- `return` sends a value back; no return means `None`.\n- Default arguments make parameters optional.\n- Variables made inside a function are local to it.\n"
   },
   {
    "id": "pyb-modules-text",
    "chapterId": "pyb-functions-modules",
    "title": "Standard library modules and simple text data",
    "order": 2,
    "summary": "Import math, random and datetime, and turn lines of text into usable data with split and strip.",
    "body": "## Batteries included\n\nPython comes with a large collection of ready-made code called the **standard library**. Code is grouped into **modules**, and you bring one into your program with `import`.\n\n## math\n\n```python\nimport math\n\nprint(math.sqrt(49))\nprint(math.ceil(4.2))\nprint(math.floor(4.8))\nprint(round(math.pi, 3))\n```\n\n```text\n7.0\n5\n4\n3.142\n```\n\n`ceil` rounds up and `floor` rounds down. Ceiling is handy for questions like \"how many boxes do I need for 17 items if each holds 6?\": `math.ceil(17 / 6)` is 3.\n\n## random\n\nThe `random` module makes unpredictable choices, useful for games, raffles and picking a lunch spot.\n\n```python\nimport random\n\nlunch = [\"pizza\", \"salad\", \"ramen\"]\nprint(random.choice(lunch))\nprint(random.randint(1, 6))\n```\n\nOutput changes each run. For example:\n\n```text\nramen\n4\n```\n\n`randint(1, 6)` includes both ends, like a die. Because results vary, we cannot predict the exact output.\n\n## datetime\n\nThe `datetime` module works with dates.\n\n```python\nfrom datetime import date\n\ndue = date(2025, 3, 15)\ntoday = date(2025, 3, 1)\nprint(due - today)\nprint((due - today).days)\nprint(due.strftime(\"%d %B %Y\"))\nprint(due.year)\n```\n\n```text\n14 days, 0:00:00\n14\n15 March 2025\n2025\n```\n\nSubtracting two dates gives the gap, and `.days` pulls out the number. `strftime` formats a date as text; `%d` is the day, `%B` the month name and `%Y` the year. The form `from module import name` brings in just one piece.\n\n> Tip: `date.today()` gives the current date, which is perfect for stamping a report.\n\n## Reading simple text data\n\nA lot of real data is just text: a line per record, with values separated by commas. Two string methods do most of the work:\n\n- `split(\",\")` cuts a string into a list at every comma.\n- `strip()` removes stray spaces and newline characters at the ends.\n\n```python\nline = \"  Coffee , 3.50 , food \\n\"\nparts = line.strip().split(\",\")\nprint(parts)\ncleaned = [p.strip() for p in parts]\nprint(cleaned)\n```\n\n```text\n['Coffee ', ' 3.50 ', ' food']\n['Coffee', '3.50', 'food']\n```\n\nNote that after splitting, each piece may still have spaces, so we strip them. Values are always text, so convert numbers with `float()`.\n\nNow process a whole block of data. We cannot open files in the browser, but a multi-line string behaves the same way, and `splitlines()` gives one entry per line:\n\n```python\ndata = \"\"\"Coffee,3.50,food\nBus pass,40,travel\nLunch,11.25,food\"\"\"\n\ntotal = 0\nfor line in data.splitlines():\n    name, amount, category = line.split(\",\")\n    total += float(amount)\n    print(f\"{name:10} {float(amount):>7.2f}\")\n\nprint(f\"Total: {total:.2f}\")\n```\n\n```text\nCoffee        3.50\nBus pass     40.00\nLunch        11.25\nTotal: 54.75\n```\n\nThe three variables on the left of `line.split(\",\")` unpack the three pieces at once. In `{name:10}`, the number reserves ten characters of width, and `>7.2f` right-aligns the number in seven characters.\n\n> Mistake: Forgetting to convert text to a number. `\"3.50\" + \"40\"` joins the text into `\"3.5040\"` instead of adding.\n\n## Quick recap\n\n- `import math`, `random` and `datetime` give you tools without writing them yourself.\n- `split()` breaks text into pieces; `strip()` cleans the edges; `float()` and `int()` convert.\n- Multi-line text can be processed with `splitlines()` and a loop.\n"
   },
   {
    "id": "pyb-capstone-expense-report",
    "chapterId": "pyb-functions-modules",
    "title": "Putting it all together: an expense report",
    "order": 3,
    "summary": "Combine variables, loops, dictionaries and functions to turn raw text into a tidy spending summary.",
    "body": "## The goal\n\nTime to use everything from this course in one small program. Imagine you have a month of spending saved as text, one purchase per line, and you want a summary: how much was spent in each category, which category costs the most, and whether you stayed within budget.\n\nReal programs are built in small steps. We will build this one in four.\n\n## Step 1: describe the data\n\n```python\nraw = \"\"\"Coffee,3.50,food\nBus pass,40.00,travel\nLunch,11.25,food\nCinema,12.00,fun\nGroceries,48.75,food\"\"\"\n```\n\nEach line has a name, an amount and a category.\n\n## Step 2: a function to parse the text\n\nWe want a list of dictionaries. A function keeps this tidy, and we can reuse it for any text in the same format.\n\n```python\ndef parse_expenses(text):\n    expenses = []\n    for line in text.strip().splitlines():\n        name, amount, category = [p.strip() for p in line.split(\",\")]\n        expenses.append({\"name\": name, \"amount\": float(amount), \"category\": category})\n    return expenses\n```\n\nThe function takes text in and gives a list back. Nothing is printed, which makes it flexible.\n\n## Step 3: a function to summarise\n\n```python\ndef totals_by_category(expenses):\n    totals = {}\n    for e in expenses:\n        cat = e[\"category\"]\n        totals[cat] = totals.get(cat, 0) + e[\"amount\"]\n    return totals\n```\n\nThis uses the counting pattern from the dictionaries lesson, but adds amounts instead of ones.\n\n## Step 4: put it together\n\n```python\nexpenses = parse_expenses(raw)\ntotals = totals_by_category(expenses)\nbudget = 120\n\nfor category, amount in sorted(totals.items()):\n    print(f\"{category:8} ${amount:7.2f}\")\n\ngrand_total = sum(totals.values())\ntop = max(totals, key=totals.get)\n\nprint(f\"Total: ${grand_total:.2f}\")\nprint(f\"Biggest category: {top}\")\n\nif grand_total > budget:\n    print(\"Over budget!\")\nelse:\n    print(f\"Within budget, ${budget - grand_total:.2f} left\")\n```\n\n```text\nfood     $  63.50\nfun      $  12.00\ntravel   $  40.00\nTotal: $115.50\nBiggest category: food\nWithin budget, $4.50 left\n```\n\nCount the ideas used: strings and f-strings, `split` and `strip`, a loop, a list of dictionaries, dictionary methods, a function with a return value, `sorted`, `max`, and an `if`/`else`. That is most of the course in one tidy script.\n\n> Tip: `max(totals, key=totals.get)` looks at each key, asks the dictionary for its value, and returns the key with the largest value.\n\n## How to grow it further\n\nGood programmers keep improving small tools. Here are ideas to try on your own:\n\n- Add a date to each line and use `datetime` to total only one month.\n- Use `random` to pick a \"treat yourself\" suggestion when you are under budget.\n- Print a percentage for each category.\n- Check for bad data, such as a line missing an amount, and skip it with a friendly message.\n\n> Important: When something does not work, shrink the problem. Test each function alone with a tiny input before connecting them. Printing intermediate values is a perfectly respectable way to debug.\n\n## Where to go next\n\nYou can now read and write basic Python, which is the foundation for everything else: websites, data analysis, automation and more. Keep building small tools that solve problems in your own life. A script that saves you ten minutes a week is a great first project, and every one you finish makes the next one easier.\n\n## Quick recap\n\n- Build programs in small steps, starting with the data.\n- Functions that take input and return results are easy to reuse and test.\n- Lists, dictionaries, loops and conditions combine naturally to answer real questions.\n"
   }
  ],
  "exercises": [
   {
    "id": "pyb-tip-calculator",
    "chapterId": "pyb-getting-started",
    "title": "Tip calculator",
    "instructions": "You are at a restaurant and want to work out the tip and the final total.\n\n- Create a variable `bill` set to `80`.\n- Create a variable `tip_percent` set to `15`.\n- Create `tip` by calculating the tip amount (the bill times the percent, divided by 100).\n- Create `total` as the bill plus the tip.\n- Print a line that includes the total, for example `Total: 92.0`.\n",
    "language": "python",
    "starter": "# Tip calculator\nbill = 80\n\n# TODO: create tip_percent (15)\n\n# TODO: calculate tip = bill * tip_percent / 100\n\n# TODO: calculate total = bill + tip\n\n# TODO: print the total using an f-string\n",
    "solution": "bill = 80\ntip_percent = 15\ntip = bill * tip_percent / 100\ntotal = bill + tip\nprint(f\"Total: {total}\")\n",
    "hints": [
     "Percent means 'out of 100', so multiply the bill by tip_percent and divide by 100.",
     "total = bill + tip",
     "print(f\"Total: {total}\") puts the value inside the message."
    ],
    "tests": [
     {
      "name": "bill is 80",
      "check": "assert bill == 80, 'Set bill to 80'"
     },
     {
      "name": "tip_percent is 15",
      "check": "assert tip_percent == 15, 'Create tip_percent and set it to 15'"
     },
     {
      "name": "tip is calculated correctly",
      "check": "assert tip == 12, 'tip should be bill * tip_percent / 100, which is 12'"
     },
     {
      "name": "total is calculated correctly",
      "check": "assert total == 92, 'total should be bill + tip, which is 92'"
     },
     {
      "name": "total is printed",
      "check": "assert '92' in output, 'Print a line containing the total (92)'"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyb-receipt-printer",
    "chapterId": "pyb-getting-started",
    "title": "Mini project: print a receipt",
    "instructions": "Build a small receipt for a stationery shop.\n\nUse these variables: `item` is `\"Notebook\"`, `price` is `3.5` and `quantity` is `4`.\n\n- Create `total` as `price * quantity`.\n- Print a line that shows the quantity, item name and total with 2 decimal places, such as `4 x Notebook = $14.00`.\n- Print a second line with the shop thanking the customer, such as `Thank you for shopping with us!`. Any friendly message is fine, as long as it is a second printed line.\n",
    "language": "python",
    "starter": "item = \"Notebook\"\nprice = 3.5\nquantity = 4\n\n# TODO: total = price * quantity\n\n# TODO: print the receipt line, e.g. 4 x Notebook = $14.00\n\n# TODO: print a thank-you line\n",
    "solution": "item = \"Notebook\"\nprice = 3.5\nquantity = 4\ntotal = price * quantity\nprint(f\"{quantity} x {item} = ${total:.2f}\")\nprint(\"Thank you for shopping with us!\")\n",
    "hints": [
     "Use an f-string and put :.2f after total inside the braces.",
     "You can write the dollar sign right before the brace: ${total:.2f}",
     "Call print() twice so you get two lines."
    ],
    "tests": [
     {
      "name": "total is 14",
      "check": "assert total == 14, 'total should be price * quantity'"
     },
     {
      "name": "receipt shows two decimals",
      "check": "assert '14.00' in output, 'Format the total with :.2f so it shows 14.00'"
     },
     {
      "name": "receipt mentions the item",
      "check": "assert 'Notebook' in output and '4' in output, 'The receipt line should include the quantity and item name'"
     },
     {
      "name": "two lines printed",
      "check": "assert len([l for l in logs if l.strip()]) >= 2, 'Print a receipt line and a thank-you line'"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "pyb-grade-letter",
    "chapterId": "pyb-decisions-loops",
    "title": "Convert a score into a letter grade",
    "instructions": "A teacher wants to turn a numeric score into a letter grade.\n\nThe variable `score` is already set. Use an `if` / `elif` / `else` chain to create a variable `grade`:\n\n- 90 or above: `\"A\"`\n- 80 to 89: `\"B\"`\n- 70 to 79: `\"C\"`\n- anything lower: `\"F\"`\n\nThen print a line that includes the grade, such as `Grade: C`.\n",
    "language": "python",
    "starter": "score = 74\n\n# TODO: use if / elif / else to set grade\n\n# TODO: print the grade\n",
    "solution": "score = 74\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelif score >= 70:\n    grade = \"C\"\nelse:\n    grade = \"F\"\nprint(f\"Grade: {grade}\")\n",
    "hints": [
     "Start with the highest score: if score >= 90.",
     "Use elif score >= 80, then elif score >= 70, and finish with else.",
     "print(f\"Grade: {grade}\")"
    ],
    "tests": [
     {
      "name": "grade for 74 is C",
      "check": "assert grade == 'C', 'A score of 74 should give grade C'"
     },
     {
      "name": "grade is printed",
      "check": "assert 'C' in output, 'Print a line that includes the grade'"
     },
     {
      "name": "printed line mentions Grade",
      "check": "assert 'Grade' in output, 'Print a line like Grade: C'"
     },
     {
      "name": "grade is a string",
      "check": "assert isinstance(grade, str) and len(grade) == 1, 'grade should be one letter as a string, like \"C\"'"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyb-savings-planner",
    "chapterId": "pyb-decisions-loops",
    "title": "Mini project: weekly shopping budget tracker",
    "instructions": "You have a weekly budget and a list of purchases.\n\n- Create `total_spent` by looping through the list `purchases` and adding each amount (start from 0).\n- Create `over_budget` as `True` if `total_spent` is greater than `budget`, otherwise `False`.\n- Print `Spent: 87.5` style output with the total, then print either `Over budget!` or `Within budget.`\n",
    "language": "python",
    "starter": "budget = 100\npurchases = [23.5, 40.0, 12.0, 12.0]\n\n# TODO: loop through purchases and build total_spent\n\n# TODO: set over_budget (True/False)\n\n# TODO: print the spent amount and the status message\n",
    "solution": "budget = 100\npurchases = [23.5, 40.0, 12.0, 12.0]\ntotal_spent = 0\nfor amount in purchases:\n    total_spent += amount\nover_budget = total_spent > budget\nprint(f\"Spent: {total_spent}\")\nif over_budget:\n    print(\"Over budget!\")\nelse:\n    print(\"Within budget.\")\n",
    "hints": [
     "Set total_spent = 0 before the loop, then add each amount inside it.",
     "over_budget = total_spent > budget gives True or False directly.",
     "Use if over_budget: ... else: ... to choose which message to print."
    ],
    "tests": [
     {
      "name": "total_spent is 87.5",
      "check": "assert total_spent == 87.5, 'total_spent should add up every purchase (87.5)'"
     },
     {
      "name": "over_budget is False",
      "check": "assert over_budget is False, 'over_budget should be False when spending is under the budget'"
     },
     {
      "name": "prints the spent amount",
      "check": "assert '87.5' in output, 'Print the amount spent (87.5)'"
     },
     {
      "name": "prints a status message",
      "check": "assert 'Within budget' in output and 'Over budget' not in output, 'Print Within budget. when you are under budget'"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "pyb-shopping-list",
    "chapterId": "pyb-collections",
    "title": "Manage a shopping list",
    "instructions": "A shopping list is stored in the list `shopping`. Update it step by step:\n\n- Add `\"apples\"` to the end of the list.\n- Remove `\"eggs\"` from the list.\n- Create a variable `count` holding how many items are now in the list.\n- Loop over the list and print each item on its own line.\n",
    "language": "python",
    "starter": "shopping = [\"milk\", \"eggs\", \"bread\"]\n\n# TODO: add \"apples\" to the end\n\n# TODO: remove \"eggs\"\n\n# TODO: count = number of items in the list\n\n# TODO: print each item with a for loop\n",
    "solution": "shopping = [\"milk\", \"eggs\", \"bread\"]\nshopping.append(\"apples\")\nshopping.remove(\"eggs\")\ncount = len(shopping)\nfor item in shopping:\n    print(item)\n",
    "hints": [
     "Use shopping.append(...) and shopping.remove(...).",
     "len(shopping) counts the items.",
     "for item in shopping: followed by an indented print(item)."
    ],
    "tests": [
     {
      "name": "apples added",
      "check": "assert 'apples' in shopping, 'Add \"apples\" with append'"
     },
     {
      "name": "eggs removed",
      "check": "assert 'eggs' not in shopping, 'Remove \"eggs\" with remove'"
     },
     {
      "name": "list is correct",
      "check": "assert shopping == ['milk', 'bread', 'apples'], 'The list should be milk, bread, apples'"
     },
     {
      "name": "count is right",
      "check": "assert count == 3, 'count should be len(shopping), which is 3'"
     },
     {
      "name": "items printed",
      "check": "assert logs == ['milk', 'bread', 'apples'], 'Print each item on its own line, in order'"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyb-contact-book",
    "chapterId": "pyb-collections",
    "title": "Mini project: contact book",
    "instructions": "Build a small contact book with a dictionary.\n\n- The dictionary `contacts` already has two people. Add `\"Zoe\"` with the number `\"555-0123\"`.\n- Change Ben's number to `\"555-0999\"`.\n- Create `maya_phone` using `contacts.get(\"Maya\", \"unknown\")`-style lookup so it holds Maya's number.\n- Loop over `contacts.items()` and print each person like `Ben: 555-0999` (name, a colon and a space, then the number).\n",
    "language": "python",
    "starter": "contacts = {\"Maya\": \"555-0101\", \"Ben\": \"555-0188\"}\n\n# TODO: add Zoe\n\n# TODO: update Ben\n\n# TODO: maya_phone = look up Maya\n\n# TODO: print every contact as Name: number\n",
    "solution": "contacts = {\"Maya\": \"555-0101\", \"Ben\": \"555-0188\"}\ncontacts[\"Zoe\"] = \"555-0123\"\ncontacts[\"Ben\"] = \"555-0999\"\nmaya_phone = contacts.get(\"Maya\", \"unknown\")\nfor name, phone in contacts.items():\n    print(f\"{name}: {phone}\")\n",
    "hints": [
     "Assign with contacts[\"Zoe\"] = \"555-0123\". Assigning to an existing key replaces its value.",
     "for name, phone in contacts.items(): gives both parts.",
     "print(f\"{name}: {phone}\")"
    ],
    "tests": [
     {
      "name": "Zoe added",
      "check": "assert contacts.get('Zoe') == '555-0123', 'Add Zoe with the number 555-0123'"
     },
     {
      "name": "Ben updated",
      "check": "assert contacts.get('Ben') == '555-0999', \"Change Ben's number to 555-0999\""
     },
     {
      "name": "Maya lookup",
      "check": "assert maya_phone == '555-0101', 'maya_phone should hold Maya\\'s number'"
     },
     {
      "name": "printed contacts",
      "check": "assert 'Ben: 555-0999' in logs and 'Zoe: 555-0123' in logs and 'Maya: 555-0101' in logs, 'Print each contact as Name: number'"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "pyb-tip-function",
    "chapterId": "pyb-functions-modules",
    "title": "Write a tip function",
    "instructions": "Turn the tip calculation into a reusable function.\n\n- Define `calculate_tip(bill, percent=15)` that **returns** the tip amount (`bill * percent / 100`). The percent must default to 15.\n- Define `total_with_tip(bill, percent=15)` that returns the bill plus the tip. Reuse `calculate_tip` inside it.\n- Create `result` by calling `total_with_tip(80)` and print it.\n",
    "language": "python",
    "starter": "# TODO: define calculate_tip(bill, percent=15) that returns the tip\n\n# TODO: define total_with_tip(bill, percent=15) that returns bill + tip\n\n# TODO: result = total_with_tip(80), then print it\n",
    "solution": "def calculate_tip(bill, percent=15):\n    return bill * percent / 100\n\ndef total_with_tip(bill, percent=15):\n    return bill + calculate_tip(bill, percent)\n\nresult = total_with_tip(80)\nprint(result)\n",
    "hints": [
     "def calculate_tip(bill, percent=15): then return bill * percent / 100.",
     "In total_with_tip, call calculate_tip(bill, percent) and add the bill.",
     "Remember to use return, not print, inside the functions."
    ],
    "tests": [
     {
      "name": "calculate_tip uses default 15%",
      "check": "assert calculate_tip(100) == 15, 'calculate_tip(100) should be 15 using the default percent'"
     },
     {
      "name": "calculate_tip accepts a percent",
      "check": "assert calculate_tip(50, 20) == 10, 'calculate_tip(50, 20) should be 10'"
     },
     {
      "name": "total_with_tip works",
      "check": "assert total_with_tip(200, 10) == 220, 'total_with_tip(200, 10) should be 220'"
     },
     {
      "name": "result is printed",
      "check": "assert result == 92 and '92' in output, 'result should be 92 and you should print it'"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyb-expense-parser",
    "chapterId": "pyb-functions-modules",
    "title": "Mini project: summarise expenses from text",
    "instructions": "You receive expenses as lines of text in the form `name,amount,category`.\n\nWrite a function `total_by_category(text)` that returns a dictionary mapping each category to the total amount (as floats). Strip spaces around pieces and ignore blank lines.\n\nThen call it on the provided `data` string, store the answer in `totals`, and print one line per category like `food: 14.75`.\n",
    "language": "python",
    "starter": "data = \"\"\"Coffee,3.50,food\nBus pass,40,travel\nLunch,11.25,food\n\"\"\"\n\ndef total_by_category(text):\n    totals = {}\n    # TODO: loop over text.splitlines()\n    # skip blank lines, split on commas, strip the pieces\n    # add float(amount) to totals[category]\n    return totals\n\n# TODO: totals = total_by_category(data) and print each category\n",
    "solution": "data = \"\"\"Coffee,3.50,food\nBus pass,40,travel\nLunch,11.25,food\n\"\"\"\n\ndef total_by_category(text):\n    totals = {}\n    for line in text.splitlines():\n        if not line.strip():\n            continue\n        name, amount, category = [p.strip() for p in line.split(\",\")]\n        totals[category] = totals.get(category, 0) + float(amount)\n    return totals\n\ntotals = total_by_category(data)\nfor category, amount in totals.items():\n    print(f\"{category}: {amount}\")\n",
    "hints": [
     "Inside the loop: if not line.strip(): continue skips blank lines.",
     "name, amount, category = [p.strip() for p in line.split(',')]",
     "Use totals.get(category, 0) + float(amount) to accumulate."
    ],
    "tests": [
     {
      "name": "food total",
      "check": "assert total_by_category(data)['food'] == 14.75, 'food should total 14.75'"
     },
     {
      "name": "travel total",
      "check": "assert total_by_category(data)['travel'] == 40, 'travel should total 40'"
     },
     {
      "name": "handles spaces and blank lines",
      "check": "r = total_by_category(' Tea , 2 , food \\n\\n Taxi,10, travel')\nassert r == {'food': 2, 'travel': 10}, 'Strip spaces and skip blank lines'"
     },
     {
      "name": "prints a line per category",
      "check": "assert 'food: 14.75' in logs and 'travel: 40.0' in output.replace('travel: 40','travel: 40.0',1) , 'Print each category like food: 14.75'"
     }
    ],
    "required": false,
    "order": 2
   }
  ],
  "questions": [
   {
    "id": "pyb-q-what-is-script",
    "chapterId": "pyb-getting-started",
    "kind": "multiple_choice",
    "prompt": "What is a Python script?",
    "options": [
     "A text file of instructions that Python runs from top to bottom",
     "A special kind of error message",
     "A program that only works on websites",
     "A type of number"
    ],
    "correct": "a",
    "explanation": "A script is a file of Python instructions that run in order, one line at a time.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-variable-name",
    "chapterId": "pyb-getting-started",
    "kind": "multiple_choice",
    "prompt": "Which of these is a valid variable name?",
    "options": [
     "monthly rent",
     "2nd_price",
     "monthly_rent",
     "monthly-rent"
    ],
    "correct": "c",
    "explanation": "Names cannot contain spaces or hyphens and cannot start with a digit. Underscores are fine.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-type-of-price",
    "chapterId": "pyb-getting-started",
    "kind": "multiple_choice",
    "prompt": "Which type is best for a price like 4.99?",
    "options": [
     "int",
     "float",
     "bool",
     "str"
    ],
    "correct": "b",
    "explanation": "A float holds numbers with a decimal point.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-fstring-format",
    "chapterId": "pyb-getting-started",
    "kind": "multiple_choice",
    "prompt": "What does :.2f do inside an f-string such as f\"{total:.2f}\"?",
    "options": [
     "Rounds the number up to the next whole number",
     "Multiplies the number by 2",
     "Shows the number with 2 digits after the decimal point",
     "Turns the number into text with 2 characters"
    ],
    "correct": "c",
    "explanation": "The :.2f format shows a float with exactly two decimal places, perfect for money.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-quoted-number",
    "chapterId": "pyb-getting-started",
    "kind": "true_false",
    "prompt": "The value \"5\" (with quotes) is a string, not a number.",
    "options": [],
    "correct": "true",
    "explanation": "Anything inside quotes is text, even if it looks like a number.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-assign-equals",
    "chapterId": "pyb-getting-started",
    "kind": "true_false",
    "prompt": "In Python, the single = sign checks whether two values are equal.",
    "options": [],
    "correct": "false",
    "explanation": "A single = assigns a value to a variable. Comparing values uses == which you will meet in the next chapter.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-out-math",
    "chapterId": "pyb-getting-started",
    "kind": "code_output",
    "prompt": "What does this code print?",
    "options": [
     "3.5",
     "3",
     "4",
     "3.0"
    ],
    "correct": "a",
    "explanation": "Dividing with / always gives a float: 7 / 2 is 3.5.",
    "difficulty": "beginner",
    "code": "bill = 7\npeople = 2\nprint(bill / people)"
   },
   {
    "id": "pyb-q-out-fstring",
    "chapterId": "pyb-getting-started",
    "kind": "code_output",
    "prompt": "What does this code print?",
    "options": [
     "Hi,  ana !",
     "Hi, {name}!",
     "Hi, Ana!",
     "Hi Ana"
    ],
    "correct": "c",
    "explanation": "strip() removes the spaces, title() capitalises the first letter, and the f-string inserts the result.",
    "difficulty": "beginner",
    "code": "name = \"  ana \"\nname = name.strip().title()\nprint(f\"Hi, {name}!\")"
   },
   {
    "id": "pyb-q-eq-operator",
    "chapterId": "pyb-decisions-loops",
    "kind": "multiple_choice",
    "prompt": "Which operator checks whether two values are equal?",
    "options": [
     "=",
     "==",
     "=>",
     "!="
    ],
    "correct": "b",
    "explanation": "== compares two values. A single = assigns a value to a variable.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-indent-meaning",
    "chapterId": "pyb-decisions-loops",
    "kind": "multiple_choice",
    "prompt": "In Python, what tells the interpreter which lines belong inside an if block?",
    "options": [
     "Curly braces",
     "The word begin",
     "Indentation",
     "Semicolons"
    ],
    "correct": "c",
    "explanation": "Python uses indentation (usually four spaces) to group lines into blocks.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-elif-purpose",
    "chapterId": "pyb-decisions-loops",
    "kind": "multiple_choice",
    "prompt": "Why would you use elif instead of several separate if statements?",
    "options": [
     "It makes the code run faster on every computer",
     "So that only the first matching option runs",
     "Because if can only be used once in a file",
     "To repeat the code several times"
    ],
    "correct": "b",
    "explanation": "In an if/elif/else chain, Python stops at the first condition that is True.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-range-values",
    "chapterId": "pyb-decisions-loops",
    "kind": "multiple_choice",
    "prompt": "Which numbers does range(1, 4) produce?",
    "options": [
     "1, 2, 3, 4",
     "0, 1, 2, 3",
     "1, 2, 3",
     "2, 3, 4"
    ],
    "correct": "c",
    "explanation": "range starts at the first number and stops before the second, so range(1, 4) gives 1, 2, 3.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-while-forever",
    "chapterId": "pyb-decisions-loops",
    "kind": "true_false",
    "prompt": "A while loop whose condition never becomes False will run forever.",
    "options": [],
    "correct": "true",
    "explanation": "That is called an infinite loop. Make sure something inside the loop can make the condition False.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-continue-stops",
    "chapterId": "pyb-decisions-loops",
    "kind": "true_false",
    "prompt": "The continue keyword ends the whole loop immediately.",
    "options": [],
    "correct": "false",
    "explanation": "continue skips to the next trip around the loop. break is the keyword that ends the loop.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-out-elif",
    "chapterId": "pyb-decisions-loops",
    "kind": "code_output",
    "prompt": "What does this code print?",
    "options": [
     "Standard",
     "Free",
     "Express",
     "Free\nStandard"
    ],
    "correct": "b",
    "explanation": "25 is over 20, so the first condition is True and its block runs. Only the first match runs in an elif chain.",
    "difficulty": "beginner",
    "code": "weight = 25\nif weight > 20:\n    print(\"Free\")\nelif weight > 10:\n    print(\"Standard\")\nelse:\n    print(\"Express\")"
   },
   {
    "id": "pyb-q-out-loop",
    "chapterId": "pyb-decisions-loops",
    "kind": "code_output",
    "prompt": "What does this code print?",
    "options": [
     "6",
     "10",
     "5",
     "15"
    ],
    "correct": "a",
    "explanation": "Skipping 4 with continue and stopping at 5 with break leaves 1 + 2 + 3 = 6.",
    "difficulty": "beginner",
    "code": "total = 0\nfor n in range(1, 10):\n    if n == 4:\n        continue\n    if n == 5:\n        break\n    total += n\nprint(total)"
   },
   {
    "id": "pyb-q-list-index",
    "chapterId": "pyb-collections",
    "kind": "multiple_choice",
    "prompt": "What is the index of the first item in a Python list?",
    "options": [
     "1",
     "0",
     "-1",
     "It depends on the list"
    ],
    "correct": "b",
    "explanation": "Python counts positions from 0.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-dict-purpose",
    "chapterId": "pyb-collections",
    "kind": "multiple_choice",
    "prompt": "When is a dictionary a better choice than a list?",
    "options": [
     "When you want to look up values by a name such as a person's name",
     "When you need items in alphabetical order automatically",
     "When every item must be a number",
     "When you never need to change the data"
    ],
    "correct": "a",
    "explanation": "Dictionaries map keys to values, which is ideal for things like a contact book.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-set-purpose",
    "chapterId": "pyb-collections",
    "kind": "multiple_choice",
    "prompt": "Which collection automatically removes duplicate values?",
    "options": [
     "list",
     "tuple",
     "dictionary values",
     "set"
    ],
    "correct": "d",
    "explanation": "A set stores each value only once.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-append-meaning",
    "chapterId": "pyb-collections",
    "kind": "multiple_choice",
    "prompt": "What does shopping.append(\"tea\") do?",
    "options": [
     "Puts tea at the start of the list",
     "Adds tea to the end of the list",
     "Removes tea from the list",
     "Replaces the whole list with tea"
    ],
    "correct": "b",
    "explanation": "append adds a new item at the end.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-tuple-change",
    "chapterId": "pyb-collections",
    "kind": "true_false",
    "prompt": "You can change an item inside a tuple after creating it.",
    "options": [],
    "correct": "false",
    "explanation": "Tuples are immutable, so their items cannot be reassigned.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-dict-unique-keys",
    "chapterId": "pyb-collections",
    "kind": "true_false",
    "prompt": "A dictionary cannot contain the same key twice.",
    "options": [],
    "correct": "true",
    "explanation": "Each key is unique; assigning to an existing key replaces its value.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-out-comp",
    "chapterId": "pyb-collections",
    "kind": "code_output",
    "prompt": "What does this code print?",
    "options": [
     "[2, 4, 6]",
     "[1, 2, 3]",
     "[4, 6]",
     "[2, 4]"
    ],
    "correct": "c",
    "explanation": "Only numbers greater than 1 are kept (2 and 3), and each one is doubled, giving 4 and 6.",
    "difficulty": "beginner",
    "code": "nums = [1, 2, 3]\nprint([n * 2 for n in nums if n > 1])"
   },
   {
    "id": "pyb-q-out-dict",
    "chapterId": "pyb-collections",
    "kind": "code_output",
    "prompt": "What does this code print?",
    "options": [
     "5",
     "3",
     "2",
     "8"
    ],
    "correct": "a",
    "explanation": "The loop adds the dictionary values 3 and 2, giving 5.",
    "difficulty": "beginner",
    "code": "stock = {\"pens\": 3, \"pads\": 2}\ntotal = 0\nfor key in stock:\n    total += stock[key]\nprint(total)"
   },
   {
    "id": "pyb-q-return-vs-print",
    "chapterId": "pyb-functions-modules",
    "kind": "multiple_choice",
    "prompt": "What is the main difference between return and print in a function?",
    "options": [
     "There is no difference",
     "return hands a value back to the caller, print only displays it",
     "print stops the function, return does not",
     "return can only send back text"
    ],
    "correct": "b",
    "explanation": "A returned value can be stored and reused; printing just shows text on screen.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-default-arg",
    "chapterId": "pyb-functions-modules",
    "kind": "multiple_choice",
    "prompt": "What is a default argument?",
    "options": [
     "A value used when the caller does not provide one",
     "An argument that must always be a number",
     "The first argument of every function",
     "A mistake Python corrects automatically"
    ],
    "correct": "a",
    "explanation": "def f(x, rate=0.2) means rate is 0.2 unless the caller passes something else.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-split-purpose",
    "chapterId": "pyb-functions-modules",
    "kind": "multiple_choice",
    "prompt": "What does \"a,b,c\".split(\",\") return?",
    "options": [
     "\"abc\"",
     "(\"a\", \"b\", \"c\")",
     "[\"a\", \"b\", \"c\"]",
     "\"a b c\""
    ],
    "correct": "c",
    "explanation": "split cuts the text at each comma and returns a list of the pieces.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-which-module",
    "chapterId": "pyb-functions-modules",
    "kind": "multiple_choice",
    "prompt": "Which standard library module would you use to pick a random item from a list?",
    "options": [
     "datetime",
     "math",
     "random",
     "string"
    ],
    "correct": "c",
    "explanation": "random.choice(items) picks one item at random.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-local-scope",
    "chapterId": "pyb-functions-modules",
    "kind": "true_false",
    "prompt": "A variable created inside a function can be used freely outside that function.",
    "options": [],
    "correct": "false",
    "explanation": "Local variables exist only while the function runs; outside you would get a NameError.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-no-return",
    "chapterId": "pyb-functions-modules",
    "kind": "true_false",
    "prompt": "A function with no return statement gives back None.",
    "options": [],
    "correct": "true",
    "explanation": "If no value is returned explicitly, Python returns None.",
    "difficulty": "beginner"
   },
   {
    "id": "pyb-q-out-func",
    "chapterId": "pyb-functions-modules",
    "kind": "code_output",
    "prompt": "What does this code print?",
    "options": [
     "20",
     "25",
     "15",
     "None"
    ],
    "correct": "b",
    "explanation": "The default of 5 is added to 20, giving 25.",
    "difficulty": "beginner",
    "code": "def add_fee(price, fee=5):\n    return price + fee\n\nprint(add_fee(20))"
   },
   {
    "id": "pyb-q-out-split",
    "chapterId": "pyb-functions-modules",
    "kind": "code_output",
    "prompt": "What does this code print?",
    "options": [
     "3",
     "Rent",
     "1200 3",
     "1200.0"
    ],
    "correct": "d",
    "explanation": "The text \"1200\" is converted to a float 1200.0 after splitting.",
    "difficulty": "beginner",
    "code": "line = \" Rent , 1200 \"\nname, amount = [p.strip() for p in line.split(\",\")]\nprint(float(amount))"
   }
  ]
 },
 {
  "course": {
   "id": "python-intermediate",
   "techId": "python",
   "title": "Python Intermediate: Data, Files and APIs",
   "description": "Level up your Python: write flexible functions, handle errors, work with CSV, JSON and dates, model things with classes, call APIs, use regex and test your code, ending with a real expense-report pipeline.",
   "category": "fundamentals",
   "difficulty": "intermediate",
   "objectives": [
    "Write flexible, Pythonic functions with *args, **kwargs, closures and comprehensions",
    "Handle errors with try/except and your own exception types",
    "Read, write and transform CSV, JSON and date data",
    "Model real-world things with classes, inheritance, composition and dataclasses",
    "Call REST APIs, extract data with regular expressions and test with assert",
    "Combine these skills into a complete data-processing pipeline"
   ],
   "minutes": 300,
   "order": 11,
   "status": "draft"
  },
  "chapters": [
   {
    "id": "pyi-functions-in-depth",
    "title": "Functions in Depth and Pythonic Code",
    "description": "Write flexible functions, understand scope and closures, and replace clumsy loops with comprehensions, sorted, map, filter, enumerate and zip.",
    "objectives": [
     "Accept a variable number of arguments with *args and **kwargs",
     "Explain scope and build a closure",
     "Sort and transform data with lambda, sorted, map and filter",
     "Write comprehensions and use zip and enumerate"
    ],
    "order": 1,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "pyi-errors-and-data",
    "title": "Errors and Working with Data",
    "description": "Handle failures gracefully, read and write text, CSV and JSON data, parse an API-style response and work with dates and times.",
    "objectives": [
     "Use try, except, else, finally and raise correctly",
     "Define custom exceptions for your own rules",
     "Read and write text and CSV data with file-like objects",
     "Parse JSON from an API and work with datetime values"
    ],
    "order": 2,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "pyi-object-oriented-python",
    "title": "Object-Oriented Python",
    "description": "Model real things such as bank accounts and inventories with classes, inheritance, composition and dataclasses.",
    "objectives": [
     "Define classes with __init__, methods and attributes",
     "Control how objects print with __str__ and __repr__",
     "Reuse code with inheritance and composition",
     "Use dataclasses to model simple records"
    ],
    "order": 3,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "pyi-real-world-toolkit",
    "title": "The Real-World Toolkit",
    "description": "Organise code into modules, talk to REST APIs, extract data with regular expressions, test your work and combine everything in a capstone pipeline.",
    "objectives": [
     "Organise code with modules, packages and virtual environments",
     "Explain how REST APIs and the requests library work, including retries",
     "Extract data from text with regular expressions",
     "Write assert-based tests and combine skills in a pipeline"
    ],
    "order": 4,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   }
  ],
  "lessons": [
   {
    "id": "pyi-args-kwargs",
    "chapterId": "pyi-functions-in-depth",
    "title": "Flexible Functions: *args and **kwargs",
    "order": 1,
    "summary": "Let one function accept any number of positional or keyword arguments, and unpack collections when you call it.",
    "body": "## Why functions need to be flexible\n\nImagine you are writing a helper for an online shop that adds up the prices in a basket. Sometimes a basket has two items, sometimes forty. Writing `def total(a, b)` is too rigid, and asking callers to build a list first is clumsy. Python lets a function collect any number of extra arguments.\n\n## *args collects extra positional arguments\n\nA parameter written as `*args` gathers every extra positional argument into a **tuple**. The name `args` is only a convention; the star is what matters.\n\n```python\ndef basket_total(*prices):\n    return round(sum(prices), 2)\n\nprint(basket_total(4.99, 12.50))\nprint(basket_total(1.25, 3.10, 8.00, 0.99))\nprint(basket_total())\n```\n\n```text\n17.49\n13.34\n0\n```\n\nInside the function, `prices` is just a tuple, so `sum`, `len`, loops and indexing all work. Calling with no arguments gives an empty tuple.\n\n## **kwargs collects extra keyword arguments\n\nA parameter written as `**kwargs` gathers extra keyword arguments into a **dict**. That is perfect for optional settings or for forwarding data you do not want to list one by one.\n\n```python\ndef describe_product(name, **details):\n    parts = [f\"{key}={value}\" for key, value in sorted(details.items())]\n    return f\"{name} ({', '.join(parts)})\"\n\nprint(describe_product(\"Mug\", color=\"blue\", size=\"M\", stock=14))\n```\n\n```text\nMug (color=blue, size=M, stock=14)\n```\n\n> Tip: Sort `details.items()` when you display keyword arguments if you need stable output. Modern Python keeps the order the caller used, but sorting makes tests and reports predictable.\n\n## Mixing everything: the parameter order\n\nWhen a signature uses several kinds of parameter, they must appear in this order: normal parameters, defaults, `*args`, keyword-only parameters, then `**kwargs`.\n\n```python\ndef log_event(level, message, *tags, timestamp=\"now\", **extra):\n    print(level, message, tags, timestamp, extra)\n\nlog_event(\"INFO\", \"login\", \"auth\", \"web\", user=\"ana\", ip=\"10.0.0.5\")\n```\n\n```text\nINFO login ('auth', 'web') now {'user': 'ana', 'ip': '10.0.0.5'}\n```\n\nAny parameter placed after `*tags` can only be given by name. That is called a **keyword-only** parameter, and it is a good way to force callers to write readable calls such as `timestamp=\"09:30\"` instead of passing a mystery value by position.\n\n## Unpacking when you call\n\nThe stars also work in the other direction. Put `*` before a list or tuple to spread it into positional arguments, and `**` before a dict to spread it into keyword arguments.\n\n```python\ndef shipping_cost(weight_kg, distance_km, express=False):\n    cost = 2 + weight_kg * 0.5 + distance_km * 0.01\n    return round(cost * (1.5 if express else 1), 2)\n\nparcel = (3, 120)\noptions = {\"express\": True}\nprint(shipping_cost(*parcel, **options))\n```\n\n```text\n7.05\n```\n\nThis is very handy with data that arrives as a dict, for example a row parsed from JSON, where the keys already match the parameter names.\n\n## Forwarding arguments to another function\n\nA common real-world pattern is a thin wrapper that adds behaviour and passes everything else along:\n\n```python\ndef timed_call(func, *args, **kwargs):\n    print(\"calling\", func.__name__)\n    result = func(*args, **kwargs)\n    print(\"finished\")\n    return result\n\nprint(timed_call(shipping_cost, 2, 50, express=True))\n```\n\n```text\ncalling shipping_cost\nfinished\n5.25\n```\n\nThe wrapper does not need to know what `func` expects. It simply forwards whatever it received. Decorators, retry helpers and logging wrappers all rely on this idea, and you will build one in the chapter on the real-world toolkit.\n\n> Mistake: Using a mutable default such as `def add(item, bucket=[])`. The list is created once, when the function is defined, and is shared by every call. Use `bucket=None` and create a fresh list inside the function.\n\n```python\ndef add_item(item, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(item)\n    return bucket\n\nprint(add_item(\"pen\"))\nprint(add_item(\"ink\"))\n```\n\n```text\n['pen']\n['ink']\n```\n\n## Quick recap\n\n- `*args` gives you a tuple of extra positional arguments.\n- `**kwargs` gives you a dict of extra keyword arguments.\n- Parameters after `*args` are keyword-only.\n- `*` and `**` at the call site unpack sequences and dicts.\n- Never use a mutable object as a default value.\n"
   },
   {
    "id": "pyi-scope-closures-lambda",
    "chapterId": "pyi-functions-in-depth",
    "title": "Scope, Closures and Lambda",
    "order": 2,
    "summary": "Understand where names live, build functions that remember values, and sort real data with lambda keys.",
    "body": "## Where do names live?\n\nWhen Python meets a name, it looks in four places in order, often remembered as **LEGB**: Local (inside the current function), Enclosing (any function wrapped around it), Global (the module), and Built-in (`len`, `print`, and friends). The first match wins.\n\n```python\ntax_rate = 0.2          # global\n\ndef price_with_tax(net):\n    tax = net * tax_rate    # reads the global\n    return round(net + tax, 2)\n\nprint(price_with_tax(50))\n```\n\n```text\n60.0\n```\n\nReading a global is fine. Assigning to a name inside a function, however, creates a new **local** variable instead of changing the global.\n\n```python\ncounter = 0\n\ndef bump():\n    counter = counter + 1   # UnboundLocalError when called\n\n# bump()\n```\n\n> Mistake: Assigning to a name inside a function makes it local for the whole function. Reading it before the assignment then fails. Return a new value instead of mutating globals; if you really must, declare `global counter` first.\n\n## Closures: functions that remember\n\nA function defined inside another function can use the outer function's variables, even after the outer function has returned. That combination of function plus remembered variables is a **closure**.\n\n```python\ndef make_discounter(percent):\n    def apply(price):\n        return round(price * (1 - percent / 100), 2)\n    return apply\n\nblack_friday = make_discounter(30)\nmember = make_discounter(10)\nprint(black_friday(80))\nprint(member(80))\n```\n\n```text\n56.0\n72.0\n```\n\nEach call to `make_discounter` creates a separate `apply` that remembers its own `percent`. Closures are a neat way to configure behaviour once and reuse it, without building a full class.\n\nTo change a remembered variable rather than just read it, use `nonlocal`:\n\n```python\ndef make_counter():\n    count = 0\n    def tick():\n        nonlocal count\n        count += 1\n        return count\n    return tick\n\nnext_id = make_counter()\nprint(next_id(), next_id(), next_id())\n```\n\n```text\n1 2 3\n```\n\n## Lambda: tiny anonymous functions\n\nA `lambda` is a function written as a single expression, with no name and no `return` keyword.\n\n```python\ndouble = lambda x: x * 2\nprint(double(21))\n```\n\n```text\n42\n```\n\nAssigning a lambda to a name, as above, is not good style; a normal `def` is clearer. Lambdas shine when you need a small function right where you pass it, most often as a **key**.\n\n## Sorting real data with key\n\n`sorted()` returns a new sorted list and leaves the original alone. The `key` argument is a function that turns each item into the value to compare.\n\n```python\norders = [\n    {\"id\": 101, \"customer\": \"Mia\", \"total\": 59.90},\n    {\"id\": 102, \"customer\": \"Omar\", \"total\": 120.00},\n    {\"id\": 103, \"customer\": \"Lena\", \"total\": 18.25},\n]\n\nby_total = sorted(orders, key=lambda o: o[\"total\"], reverse=True)\nprint([o[\"id\"] for o in by_total])\n\nby_name = sorted(orders, key=lambda o: o[\"customer\"].lower())\nprint([o[\"customer\"] for o in by_name])\n```\n\n```text\n[102, 101, 103]\n['Lena', 'Mia', 'Omar']\n```\n\nTo sort by several fields, return a tuple from the key. Python compares tuples element by element:\n\n```python\npeople = [(\"Ana\", 31), (\"Ben\", 25), (\"Cy\", 31), (\"Di\", 25)]\nprint(sorted(people, key=lambda p: (-p[1], p[0])))\n```\n\n```text\n[('Ana', 31), ('Cy', 31), ('Ben', 25), ('Di', 25)]\n```\n\nThe minus sign sorts ages from high to low, and the name breaks ties alphabetically.\n\n> Tip: `list.sort()` sorts in place and returns `None`, while `sorted()` returns a new list. If you write `ordered = items.sort()` you will get `None`, a very common slip.\n\nThe same `key` idea works with `min` and `max`:\n\n```python\ncheapest = min(orders, key=lambda o: o[\"total\"])\nprint(cheapest[\"customer\"])\n```\n\n```text\nLena\n```\n\n## Choosing between lambda and def\n\nUse a lambda when the logic fits in one short expression and is used once. If you find yourself nesting conditions, or you want a docstring, or you will reuse it, write a named function. Readability beats cleverness.\n\n## Quick recap\n\n- LEGB: Python searches Local, Enclosing, Global, Built-in.\n- Assignment inside a function creates a local name.\n- A closure keeps the variables of its enclosing function alive.\n- `nonlocal` lets an inner function rebind an outer variable.\n- `sorted(..., key=...)`, `min` and `max` accept a key function, and tuples let you sort on several fields.\n"
   },
   {
    "id": "pyi-comprehensions-iteration",
    "chapterId": "pyi-functions-in-depth",
    "title": "Comprehensions, map, filter, zip and enumerate",
    "order": 3,
    "summary": "Transform and combine data concisely with comprehensions and Python's iteration helpers.",
    "body": "## List comprehensions\n\nA comprehension builds a new list from an existing iterable in one readable line. The pattern is `[expression for item in iterable if condition]`.\n\nSuppose a CSV import gave you prices as strings, and you want numbers for the ones that are not empty:\n\n```python\nraw = [\"19.99\", \"5.50\", \"\", \"102.00\", \"\"]\nprices = [float(p) for p in raw if p]\nprint(prices)\n```\n\n```text\n[19.99, 5.5, 102.0]\n```\n\nThe equivalent loop needs four lines and an `append`. Comprehensions are not just shorter; they say \"this is a transformation\" at a glance.\n\n## Dict and set comprehensions\n\nSwap the brackets and you get other collections. A **dict comprehension** uses `key: value`, and a **set comprehension** drops duplicates.\n\n```python\nsales = [(\"north\", 120), (\"south\", 80), (\"north\", 45), (\"east\", 60)]\n\nregions = {region for region, _ in sales}\nprint(sorted(regions))\n\ntotals = {}\nfor region, amount in sales:\n    totals[region] = totals.get(region, 0) + amount\nprint(totals)\n\ndoubled = {name: amount * 2 for name, amount in totals.items()}\nprint(doubled)\n```\n\n```text\n['east', 'north', 'south']\n{'north': 165, 'south': 80, 'east': 60}\n{'north': 330, 'south': 160, 'east': 120}\n```\n\nNotice that totals still needed a loop. Grouping and summing involves state, so a plain loop is clearer. Use comprehensions for straightforward mapping and filtering.\n\n> Tip: If a comprehension needs more than one `if`, nested loops and a long expression, split it up. A good rule is that you should be able to read it aloud in one breath.\n\nYou can also choose between two values with a conditional expression placed before `for`:\n\n```python\ntemps = [18, 25, 31, 12]\nlabels = [\"hot\" if t >= 25 else \"mild\" for t in temps]\nprint(labels)\n```\n\n```text\n['mild', 'hot', 'hot', 'mild']\n```\n\n## map and filter\n\n`map(func, items)` applies a function to every item, and `filter(func, items)` keeps the items for which the function returns true. Both return lazy iterators, so wrap them in `list()` to see the result.\n\n```python\nnames = [\"  ana \", \"BEN\", \" cy\"]\nclean = list(map(str.strip, names))\nprint(clean)\n\nlengths = list(filter(lambda n: len(n) > 2, clean))\nprint(lengths)\n```\n\n```text\n['ana', 'BEN', 'cy']\n['ana', 'BEN']\n```\n\nWhen you already have a named function, `map` reads nicely. When you would need a lambda, a comprehension is usually clearer: `[n for n in clean if len(n) > 2]`.\n\n## enumerate: numbers without a counter\n\nInstead of managing an index variable, let `enumerate` hand you the position along with each item. Pass `start=1` for human-friendly numbering.\n\n```python\nerrors = [\"disk full\", \"timeout\", \"bad request\"]\nfor number, message in enumerate(errors, start=1):\n    print(f\"{number}. {message}\")\n```\n\n```text\n1. disk full\n2. timeout\n3. bad request\n```\n\n## zip: walking sequences side by side\n\n`zip` pairs up items from several iterables and stops at the shortest one. It is ideal for combining a header row with a data row, which you will use constantly with CSV and JSON.\n\n```python\nheader = [\"sku\", \"name\", \"qty\"]\nrow = [\"A12\", \"Notebook\", \"40\"]\nrecord = dict(zip(header, row))\nprint(record)\n\ndays = [\"Mon\", \"Tue\", \"Wed\"]\nvisits = [120, 98, 143]\nfor day, count in zip(days, visits):\n    print(day, count)\n```\n\n```text\n{'sku': 'A12', 'name': 'Notebook', 'qty': '40'}\nMon 120\nTue 98\nWed 143\n```\n\nGoing the other way, `zip(*pairs)` unzips a list of pairs back into separate sequences:\n\n```python\npairs = [(\"a\", 1), (\"b\", 2), (\"c\", 3)]\nletters, numbers = zip(*pairs)\nprint(letters, numbers)\n```\n\n```text\n('a', 'b', 'c') (1, 2, 3)\n```\n\n## Putting it together: a tiny report\n\n```python\nproducts = [\"pen\", \"ink\", \"pad\"]\nprices = [1.5, 8.0, 3.25]\nstock = [100, 0, 12]\n\nin_stock = {n: p for n, p, s in zip(products, prices, stock) if s > 0}\nprint(in_stock)\n```\n\n```text\n{'pen': 1.5, 'pad': 3.25}\n```\n\n> Mistake: Iterating over a `map` or `filter` result twice. These are one-shot iterators; the second loop sees nothing. Convert to a list if you need the data again.\n\n## Quick recap\n\n- Comprehensions: `[x for x in items if cond]`, plus dict and set versions.\n- Use loops when you need running state such as grouping or totals.\n- `map` and `filter` return lazy iterators.\n- `enumerate(items, start=1)` gives numbered items.\n- `zip` pairs sequences and `dict(zip(keys, values))` builds records.\n"
   },
   {
    "id": "pyi-exceptions",
    "chapterId": "pyi-errors-and-data",
    "title": "Exceptions: try, except, else, finally and raise",
    "order": 1,
    "summary": "Catch the errors you can handle, raise the ones you cannot, and define your own exception types.",
    "body": "## Errors are normal\n\nReal programs deal with messy input: a user types \"abc\" where a number is expected, a payment API times out, a file is missing. An **exception** is Python's way of saying \"something went wrong here\". If nothing handles it, the program stops with a traceback. With `try` and `except` you decide what happens instead.\n\n```python\ndef parse_quantity(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nprint(parse_quantity(\"12\"))\nprint(parse_quantity(\"twelve\"))\n```\n\n```text\n12\n0\n```\n\n## Catch specific exceptions\n\nName the exception you expect. You can handle several kinds differently, and you can capture the exception object with `as` to look at its message.\n\n```python\ndef average_speed(distance_km, minutes):\n    try:\n        return round(distance_km / (minutes / 60), 1)\n    except ZeroDivisionError:\n        return None\n    except TypeError as err:\n        print(\"bad input:\", err)\n        return None\n\nprint(average_speed(30, 45))\nprint(average_speed(30, 0))\nprint(average_speed(\"30\", 45))\n```\n\n```text\n40.0\nNone\nbad input: unsupported operand type(s) for /: 'str' and 'float'\nNone\n```\n\n> Mistake: Writing a bare `except:` or `except Exception: pass`. It hides real bugs, such as a typo causing a `NameError`, and makes problems nearly impossible to find. Catch the narrowest exception that makes sense.\n\n## else and finally\n\nThe full form has two more clauses. `else` runs only if the `try` block raised nothing, which keeps the risky code small. `finally` always runs, whether or not an error happened, which makes it the right place for cleanup such as closing a connection.\n\n```python\ndef read_price(text):\n    try:\n        value = float(text)\n    except ValueError:\n        print(\"not a number:\", text)\n        return None\n    else:\n        print(\"parsed\", value)\n        return value\n    finally:\n        print(\"done with\", repr(text))\n\nread_price(\"9.99\")\nread_price(\"n/a\")\n```\n\n```text\nparsed 9.99\ndone with '9.99'\nnot a number: n/a\ndone with 'n/a'\n```\n\nNotice that `finally` runs even though the function returned from inside `except` or `else`.\n\n## Raising your own exceptions\n\nUse `raise` when your code detects something invalid. Pick a built-in type that fits, and write a message that helps whoever reads the traceback.\n\n```python\ndef withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError(\"amount must be positive\")\n    if amount > balance:\n        raise ValueError(f\"insufficient funds: balance {balance}, requested {amount}\")\n    return balance - amount\n\ntry:\n    withdraw(50, 80)\nexcept ValueError as err:\n    print(\"Refused:\", err)\n```\n\n```text\nRefused: insufficient funds: balance 50, requested 80\n```\n\n## Custom exception classes\n\nFor rules specific to your application, define a subclass of `Exception`. Callers can then catch exactly your error and nothing else.\n\n```python\nclass InsufficientFunds(Exception):\n    def __init__(self, balance, requested):\n        super().__init__(f\"balance {balance} is below requested {requested}\")\n        self.balance = balance\n        self.requested = requested\n\ndef charge(balance, amount):\n    if amount > balance:\n        raise InsufficientFunds(balance, amount)\n    return balance - amount\n\ntry:\n    charge(20, 35)\nexcept InsufficientFunds as err:\n    print(\"Short by\", err.requested - err.balance)\n```\n\n```text\nShort by 15\n```\n\nBecause the exception carries data (`balance` and `requested`), the handler can react intelligently, for example by offering a top-up of the exact missing amount.\n\n## Re-raising and exception chains\n\nSometimes you want to log something and let the error continue upward. A bare `raise` inside `except` re-raises the same exception. To convert a low-level error into a meaningful one, use `raise ... from`:\n\n```python\ndef load_port(config):\n    try:\n        return int(config[\"port\"])\n    except KeyError as err:\n        raise RuntimeError(\"config is missing 'port'\") from err\n\ntry:\n    load_port({})\nexcept RuntimeError as err:\n    print(err, \"| caused by\", repr(err.__cause__))\n```\n\n```text\nconfig is missing 'port' | caused by KeyError('port')\n```\n\n> Tip: Follow the \"ask forgiveness\" style where it is natural in Python. Instead of checking every possible bad state first, try the operation and handle the specific failure. It is shorter and avoids race conditions, such as a file disappearing between your check and your use.\n\n## Quick recap\n\n- `try` wraps risky code; `except SomeError` handles only that kind.\n- `else` runs when nothing failed; `finally` always runs.\n- `raise` signals a problem; `raise X from Y` keeps the cause.\n- Subclass `Exception` for domain-specific errors and attach useful data.\n- Never silence everything with a bare `except`.\n"
   },
   {
    "id": "pyi-text-csv-files",
    "chapterId": "pyi-errors-and-data",
    "title": "Reading and Writing Text and CSV Data",
    "order": 2,
    "summary": "Work with file-like objects, loop over lines, and use the csv module to read and write tabular data.",
    "body": "## Files in real life\n\nOn disk you open a file with `open()`. The recommended form uses `with`, which closes the file for you even if an error occurs. This is how you would read a log file:\n\n```python\nwith open(\"server.log\", encoding=\"utf-8\") as f:\n    for line in f:\n        print(line.rstrip())\n```\n\nWriting uses mode `\"w\"` (replace the content) or `\"a\"` (append):\n\n```python\nwith open(\"report.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Daily report\\n\")\n    f.write(\"Orders: 42\\n\")\n```\n\nThe examples in this course cannot touch your disk, so we use `io.StringIO`. It behaves like an open text file but lives in memory. Everything you learn works the same way with a real file object.\n\n```python\nimport io\n\nfake_log = io.StringIO(\"INFO start\\nWARNING disk 91%\\nERROR crash\\nINFO stop\\n\")\nfor line in fake_log:\n    print(line.rstrip())\n```\n\n```text\nINFO start\nWARNING disk 91%\nERROR crash\nINFO stop\n```\n\n> Tip: Always pass `encoding=\"utf-8\"` to `open()` for text files. Without it Python uses a platform default, and a file that works on your laptop may break on a server.\n\n## Common reading methods\n\n- `f.read()` returns the entire content as one string.\n- `f.readline()` returns one line.\n- `f.readlines()` returns a list of lines.\n- Looping over `f` yields lines lazily, which is best for large files.\n\nHere is a small log analysis that counts levels:\n\n```python\nimport io\n\nlog = io.StringIO(\"INFO a\\nERROR b\\nINFO c\\nERROR d\\nWARNING e\\n\")\ncounts = {}\nfor line in log:\n    level = line.split()[0]\n    counts[level] = counts.get(level, 0) + 1\nprint(counts)\n```\n\n```text\n{'INFO': 2, 'ERROR': 2, 'WARNING': 1}\n```\n\n## Writing to a file-like object\n\n`StringIO` accepts writes, and `getvalue()` returns everything written so far. A real file would have the same `write` method.\n\n```python\nimport io\n\nout = io.StringIO()\nfor number in range(1, 4):\n    out.write(f\"line {number}\\n\")\nprint(out.getvalue())\n```\n\n```text\nline 1\nline 2\nline 3\n\n```\n\nThe blank line at the end is the final newline from the last write plus the one `print` adds.\n\n## The csv module\n\nYou might be tempted to parse CSV with `line.split(\",\")`. That breaks as soon as a value contains a comma inside quotes, such as `\"Smith, Jane\"`. The `csv` module handles quoting properly.\n\n`csv.DictReader` uses the first row as column names and gives you one dict per row:\n\n```python\nimport csv\nimport io\n\ndata = io.StringIO(\n    \"date,product,qty,price\\n\"\n    \"2025-03-01,Notebook,10,2.50\\n\"\n    \"2025-03-01,Pen,25,0.80\\n\"\n    \"2025-03-02,Notebook,4,2.50\\n\"\n)\n\nrevenue = {}\nfor row in csv.DictReader(data):\n    amount = int(row[\"qty\"]) * float(row[\"price\"])\n    revenue[row[\"product\"]] = revenue.get(row[\"product\"], 0) + amount\n\nprint(revenue)\n```\n\n```text\n{'Notebook': 35.0, 'Pen': 20.0}\n```\n\nEverything from a CSV arrives as a string, so convert numbers yourself with `int()` and `float()`. This is also where bad data bites: a blank or misspelled cell raises `ValueError`, which is exactly where the exception handling from the previous lesson earns its keep.\n\n## Writing CSV\n\n`csv.writer` writes rows from lists, and `csv.DictWriter` writes rows from dicts. When you use a real file, open it with `newline=\"\"` so the module controls line endings.\n\n```python\nimport csv\nimport io\n\nout = io.StringIO()\nwriter = csv.DictWriter(out, fieldnames=[\"product\", \"total\"])\nwriter.writeheader()\nwriter.writerow({\"product\": \"Notebook\", \"total\": 35.0})\nwriter.writerow({\"product\": \"Pen, blue\", \"total\": 20.0})\nprint(out.getvalue())\n```\n\n```text\nproduct,total\nNotebook,35.0\n\"Pen, blue\",20.0\n\n```\n\nSee how the module automatically added quotes around the value that contains a comma.\n\n> Mistake: Forgetting that CSV values are strings. `\"10\" + \"5\"` gives `\"105\"`, not 15, and comparing `\"9\" > \"10\"` is true because strings compare character by character. Convert before you calculate.\n\n## Quick recap\n\n- Use `with open(path, encoding=\"utf-8\")` so the file always closes.\n- Loop over a file object to read it line by line.\n- `io.StringIO` is an in-memory stand-in for a text file.\n- Prefer `csv.DictReader` and `csv.DictWriter` over manual splitting.\n- Convert CSV text to numbers explicitly.\n"
   },
   {
    "id": "pyi-json-datetime",
    "chapterId": "pyi-errors-and-data",
    "title": "JSON, API Responses and datetime",
    "order": 3,
    "summary": "Parse JSON from a weather or payments API, navigate nested data safely, and work with dates and times.",
    "body": "## JSON in a nutshell\n\nAlmost every web API sends data as **JSON**, a text format built from objects, arrays, strings, numbers, booleans and null. Python maps these to `dict`, `list`, `str`, `int`/`float`, `True`/`False` and `None`.\n\n- `json.loads(text)` turns a JSON string into Python objects.\n- `json.dumps(obj)` turns Python objects into a JSON string.\n- `json.load(f)` and `json.dump(obj, f)` do the same with file objects.\n\n```python\nimport json\n\ntext = '{\"city\": \"Lisbon\", \"temp_c\": 21.5, \"rain\": false, \"tags\": [\"coast\", \"sunny\"]}'\ndata = json.loads(text)\nprint(data[\"city\"], data[\"temp_c\"], data[\"rain\"], data[\"tags\"][0])\n```\n\n```text\nLisbon 21.5 False coast\n```\n\n## Parsing an API-style response\n\nA weather service might answer like the sample below. Real responses are nested, so you walk down through keys and list indexes.\n\n```python\nimport json\n\nresponse = \"\"\"\n{\n  \"status\": \"ok\",\n  \"location\": {\"name\": \"Porto\", \"country\": \"PT\"},\n  \"forecast\": [\n    {\"date\": \"2025-06-01\", \"high\": 24, \"low\": 15, \"rain_mm\": 0.0},\n    {\"date\": \"2025-06-02\", \"high\": 19, \"low\": 13, \"rain_mm\": 6.4},\n    {\"date\": \"2025-06-03\", \"high\": 22, \"low\": 14, \"rain_mm\": 1.1}\n  ]\n}\n\"\"\"\ndata = json.loads(response)\ndays = data[\"forecast\"]\nwettest = max(days, key=lambda d: d[\"rain_mm\"])\nprint(data[\"location\"][\"name\"], \"wettest day:\", wettest[\"date\"])\nprint(\"average high:\", round(sum(d[\"high\"] for d in days) / len(days), 1))\n```\n\n```text\nPorto wettest day: 2025-06-02\naverage high: 21.7\n```\n\n## Missing keys: be defensive\n\nAPIs sometimes leave fields out or send `null`. Indexing with `data[\"x\"]` raises `KeyError`; `.get()` lets you provide a default.\n\n```python\npayment = {\"id\": \"pay_81\", \"amount\": 4999, \"currency\": \"EUR\", \"card\": None}\n\namount = payment.get(\"amount\", 0) / 100\nnote = payment.get(\"note\", \"no note\")\nbrand = (payment.get(\"card\") or {}).get(\"brand\", \"unknown\")\nprint(amount, note, brand)\n```\n\n```text\n49.99 no note unknown\n```\n\nThe `(x or {})` trick matters because the key exists but holds `None`, so `.get(\"card\", {})` would still return `None`. Also note that payment amounts are often sent in the smallest currency unit (cents) to avoid floating-point trouble.\n\n## Writing JSON\n\n```python\nimport json\n\nreport = {\"orders\": 42, \"revenue\": 1234.5, \"late\": [\"A-17\", \"B-02\"]}\nprint(json.dumps(report, indent=2, sort_keys=True))\n```\n\n```text\n{\n  \"late\": [\n    \"A-17\",\n    \"B-02\"\n  ],\n  \"orders\": 42,\n  \"revenue\": 1234.5\n}\n```\n\n> Mistake: Passing a `datetime`, a `set` or a custom object to `json.dumps`. JSON has no such types, so you get a `TypeError`. Convert first, for example with `.isoformat()` for dates.\n\nInvalid JSON raises `json.JSONDecodeError`, a subclass of `ValueError`. Catch it when you parse text you do not control.\n\n## Dates and times with datetime\n\nThe `datetime` module has `date`, `time`, `datetime` and `timedelta`. Use `strptime` to parse text and `strftime` to format.\n\n```python\nfrom datetime import datetime, timedelta\n\nts = datetime.strptime(\"2025-06-02 14:30\", \"%Y-%m-%d %H:%M\")\nprint(ts.strftime(\"%d %b %Y, %H:%M\"))\nprint(ts.weekday(), ts.year, ts.month)\n\ndue = ts + timedelta(days=30)\nprint(due.date())\nprint((due - ts).days)\n```\n\n```text\n02 Jun 2025, 14:30\n0 2025 6\n2025-07-02\n30\n```\n\n`weekday()` returns 0 for Monday. Subtracting two datetimes gives a `timedelta`, and `.days` or `.total_seconds()` reads it out.\n\nISO 8601 strings, which most APIs use, have shortcuts:\n\n```python\nfrom datetime import datetime\n\ncreated = datetime.fromisoformat(\"2025-06-02T09:15:00\")\nprint(created.isoformat())\nprint(created.hour)\n```\n\n```text\n2025-06-02T09:15:00\n9\n```\n\n> Tip: Store and transmit times in ISO format (and in UTC when time zones are involved). Convert to a friendly format only when showing them to people.\n\n## Quick recap\n\n- `loads`/`dumps` work with strings; `load`/`dump` work with files.\n- Navigate nested JSON with keys and indexes, and use `.get()` for optional fields.\n- JSON cannot hold dates, sets or custom objects directly.\n- `strptime` parses, `strftime` formats, `timedelta` does date arithmetic.\n"
   },
   {
    "id": "pyi-classes-basics",
    "chapterId": "pyi-object-oriented-python",
    "title": "Classes, Attributes and Methods",
    "order": 1,
    "summary": "Bundle data and behaviour into a class, using a bank account as the running example.",
    "body": "## Why classes?\n\nA dictionary can describe a bank account: `{\"owner\": \"Ana\", \"balance\": 100}`. But the rules, such as \"you cannot withdraw more than you have\", end up scattered across functions that all have to remember the same keys. A **class** keeps the data and the behaviour that belongs with it in one place.\n\n```python\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(\"deposit must be positive\")\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError(\"insufficient funds\")\n        self.balance -= amount\n\nacct = BankAccount(\"Ana\", 100)\nacct.deposit(50)\nacct.withdraw(30)\nprint(acct.owner, acct.balance)\n```\n\n```text\nAna 120\n```\n\n## The pieces\n\n- A **class** is the blueprint; an **instance** (or object) is one thing built from it. `BankAccount(\"Ana\", 100)` creates an instance.\n- `__init__` runs automatically when you create an instance. It sets up the starting attributes.\n- `self` is the instance the method was called on. Python passes it in for you, so `acct.deposit(50)` is really `BankAccount.deposit(acct, 50)`.\n- **Attributes** such as `self.balance` hold the data of each instance. **Methods** such as `deposit` are functions defined inside the class.\n\nEach instance has its own attributes:\n\n```python\na = BankAccount(\"Ana\", 100)\nb = BankAccount(\"Ben\")\na.deposit(10)\nprint(a.balance, b.balance)\n```\n\n```text\n110 0\n```\n\n> Mistake: Forgetting `self.` when assigning in `__init__`. Writing `balance = balance` only sets a local variable that vanishes, and the instance never gets the attribute.\n\n## Making objects printable: __str__ and __repr__\n\nBy default, printing an object gives something unhelpful like `<__main__.BankAccount object at 0x7f...>`. Two special methods fix that.\n\n- `__str__` returns a friendly description, used by `print` and `str()`.\n- `__repr__` returns an unambiguous description for developers, ideally looking like the code that would create the object. It is used in the REPL, in lists, and in debugging.\n\n```python\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def __str__(self):\n        return f\"{self.owner}: ${self.balance:,.2f}\"\n\n    def __repr__(self):\n        return f\"BankAccount({self.owner!r}, {self.balance!r})\"\n\nacct = BankAccount(\"Ana\", 1250.5)\nprint(acct)\nprint(repr(acct))\nprint([acct])\n```\n\n```text\nAna: $1,250.50\nBankAccount('Ana', 1250.5)\n[BankAccount('Ana', 1250.5)]\n```\n\nNotice that the list shows the `repr` of its items. If you only write one of the two, write `__repr__`; Python falls back to it when `__str__` is missing.\n\n## Class attributes versus instance attributes\n\nAn attribute assigned in `__init__` through `self` belongs to one instance. An attribute assigned directly in the class body is a **class attribute**, shared by every instance. It suits constants and counters.\n\n```python\nclass BankAccount:\n    bank_name = \"DailyBank\"      # class attribute\n    accounts_opened = 0\n\n    def __init__(self, owner):\n        self.owner = owner       # instance attribute\n        BankAccount.accounts_opened += 1\n\nx = BankAccount(\"Ana\")\ny = BankAccount(\"Ben\")\nprint(BankAccount.accounts_opened, x.bank_name, y.bank_name)\n```\n\n```text\n2 DailyBank DailyBank\n```\n\n> Mistake: Putting a list or dict in the class body, like `history = []`, and appending to it through `self.history`. Every instance shares the same list. Create per-instance containers in `__init__` with `self.history = []`.\n\n## Keeping a history\n\nMethods can maintain extra state. Here every transaction is recorded, so a statement can be produced later.\n\n```python\nclass Account:\n    def __init__(self, owner):\n        self.owner = owner\n        self.balance = 0\n        self.history = []\n\n    def deposit(self, amount):\n        self.balance += amount\n        self.history.append((\"deposit\", amount))\n\n    def statement(self):\n        return [f\"{kind}: {amount}\" for kind, amount in self.history]\n\nacc = Account(\"Mia\")\nacc.deposit(40)\nacc.deposit(15)\nprint(acc.statement())\n```\n\n```text\n['deposit: 40', 'deposit: 15']\n```\n\n## Quick recap\n\n- A class is a blueprint; calling it creates an instance and runs `__init__`.\n- Instance attributes live on `self`; each object has its own copy.\n- Methods receive the instance as their first parameter, `self`.\n- `__str__` is for users, `__repr__` is for developers.\n- Class attributes are shared; never put mutable per-object data there.\n"
   },
   {
    "id": "pyi-inheritance-composition",
    "chapterId": "pyi-object-oriented-python",
    "title": "Inheritance and Composition",
    "order": 2,
    "summary": "Reuse and extend classes with inheritance, and build bigger objects out of smaller ones with composition.",
    "body": "## Inheritance: an \"is a\" relationship\n\nA savings account is a kind of bank account: it can deposit and withdraw, but it also earns interest. Rather than copy the code, we write a **subclass** that inherits everything and adds or changes what is different.\n\n```python\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError(\"insufficient funds\")\n        self.balance -= amount\n\n    def __str__(self):\n        return f\"{self.owner}: {self.balance:.2f}\"\n\nclass SavingsAccount(BankAccount):\n    def __init__(self, owner, balance=0, rate=0.02):\n        super().__init__(owner, balance)\n        self.rate = rate\n\n    def add_interest(self):\n        self.deposit(self.balance * self.rate)\n\ns = SavingsAccount(\"Ana\", 1000, rate=0.05)\ns.add_interest()\ns.withdraw(50)\nprint(s)\n```\n\n```text\nAna: 1000.00\n```\n\n`super().__init__(...)` runs the parent's setup so you do not repeat it. All of `deposit`, `withdraw` and `__str__` came from the parent for free.\n\n## Overriding methods\n\nA subclass can replace a method. Suppose a checking account allows an overdraft:\n\n```python\nclass CheckingAccount(BankAccount):\n    def __init__(self, owner, balance=0, overdraft=100):\n        super().__init__(owner, balance)\n        self.overdraft = overdraft\n\n    def withdraw(self, amount):\n        if amount > self.balance + self.overdraft:\n            raise ValueError(\"overdraft limit exceeded\")\n        self.balance -= amount\n\nc = CheckingAccount(\"Ben\", 20)\nc.withdraw(90)\nprint(c)\n```\n\n```text\nBen: -70.00\n```\n\nCode that works with a `BankAccount` can now work with any subclass, and each one behaves in its own way. That is **polymorphism**: the same call, different behaviour.\n\n```python\naccounts = [BankAccount(\"A\", 50), SavingsAccount(\"B\", 50), CheckingAccount(\"C\", 50)]\nfor acct in accounts:\n    acct.withdraw(60) if isinstance(acct, CheckingAccount) else acct.withdraw(10)\nprint([a.balance for a in accounts])\n```\n\n```text\n[40, 40, -10]\n```\n\nUse `isinstance(obj, Class)` to check types, and it is true for subclasses as well.\n\n> Tip: Ask \"is a\" and \"has a\". A savings account **is a** bank account, so inheritance fits. A customer **has** accounts, so that is composition, not inheritance.\n\n## Composition: an object that holds other objects\n\nComposition means one class stores instances of other classes as attributes and delegates work to them. It is often simpler and more flexible than a deep inheritance tree. Consider a small inventory system:\n\n```python\nclass Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\nclass Inventory:\n    def __init__(self):\n        self.stock = {}     # name -> [Product, quantity]\n\n    def add(self, product, qty):\n        if product.name in self.stock:\n            self.stock[product.name][1] += qty\n        else:\n            self.stock[product.name] = [product, qty]\n\n    def total_value(self):\n        return sum(p.price * q for p, q in self.stock.values())\n\ninv = Inventory()\ninv.add(Product(\"Pen\", 1.50), 100)\ninv.add(Product(\"Notebook\", 4.00), 20)\ninv.add(Product(\"Pen\", 1.50), 50)\nprint(inv.total_value())\n```\n\n```text\n305.0\n```\n\nThe `Inventory` is not a kind of `Product`; it has products. Each class stays small and focused on one job.\n\n## A bank that owns accounts\n\n```python\nclass Bank:\n    def __init__(self):\n        self.accounts = {}\n\n    def open(self, owner, deposit=0):\n        self.accounts[owner] = BankAccount(owner, deposit)\n        return self.accounts[owner]\n\n    def transfer(self, source, target, amount):\n        self.accounts[source].withdraw(amount)\n        self.accounts[target].deposit(amount)\n\nbank = Bank()\nbank.open(\"Ana\", 200)\nbank.open(\"Ben\", 50)\nbank.transfer(\"Ana\", \"Ben\", 75)\nprint(bank.accounts[\"Ana\"], \"|\", bank.accounts[\"Ben\"])\n```\n\n```text\nAna: 125.00 | Ben: 125.00\n```\n\nThe transfer method relies on the account objects to enforce their own rules: if `withdraw` raises, the deposit never happens.\n\n> Important: Prefer composition when unsure. Inheritance couples a child tightly to its parent, so changes in the parent can break every subclass. Use it when the \"is a\" relationship is real and the subclass truly substitutes for the parent.\n\n## Quick recap\n\n- A subclass inherits attributes and methods; `super()` reaches the parent.\n- Overriding replaces a method; polymorphism lets callers treat subclasses uniformly.\n- `isinstance` checks the type, including parent classes.\n- Composition: a class holds other objects as attributes (\"has a\").\n- Choose inheritance for \"is a\", composition for \"has a\".\n"
   },
   {
    "id": "pyi-dataclasses-special",
    "chapterId": "pyi-object-oriented-python",
    "title": "Dataclasses and Special Methods",
    "order": 3,
    "summary": "Write records with far less boilerplate using @dataclass, and make objects work with len, ==, sorting and properties.",
    "body": "## The boilerplate problem\n\nMany classes exist only to hold a few fields. Writing `__init__`, `__repr__` and `__eq__` by hand for each one is repetitive:\n\n```python\nclass Item:\n    def __init__(self, sku, name, price, qty=0):\n        self.sku = sku\n        self.name = name\n        self.price = price\n        self.qty = qty\n```\n\nAnd you still have no useful printing or comparison. The `dataclasses` module generates these methods for you from type-annotated fields.\n\n## @dataclass\n\n```python\nfrom dataclasses import dataclass\n\n@dataclass\nclass Item:\n    sku: str\n    name: str\n    price: float\n    qty: int = 0\n\na = Item(\"A12\", \"Notebook\", 2.5, 40)\nb = Item(\"A12\", \"Notebook\", 2.5, 40)\nprint(a)\nprint(a == b)\na.qty -= 5\nprint(a.qty)\n```\n\n```text\nItem(sku='A12', name='Notebook', price=2.5, qty=40)\nTrue\n35\n```\n\nYou get a readable `repr`, an `__init__` that takes the fields in order, and `==` that compares all fields. The annotations (`str`, `float`) document intent; Python does not enforce them at runtime.\n\n## Defaults and mutable fields\n\nFields with defaults must come after fields without. For a list or dict default, use `field(default_factory=...)` so each instance gets its own copy:\n\n```python\nfrom dataclasses import dataclass, field\n\n@dataclass\nclass Order:\n    order_id: int\n    customer: str\n    lines: list = field(default_factory=list)\n\n    def add_line(self, name, price):\n        self.lines.append((name, price))\n\n    def total(self):\n        return sum(price for _, price in self.lines)\n\no = Order(1001, \"Mia\")\no.add_line(\"Mug\", 8.5)\no.add_line(\"Tea\", 4.0)\nprint(o.total(), o)\n```\n\n```text\n12.5 Order(order_id=1001, customer='Mia', lines=[('Mug', 8.5), ('Tea', 4.0)])\n```\n\n> Mistake: Writing `lines: list = []` in a dataclass. Python refuses this with a `ValueError`, protecting you from the shared-mutable-default trap. Always use `default_factory`.\n\nOptions such as `@dataclass(frozen=True)` make instances immutable, and `@dataclass(order=True)` adds `<` and `>` comparisons based on the field order.\n\n```python\n@dataclass(frozen=True, order=True)\nclass Version:\n    major: int\n    minor: int\n\nprint(Version(1, 4) < Version(1, 10))\nprint(max([Version(2, 0), Version(1, 9)]))\n```\n\n```text\nTrue\nVersion(major=2, minor=0)\n```\n\n## Computed values with @property\n\nA **property** makes a method look like an attribute. It is perfect for values derived from other fields, so they never go out of date.\n\n```python\nfrom dataclasses import dataclass\n\n@dataclass\nclass Item:\n    name: str\n    price: float\n    qty: int = 0\n\n    @property\n    def value(self):\n        return round(self.price * self.qty, 2)\n\nitem = Item(\"Pen\", 1.2, 30)\nprint(item.value)\nitem.qty = 50\nprint(item.value)\n```\n\n```text\n36.0\n60.0\n```\n\nNotice there are no parentheses on `item.value`.\n\n## Special methods for container-like classes\n\nSpecial (\"dunder\") methods let your objects plug into Python's syntax. A few of the most useful:\n\n- `__len__` powers `len(obj)`.\n- `__iter__` lets you loop over the object.\n- `__contains__` powers the `in` operator.\n- `__eq__` defines `==`.\n\n```python\nclass Basket:\n    def __init__(self):\n        self.items = []\n\n    def add(self, name):\n        self.items.append(name)\n\n    def __len__(self):\n        return len(self.items)\n\n    def __iter__(self):\n        return iter(self.items)\n\n    def __contains__(self, name):\n        return name in self.items\n\nb = Basket()\nb.add(\"tea\")\nb.add(\"milk\")\nprint(len(b), \"tea\" in b, \"jam\" in b, sorted(b))\n```\n\n```text\n2 True False ['milk', 'tea']\n```\n\n> Tip: Do not add special methods just to look clever. Add them when they make calling code more natural, such as `len(inventory)` instead of `inventory.count_items()`.\n\n## Quick recap\n\n- `@dataclass` generates `__init__`, `__repr__` and `__eq__` from annotated fields.\n- Use `field(default_factory=list)` for mutable defaults.\n- `frozen=True` makes instances immutable; `order=True` enables sorting.\n- `@property` exposes computed values as attributes.\n- Dunder methods like `__len__`, `__iter__` and `__contains__` integrate with Python syntax.\n"
   },
   {
    "id": "pyi-modules-venv-requests",
    "chapterId": "pyi-real-world-toolkit",
    "title": "Modules, Virtual Environments and REST APIs",
    "order": 1,
    "summary": "Split code into modules, isolate dependencies with venv and pip, and call a REST API with requests, including retry on failure.",
    "body": "## Modules and packages\n\nA **module** is simply a `.py` file. Once a script grows past a couple of hundred lines, split it: one file for reading data, one for calculations, one for the entry point. A **package** is a folder of modules, usually with an `__init__.py` file.\n\n```text\nexpense_tool/\n    __init__.py\n    loader.py\n    reports.py\nmain.py\n```\n\nInside `main.py` you import what you need:\n\n```python\nfrom expense_tool.loader import load_expenses\nfrom expense_tool import reports\n```\n\nYou have been importing standard library modules already. Here are three variants of the import statement:\n\n```python\nimport math\nfrom math import sqrt\nfrom collections import Counter as Tally\n\nprint(math.floor(2.7), sqrt(49), Tally(\"banana\").most_common(1))\n```\n\n```text\n2 7.0 [('a', 3)]\n```\n\nA file you write can be both a module and a script. The guard below runs only when the file is executed directly, not when it is imported:\n\n```python\ndef main():\n    print(\"running the report\")\n\nif __name__ == \"__main__\":\n    main()\n```\n\n> Tip: Put code that does work inside functions and call `main()` from under the guard. Then other files can import your functions without triggering side effects.\n\n## Virtual environments and pip\n\nDifferent projects need different versions of third-party libraries. A **virtual environment** is a private folder holding its own Python packages, so one project never breaks another. These are shell commands, not Python code:\n\n```text\npython3 -m venv .venv\nsource .venv/bin/activate        # Windows: .venv\\Scripts\\activate\npip install requests\npip freeze > requirements.txt\npip install -r requirements.txt\ndeactivate\n```\n\n- `venv` creates the environment, and `activate` switches your shell to it.\n- `pip install` downloads a package from PyPI, the public package index.\n- `requirements.txt` records versions, so a teammate can recreate your setup.\n\n> Important: Do not commit the `.venv` folder to version control. Commit `requirements.txt` and let everyone build their own environment.\n\n## REST APIs in a minute\n\nA REST API lets programs exchange data over HTTP. You send a **request** (a method such as GET or POST, a URL, optional headers and a body), and you get a **response** (a status code, headers, usually a JSON body).\n\n- `GET` reads data, `POST` creates, `PUT` or `PATCH` updates, `DELETE` removes.\n- Status codes: `200` OK, `201` created, `400` bad request, `401` not authorized, `404` not found, `429` too many requests, `500` server error.\n\n## The requests library\n\n`requests` is the most popular way to call an API from Python. It is not part of the standard library, so you install it with pip. The code below is for your own machine; the exercises in this course do not use the network.\n\n```python\nimport requests\n\nresponse = requests.get(\n    \"https://api.example.com/v1/forecast\",\n    params={\"city\": \"Porto\", \"days\": 3},\n    headers={\"Authorization\": \"Bearer YOUR_TOKEN\"},\n    timeout=10,\n)\nresponse.raise_for_status()      # raises on 4xx and 5xx\ndata = response.json()           # parsed JSON as dicts and lists\nprint(data[\"location\"][\"name\"])\n```\n\nCreating data with POST looks similar; `json=` encodes the body for you:\n\n```python\nreply = requests.post(\"https://api.example.com/v1/payments\",\n                      json={\"amount\": 4999, \"currency\": \"EUR\"}, timeout=10)\nprint(reply.status_code, reply.json().get(\"id\"))\n```\n\n> Mistake: Calling `requests.get(url)` without a `timeout`. By default it can wait forever, freezing your program when a server stops answering. Always set one.\n\nNever hard-code secrets such as API keys in source files. Read them from environment variables with `os.environ.get(\"API_KEY\")`.\n\n## Retry on failure\n\nNetworks are flaky: a request may fail once and succeed a moment later. A small retry helper with a growing delay is a classic real-world tool. It uses the closure and exception skills from earlier chapters. Here it is with a fake unreliable function, so you can run it anywhere:\n\n```python\nimport time\n\ndef retry(func, attempts=3, delay=0.01):\n    for attempt in range(1, attempts + 1):\n        try:\n            return func()\n        except ConnectionError as err:\n            print(f\"attempt {attempt} failed: {err}\")\n            if attempt == attempts:\n                raise\n            time.sleep(delay * attempt)\n\ncalls = {\"n\": 0}\n\ndef flaky_fetch():\n    calls[\"n\"] += 1\n    if calls[\"n\"] < 3:\n        raise ConnectionError(\"server busy\")\n    return {\"status\": \"ok\"}\n\nprint(retry(flaky_fetch))\n```\n\n```text\nattempt 1 failed: server busy\nattempt 2 failed: server busy\n{'status': 'ok'}\n```\n\nWith a real request you would catch `requests.exceptions.RequestException` instead. Only retry errors that might fix themselves (timeouts, 429, 503), never mistakes such as a 404 or a bad password.\n\n## Quick recap\n\n- A module is a file, a package is a folder of modules.\n- Use `if __name__ == \"__main__\":` for script entry points.\n- `venv`, `pip` and `requirements.txt` isolate and reproduce dependencies.\n- `requests.get/post` with `timeout`, `raise_for_status()` and `.json()` is the standard pattern.\n- Retry only temporary failures, and wait a little longer each time.\n"
   },
   {
    "id": "pyi-regex",
    "chapterId": "pyi-real-world-toolkit",
    "title": "Regular Expressions with re",
    "order": 2,
    "summary": "Find, validate and extract patterns in log lines and messy text using the re module.",
    "body": "## What is a regular expression?\n\nA **regular expression** (regex) is a compact pattern language for text. Instead of chopping strings with `split` and `find`, you describe the shape you want: \"a date, then a level word, then anything\". The `re` module is part of the standard library.\n\nAlways write patterns as **raw strings**, like `r\"\\d+\"`, so Python does not treat the backslashes as escape codes.\n\n## Building blocks\n\n- `\\d` a digit, `\\w` a letter, digit or underscore, `\\s` whitespace.\n- `.` any character except a newline.\n- `+` one or more, `*` zero or more, `?` optional, `{3}` exactly three.\n- `[A-Z]` a character class, `[^0-9]` anything but a digit.\n- `^` start of the string, `$` end of the string.\n- `( )` a group that captures part of the match.\n\n## search, match and fullmatch\n\n```python\nimport re\n\nline = \"2025-03-14 09:26:53 ERROR payment failed for order 8841\"\n\nprint(bool(re.search(r\"ERROR\", line)))\nprint(re.match(r\"\\d{4}-\\d{2}-\\d{2}\", line).group())\nprint(bool(re.fullmatch(r\"\\d+\", \"12345\")))\nprint(bool(re.fullmatch(r\"\\d+\", \"123a\")))\n```\n\n```text\nTrue\n2025-03-14\nTrue\nFalse\n```\n\n- `re.search` finds the pattern anywhere.\n- `re.match` requires it at the start.\n- `re.fullmatch` requires the whole string to match, which is ideal for validation.\n\nEach returns a match object, or `None` when there is no match, so check before calling `.group()`.\n\n## Capturing groups\n\nParentheses let you pull out parts. Named groups, written `(?P<name>...)`, make the code self-explanatory.\n\n```python\nimport re\n\nLOG_PATTERN = re.compile(\n    r\"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<time>[\\d:]+) (?P<level>[A-Z]+) (?P<msg>.*)\"\n)\n\nline = \"2025-03-14 09:26:53 ERROR payment failed for order 8841\"\nm = LOG_PATTERN.match(line)\nif m:\n    print(m.group(\"level\"), \"|\", m.group(\"msg\"))\n    print(m.groupdict())\n```\n\n```text\nERROR | payment failed for order 8841\n{'date': '2025-03-14', 'time': '09:26:53', 'level': 'ERROR', 'msg': 'payment failed for order 8841'}\n```\n\n`re.compile` prepares the pattern once so you can reuse it for thousands of lines.\n\n## findall and finditer\n\n`findall` returns every non-overlapping match as a list. It is wonderful for extracting things out of free text.\n\n```python\nimport re\n\ntext = \"Contact sales@shop.example or support@shop.example, call 555-0142.\"\nemails = re.findall(r\"[\\w.]+@[\\w.]+\\w\", text)\nprint(emails)\n\norders = re.findall(r\"order (\\d+)\", \"order 12 shipped, order 15 late, order 9 ok\")\nprint([int(o) for o in orders])\n```\n\n```text\n['sales@shop.example', 'support@shop.example']\n[12, 15, 9]\n```\n\nWhen the pattern has one group, `findall` returns the group's text rather than the whole match.\n\n## Replacing text with sub\n\n`re.sub(pattern, replacement, text)` rewrites matches. It can clean data or hide secrets.\n\n```python\nimport re\n\ncard = \"Paid with 4111 1111 1111 1234 today\"\nprint(re.sub(r\"\\d{4} (?=\\d{4})\", \"**** \", card))\n\nphone = \" (555)  014-2233 \"\nprint(re.sub(r\"\\D\", \"\", phone))\n```\n\n```text\nPaid with **** **** **** 1234 today\n5550142233\n```\n\nThe `(?=...)` part is a lookahead: it checks what follows without consuming it. `\\D` means \"not a digit\", so the second example strips everything but the digits.\n\n## Splitting and flags\n\n`re.split` splits on a pattern, useful when delimiters are inconsistent. The flag `re.IGNORECASE` ignores case.\n\n```python\nimport re\n\nprint(re.split(r\"[;,]\\s*\", \"red, green;blue,  black\"))\nprint(re.findall(r\"error\", \"Error ERROR error\", re.IGNORECASE))\n```\n\n```text\n['red', 'green', 'blue', 'black']\n['Error', 'ERROR', 'error']\n```\n\n> Mistake: Using `.*` greedily and swallowing too much. In `\"<b>a</b><b>b</b>\"` the pattern `<b>.*</b>` matches the entire string. Add a question mark, `.*?`, for a non-greedy match.\n\n> Tip: Do not use regex for everything. If `line.startswith(\"ERROR\")` or `str.split` solves it, prefer that. And never try to parse HTML or JSON with regex; use a real parser such as `json`.\n\n## Quick recap\n\n- Use raw strings and `re.compile` for reusable patterns.\n- `search`, `match` and `fullmatch` return a match object or `None`.\n- Named groups and `groupdict()` produce tidy records from log lines.\n- `findall` extracts many values, `sub` rewrites, `split` divides.\n- Keep patterns readable; simple string methods are often enough.\n"
   },
   {
    "id": "pyi-testing-capstone",
    "chapterId": "pyi-real-world-toolkit",
    "title": "Testing with assert and a Capstone Pipeline",
    "order": 3,
    "summary": "Verify your functions with assert and unit tests, then combine CSV, exceptions, regex, JSON and classes into an expense-report pipeline.",
    "body": "## Why test?\n\nEvery time you change a function, you risk breaking something that used to work. A **test** is a small piece of code that calls your function with known input and checks the answer. When tests pass you can refactor with confidence, and when one fails it points at the problem.\n\n## Testing with assert\n\n`assert condition, message` does nothing when the condition is true and raises `AssertionError` with your message when it is false. It is the simplest possible test tool.\n\n```python\ndef net_price(gross, vat_rate=0.2):\n    return round(gross / (1 + vat_rate), 2)\n\nassert net_price(120) == 100.0\nassert net_price(59.99, 0.1) == 54.54, \"10 percent VAT case\"\nprint(\"all price tests passed\")\n```\n\n```text\nall price tests passed\n```\n\nGood tests cover the normal case, the edges (zero, empty, huge values) and the failures you expect:\n\n```python\ndef safe_ratio(part, whole):\n    if whole == 0:\n        raise ValueError(\"whole must not be zero\")\n    return part / whole\n\nassert safe_ratio(1, 4) == 0.25\ntry:\n    safe_ratio(1, 0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"expected ValueError for zero\")\nprint(\"ratio tests passed\")\n```\n\n```text\nratio tests passed\n```\n\n> Important: Asserts can be switched off when Python runs with the `-O` flag. Use them for tests and internal sanity checks, never to validate user input. For input, raise a real exception.\n\n## Unit tests in practice\n\nA **unit test** checks one small unit, usually a function, in isolation. Real projects use a test runner so that dozens of tests run at once and failures are reported clearly. The standard library provides `unittest`, and many teams use `pytest`. Here is the same idea in `unittest` style, which you would save as `test_prices.py`:\n\n```python\nimport unittest\n\nclass TestNetPrice(unittest.TestCase):\n    def test_default_vat(self):\n        self.assertEqual(net_price(120), 100.0)\n\n    def test_zero(self):\n        self.assertEqual(net_price(0), 0.0)\n\n# run with:  python3 -m unittest\n```\n\nWith pytest you would write plain functions named `test_...` containing `assert` statements and run the command `pytest`. Either way, the habit matters most: write a test for every bug you fix, so it can never come back.\n\n## Capstone: an expense-report pipeline\n\nNow combine everything. A company exports expenses as CSV. We want to load the rows, reject bad ones with a clear error, total them by category, and output JSON. Each stage is a small, testable function.\n\n```python\nimport csv, io, json\nfrom dataclasses import dataclass\n\nclass BadRow(Exception):\n    pass\n\n@dataclass\nclass Expense:\n    day: str\n    category: str\n    amount: float\n\ndef parse_row(row):\n    try:\n        amount = float(row[\"amount\"])\n    except (KeyError, ValueError):\n        raise BadRow(f\"bad amount in {row}\")\n    if amount <= 0:\n        raise BadRow(f\"non-positive amount in {row}\")\n    return Expense(row[\"date\"], row[\"category\"].strip().lower(), amount)\n\ndef load(text):\n    good, bad = [], 0\n    for row in csv.DictReader(io.StringIO(text)):\n        try:\n            good.append(parse_row(row))\n        except BadRow:\n            bad += 1\n    return good, bad\n\ndef totals(expenses):\n    result = {}\n    for e in expenses:\n        result[e.category] = round(result.get(e.category, 0) + e.amount, 2)\n    return dict(sorted(result.items(), key=lambda kv: -kv[1]))\n\ncsv_text = \"\"\"date,category,amount\n2025-03-01,Travel,120.50\n2025-03-02, food ,18.20\n2025-03-02,Food,22.10\n2025-03-03,Travel,abc\n2025-03-04,Software,-5\n\"\"\"\nexpenses, bad = load(csv_text)\nreport = {\"totals\": totals(expenses), \"rejected\": bad}\nprint(json.dumps(report))\n```\n\n```text\n{\"totals\": {\"travel\": 120.5, \"food\": 40.3}, \"rejected\": 2}\n```\n\nNotice how earlier skills reappear: a dataclass for the record, a custom exception for validation, `csv.DictReader` over a `StringIO`, a dict and `sorted` with a lambda for the summary, and `json.dumps` for output. Because each stage is a function, testing is easy:\n\n```python\ngood, bad = load(csv_text)\nassert len(good) == 3 and bad == 2\nassert totals(good)[\"food\"] == 40.3\nprint(\"pipeline tests passed\")\n```\n\n```text\npipeline tests passed\n```\n\n> Tip: Build pipelines in small steps: load, validate, transform, output. Run and test each step before adding the next. When something breaks, you know exactly where to look.\n\n## Where to go next\n\nYou can now read and write data files, call APIs, model things with classes and check your work with tests. Good next steps are choosing a real dataset or API you care about and building a small tool around it, learning `pytest`, and exploring libraries such as `pandas` for large tables.\n\n## Quick recap\n\n- `assert` documents and checks expectations; do not use it for user input validation.\n- Unit tests check small functions, and runners like `unittest` or `pytest` run many at once.\n- Split a pipeline into stages: load, validate, transform, report.\n- Combining dataclasses, exceptions, csv, json and sorting gives a realistic tool.\n"
   }
  ],
  "exercises": [
   {
    "id": "pyi-price-helpers",
    "chapterId": "pyi-functions-in-depth",
    "title": "Flexible Price Helpers",
    "instructions": "Build three small helpers for an online shop.\n\n- `total_price(*prices, tax=0.0)` returns the sum of all prices plus tax, rounded to 2 decimals. `tax` is a keyword-only rate, so `total_price(10, 20, tax=0.1)` gives `33.0`. With no prices it returns `0`.\n- `make_label(name, **attrs)` returns a string like `Mug (color=blue, size=M)`: the name, then the attributes sorted by key as `key=value` joined with `, ` inside parentheses. With no attributes return just the name.\n- `make_discounter(percent)` returns a function that takes a price and returns it reduced by `percent` percent, rounded to 2 decimals. Use a closure.",
    "language": "python",
    "starter": "# TODO 1: total_price(*prices, tax=0.0) -> sum plus tax, rounded to 2 decimals\ndef total_price():\n    pass\n\n# TODO 2: make_label(name, **attrs) -> \"Mug (color=blue, size=M)\"\ndef make_label(name):\n    pass\n\n# TODO 3: make_discounter(percent) -> returns a function(price)\ndef make_discounter(percent):\n    pass\n",
    "solution": "def total_price(*prices, tax=0.0):\n    return round(sum(prices) * (1 + tax), 2)\n\ndef make_label(name, **attrs):\n    if not attrs:\n        return name\n    parts = [f\"{k}={v}\" for k, v in sorted(attrs.items())]\n    return f\"{name} ({', '.join(parts)})\"\n\ndef make_discounter(percent):\n    def apply(price):\n        return round(price * (1 - percent / 100), 2)\n    return apply\n",
    "hints": [
     "Define the parameters as *prices and then tax=0.0; anything after *prices is keyword-only.",
     "kwargs is a dict: sort kwargs.items() and build f-strings for each pair.",
     "Define an inner function that uses percent, and return the inner function without calling it."
    ],
    "tests": [
     {
      "name": "total_price adds prices and tax",
      "check": "assert total_price(10, 20, tax=0.1) == 33.0, 'total_price(10, 20, tax=0.1) should be 33.0'\nassert total_price(4.99, 12.5) == 17.49, 'tax should default to 0'"
     },
     {
      "name": "total_price works with no prices",
      "check": "assert total_price() == 0, 'no prices should total 0'"
     },
     {
      "name": "make_label sorts attributes",
      "check": "assert make_label('Mug', size='M', color='blue') == 'Mug (color=blue, size=M)', 'expected Mug (color=blue, size=M)'"
     },
     {
      "name": "make_label with no attributes",
      "check": "assert make_label('Pen') == 'Pen', 'with no attributes return only the name'"
     },
     {
      "name": "make_discounter remembers its percent",
      "check": "a = make_discounter(30); b = make_discounter(10)\nassert a(80) == 56.0, 'a 30 percent discount on 80 is 56.0'\nassert b(80) == 72.0, 'each discounter must keep its own percent'"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyi-sales-summary",
    "chapterId": "pyi-functions-in-depth",
    "title": "Mini Project: Sales Summary",
    "instructions": "You received this month's sales as parallel data and need a quick summary. The data is already defined in the starter:\n\n- `regions`, `products`, `amounts` are three lists of equal length (one entry per sale).\n\nCreate:\n\n- `sales`: a list of dicts with keys `\"region\"`, `\"product\"`, `\"amount\"`, built with `zip` and a comprehension.\n- `by_region`: a dict mapping each region to its total amount (a loop is fine here).\n- `top_regions`: a list of `(region, total)` tuples sorted from highest to lowest total.\n- `big_sales`: a sorted list of the **unique** products that had at least one sale of 100 or more (use a set comprehension and `sorted`).\n- Print a numbered ranking using `enumerate(..., start=1)`, one line per region such as `1. north: 165`.",
    "language": "python",
    "starter": "regions = [\"north\", \"south\", \"north\", \"east\", \"south\", \"east\"]\nproducts = [\"pen\", \"ink\", \"pad\", \"pen\", \"pad\", \"ink\"]\namounts = [120, 80, 45, 60, 130, 20]\n\n# TODO 1: sales = list of dicts {\"region\":..., \"product\":..., \"amount\":...}\nsales = []\n\n# TODO 2: by_region = total amount per region\nby_region = {}\n\n# TODO 3: top_regions = [(region, total), ...] highest total first\ntop_regions = []\n\n# TODO 4: big_sales = sorted unique products with an amount >= 100\nbig_sales = []\n\n# TODO 5: print \"1. north: 165\" style ranking lines\n",
    "solution": "regions = [\"north\", \"south\", \"north\", \"east\", \"south\", \"east\"]\nproducts = [\"pen\", \"ink\", \"pad\", \"pen\", \"pad\", \"ink\"]\namounts = [120, 80, 45, 60, 130, 20]\n\nsales = [{\"region\": r, \"product\": p, \"amount\": a} for r, p, a in zip(regions, products, amounts)]\n\nby_region = {}\nfor s in sales:\n    by_region[s[\"region\"]] = by_region.get(s[\"region\"], 0) + s[\"amount\"]\n\ntop_regions = sorted(by_region.items(), key=lambda pair: pair[1], reverse=True)\n\nbig_sales = sorted({s[\"product\"] for s in sales if s[\"amount\"] >= 100})\n\nfor rank, (region, total) in enumerate(top_regions, start=1):\n    print(f\"{rank}. {region}: {total}\")\n",
    "hints": [
     "zip(regions, products, amounts) yields one tuple per sale; unpack it in the comprehension.",
     "sorted(by_region.items(), key=lambda pair: pair[1], reverse=True) sorts by the total.",
     "for rank, (region, total) in enumerate(top_regions, start=1) unpacks the nested tuple."
    ],
    "tests": [
     {
      "name": "sales has one dict per sale",
      "check": "assert len(sales) == 6 and sales[0] == {'region': 'north', 'product': 'pen', 'amount': 120}, 'sales should be a list of 6 dicts like {region, product, amount}'"
     },
     {
      "name": "by_region totals are right",
      "check": "assert by_region == {'north': 165, 'south': 210, 'east': 80}, 'by_region should be {north: 165, south: 210, east: 80}'"
     },
     {
      "name": "top_regions is sorted high to low",
      "check": "assert list(top_regions) == [('south', 210), ('north', 165), ('east', 80)], 'top_regions should be [(south, 210), (north, 165), (east, 80)]'"
     },
     {
      "name": "big_sales has unique sorted products",
      "check": "assert big_sales == ['pad', 'pen'], 'big_sales should be [\"pad\", \"pen\"]'"
     },
     {
      "name": "ranking is printed",
      "check": "assert logs[:3] == ['1. south: 210', '2. north: 165', '3. east: 80'], 'print lines like 1. south: 210, one per region, best first'"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "pyi-safe-parsing",
    "chapterId": "pyi-errors-and-data",
    "title": "Safe Amount Parsing",
    "instructions": "A bank export has messy amounts. Create:\n\n- A custom exception class `InvalidAmountError` that inherits from `Exception`.\n- `parse_amount(text)`: strip the text, remove any `$` sign and any commas, convert to `float`, and return it. If the text is empty or not a number, raise `InvalidAmountError`. If the number is negative, also raise `InvalidAmountError`.\n- `total_valid(items)`: takes a list of strings, uses `parse_amount` on each, ignores the invalid ones, and returns a tuple `(total, bad_count)` with the total rounded to 2 decimals.\n\nExample: `total_valid([\"$1,200.50\", \"abc\", \"30\"])` returns `(1230.5, 1)`.",
    "language": "python",
    "starter": "# TODO 1: custom exception\n# class InvalidAmountError(Exception): ...\n\ndef parse_amount(text):\n    # TODO 2: strip, remove \"$\" and \",\", convert to float, raise InvalidAmountError on bad or negative input\n    pass\n\ndef total_valid(items):\n    # TODO 3: return (total, bad_count)\n    pass\n",
    "solution": "class InvalidAmountError(Exception):\n    pass\n\ndef parse_amount(text):\n    cleaned = text.strip().replace(\"$\", \"\").replace(\",\", \"\")\n    try:\n        value = float(cleaned)\n    except ValueError:\n        raise InvalidAmountError(f\"not a number: {text!r}\")\n    if value < 0:\n        raise InvalidAmountError(f\"negative amount: {text!r}\")\n    return value\n\ndef total_valid(items):\n    total = 0.0\n    bad = 0\n    for item in items:\n        try:\n            total += parse_amount(item)\n        except InvalidAmountError:\n            bad += 1\n    return round(total, 2), bad\n",
    "hints": [
     "class InvalidAmountError(Exception): pass is enough.",
     "float('') and float('abc') raise ValueError; catch it and raise your own error.",
     "In total_valid, wrap parse_amount in try/except InvalidAmountError and count failures."
    ],
    "tests": [
     {
      "name": "InvalidAmountError is an Exception",
      "check": "assert issubclass(InvalidAmountError, Exception), 'InvalidAmountError must inherit from Exception'"
     },
     {
      "name": "parse_amount cleans money text",
      "check": "assert parse_amount(' $1,200.50 ') == 1200.5, 'strip spaces, $ and commas first'\nassert parse_amount('30') == 30.0, 'plain numbers should work'"
     },
     {
      "name": "parse_amount rejects bad text",
      "check": "for bad in ['abc', '', '   ', '-5']:\n    try:\n        parse_amount(bad)\n    except InvalidAmountError:\n        pass\n    else:\n        assert False, 'parse_amount(%r) should raise InvalidAmountError' % bad"
     },
     {
      "name": "total_valid returns total and bad count",
      "check": "assert total_valid(['$1,200.50', 'abc', '30']) == (1230.5, 1), 'expected (1230.5, 1)'\nassert total_valid([]) == (0, 0), 'empty list gives (0, 0)'"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyi-weather-report",
    "chapterId": "pyi-errors-and-data",
    "title": "Mini Project: Weather API Report",
    "instructions": "A weather API returned the JSON text stored in `raw` (already in the starter). Write `build_report(raw)` that parses it and returns a dict with these keys:\n\n- `\"city\"`: the location name.\n- `\"avg_high\"`: the average of the forecast highs, rounded to 1 decimal.\n- `\"rainy_days\"`: a list of the weekday names (e.g. `\"Monday\"`) of days with `rain_mm` greater than 0, in order. Use `datetime.strptime` and `strftime(\"%A\")`.\n- `\"warmest\"`: the date string of the day with the highest `high`.\n\nIf the JSON is invalid, or `status` is not `\"ok\"`, return `None` instead. Then call it and print the report as indented JSON (`json.dumps(report, indent=2)`).",
    "language": "python",
    "starter": "import json\nfrom datetime import datetime\n\nraw = \"\"\"\n{\"status\": \"ok\",\n \"location\": {\"name\": \"Porto\"},\n \"forecast\": [\n  {\"date\": \"2025-06-02\", \"high\": 19, \"rain_mm\": 6.4},\n  {\"date\": \"2025-06-03\", \"high\": 25, \"rain_mm\": 0.0},\n  {\"date\": \"2025-06-04\", \"high\": 22, \"rain_mm\": 1.1}\n ]}\n\"\"\"\n\ndef build_report(raw):\n    # TODO: parse JSON (return None if invalid or status != \"ok\")\n    # TODO: build the dict with city, avg_high, rainy_days, warmest\n    pass\n\nreport = build_report(raw)\n# TODO: print the report as indented JSON\n",
    "solution": "import json\nfrom datetime import datetime\n\nraw = \"\"\"\n{\"status\": \"ok\",\n \"location\": {\"name\": \"Porto\"},\n \"forecast\": [\n  {\"date\": \"2025-06-02\", \"high\": 19, \"rain_mm\": 6.4},\n  {\"date\": \"2025-06-03\", \"high\": 25, \"rain_mm\": 0.0},\n  {\"date\": \"2025-06-04\", \"high\": 22, \"rain_mm\": 1.1}\n ]}\n\"\"\"\n\ndef build_report(raw):\n    try:\n        data = json.loads(raw)\n    except json.JSONDecodeError:\n        return None\n    if data.get(\"status\") != \"ok\":\n        return None\n    days = data[\"forecast\"]\n    rainy = [datetime.strptime(d[\"date\"], \"%Y-%m-%d\").strftime(\"%A\") for d in days if d[\"rain_mm\"] > 0]\n    return {\n        \"city\": data[\"location\"][\"name\"],\n        \"avg_high\": round(sum(d[\"high\"] for d in days) / len(days), 1),\n        \"rainy_days\": rainy,\n        \"warmest\": max(days, key=lambda d: d[\"high\"])[\"date\"],\n    }\n\nreport = build_report(raw)\nprint(json.dumps(report, indent=2))\n",
    "hints": [
     "json.loads raises json.JSONDecodeError for invalid text.",
     "datetime.strptime(d['date'], '%Y-%m-%d').strftime('%A') gives the weekday name.",
     "max(days, key=lambda d: d['high']) finds the warmest day."
    ],
    "tests": [
     {
      "name": "report has the right city and average",
      "check": "assert report['city'] == 'Porto', 'city should be Porto'\nassert report['avg_high'] == 22.0, 'avg_high should be 22.0'"
     },
     {
      "name": "rainy days are weekday names",
      "check": "assert report['rainy_days'] == ['Monday', 'Wednesday'], 'rainy_days should be [Monday, Wednesday]'"
     },
     {
      "name": "warmest day is found",
      "check": "assert report['warmest'] == '2025-06-03', 'warmest should be 2025-06-03'"
     },
     {
      "name": "bad input returns None",
      "check": "assert build_report('not json') is None, 'invalid JSON should return None'\nassert build_report('{\"status\": \"error\"}') is None, 'status other than ok should return None'"
     },
     {
      "name": "report is printed as JSON",
      "check": "import json\nassert json.loads(output) == report, 'print json.dumps(report, indent=2)'"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "pyi-bank-account",
    "chapterId": "pyi-object-oriented-python",
    "title": "Bank Account Classes",
    "instructions": "Create these classes:\n\n- `InsufficientFundsError`, inheriting from `Exception`.\n- `BankAccount(owner, balance=0)` with attributes `owner` and `balance`, and methods:\n   - `deposit(amount)`: raises `ValueError` if the amount is zero or negative, otherwise adds it.\n   - `withdraw(amount)`: raises `InsufficientFundsError` if the amount is more than the balance, otherwise subtracts it.\n   - `__str__` returning text like `Ana: $120.00` (owner, colon, space, dollar sign, balance with 2 decimals).\n- `SavingsAccount(BankAccount)` with an extra `rate` (default `0.02`) and a method `add_interest()` that deposits `balance * rate` into the account. Use `super().__init__`.",
    "language": "python",
    "starter": "# TODO 1: class InsufficientFundsError(Exception)\n\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        # TODO: store owner and balance\n        pass\n\n    # TODO: deposit(self, amount)\n    # TODO: withdraw(self, amount)\n    # TODO: __str__ -> \"Ana: $120.00\"\n\n# TODO 3: class SavingsAccount(BankAccount) with rate and add_interest()\n",
    "solution": "class InsufficientFundsError(Exception):\n    pass\n\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(\"deposit must be positive\")\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise InsufficientFundsError(f\"balance {self.balance}, requested {amount}\")\n        self.balance -= amount\n\n    def __str__(self):\n        return f\"{self.owner}: ${self.balance:.2f}\"\n\nclass SavingsAccount(BankAccount):\n    def __init__(self, owner, balance=0, rate=0.02):\n        super().__init__(owner, balance)\n        self.rate = rate\n\n    def add_interest(self):\n        self.deposit(self.balance * self.rate)\n",
    "hints": [
     "Use self.owner = owner and self.balance = balance in __init__.",
     "Check the rule first and raise before changing the balance.",
     "In SavingsAccount.__init__ call super().__init__(owner, balance) and then store rate."
    ],
    "tests": [
     {
      "name": "deposit and withdraw change the balance",
      "check": "a = BankAccount('Ana', 100)\na.deposit(50)\na.withdraw(30)\nassert a.balance == 120, 'after +50 and -30 from 100 the balance should be 120'\nassert BankAccount('Ben').balance == 0, 'balance should default to 0'"
     },
     {
      "name": "invalid deposit raises ValueError",
      "check": "a = BankAccount('Ana', 10)\ntry:\n    a.deposit(-5)\nexcept ValueError:\n    pass\nelse:\n    assert False, 'a negative deposit should raise ValueError'\nassert a.balance == 10, 'balance must not change on an invalid deposit'"
     },
     {
      "name": "overdraft raises InsufficientFundsError",
      "check": "a = BankAccount('Ana', 10)\ntry:\n    a.withdraw(25)\nexcept InsufficientFundsError:\n    pass\nelse:\n    assert False, 'withdrawing more than the balance should raise InsufficientFundsError'\nassert a.balance == 10, 'balance must not change when the withdrawal is refused'"
     },
     {
      "name": "__str__ is friendly",
      "check": "assert str(BankAccount('Ana', 120)) == 'Ana: $120.00', 'str should look like Ana: $120.00'"
     },
     {
      "name": "SavingsAccount adds interest",
      "check": "s = SavingsAccount('Mia', 1000, rate=0.05)\ns.add_interest()\nassert round(s.balance, 2) == 1050.0, 'interest of 5 percent on 1000 should give 1050'\nassert isinstance(s, BankAccount), 'SavingsAccount must inherit from BankAccount'\nassert SavingsAccount('X').rate == 0.02, 'default rate should be 0.02'"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyi-inventory-project",
    "chapterId": "pyi-object-oriented-python",
    "title": "Mini Project: Inventory Manager",
    "instructions": "Model a small shop inventory.\n\n- A dataclass `Item` with fields `sku` (str), `name` (str), `price` (float) and `qty` (int, default 0), plus a property `value` returning `price * qty` rounded to 2 decimals.\n- A class `Inventory` that holds items by SKU (composition) with:\n   - `add(item)`: if the SKU already exists, add the new item's `qty` to the existing one; otherwise store the item.\n   - `remove(sku, qty)`: reduce the stock; raise `ValueError` if the SKU is unknown or there is not enough stock.\n   - `total_value()`: the sum of all item values, rounded to 2 decimals.\n   - `low_stock(threshold)`: sorted list of item **names** with `qty` below `threshold`.\n   - `__len__`: the number of different SKUs.",
    "language": "python",
    "starter": "from dataclasses import dataclass\n\n# TODO: @dataclass Item with sku, name, price, qty=0 and a value property\n\nclass Inventory:\n    def __init__(self):\n        self.items = {}\n\n    # TODO: add(self, item)\n    # TODO: remove(self, sku, qty)\n    # TODO: total_value(self)\n    # TODO: low_stock(self, threshold)\n    # TODO: __len__(self)\n",
    "solution": "from dataclasses import dataclass\n\n@dataclass\nclass Item:\n    sku: str\n    name: str\n    price: float\n    qty: int = 0\n\n    @property\n    def value(self):\n        return round(self.price * self.qty, 2)\n\nclass Inventory:\n    def __init__(self):\n        self.items = {}\n\n    def add(self, item):\n        if item.sku in self.items:\n            self.items[item.sku].qty += item.qty\n        else:\n            self.items[item.sku] = item\n\n    def remove(self, sku, qty):\n        if sku not in self.items:\n            raise ValueError(f\"unknown sku {sku}\")\n        if self.items[sku].qty < qty:\n            raise ValueError(\"not enough stock\")\n        self.items[sku].qty -= qty\n\n    def total_value(self):\n        return round(sum(i.value for i in self.items.values()), 2)\n\n    def low_stock(self, threshold):\n        return sorted(i.name for i in self.items.values() if i.qty < threshold)\n\n    def __len__(self):\n        return len(self.items)\n",
    "hints": [
     "A dataclass needs @dataclass above the class and annotated fields; put the property inside it.",
     "self.items can be a dict of sku -> Item; add merges quantities when the key exists.",
     "Use sorted() with a generator over self.items.values() for low_stock."
    ],
    "tests": [
     {
      "name": "Item is a dataclass with a value",
      "check": "i = Item('A1', 'Pen', 1.5, 10)\nassert i.value == 15.0, 'value should be price * qty'\nassert Item('A1', 'Pen', 1.5).qty == 0, 'qty should default to 0'\nassert i == Item('A1', 'Pen', 1.5, 10), 'dataclass instances with equal fields should be equal'"
     },
     {
      "name": "add merges quantities",
      "check": "inv = Inventory()\ninv.add(Item('A1', 'Pen', 1.5, 10))\ninv.add(Item('B2', 'Pad', 4.0, 3))\ninv.add(Item('A1', 'Pen', 1.5, 5))\nassert len(inv) == 2, 'two different SKUs should give len 2'\nassert inv.total_value() == 34.5, 'total should be 15*1.5 + 3*4.0 = 34.5'"
     },
     {
      "name": "remove reduces stock",
      "check": "inv = Inventory()\ninv.add(Item('A1', 'Pen', 1.5, 10))\ninv.remove('A1', 4)\nassert inv.total_value() == 9.0, 'after removing 4 pens, 6 remain worth 9.0'"
     },
     {
      "name": "remove rejects bad requests",
      "check": "inv = Inventory()\ninv.add(Item('A1', 'Pen', 1.5, 2))\nfor sku, q in [('ZZ', 1), ('A1', 5)]:\n    try:\n        inv.remove(sku, q)\n    except ValueError:\n        pass\n    else:\n        assert False, 'remove(%r, %r) should raise ValueError' % (sku, q)"
     },
     {
      "name": "low_stock lists names sorted",
      "check": "inv = Inventory()\ninv.add(Item('A1', 'Pen', 1.5, 2))\ninv.add(Item('B2', 'Ink', 4.0, 50))\ninv.add(Item('C3', 'Clip', 0.1, 1))\nassert inv.low_stock(5) == ['Clip', 'Pen'], 'low_stock(5) should be [Clip, Pen]'"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "pyi-log-parser",
    "chapterId": "pyi-real-world-toolkit",
    "title": "Log Line Parser with Regex",
    "instructions": "Use the `re` module to analyze web-server style log lines. Each line looks like:\n\n`2025-03-14 09:26:53 ERROR payment failed for order 8841`\n\nCreate:\n\n- `parse_line(line)`: returns a dict with keys `\"date\"`, `\"time\"`, `\"level\"`, `\"message\"` (level is uppercase letters), or `None` if the line does not match the format.\n- `count_levels(lines)`: returns a dict like `{\"INFO\": 2, \"ERROR\": 1}` counting the levels of the lines that parse (skip the bad ones).\n- `order_ids(lines)`: returns a list of integers: every number that follows the word `order` (as in `order 8841`) in the **messages** of all lines, in order.",
    "language": "python",
    "starter": "import re\n\n# TODO: a compiled pattern with named groups date, time, level, message\n\ndef parse_line(line):\n    # TODO: return a dict or None\n    pass\n\ndef count_levels(lines):\n    # TODO: count levels of parsed lines\n    pass\n\ndef order_ids(lines):\n    # TODO: ints that follow the word \"order\" in messages\n    pass\n",
    "solution": "import re\n\nPATTERN = re.compile(r\"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<time>\\d{2}:\\d{2}:\\d{2}) (?P<level>[A-Z]+) (?P<message>.*)\")\n\ndef parse_line(line):\n    m = PATTERN.fullmatch(line.strip())\n    return m.groupdict() if m else None\n\ndef count_levels(lines):\n    counts = {}\n    for line in lines:\n        rec = parse_line(line)\n        if rec:\n            counts[rec[\"level\"]] = counts.get(rec[\"level\"], 0) + 1\n    return counts\n\ndef order_ids(lines):\n    ids = []\n    for line in lines:\n        rec = parse_line(line)\n        if rec:\n            ids += [int(n) for n in re.findall(r\"order (\\d+)\", rec[\"message\"])]\n    return ids\n",
    "hints": [
     "Named groups look like (?P<level>[A-Z]+); m.groupdict() returns them as a dict.",
     "If re.match returns None, there is no match; return None from parse_line.",
     "re.findall(r'order (\\d+)', message) returns the digits as strings; convert with int()."
    ],
    "tests": [
     {
      "name": "parse_line extracts the fields",
      "check": "r = parse_line('2025-03-14 09:26:53 ERROR payment failed for order 8841')\nassert r == {'date': '2025-03-14', 'time': '09:26:53', 'level': 'ERROR', 'message': 'payment failed for order 8841'}, 'parse_line returned %r' % (r,)"
     },
     {
      "name": "parse_line rejects junk",
      "check": "assert parse_line('hello world') is None, 'a line without the format should give None'\nassert parse_line('') is None, 'an empty line should give None'"
     },
     {
      "name": "count_levels counts parsed lines",
      "check": "lines = ['2025-03-14 09:00:00 INFO start', '2025-03-14 09:01:00 ERROR boom', 'junk', '2025-03-14 09:02:00 INFO stop']\nassert count_levels(lines) == {'INFO': 2, 'ERROR': 1}, 'expected {INFO: 2, ERROR: 1}'"
     },
     {
      "name": "order_ids finds order numbers",
      "check": "lines = ['2025-03-14 09:00:00 ERROR payment failed for order 8841', '2025-03-14 09:01:00 INFO ok', '2025-03-14 09:02:00 WARNING order 12 and order 15 delayed']\nassert order_ids(lines) == [8841, 12, 15], 'expected [8841, 12, 15]'"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyi-expense-pipeline",
    "chapterId": "pyi-real-world-toolkit",
    "title": "Capstone: Expense Report Pipeline",
    "instructions": "Build a small pipeline that turns CSV text of expenses into a summary. A sample `csv_text` is in the starter (columns `date,category,amount`).\n\nCreate:\n\n- `BadRow`, a custom exception (inherits from `Exception`).\n- `parse_row(row)`: takes a dict from `csv.DictReader`, returns a tuple `(category, amount)` where the category is stripped and lowercase and the amount is a float. Raise `BadRow` if the amount is not a number or is not greater than zero.\n- `load(text)`: reads the CSV text with `csv.DictReader` over `io.StringIO`, returns `(rows, rejected)` where `rows` is a list of the valid `(category, amount)` tuples and `rejected` is the number of bad rows.\n- `summarize(rows)`: returns a dict mapping each category to its total rounded to 2 decimals, ordered from the biggest total to the smallest.\n- `retry(func, attempts=3)`: calls `func()` and returns its result; if it raises `ConnectionError`, tries again, and after the last attempt lets the error propagate.\n\nFinally, set `report` to a JSON string built with `json.dumps` containing `{\"totals\": ..., \"rejected\": ...}` for `csv_text`, and print it.",
    "language": "python",
    "starter": "import csv, io, json\n\ncsv_text = \"\"\"date,category,amount\n2025-03-01,Travel,120.50\n2025-03-02, food ,18.20\n2025-03-02,Food,22.10\n2025-03-03,Travel,abc\n2025-03-04,Software,-5\n\"\"\"\n\n# TODO 1: class BadRow(Exception)\n\ndef parse_row(row):\n    # TODO 2\n    pass\n\ndef load(text):\n    # TODO 3: return (rows, rejected)\n    pass\n\ndef summarize(rows):\n    # TODO 4\n    pass\n\ndef retry(func, attempts=3):\n    # TODO 5\n    pass\n\n# TODO: report = json.dumps({\"totals\": ..., \"rejected\": ...}) and print it\n",
    "solution": "import csv, io, json\n\ncsv_text = \"\"\"date,category,amount\n2025-03-01,Travel,120.50\n2025-03-02, food ,18.20\n2025-03-02,Food,22.10\n2025-03-03,Travel,abc\n2025-03-04,Software,-5\n\"\"\"\n\nclass BadRow(Exception):\n    pass\n\ndef parse_row(row):\n    try:\n        amount = float(row[\"amount\"])\n    except (KeyError, ValueError, TypeError):\n        raise BadRow(f\"bad amount in {row}\")\n    if amount <= 0:\n        raise BadRow(f\"non-positive amount in {row}\")\n    return row[\"category\"].strip().lower(), amount\n\ndef load(text):\n    rows, rejected = [], 0\n    for row in csv.DictReader(io.StringIO(text)):\n        try:\n            rows.append(parse_row(row))\n        except BadRow:\n            rejected += 1\n    return rows, rejected\n\ndef summarize(rows):\n    totals = {}\n    for category, amount in rows:\n        totals[category] = round(totals.get(category, 0) + amount, 2)\n    return dict(sorted(totals.items(), key=lambda kv: kv[1], reverse=True))\n\ndef retry(func, attempts=3):\n    for attempt in range(1, attempts + 1):\n        try:\n            return func()\n        except ConnectionError:\n            if attempt == attempts:\n                raise\n\nrows, rejected = load(csv_text)\nreport = json.dumps({\"totals\": summarize(rows), \"rejected\": rejected})\nprint(report)\n",
    "hints": [
     "csv.DictReader(io.StringIO(text)) yields one dict per data row.",
     "In load, wrap parse_row in try/except BadRow and count the failures.",
     "dict(sorted(totals.items(), key=lambda kv: kv[1], reverse=True)) keeps the order of a sorted dict."
    ],
    "tests": [
     {
      "name": "parse_row cleans a valid row",
      "check": "assert parse_row({'date': 'x', 'category': ' Food ', 'amount': '18.2'}) == ('food', 18.2), 'expected (food, 18.2)'"
     },
     {
      "name": "parse_row rejects bad rows",
      "check": "for amt in ['abc', '-5', '0', '']:\n    try:\n        parse_row({'date': 'x', 'category': 'a', 'amount': amt})\n    except BadRow:\n        pass\n    else:\n        assert False, 'amount %r should raise BadRow' % amt"
     },
     {
      "name": "load returns rows and rejected count",
      "check": "rows, rej = load(csv_text)\nassert len(rows) == 3 and rej == 2, 'csv_text has 3 good rows and 2 bad ones'"
     },
     {
      "name": "summarize totals and orders",
      "check": "s = summarize([('food', 18.2), ('travel', 120.5), ('food', 22.1)])\nassert s == {'travel': 120.5, 'food': 40.3}, 'totals should be {travel: 120.5, food: 40.3}'\nassert list(s) == ['travel', 'food'], 'biggest total first'"
     },
     {
      "name": "retry and report work",
      "check": "n = {'c': 0}\ndef flaky():\n    n['c'] += 1\n    if n['c'] < 3:\n        raise ConnectionError('x')\n    return 'ok'\nassert retry(flaky) == 'ok', 'retry should return the result after failures'\ndef dead():\n    raise ConnectionError('x')\ntry:\n    retry(dead, attempts=2)\nexcept ConnectionError:\n    pass\nelse:\n    assert False, 'retry should re-raise after the last attempt'\nimport json\nassert json.loads(report) == {'totals': {'travel': 120.5, 'food': 40.3}, 'rejected': 2}, 'report should hold totals and rejected'"
     }
    ],
    "required": false,
    "order": 2
   }
  ],
  "questions": [
   {
    "id": "pyi-q-args-type",
    "chapterId": "pyi-functions-in-depth",
    "kind": "multiple_choice",
    "prompt": "Inside a function declared as def f(*items), what type is items?",
    "options": [
     "A tuple",
     "a list",
     "a dict",
     "a set"
    ],
    "correct": "a",
    "explanation": "Extra positional arguments are collected into a tuple. Extra keyword arguments (**kwargs) are collected into a dict.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-kwargs-call",
    "chapterId": "pyi-functions-in-depth",
    "kind": "multiple_choice",
    "prompt": "Given def connect(host, port=80, timeout=5) and cfg = {'host': 'db1', 'timeout': 9}, which call passes the dict as keyword arguments?",
    "options": [
     "connect(*cfg)",
     "connect(cfg)",
     "connect(**cfg)",
     "connect(cfg.items())"
    ],
    "correct": "c",
    "explanation": "Double star unpacks a dict into keyword arguments. A single star would unpack the keys as positional values, and passing cfg itself gives host a dict.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-closure",
    "chapterId": "pyi-functions-in-depth",
    "kind": "multiple_choice",
    "prompt": "What best describes a closure?",
    "options": [
     "A function that closes a file automatically",
     "An inner function that keeps access to variables from its enclosing function",
     "A function with no parameters",
     "A lambda stored in a global variable"
    ],
    "correct": "b",
    "explanation": "A closure is a function bundled with the variables of the scope where it was defined, even after that outer function has returned.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-sorted-key",
    "chapterId": "pyi-functions-in-depth",
    "kind": "multiple_choice",
    "prompt": "You have a list of dicts named orders. Which line sorts them by their 'total' value, largest first, without changing the original list?",
    "options": [
     "orders.sort(key=lambda o: o['total'])",
     "sorted(orders, reverse=True)['total']",
     "orders = max(orders, key='total')",
     "sorted(orders, key=lambda o: o['total'], reverse=True)"
    ],
    "correct": "d",
    "explanation": "sorted returns a new list, key chooses the value to compare and reverse=True puts the largest first. list.sort changes the list in place and sorts ascending by default.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-mutable-default",
    "chapterId": "pyi-functions-in-depth",
    "kind": "true_false",
    "prompt": "Using an empty list as a default parameter value (def add(x, bucket=[])) creates a fresh list on every call.",
    "options": [],
    "correct": "false",
    "explanation": "The default is evaluated once, when the function is defined, so every call shares the same list. Use None and create the list inside.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-zip-shortest",
    "chapterId": "pyi-functions-in-depth",
    "kind": "true_false",
    "prompt": "zip stops as soon as the shortest of its input iterables is exhausted.",
    "options": [],
    "correct": "true",
    "explanation": "zip pairs items up and ends with the shortest input, silently ignoring any extra items in the longer ones.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-co-comp",
    "chapterId": "pyi-functions-in-depth",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "scores = {\"ana\": 82, \"ben\": 47, \"cy\": 91, \"di\": 60}\npassed = sorted(n for n, s in scores.items() if s >= 60)\nprint(passed)",
    "options": [
     "['ana', 'cy']",
     "['ana', 'cy', 'di']",
     "['cy', 'ana', 'di']",
     "['ana', 'ben', 'cy', 'di']"
    ],
    "correct": "b",
    "explanation": "Only ana, cy and di have a score of at least 60. sorted puts those names in alphabetical order.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-co-zip",
    "chapterId": "pyi-functions-in-depth",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "keys = [\"a\", \"b\", \"c\"]\nvals = [1, 2]\nd = dict(zip(keys, vals))\nprint(len(d), sum(d.values()))",
    "options": [
     "3 3",
     "2 2",
     "2 3",
     "3 6"
    ],
    "correct": "c",
    "explanation": "zip stops at the shorter list, so only a and b are paired: two entries whose values add up to 3.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-finally",
    "chapterId": "pyi-errors-and-data",
    "kind": "multiple_choice",
    "prompt": "When does the finally block of a try statement run?",
    "options": [
     "Always, whether or not an exception occurred",
     "Only when an exception occurred",
     "Only when no exception occurred",
     "Only if the except block does not return"
    ],
    "correct": "a",
    "explanation": "finally is for cleanup and runs in every case, even when the function returns from try, except or else.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-custom-exc",
    "chapterId": "pyi-errors-and-data",
    "kind": "multiple_choice",
    "prompt": "How do you define a custom exception type for your application?",
    "options": [
     "Call raise Error('name') once at the top",
     "Create a function that returns None on failure",
     "Create a class that inherits from Exception",
     "Add a try block with no except"
    ],
    "correct": "c",
    "explanation": "A subclass of Exception gives you your own type that callers can catch specifically.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-dictreader",
    "chapterId": "pyi-errors-and-data",
    "kind": "multiple_choice",
    "prompt": "What does csv.DictReader give you for each data row?",
    "options": [
     "A list of integers",
     "A dict whose keys come from the header row",
     "A tuple of the raw line and its number",
     "A single string for the entire row"
    ],
    "correct": "b",
    "explanation": "DictReader uses the first row as field names. Values are always strings, so convert numbers yourself.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-json-datetime",
    "chapterId": "pyi-errors-and-data",
    "kind": "multiple_choice",
    "prompt": "Why does json.dumps({'when': datetime.now()}) fail?",
    "options": [
     "datetime objects can only be printed",
     "The dict has too few keys",
     "dumps only accepts lists",
     "JSON has no datetime type, so it must be converted first, for example with isoformat()"
    ],
    "correct": "d",
    "explanation": "JSON supports only objects, arrays, strings, numbers, booleans and null. Convert dates to strings before serializing.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-bare-except",
    "chapterId": "pyi-errors-and-data",
    "kind": "true_false",
    "prompt": "Writing a bare except: that silently ignores every error is considered good practice for robust programs.",
    "options": [],
    "correct": "false",
    "explanation": "It hides real bugs such as typos and unexpected failures. Catch the specific exceptions you can actually handle.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-stringio",
    "chapterId": "pyi-errors-and-data",
    "kind": "true_false",
    "prompt": "io.StringIO lets you treat a string in memory like an open text file, which is handy for testing code that reads files.",
    "options": [],
    "correct": "true",
    "explanation": "StringIO supports read, readline, iteration and write, so functions that accept file objects work with it unchanged.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-co-try",
    "chapterId": "pyi-errors-and-data",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "def f(x):\n    try:\n        return 10 // x\n    except ZeroDivisionError:\n        return -1\n    finally:\n        print(\"end\", end=\" \")\n\nprint(f(0))",
    "options": [
     "end -1",
     "-1",
     "end",
     "end 10"
    ],
    "correct": "a",
    "explanation": "finally prints 'end ' first (with a trailing space, no newline), then the returned -1 is printed, giving end -1.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-co-json",
    "chapterId": "pyi-errors-and-data",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "import json\ndata = json.loads('{\"items\": [{\"qty\": 2, \"price\": 5}, {\"qty\": 3}]}')\nprint(sum(i[\"qty\"] * i.get(\"price\", 1) for i in data[\"items\"]))",
    "options": [
     "10",
     "13",
     "5",
     "16"
    ],
    "correct": "b",
    "explanation": "The first item is 2 * 5 = 10. The second has no price, so .get supplies 1, giving 3 * 1 = 3. Total 13.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-self",
    "chapterId": "pyi-object-oriented-python",
    "kind": "multiple_choice",
    "prompt": "In a method definition such as def deposit(self, amount), what is self?",
    "options": [
     "The class itself",
     "The instance the method was called on",
     "A copy of the amount",
     "A reserved word that is optional"
    ],
    "correct": "b",
    "explanation": "When you call acct.deposit(50), Python passes acct as the first argument, conventionally named self.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-repr",
    "chapterId": "pyi-object-oriented-python",
    "kind": "multiple_choice",
    "prompt": "What is __repr__ mainly meant for?",
    "options": [
     "An unambiguous description for developers, shown in lists and the REPL",
     "Converting an object to an integer",
     "Running code when the object is deleted",
     "Comparing two objects with =="
    ],
    "correct": "a",
    "explanation": "__repr__ should help debugging and ideally look like code that recreates the object. __str__ is the friendly text for users.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-composition",
    "chapterId": "pyi-object-oriented-python",
    "kind": "multiple_choice",
    "prompt": "A Library class stores several Book objects in a list. Which relationship is this?",
    "options": [
     "Inheritance: the library is a book",
     "Overriding: the library replaces book methods",
     "Polymorphism: books become libraries",
     "Composition: the library has books"
    ],
    "correct": "d",
    "explanation": "Holding other objects as attributes is composition, a has-a relationship. Inheritance is for is-a relationships.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-dataclass-default",
    "chapterId": "pyi-object-oriented-python",
    "kind": "multiple_choice",
    "prompt": "How should you give a dataclass field an empty list as its default?",
    "options": [
     "lines: list = []",
     "lines: list = list",
     "lines: list = field(default_factory=list)",
     "lines: list = None[]"
    ],
    "correct": "c",
    "explanation": "A plain [] default is rejected because it would be shared between instances. default_factory creates a fresh list for each one.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-class-attr",
    "chapterId": "pyi-object-oriented-python",
    "kind": "true_false",
    "prompt": "A list defined in the class body and modified through self is shared by all instances of the class.",
    "options": [],
    "correct": "true",
    "explanation": "Class attributes live on the class itself. Mutating a list found there affects every instance, so per-object lists belong in __init__.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-super",
    "chapterId": "pyi-object-oriented-python",
    "kind": "true_false",
    "prompt": "A subclass that defines its own __init__ should usually call super().__init__(...) so the parent's setup still runs.",
    "options": [],
    "correct": "true",
    "explanation": "Otherwise attributes the parent sets in __init__ would never be created on the subclass instance.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-co-class",
    "chapterId": "pyi-object-oriented-python",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "class Counter:\n    total = 0\n    def __init__(self):\n        Counter.total += 1\n        self.id = Counter.total\n\na = Counter()\nb = Counter()\nprint(a.id, b.id, Counter.total)",
    "options": [
     "1 1 2",
     "1 2 2",
     "2 2 2",
     "1 2 1"
    ],
    "correct": "b",
    "explanation": "Each creation increments the shared class attribute. a gets id 1, b gets id 2, and the total ends at 2.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-co-inherit",
    "chapterId": "pyi-object-oriented-python",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "class Base:\n    def greet(self):\n        return \"base\"\n    def run(self):\n        return self.greet().upper()\n\nclass Child(Base):\n    def greet(self):\n        return \"child\"\n\nprint(Child().run(), Base().run())",
    "options": [
     "BASE BASE",
     "CHILD CHILD",
     "CHILD BASE",
     "base child"
    ],
    "correct": "c",
    "explanation": "self.greet() looks up the method on the real type of the object, so Child().run() uses the overridden greet, giving CHILD, while Base().run() gives BASE.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-venv",
    "chapterId": "pyi-real-world-toolkit",
    "kind": "multiple_choice",
    "prompt": "What is the main purpose of a virtual environment?",
    "options": [
     "To make Python code run faster",
     "To encrypt your source files",
     "To give each project its own isolated set of installed packages",
     "To run code on a remote server"
    ],
    "correct": "c",
    "explanation": "A venv keeps dependencies separate, so different projects can use different library versions without conflicts.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-timeout",
    "chapterId": "pyi-real-world-toolkit",
    "kind": "multiple_choice",
    "prompt": "Why should requests.get calls include a timeout argument?",
    "options": [
     "It makes the response smaller",
     "Without one, the program can wait forever for a server that never answers",
     "It is required to parse JSON",
     "It automatically retries failed requests"
    ],
    "correct": "b",
    "explanation": "A timeout bounds the wait. It does not retry; for that you write a retry loop yourself.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-regex-fullmatch",
    "chapterId": "pyi-real-world-toolkit",
    "kind": "multiple_choice",
    "prompt": "Which function is best for checking that an entire string, such as a postcode, matches a pattern?",
    "options": [
     "re.fullmatch",
     "re.findall",
     "re.split",
     "re.sub"
    ],
    "correct": "a",
    "explanation": "fullmatch succeeds only if the whole string fits the pattern. search could match just a part of it.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-status",
    "chapterId": "pyi-real-world-toolkit",
    "kind": "multiple_choice",
    "prompt": "A REST API replies with status code 404 to your GET request. What does that mean?",
    "options": [
     "The request succeeded",
     "Your credentials were rejected",
     "The server crashed",
     "The requested resource was not found"
    ],
    "correct": "d",
    "explanation": "404 means not found. 200 is success, 401 is not authorized and 500 is a server error.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-assert-input",
    "chapterId": "pyi-real-world-toolkit",
    "kind": "true_false",
    "prompt": "You should rely on assert statements to validate data typed by users, because they always run.",
    "options": [],
    "correct": "false",
    "explanation": "Asserts can be disabled with python -O, so they are for tests and sanity checks. Validate input by raising real exceptions.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-retry",
    "chapterId": "pyi-real-world-toolkit",
    "kind": "true_false",
    "prompt": "It makes sense to retry a request after a 503 or a timeout, but not after a 404 caused by a wrong URL.",
    "options": [],
    "correct": "true",
    "explanation": "Temporary failures may succeed later; a wrong URL will fail every time, so retrying only wastes time.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-co-regex",
    "chapterId": "pyi-real-world-toolkit",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "import re\ntext = \"order 12, order 7, item 9\"\nprint(sum(int(n) for n in re.findall(r\"order (\\d+)\", text)))",
    "options": [
     "28",
     "21",
     "19",
     "12"
    ],
    "correct": "c",
    "explanation": "The pattern captures the digits only after the word order: 12 and 7. Their sum is 19, and the 9 after item is ignored.",
    "difficulty": "intermediate"
   },
   {
    "id": "pyi-q-co-assert",
    "chapterId": "pyi-real-world-toolkit",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "def avg(nums):\n    assert nums, \"empty\"\n    return sum(nums) / len(nums)\n\ntry:\n    print(avg([2, 4]), avg([]))\nexcept AssertionError as e:\n    print(\"failed:\", e)",
    "options": [
     "3.0 0",
     "failed: empty",
     "3.0",
     "failed: list index"
    ],
    "correct": "b",
    "explanation": "The call avg([2, 4]) works, but the arguments are evaluated before print runs, and avg([]) raises AssertionError. Nothing was printed by the try body, so only the message appears.",
    "difficulty": "intermediate"
   }
  ]
 },
 {
  "course": {
   "id": "python-professional",
   "techId": "python",
   "title": "Python Professional: Production-Quality Code",
   "description": "Write production-quality Python: generators, decorators, typing, dataclasses, pytest, logging, caching and concurrency, finishing with a small service design.",
   "category": "fundamentals",
   "difficulty": "advanced",
   "objectives": [
    "Process large data lazily with generators and iterator pipelines",
    "Build decorators and context managers that make cross-cutting behaviour reusable",
    "Model data with type hints, frozen dataclasses, enums and composition",
    "Test, log and configure services so failures are diagnosable",
    "Measure performance and choose caching and concurrency models correctly",
    "Design a small production service with a deployment checklist"
   ],
   "minutes": 360,
   "order": 12,
   "status": "draft"
  },
  "chapters": [
   {
    "id": "pyp-advanced-language",
    "title": "Advanced Language Features",
    "description": "Iterators, generators, decorators, context managers and the data model: the language machinery behind clean, memory-friendly production code.",
    "objectives": [
     "Stream large inputs lazily with iterators and generator pipelines",
     "Write decorators with arguments that preserve function metadata",
     "Build context managers with classes and contextlib for reliable cleanup",
     "Use dunder methods so your own types behave like built-ins"
    ],
    "order": 1,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "pyp-types-structure",
    "title": "Types and Structure",
    "description": "Type hints, dataclasses, enums, immutability, project layout and composition-based design for code that stays maintainable as it grows.",
    "objectives": [
     "Annotate code with Optional, generics and Protocol so type checkers catch bugs early",
     "Model configuration and domain data with frozen dataclasses and enums",
     "Lay out a package with pyproject.toml and isolated virtual environments",
     "Apply composition and small interfaces instead of deep inheritance"
    ],
    "order": 2,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "pyp-reliability",
    "title": "Reliability: Testing, Errors and Logging",
    "description": "Test with pytest, design exception hierarchies, log in a structured way, and handle configuration and secrets defensively.",
    "objectives": [
     "Write fast, focused tests with pytest fixtures, parametrization and mocks",
     "Design custom exception hierarchies and translate low-level errors at boundaries",
     "Emit structured, levelled logs that are useful during an incident",
     "Load configuration and secrets safely and validate input defensively"
    ],
    "order": 3,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "pyp-performance-concurrency",
    "title": "Performance and Concurrency",
    "description": "Measure before optimising, choose the right data structures, cache wisely, pick the correct concurrency model, and design a small production service.",
    "objectives": [
     "Profile code with timeit and cProfile and reason about algorithmic complexity",
     "Choose among collections, heapq, bisect and sets to remove bottlenecks",
     "Cache pure computations safely with functools.lru_cache",
     "Choose between threads, processes and asyncio based on the workload and the GIL",
     "Plan a small production service covering structure, config, logging, tests and deployment"
    ],
    "order": 4,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   }
  ],
  "lessons": [
   {
    "id": "pyp-generators",
    "chapterId": "pyp-advanced-language",
    "title": "Iterators and Generators for Streaming Data",
    "order": 1,
    "summary": "Generators let you process arbitrarily large inputs one item at a time with constant memory.",
    "body": "## Why laziness matters\n\nYour service receives a 40 GB access log and someone asks \"how many 5xx errors per endpoint?\". If your first instinct is `lines = f.readlines()`, you have already lost: the process will be killed for memory long before the interesting work starts. The production answer is to process the data as a **stream**, one record at a time, and Python's tool for that is the generator.\n\n## The iterator protocol\n\nA `for` loop calls `iter()` on an object, then repeatedly calls `next()` on the result until `StopIteration` is raised. Anything with `__iter__` and `__next__` is an iterator. You rarely write that by hand, because a function containing `yield` becomes a **generator function**: calling it returns a generator object, and the body only runs when someone asks for the next value.\n\n```python\ndef countdown(n):\n    print(\"starting\")\n    while n > 0:\n        yield n\n        n -= 1\n    print(\"done\")\n\ngen = countdown(2)\nprint(\"created\")\nprint(next(gen))\nprint(next(gen))\nfor _ in gen:\n    pass\n```\n\n```text\ncreated\nstarting\n2\n1\ndone\n```\n\nNotice that \"starting\" prints after \"created\". Nothing runs until the first `next()`. Execution pauses at each `yield`, keeping all local variables alive, and resumes right after it.\n\n## Pipelines of generators\n\nThe real payoff is composition. Each stage takes an iterable and yields transformed items, so the whole pipeline holds only one record in memory at a time.\n\n```python\ndef read_lines(path):\n    with open(path, encoding=\"utf-8\") as f:\n        for line in f:          # file objects are lazy iterators\n            yield line.rstrip(\"\\n\")\n\ndef only_errors(lines):\n    for line in lines:\n        if \" 500 \" in line or \" 502 \" in line:\n            yield line\n\ndef endpoint(lines):\n    for line in lines:\n        yield line.split()[6]    # the request path in common log format\n\nfrom collections import Counter\n# nothing is read until Counter starts consuming\ncounts = Counter(endpoint(only_errors(read_lines(\"access.log\"))))\nprint(counts.most_common(3))\n```\n\nEach function is tiny, testable with a plain list as input, and reusable. That last point matters: because the stages accept any iterable, your unit tests pass `[\"line one\", \"line two\"]` and never touch the filesystem.\n\n> Tip: Design pipeline stages to accept an iterable and return a generator. Avoid taking a filename in the middle of the chain; only the first stage should know where data comes from.\n\n## Generator expressions\n\nFor one-liners, use a generator expression: parentheses instead of brackets.\n\n```python\ntotal = sum(len(line) for line in lines)      # no intermediate list\nhas_error = any(\"ERROR\" in line for line in lines)  # stops at the first match\n```\n\n`any` and `all` short-circuit, so with a generator they stop reading as soon as the answer is known. That is a real saving on a large stream.\n\n## itertools: the standard toolbox\n\nBefore you write a custom stage, check `itertools`. `islice` takes the first N items of any iterator, `chain` concatenates streams, and `batched` (Python 3.12+) groups items into tuples, ideal for bulk database inserts.\n\n```python\nfrom itertools import islice\n\ndef first(n, iterable):\n    return list(islice(iterable, n))\n\nprint(first(3, countdown(10)))\n```\n\n```text\nstarting\n[10, 9, 8]\n```\n\n## yield from and send\n\n`yield from other` delegates to a sub-generator, which is handy for flattening nested structures such as paginated API results: `for page in pages: yield from page[\"items\"]`. Generators can also receive values via `send()`, but in modern code that role is mostly taken by `async` and classes; reach for it only if you truly need a coroutine-style state machine.\n\n## Pitfalls\n\n> Mistake: Iterating a generator twice. A generator is exhausted after one pass; the second loop silently sees nothing.\n\n```python\nsquares = (x * x for x in range(3))\nprint(list(squares))\nprint(list(squares))\n```\n\n```text\n[0, 1, 4]\n[]\n```\n\nIf you need multiple passes, either keep a re-creatable source (a function that returns a fresh generator) or materialise it once with `list()` when the data is small.\n\n> Mistake: Calling `len()` or indexing a generator. They have no length and no random access. If you need either, you want a list, not a stream.\n\nAnother subtle trap is closing resources. A generator that opens a file inside a `with` block releases it when the generator finishes or is garbage collected. If a consumer abandons the generator halfway, call `.close()` (or let it fall out of scope) so the `with` block's cleanup runs promptly.\n\n## When not to use a generator\n\nGenerators trade convenience for laziness. If the data is small, a list is simpler, debuggable (you can print it) and re-iterable. Use generators when the input is large, unbounded (a socket, a queue), or expensive to produce and you may stop early. In production code, that describes more inputs than you might think: log files, database cursors, CSV exports and paginated APIs."
   },
   {
    "id": "pyp-decorators",
    "chapterId": "pyp-advanced-language",
    "title": "Decorators: Retry, Arguments and functools.wraps",
    "order": 2,
    "summary": "Decorators wrap functions to add cross-cutting behaviour like retries without touching the business logic.",
    "body": "## A decorator is just a function that returns a function\n\nThe `@` syntax is sugar. This:\n\n```python\n@log_calls\ndef fetch(url): ...\n```\n\nmeans exactly `fetch = log_calls(fetch)`. A decorator takes a callable and returns a replacement, usually a wrapper that does something before and after calling the original. This is the right place for cross-cutting concerns: retries, timing, authentication checks, caching, metrics. Business logic stays clean and each concern lives in one tested place.\n\n## The basic shape, and why wraps is mandatory\n\n```python\nimport functools\n\ndef log_calls(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f\"calling {func.__name__}\")\n        return func(*args, **kwargs)\n    return wrapper\n\n@log_calls\ndef add(a, b):\n    \"Add two numbers.\"\n    return a + b\n\nprint(add(1, 2))\nprint(add.__name__, \"-\", add.__doc__)\n```\n\n```text\ncalling add\n3\nadd - Add two numbers.\n```\n\nWithout `@functools.wraps(func)`, the name would be `wrapper` and the docstring would be gone. That breaks debuggers, log messages, documentation tools and frameworks that introspect names. `wraps` also sets `__wrapped__`, which lets tools reach the original function.\n\n> Important: Always use `functools.wraps` in a decorator. There is no downside, and the symptoms of forgetting it appear far from the cause.\n\nUse `*args, **kwargs` in the wrapper so it works for any signature, and always return the wrapped function's result. Forgetting `return` is the classic bug that makes every decorated function return `None`.\n\n## Decorators with arguments\n\nTo write `@retry(times=3)`, you need one more layer. `retry(times=3)` is a call that returns the real decorator.\n\n```python\nimport functools, time\n\ndef retry(times=3, delay=0.5, exceptions=(ConnectionError, TimeoutError)):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            for attempt in range(1, times + 1):\n                try:\n                    return func(*args, **kwargs)\n                except exceptions as exc:\n                    if attempt == times:\n                        raise                      # out of attempts: surface it\n                    wait = delay * 2 ** (attempt - 1)   # exponential backoff\n                    print(f\"attempt {attempt} failed ({exc}); retrying in {wait}s\")\n                    time.sleep(wait)\n        return wrapper\n    return decorator\n\ncalls = {\"n\": 0}\n\n@retry(times=3, delay=0.01)\ndef flaky_api():\n    calls[\"n\"] += 1\n    if calls[\"n\"] < 3:\n        raise ConnectionError(\"upstream reset\")\n    return \"ok\"\n\nprint(flaky_api())\n```\n\n```text\nattempt 1 failed (upstream reset); retrying in 0.01s\nattempt 2 failed (upstream reset); retrying in 0.02s\nok\n```\n\nThree decisions in that code are worth copying. First, retry only **specific exceptions** that are transient; retrying a `ValueError` just repeats a bug. Second, re-raise the original exception on the last attempt, with a bare `raise`, so the traceback stays intact. Third, use exponential backoff so you do not hammer a struggling service. In production, add random jitter so many clients do not retry in lockstep, and make sure the operation is **idempotent**; retrying a payment charge without an idempotency key can charge twice.\n\n> Tip: Make the sleep function a parameter (`sleep=time.sleep`) so tests can pass a fake and run instantly. Tests that really sleep are slow and flaky.\n\n## Class-based decorators and stacking\n\nWhen a decorator needs state, a class with `__call__` can be clearer than closures. Decorators can also stack; they apply from the bottom up.\n\n```python\n@timed\n@retry(times=2)\ndef sync_orders(): ...\n# equivalent to: sync_orders = timed(retry(times=2)(sync_orders))\n```\n\nHere `timed` measures the total time including retries. Swap the order and it would time each attempt separately; order is a design decision, so think about it.\n\n## Decorating methods and keeping the signature honest\n\nBecause the wrapper takes `*args`, it works on methods too; `self` is simply the first positional argument. For type checkers, annotate with `ParamSpec` and `TypeVar` (covered in the next chapter) so decorated functions keep their signatures instead of becoming `Callable[..., Any]`.\n\n## Registration decorators\n\nDecorators need not wrap anything. A decorator can register the function and return it unchanged, which is how most plugin systems and web frameworks map names to handlers.\n\n```python\nHANDLERS = {}\n\ndef handler(event_type):\n    def register(func):\n        HANDLERS[event_type] = func\n        return func          # unchanged\n    return register\n\n@handler(\"user.created\")\ndef send_welcome(event): ...\n```\n\n> Mistake: Decorating with a mutable default or shared state by accident. A counter defined in the outer decorator function is shared by every function decorated with it only if you place it there; create per-function state inside `decorator(func)`, not above it.\n\n## Summary\n\nA decorator is a function in, function out. Use `functools.wraps` every time, forward `*args, **kwargs`, return the result, and add one more nesting level when the decorator takes parameters. Keep decorators small and single-purpose, and inject collaborators like `sleep` so they stay testable."
   },
   {
    "id": "pyp-context-managers-datamodel",
    "chapterId": "pyp-advanced-language",
    "title": "Context Managers and the Data Model",
    "order": 3,
    "summary": "Context managers guarantee cleanup, and dunder methods let your classes plug into Python syntax.",
    "body": "## Cleanup you cannot forget\n\nEvery resource has a lifecycle: files are opened and closed, locks are acquired and released, transactions begin and commit or roll back. Code that relies on remembering to call `close()` leaks in the unhappy path. The `with` statement ties cleanup to a block of code, so it runs even if an exception is raised.\n\n## The protocol: __enter__ and __exit__\n\n```python\nimport time\n\nclass Timer:\n    def __init__(self, label, clock=time.perf_counter):\n        self.label = label\n        self.clock = clock\n        self.elapsed = None\n\n    def __enter__(self):\n        self.start = self.clock()\n        return self                    # bound by \"as\"\n\n    def __exit__(self, exc_type, exc, tb):\n        self.elapsed = self.clock() - self.start\n        print(f\"{self.label}: {self.elapsed:.3f}s\")\n        return False                   # do not swallow exceptions\n\nwith Timer(\"load\") as t:\n    sum(range(1_000_000))\n```\n\n```text\nload: 0.021s\n```\n\n(The number will differ on your machine.) `__exit__` receives the exception type, value and traceback, or three `None` values on success. Returning a truthy value **suppresses** the exception. That is occasionally what you want (a `suppress`-style helper) but is dangerous by default, so return `False` or `None` unless you have a clear reason.\n\nNotice the injected `clock`. A timer that hard-codes `time.perf_counter` cannot be tested deterministically; one that accepts a clock can be driven by a fake in tests.\n\n## contextlib.contextmanager\n\nA class is heavy when all you want is setup, yield, teardown. The `@contextmanager` decorator turns a generator into a context manager. Code before `yield` is `__enter__`; code after is `__exit__`.\n\n```python\nfrom contextlib import contextmanager\n\n@contextmanager\ndef transaction(conn):\n    try:\n        yield conn\n    except Exception:\n        conn.rollback()\n        raise\n    else:\n        conn.commit()\n```\n\n> Important: Wrap the `yield` in `try/finally` (or `try/except`) when cleanup must run on errors. If the body raises, the exception is thrown into your generator at the `yield` line; without a `try`, the code after `yield` never executes.\n\n## Useful tools in contextlib\n\n- `suppress(FileNotFoundError)` ignores a specific exception cleanly.\n- `ExitStack` manages a dynamic number of contexts, such as opening every file in a list and guaranteeing all are closed.\n- `redirect_stdout` captures printed output, which is handy in tests.\n- `closing(obj)` calls `.close()` for objects that have it but are not context managers.\n\n```python\nfrom contextlib import ExitStack\n\ndef merge(paths):\n    with ExitStack() as stack:\n        files = [stack.enter_context(open(p)) for p in paths]\n        for f in files:\n            yield from f\n```\n\nIf opening the third file fails, the first two are still closed. Doing that by hand takes a tangle of nested `try` blocks.\n\n## The data model: dunder methods\n\nPython syntax is a set of hooks. `len(x)` calls `x.__len__()`, `x[i]` calls `__getitem__`, `a + b` calls `__add__`, `with` calls `__enter__`. Implementing these makes your classes feel native.\n\n```python\nclass Page:\n    def __init__(self, items):\n        self._items = list(items)\n\n    def __len__(self):\n        return len(self._items)\n\n    def __getitem__(self, index):\n        return self._items[index]\n\n    def __repr__(self):\n        return f\"Page({self._items!r})\"\n\np = Page([\"a\", \"b\", \"c\"])\nprint(len(p), p[1], list(p), \"b\" in p)\nprint(p)\n```\n\n```text\n3 b ['a', 'b', 'c'] True\nPage(['a', 'b', 'c'])\n```\n\nDefining just `__len__` and `__getitem__` gave us iteration and `in` for free, through the old sequence protocol. \n\n## repr, eq and hash\n\n- Always define `__repr__`; it is what you see in logs and debuggers. Aim for something that looks like the constructor call.\n- `__str__` is the friendly version for end users; if absent, `str()` falls back to `__repr__`.\n- If you define `__eq__`, Python sets `__hash__` to `None`, making instances unhashable. Define both consistently, or use a frozen dataclass, which handles it correctly.\n- Return `NotImplemented` (not raise) from binary operators when the other type is unsupported, so Python can try the reflected operation.\n\n```python\nclass Money:\n    def __init__(self, cents):\n        self.cents = cents\n    def __add__(self, other):\n        if not isinstance(other, Money):\n            return NotImplemented\n        return Money(self.cents + other.cents)\n    def __eq__(self, other):\n        return isinstance(other, Money) and self.cents == other.cents\n    def __hash__(self):\n        return hash(self.cents)\n    def __repr__(self):\n        return f\"Money({self.cents})\"\n\nprint(Money(150) + Money(250))\nprint(Money(5) == Money(5), len({Money(5), Money(5)}))\n```\n\n```text\nMoney(400)\nTrue 1\n```\n\n> Mistake: Overloading operators for cleverness. `a + b` should mean something obvious. If a reader needs the class definition to guess what `+` does, use a named method instead.\n\nThe data model is the reason libraries like pandas and Django feel natural: they implement the hooks. Use it for types that genuinely behave like built-ins: collections, numbers, resources. For everything else, plain methods are clearer."
   },
   {
    "id": "pyp-type-hints",
    "chapterId": "pyp-types-structure",
    "title": "Type Hints: Optional, Generics and Protocol",
    "order": 1,
    "summary": "Type hints turn implicit contracts into checkable ones, catching a whole class of bugs before runtime.",
    "body": "## What hints are, and what they are not\n\nType hints are annotations that Python stores but does not enforce. Their value comes from tools: a checker such as mypy or pyright reads them and flags inconsistencies in CI, and editors use them for autocompletion and safe refactoring. On a codebase with more than one contributor, hints are documentation that cannot silently go stale.\n\nThe pragmatic stance: annotate every public function signature and every class attribute, let inference handle locals, and run a checker in CI. You do not need 100 percent coverage on day one; start with the modules that change most.\n\n```python\ndef total_cents(prices: list[float], tax_rate: float = 0.0) -> int:\n    return round(sum(prices) * (1 + tax_rate) * 100)\n```\n\nSince Python 3.9 you can write `list[float]` and `dict[str, int]` directly; since 3.10, `int | None` replaces `Optional[int]`.\n\n## Optional means \"might be None\"\n\n`str | None` is the single most valuable hint, because `None` is the source of the most common runtime crash in Python. The checker forces you to handle it.\n\n```python\ndef find_user(user_id: int) -> dict | None:\n    return USERS.get(user_id)\n\nuser = find_user(7)\nprint(user[\"name\"])      # checker error: user may be None\nif user is not None:\n    print(user[\"name\"])  # fine: narrowed to dict\n```\n\n> Mistake: Writing `name: str = None`. That lies; the type says str but the value is None. Write `name: str | None = None` and handle both cases.\n\n## Generics: write the logic once\n\nWhen a function works for any element type but relates input to output, use a `TypeVar`. A first-item helper should return the type of what is inside:\n\n```python\nfrom typing import TypeVar, Sequence\n\nT = TypeVar(\"T\")\n\ndef first_or(items: Sequence[T], default: T) -> T:\n    return items[0] if items else default\n\nn = first_or([1, 2, 3], 0)       # checker infers int\ns = first_or([\"a\"], \"\")          # checker infers str\n```\n\nPython 3.12 adds shorter syntax, `def first_or[T](items: Sequence[T], default: T) -> T`, with the same meaning. Generic classes work the same way: `class Repository(Generic[T])` gives you a `Repository[User]` that the checker knows returns `User` objects.\n\nPrefer abstract parameter types and concrete return types. Accept `Sequence`, `Iterable` or `Mapping` so callers can pass whatever they have; return a `list` or `dict` so callers know what they get.\n\n## Protocol: structural typing\n\nInheritance forces every implementation to import and subclass your base class. A `Protocol` instead describes the **shape** an object must have, and anything matching it is accepted. This is static duck typing, and it is excellent for decoupling.\n\n```python\nfrom typing import Protocol\n\nclass Notifier(Protocol):\n    def send(self, to: str, message: str) -> None: ...\n\nclass EmailNotifier:\n    def send(self, to: str, message: str) -> None:\n        print(f\"email to {to}: {message}\")\n\nclass FakeNotifier:\n    def __init__(self) -> None:\n        self.sent: list[tuple[str, str]] = []\n    def send(self, to: str, message: str) -> None:\n        self.sent.append((to, message))\n\ndef alert_oncall(notifier: Notifier, text: str) -> None:\n    notifier.send(\"oncall@example.com\", text)\n\nalert_oncall(EmailNotifier(), \"disk full\")\nfake = FakeNotifier()\nalert_oncall(fake, \"disk full\")\nprint(fake.sent)\n```\n\n```text\nemail to oncall@example.com: disk full\n[('oncall@example.com', 'disk full')]\n```\n\nNeither class mentions `Notifier`, yet both type-check. The function depends on a tiny interface that you own, so tests inject a fake without mocking libraries.\n\n> Tip: Define protocols at the point of use (in the module that consumes them), and keep them to one or two methods. Small protocols are easy to satisfy and hard to misuse.\n\n## Other hints worth knowing\n\n- `Callable[[int, str], bool]` types function parameters, such as callbacks and strategies.\n- `Literal[\"json\", \"csv\"]` restricts a value to specific constants and gives you exhaustive checking.\n- `TypedDict` describes the keys of a dictionary that comes from JSON, when you cannot convert it into a class yet.\n- `Final` marks a name that must not be reassigned.\n- `Any` switches the checker off for that value. Use `object` when you mean \"anything, but I will check before using it\".\n\n## Using a checker pragmatically\n\nRun `mypy --strict` on new code, and a looser configuration on legacy code with per-module overrides in `pyproject.toml`. Treat `# type: ignore` as a debt marker: always add the specific error code and a comment saying why. When a third-party library has no hints, a stub package (named `types-<library>`) often exists.\n\nRemember hints cost nothing at runtime but also protect nothing at runtime. Data that crosses a trust boundary, such as JSON from a request, still needs real validation; hints only describe what you believe has happened."
   },
   {
    "id": "pyp-dataclasses-enums",
    "chapterId": "pyp-types-structure",
    "title": "Dataclasses, Enums and Immutability",
    "order": 2,
    "summary": "Frozen dataclasses and enums give you validated, self-documenting domain objects with almost no boilerplate.",
    "body": "## Replace the boilerplate\n\nA plain class that holds data needs `__init__`, `__repr__` and `__eq__`, all tedious and easy to get subtly wrong. The `@dataclass` decorator generates them from annotated fields.\n\n```python\nfrom dataclasses import dataclass, field\n\n@dataclass\nclass Job:\n    name: str\n    retries: int = 3\n    tags: list[str] = field(default_factory=list)\n\nj = Job(\"nightly-export\")\nprint(j)\nprint(j == Job(\"nightly-export\"))\n```\n\n```text\nJob(name='nightly-export', retries=3, tags=[])\nTrue\n```\n\n> Mistake: Using a mutable default like `tags: list[str] = []`. Dataclasses refuse it with a ValueError, because every instance would share one list. Use `field(default_factory=list)`.\n\n## Frozen dataclasses and immutability\n\nMutable shared state is a leading source of bugs: something changes the object while another part of the program assumes it is stable. `@dataclass(frozen=True)` makes assignment raise `FrozenInstanceError` and, together with `eq=True`, generates `__hash__`, so instances can be dict keys or set members.\n\n```python\n@dataclass(frozen=True)\nclass Endpoint:\n    host: str\n    port: int = 443\n\ne = Endpoint(\"api.example.com\")\ntry:\n    e.port = 80\nexcept Exception as exc:\n    print(type(exc).__name__)\n\nfrom dataclasses import replace\nstaging = replace(e, host=\"staging.example.com\")\nprint(staging)\n```\n\n```text\nFrozenInstanceError\nEndpoint(host='staging.example.com', port=443)\n```\n\n`replace()` creates a modified copy, which is the immutable way to \"change\" a value. Note that frozen is shallow: a frozen dataclass holding a list still allows `obj.items.append(...)`. For true immutability, store a `tuple` or `frozenset`.\n\n## Validation with __post_init__\n\nThe generated `__init__` calls `__post_init__` afterwards, which is the place to validate and normalise. Failing fast at construction means an invalid object can never exist.\n\n```python\n@dataclass(frozen=True)\nclass Settings:\n    port: int\n    hosts: tuple[str, ...] = ()\n\n    def __post_init__(self):\n        if not 1 <= self.port <= 65535:\n            raise ValueError(f\"port out of range: {self.port}\")\n```\n\nIn a frozen class, to normalise a field inside `__post_init__` you must bypass the freeze with `object.__setattr__(self, \"name\", value)`. It looks hacky but is the documented approach, and is fine when used only in post-init.\n\n## Loading configuration into typed objects\n\nA realistic pattern: parse the config file into a dict, then convert it into a frozen dataclass once, at startup. The rest of the code receives a validated object, not a loose dictionary full of string keys.\n\n```python\n@dataclass(frozen=True)\nclass DbConfig:\n    host: str\n    port: int = 5432\n    pool_size: int = 5\n\n    @classmethod\n    def from_dict(cls, data: dict) -> \"DbConfig\":\n        return cls(**data)      # unknown keys raise TypeError: good\n\ncfg = DbConfig.from_dict({\"host\": \"db.internal\", \"pool_size\": 10})\nprint(cfg)\n```\n\n```text\nDbConfig(host='db.internal', port=5432, pool_size=10)\n```\n\nTypos in config keys fail loudly at startup instead of being silently ignored in production.\n\n## Enums: a closed set of choices\n\nStrings like `\"pending\"` scattered through the code invite typos that no tool catches. An `Enum` makes the allowed values explicit and checkable.\n\n```python\nfrom enum import Enum\n\nclass Status(Enum):\n    PENDING = \"pending\"\n    ACTIVE = \"active\"\n    CLOSED = \"closed\"\n\nprint(Status(\"active\"))\nprint(Status.ACTIVE.value)\nprint([s.name for s in Status])\ntry:\n    Status(\"archived\")\nexcept ValueError as exc:\n    print(exc)\n```\n\n```text\nStatus.ACTIVE\nactive\n['PENDING', 'ACTIVE', 'CLOSED']\n'archived' is not a valid Status\n```\n\nConverting external text with `Status(value)` doubles as validation. Compare members with `is` or `==`, never by their string value. Use `StrEnum` (3.11+) when members must behave as strings, for example when serialising to JSON, and `auto()` when the values do not matter.\n\n## When to use what\n\n- **dataclass**: structured data with behaviour kept small. Default to `frozen=True` unless you have a reason to mutate.\n- **NamedTuple**: lightweight, immutable, unpackable records, such as a `(lat, lon)` pair.\n- **TypedDict**: describing dictionaries you receive from outside.\n- **plain class**: when the object manages resources or complex invariants.\n\n> Tip: Add `slots=True` (3.10+) to a dataclass that you create in large numbers. It cuts per-instance memory and blocks accidental attribute typos.\n\nImmutable values, constructed validated and passed around freely, remove entire categories of defensive code and make concurrent programs far easier to reason about."
   },
   {
    "id": "pyp-project-structure",
    "chapterId": "pyp-types-structure",
    "title": "Project Layout, Dependencies and Composition",
    "order": 3,
    "summary": "Clean packages, isolated environments and composition-based design keep a codebase easy to change.",
    "body": "## A layout that scales\n\nA typical production project looks like this:\n\n```text\norders-service/\n  pyproject.toml\n  README.md\n  src/\n    orders/\n      __init__.py\n      config.py\n      domain.py\n      storage.py\n      api.py\n      __main__.py\n  tests/\n    test_domain.py\n    test_api.py\n```\n\nThe `src/` layout forces you to install the package before importing it, which catches packaging mistakes that a flat layout hides (such as tests passing only because the working directory happened to be on the path). Keep tests outside the package, mirroring its structure.\n\nGroup modules by **responsibility**, not by type: `domain.py` holds business rules with no I/O, `storage.py` talks to the database, `api.py` handles HTTP. Dependencies should point inward: the API depends on the domain; the domain depends on nothing.\n\n> Mistake: Circular imports (`a` imports `b`, `b` imports `a`). They are a design smell. Move the shared piece into a third module, or depend on a Protocol instead of the concrete class.\n\n## Virtual environments and pyproject.toml\n\nA **virtual environment** is an isolated directory containing its own Python interpreter links and installed packages. One per project prevents version conflicts between applications. The workflow in a terminal:\n\n```text\npython -m venv .venv\nsource .venv/bin/activate\npip install -e \".[dev]\"\n```\n\n`pyproject.toml` is the single source of truth for project metadata, dependencies and tool configuration:\n\n```text\n[project]\nname = \"orders-service\"\nversion = \"1.4.0\"\nrequires-python = \">=3.11\"\ndependencies = [\"httpx>=0.27,<1.0\"]\n\n[project.optional-dependencies]\ndev = [\"pytest\", \"mypy\", \"ruff\"]\n\n[tool.pytest.ini_options]\ntestpaths = [\"tests\"]\n```\n\nDeclare **ranges** for libraries (so they stay compatible with others) but **pin exact versions** for applications you deploy, using a lock file generated by a tool such as pip-tools, uv or Poetry. Reproducible installs mean the build you tested is the build you ship. Separate runtime dependencies from development ones, and keep the runtime list short, since every dependency is a security and maintenance liability.\n\n## Composition over inheritance\n\nInheritance couples a subclass to its parent's internals, and deep hierarchies become brittle. Composition builds behaviour by giving an object collaborators.\n\n```python\nclass OrderService:\n    def __init__(self, repo, notifier, clock):\n        self._repo = repo\n        self._notifier = notifier\n        self._clock = clock\n\n    def place(self, order):\n        order.placed_at = self._clock()\n        self._repo.save(order)\n        self._notifier.send(order.email, \"Order received\")\n```\n\nThis class does not know whether `repo` is PostgreSQL or a dictionary, nor whether `notifier` sends email or records calls. That is the **Dependency Inversion** idea from SOLID: high-level policy depends on abstractions (a Protocol from the previous lessons), and concrete details are supplied from outside, usually in one place called the composition root, such as `main()`.\n\nThe other SOLID principles translate well to Python in practical terms:\n\n- **Single responsibility**: a module or class has one reason to change. If a description needs \"and\", split it.\n- **Open/closed**: add behaviour by adding code (a new plugin) rather than editing a growing `if/elif` chain.\n- **Interface segregation**: small protocols with one or two methods.\n- **Liskov substitution**: any implementation of a protocol must be usable where the protocol is expected without surprises.\n\n## A plugin registry\n\nOpen/closed in practice: a registry of exporters that new formats join without touching the dispatcher.\n\n```python\nEXPORTERS = {}\n\ndef exporter(name):\n    def register(cls):\n        EXPORTERS[name] = cls\n        return cls\n    return register\n\n@exporter(\"csv\")\nclass CsvExporter:\n    def export(self, rows):\n        return \"\\n\".join(\",\".join(map(str, r)) for r in rows)\n\ndef export(name, rows):\n    try:\n        cls = EXPORTERS[name]\n    except KeyError:\n        raise ValueError(f\"unknown exporter {name!r}; known: {sorted(EXPORTERS)}\") from None\n    return cls().export(rows)\n\nprint(export(\"csv\", [(1, 2), (3, 4)]))\n```\n\n```text\n1,2\n3,4\n```\n\nAdding a JSON exporter means writing one decorated class. The helpful error message listing known names is a small touch that saves real debugging time.\n\n## Keep it proportionate\n\n> Important: Do not build abstractions before you have two real implementations. A Protocol with a single implementation and no test double is just indirection. Start concrete, extract an interface when the second use appears.\n\nGood structure is judged by how cheaply you can make the next change: swap a database, add an export format, test business rules without a network. Composition, small interfaces and validated typed configuration are the habits that keep that cost low."
   },
   {
    "id": "pyp-testing-pytest",
    "chapterId": "pyp-reliability",
    "title": "Testing with pytest: Fixtures, Parametrize and Mocks",
    "order": 1,
    "summary": "Good tests are small, deterministic and isolate your logic from slow or flaky dependencies.",
    "body": "## What tests are for\n\nTests are how you change production code without fear. A good suite is fast (seconds, not minutes), deterministic (same result every run) and focused (a failure tells you where the bug is). The most common way suites rot is slow, flaky tests that depend on the network, the clock or shared state, so most of the craft is about **isolating** your logic from those things.\n\n## pytest basics\n\npytest discovers files named `test_*.py` and functions named `test_*`. You write plain `assert`; on failure pytest shows the values on both sides.\n\n```python\n# tests/test_pricing.py\nfrom orders.pricing import apply_discount\n\ndef test_discount_reduces_price():\n    assert apply_discount(1000, percent=10) == 900\n\ndef test_discount_rejects_negative_percent():\n    import pytest\n    with pytest.raises(ValueError, match=\"percent\"):\n        apply_discount(1000, percent=-5)\n```\n\nStructure each test as **arrange, act, assert**: set up inputs, call one thing, check the outcome. One behaviour per test, and name tests after the behaviour (`test_expired_token_is_rejected`) so a failing name reads like a bug report.\n\n## Parametrize: many cases, one test\n\nWhen the logic is the same and only the data varies, do not copy and paste tests.\n\n```python\nimport pytest\n\n@pytest.mark.parametrize(\n    \"raw, expected\",\n    [\n        (\"10\", 10),\n        (\" 7 \", 7),\n        (\"0\", 0),\n    ],\n)\ndef test_parse_int(raw, expected):\n    assert parse_int(raw) == expected\n```\n\nEach row runs as a separate test with its own pass/fail, so one failing case does not hide the others. Add edge cases such as empty strings, boundaries and unicode; this is where bugs hide.\n\n## Fixtures: reusable setup\n\nA fixture is a function that provides a dependency to tests that name it as a parameter. Code after `yield` is teardown.\n\n```python\nimport pytest\n\n@pytest.fixture\ndef repo():\n    r = InMemoryRepo()\n    r.save(Order(id=1, total=500))\n    yield r\n    r.clear()\n\ndef test_find_order(repo):\n    assert repo.get(1).total == 500\n```\n\nFixtures replace the setUp/tearDown methods of older frameworks, compose (a fixture can request another), and have scopes: `function` (default, fresh each test), `module` or `session` for expensive setup. Prefer the default scope; shared state between tests is the root of order-dependent failures. Built-in fixtures include `tmp_path` (a throwaway directory), `monkeypatch` and `capsys` (captured output).\n\n> Tip: Put shared fixtures in `tests/conftest.py`; pytest loads it automatically, with no imports needed.\n\n## Test doubles and mocking\n\nYour `charge_customer` function should not call a real payment API in a test. Replace the dependency with a double. If you designed with composition (previous chapter), the simplest double is a hand-written fake passed in:\n\n```python\nclass FakeGateway:\n    def __init__(self):\n        self.charges = []\n    def charge(self, customer_id, cents):\n        self.charges.append((customer_id, cents))\n        return \"ok\"\n\ndef test_checkout_charges_total():\n    gateway = FakeGateway()\n    checkout(gateway, customer_id=7, cart=[300, 200])\n    assert gateway.charges == [(7, 500)]\n```\n\nWhen you cannot inject, use `unittest.mock` or pytest's `monkeypatch` to replace an attribute for one test:\n\n```python\nfrom unittest.mock import Mock\n\ndef test_retries_on_timeout():\n    api = Mock()\n    api.get.side_effect = [TimeoutError(), {\"id\": 1}]   # fail once, then succeed\n    result = fetch_with_retry(api, \"/users/1\", sleep=lambda s: None)\n    assert result == {\"id\": 1}\n    assert api.get.call_count == 2\n\ndef test_clock_is_frozen(monkeypatch):\n    monkeypatch.setattr(\"orders.service.time.time\", lambda: 1_700_000_000)\n    assert make_receipt().timestamp == 1_700_000_000\n```\n\n`side_effect` with a list returns or raises each item in turn, which is perfect for simulating flaky services. Patch the name **where it is looked up** (in the module that uses it), not where it is defined; this is the most common mocking mistake.\n\n> Mistake: Over-mocking. If a test replaces every collaborator and asserts on call order, it mirrors the implementation and breaks on every refactor while catching no bugs. Mock at the boundaries (network, disk, clock) and use real objects for your own logic.\n\n## What to test, and how much\n\nAim most tests at pure logic (fast unit tests), a smaller number at components working together with a real database or file in a temp directory (integration tests), and very few end-to-end. Test behaviour through the public interface rather than private helpers. Always add a regression test when you fix a bug: reproduce the failure first, then fix it.\n\nCoverage tools report which lines executed, not whether the assertions are meaningful. Treat a number like 85 percent as a smoke detector for untested areas, not a goal in itself.\n\n## Running it\n\n```text\npytest -q                      # run everything\npytest tests/test_pricing.py   # one file\npytest -k \"discount\"           # tests matching a name\npytest -x --lf                 # stop at first failure, rerun last failures\n```\n\nMake the suite part of CI so no change merges red. In the exercises in this course, you will use plain assert statements in ordinary functions; the habits (arrange, act, assert, inject dependencies) transfer directly."
   },
   {
    "id": "pyp-errors-logging",
    "chapterId": "pyp-reliability",
    "title": "Error Handling Strategy and Structured Logging",
    "order": 2,
    "summary": "Custom exception hierarchies and structured logs make failures diagnosable instead of mysterious.",
    "body": "## Decide who handles an error\n\nEvery exception should be handled at the level that knows what to do about it. Low-level code (a parser, a database wrapper) usually cannot decide; it should raise. The top of an operation, such as a request handler or job runner, decides: return a 4xx, retry, alert, or exit. Catching an exception deep in the stack only to print it and continue turns a loud failure into silent data corruption.\n\n> Mistake: `except Exception: pass`. It hides bugs, including typos that raise NameError. Catch the narrowest exception you can meaningfully handle, and if you must catch broadly (at a top-level boundary), log with the traceback.\n\n## Custom exception hierarchies\n\nDefine one base exception for your application, then subclasses for categories callers might handle differently.\n\n```python\nclass OrderError(Exception):\n    \"Base class for everything this package raises on purpose.\"\n\nclass ValidationError(OrderError):\n    pass\n\nclass PaymentDeclined(OrderError):\n    def __init__(self, order_id, reason):\n        super().__init__(f\"order {order_id} declined: {reason}\")\n        self.order_id = order_id\n        self.reason = reason\n\nclass UpstreamError(OrderError):\n    def __init__(self, message, status=None):\n        super().__init__(message)\n        self.status = status\n\n    @property\n    def retryable(self):\n        return self.status is None or self.status >= 500\n```\n\nCallers can now write `except PaymentDeclined` for one case or `except OrderError` for any failure from your code, while genuine bugs (`KeyError`, `TypeError`) stay distinguishable. Carry **data** on the exception (order id, status) rather than forcing handlers to parse message strings.\n\n## Translate at boundaries, keep the cause\n\nWhen a low-level error crosses a layer, convert it into something meaningful to the caller but retain the original with `raise ... from`.\n\n```python\ndef load_user(client, user_id):\n    try:\n        return client.get(f\"/users/{user_id}\")\n    except ConnectionError as exc:\n        raise UpstreamError(\"user service unreachable\") from exc\n```\n\nThe traceback then shows both: \"The above exception was the direct cause of the following exception\". Use `from None` only when the original adds noise, for example translating a `KeyError` into a friendlier message.\n\n## try, except, else, finally\n\n- `else` runs only if no exception occurred; put code there that should not be protected by the `except`.\n- `finally` always runs; use it (or a context manager) for cleanup.\n- A bare `raise` inside `except` re-raises the active exception with its traceback intact.\n\n```python\ntry:\n    value = int(raw)\nexcept ValueError:\n    value = None\nelse:\n    audit.record(value)     # an error here is not misreported as a parse error\n```\n\nPrefer asking permission less: EAFP (\"easier to ask forgiveness than permission\") means trying the operation and catching the failure, which also avoids race conditions between a check and the action.\n\n## Logging: levels and loggers\n\nNever use `print` in services. The `logging` module gives you levels, destinations and context. Create one logger per module with `logging.getLogger(__name__)`, and configure handlers **once**, in the application entry point, never in library code.\n\n- `DEBUG`: detail for developers, off in production.\n- `INFO`: normal milestones (job started, 120 rows processed).\n- `WARNING`: unexpected but handled (retrying, fallback used).\n- `ERROR`: an operation failed.\n- `CRITICAL`: the service cannot continue.\n\n```python\nimport logging\nlog = logging.getLogger(__name__)\n\ndef process(order_id):\n    log.info(\"processing order\", extra={\"order_id\": order_id})\n    try:\n        charge(order_id)\n    except PaymentDeclined:\n        log.warning(\"payment declined\", extra={\"order_id\": order_id})\n    except Exception:\n        log.exception(\"unexpected failure\", extra={\"order_id\": order_id})\n        raise\n```\n\n`log.exception` logs at ERROR and appends the traceback; call it inside an `except` block. Pass values as arguments (`log.info(\"got %s rows\", n)`) rather than f-strings, so formatting is skipped when the level is disabled. Do not log **and** re-raise at every layer, or one failure produces ten log entries; log where you handle it.\n\n## Structured logging\n\nPlain text logs are readable by humans but hard for machines. When thousands of lines per minute flow into a log platform, you want to filter by `order_id=812` or count `level=ERROR` per service. So emit **JSON, one object per line**, with consistent field names.\n\n```python\nimport json, logging\n\nclass JsonFormatter(logging.Formatter):\n    def format(self, record):\n        payload = {\n            \"level\": record.levelname,\n            \"logger\": record.name,\n            \"message\": record.getMessage(),\n        }\n        for key in (\"order_id\", \"duration_ms\"):\n            if hasattr(record, key):\n                payload[key] = getattr(record, key)\n        return json.dumps(payload)\n\nhandler = logging.StreamHandler()\nhandler.setFormatter(JsonFormatter())\nlogging.basicConfig(level=logging.INFO, handlers=[handler])\nlogging.getLogger(\"orders\").info(\"shipped\", extra={\"order_id\": 812})\n```\n\n```text\n{\"level\": \"INFO\", \"logger\": \"orders\", \"message\": \"shipped\", \"order_id\": 812}\n```\n\nAlso include a **correlation id** (a request id passed through the call chain, typically stored in a `contextvars.ContextVar`) so you can reconstruct everything that happened for one request across services.\n\n> Important: Never log secrets or personal data: passwords, tokens, full card numbers. Redact before logging, and treat log storage as less protected than your database."
   },
   {
    "id": "pyp-config-defensive",
    "chapterId": "pyp-reliability",
    "title": "Configuration, Secrets and Defensive Programming",
    "order": 3,
    "summary": "Keep config out of code, secrets out of logs, and validate everything that crosses a boundary.",
    "body": "## Separate configuration from code\n\nThe same build should run in development, staging and production, differing only in configuration: database URLs, feature flags, timeouts. This is the twelve-factor principle, and the practical implementation is **environment variables** read once at startup into a typed object.\n\n```python\nimport os\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Settings:\n    database_url: str\n    timeout_s: float = 5.0\n    debug: bool = False\n\n    @classmethod\n    def from_env(cls, env=os.environ):\n        missing = [k for k in (\"DATABASE_URL\",) if k not in env]\n        if missing:\n            raise RuntimeError(f\"missing required environment variables: {missing}\")\n        return cls(\n            database_url=env[\"DATABASE_URL\"],\n            timeout_s=float(env.get(\"TIMEOUT_S\", \"5\")),\n            debug=env.get(\"DEBUG\", \"\").lower() in {\"1\", \"true\", \"yes\"},\n        )\n\nsettings = Settings.from_env({\"DATABASE_URL\": \"postgres://db/app\", \"DEBUG\": \"true\"})\nprint(settings)\n```\n\n```text\nSettings(database_url='postgres://db/app', timeout_s=5.0, debug=True)\n```\n\nThree details deserve attention. The environment is a **parameter** (`env=os.environ`) so tests pass a plain dict. Environment variables are always strings, so convert explicitly; `bool(\"false\")` is `True`, a classic bug. And the code **fails at startup** if a required value is missing, which is far better than crashing at 3 a.m. on the first request that needs it.\n\nA layered approach works well: defaults in code, then a config file for non-sensitive settings, then environment variables overriding both. Whatever the sources, produce one validated, immutable object and pass it down; avoid reading `os.environ` all over the codebase.\n\n## Secrets\n\nSecrets are API keys, passwords, signing keys and tokens. The rules are simple and non-negotiable:\n\n- **Never commit them** to version control, even in a private repository or \"temporarily\". History is forever. If one leaks, rotate it; deleting the commit is not enough.\n- Inject them at runtime through environment variables or a secrets manager provided by your platform.\n- Keep `.env` files used for local development in `.gitignore`, and commit a `.env.example` with fake values to document what is needed.\n- Hide them from logs and reprs. A frozen dataclass prints every field in `repr`, which ends up in logs. Exclude sensitive fields:\n\n```python\nfrom dataclasses import dataclass, field\n\n@dataclass(frozen=True)\nclass Credentials:\n    user: str\n    password: str = field(repr=False)\n\nprint(Credentials(\"svc\", \"hunter2\"))\n```\n\n```text\nCredentials(user='svc')\n```\n\n- Give each service the least privilege it needs, and make secrets rotatable by reading them at startup (or on refresh) rather than baking them into images.\n\n## Defensive programming at boundaries\n\nTrust nothing that crosses a boundary: user input, HTTP bodies, files, environment variables, other services' responses. Validate **once, at the edge**, convert into typed internal objects, and then let the inside of your program assume those invariants hold.\n\n```python\ndef parse_quantity(raw):\n    try:\n        qty = int(raw)\n    except (TypeError, ValueError):\n        raise ValidationError(f\"quantity must be an integer, got {raw!r}\") from None\n    if not 1 <= qty <= 1000:\n        raise ValidationError(f\"quantity out of range: {qty}\")\n    return qty\n```\n\nPractical habits that pay off:\n\n- **Fail fast and loudly.** An error at the point of the mistake is cheap; corrupted data discovered next week is not.\n- **Use timeouts everywhere** you call out. A network call without a timeout can hang a worker forever.\n- **Never use mutable default arguments.** `def add(item, bucket=[])` shares one list across calls. Use `None` and create the list inside.\n- **Avoid `assert` for validation.** Assertions are stripped when Python runs with `-O`. Use them for internal invariants and tests, and raise real exceptions for input checks.\n- **Make operations idempotent** where retries are possible, so repeating them is harmless.\n- **Prefer explicit over clever**: `dict.get` with a default, `pathlib` over string path concatenation, parameterised queries over string-built SQL.\n\n> Mistake: Building SQL with f-strings. `f\"SELECT * FROM users WHERE name = '{name}'\"` is an injection vulnerability. Pass values as parameters: `cur.execute(\"SELECT * FROM users WHERE name = %s\", (name,))`.\n\n## Degrade gracefully\n\nDecide in advance what happens when a dependency fails. Can you serve cached data? Skip the recommendation widget but still show the order page? Return a clear 503 with a retry hint? Circuit breakers, fallbacks and bounded queues are all expressions of the same idea: a partial failure should not become a total outage. Write these decisions down, test the failure paths with fakes that raise, and your reliability will come from design rather than luck."
   },
   {
    "id": "pyp-measure-structures",
    "chapterId": "pyp-performance-concurrency",
    "title": "Measure First: Profiling, Complexity and Data Structures",
    "order": 1,
    "summary": "Find the real bottleneck with measurements, then fix it with a better algorithm or data structure.",
    "body": "## Rule one: measure\n\nProgrammers are famously bad at guessing where time goes. The disciplined loop is: define a performance target, measure, find the hot spot, change one thing, measure again. Without the first and last measurement you are only rearranging code.\n\n## Micro-benchmarks with timeit\n\n`timeit` runs a snippet many times and avoids common timing mistakes. Use it to compare two small alternatives.\n\n```python\nimport timeit\n\nsetup = \"data = list(range(10_000)); s = set(data)\"\nprint(\"list:\", timeit.timeit(\"9_999 in data\", setup=setup, number=2_000))\nprint(\"set: \", timeit.timeit(\"9_999 in s\", setup=setup, number=2_000))\n```\n\n```text\nlist: 0.21\nset:  0.0001\n```\n\n(Your numbers will differ; the ratio is the lesson.) Use `timeit.repeat` and take the **minimum**, since slower runs reflect noise from other processes rather than your code.\n\n## Profiling whole programs with cProfile\n\nWhen you do not know where the time goes, use a profiler. `cProfile` records how many times each function is called and how long it takes.\n\n```python\nimport cProfile, pstats\n\ndef main():\n    build_report(load_orders())\n\nprofiler = cProfile.Profile()\nprofiler.runcall(main)\npstats.Stats(profiler).sort_stats(\"cumulative\").print_stats(10)\n```\n\nor from a terminal: `python -m cProfile -s cumulative app.py`. Read the output with two columns in mind: **tottime** (time inside the function itself) and **cumtime** (including everything it calls). A function with huge cumtime but small tottime is just a caller; follow it down. A tiny function with millions of calls and large tottime is your hot loop. For memory questions, `tracemalloc` reports which lines allocate the most.\n\n> Tip: Profile with realistic data. A fast query against ten rows tells you nothing about ten million.\n\n## Algorithmic complexity in practice\n\nBig-O describes how cost grows with input size. Constant factors matter for small inputs, but for production-sized data the shape of the curve dominates.\n\n- **O(1)**: dict and set lookup, list append, `deque` pops at either end.\n- **O(log n)**: binary search with `bisect`, heap push and pop.\n- **O(n)**: scanning a list, `x in list`, `list.insert(0, x)`.\n- **O(n log n)**: `sorted`.\n- **O(n^2)**: nested loops over the same data, which is the usual culprit when \"it worked fine in testing\".\n\nA realistic example: matching 50,000 orders against 50,000 customers.\n\n```python\n# O(n * m): scans the whole customer list for every order\ndef match_slow(orders, customers):\n    return [o for o in orders if o[\"customer_id\"] in [c[\"id\"] for c in customers]]\n\n# O(n + m): build a set once, then constant-time lookups\ndef match_fast(orders, customers):\n    ids = {c[\"id\"] for c in customers}\n    return [o for o in orders if o[\"customer_id\"] in ids]\n```\n\nThe first version also rebuilds the inner list for every order. Hoisting work out of the loop and replacing a list with a set often yields a 1000x improvement without any cleverness.\n\n## Data structures from the standard library\n\nPicking the right container is the cheapest optimisation there is.\n\n- `collections.deque`: fast appends and pops at both ends. Use it for queues; `list.pop(0)` is O(n). `deque(maxlen=100)` keeps a sliding window of the latest 100 items automatically.\n- `collections.Counter`: counting hashable items, with `most_common(n)`.\n- `collections.defaultdict`: grouping without `if key not in d` boilerplate.\n- `heapq`: a priority queue. `heapq.nlargest(3, items, key=...)` finds the top few without sorting everything.\n- `bisect`: binary search on sorted lists, for lookups and for inserting while keeping order.\n\n```python\nimport heapq, bisect\nfrom collections import Counter, defaultdict, deque\n\nlatencies = [120, 80, 400, 95, 310, 150]\nprint(heapq.nlargest(3, latencies))\n\nrecent = deque(maxlen=3)\nfor value in latencies:\n    recent.append(value)\nprint(list(recent))\n\nbreaks = [60, 70, 80, 90]\nprint(\"FDCBA\"[bisect.bisect_right(breaks, 85)])\n\nby_status = defaultdict(list)\nfor code, path in [(500, \"/a\"), (404, \"/b\"), (500, \"/c\")]:\n    by_status[code].append(path)\nprint(dict(by_status), Counter(c for c, _ in [(500, 1), (404, 2), (500, 3)]).most_common(1))\n```\n\n```text\n[400, 310, 150]\n[95, 310, 150]\nB\n{500: ['/a', '/c'], 404: ['/b']} [(500, 2)]\n```\n\n## Cheap wins in everyday Python\n\n- Build strings with `\"\".join(parts)`, not repeated `+=` in a loop.\n- Use comprehensions and built-ins (`sum`, `any`, `max`) over manual loops; they run in C.\n- Avoid repeated attribute lookups and function calls in the innermost loop only after the profiler points there.\n- For numeric crunching on large arrays, move to NumPy rather than tuning pure Python.\n- Move invariant work (compiling a regex, parsing config) out of loops: `pattern = re.compile(...)` once.\n\n> Mistake: Optimising before profiling. Readability is a feature; sacrifice it only for a measured, meaningful gain, and leave a comment with the measurement so the next reader knows why the code is unusual."
   },
   {
    "id": "pyp-caching-concurrency",
    "chapterId": "pyp-performance-concurrency",
    "title": "Caching and Concurrency: Threads, Processes, asyncio",
    "order": 2,
    "summary": "Cache pure results with lru_cache and match the concurrency model to whether you are waiting or computing.",
    "body": "## Caching with functools.lru_cache\n\nIf a function is **pure** (same arguments always give the same result, no side effects) and called repeatedly with the same inputs, remember the answers. `lru_cache` does that with a bounded cache that evicts the least recently used entries.\n\n```python\nfrom functools import lru_cache\n\ncalls = 0\n\n@lru_cache(maxsize=256)\ndef exchange_rate(currency):\n    global calls\n    calls += 1\n    return {\"EUR\": 1.08, \"GBP\": 1.27}.get(currency, 1.0)   # imagine an API call\n\nfor c in [\"EUR\", \"GBP\", \"EUR\", \"EUR\"]:\n    exchange_rate(c)\nprint(calls, exchange_rate.cache_info())\n```\n\n```text\n2 CacheInfo(hits=2, misses=2, maxsize=256, currsize=2)\n```\n\n`cache_info()` shows hits and misses, which is how you verify the cache earns its keep, and `cache_clear()` resets it. Rules to follow:\n\n- Arguments must be **hashable** (no lists or dicts).\n- Always set a `maxsize` for unbounded input spaces. `maxsize=None` grows forever and is a memory leak when the keys are user-controlled.\n- Never cache functions with side effects, and be careful with data that goes stale: exchange rates change. For expiry, store a timestamp alongside the value, or use a library that supports time-to-live.\n- On methods, the cache holds a reference to `self`, keeping instances alive. Prefer caching module-level functions.\n\n## Understanding the GIL\n\nCPython has a **Global Interpreter Lock**: only one thread executes Python bytecode at a time. This keeps memory management simple and safe, but it has a consequence: threads do not speed up CPU-bound pure Python code. The lock is released while a thread waits for I/O (network, disk, sleep) and inside many C extensions, so threads do help when the work is mostly waiting. (Recent Python versions offer an optional free-threaded build, but the mainstream advice below still holds for most deployments.)\n\n## Choosing the model\n\nFirst classify the workload.\n\n- **I/O-bound**: mostly waiting on networks, databases, disks. Examples: calling 200 APIs, downloading files.\n- **CPU-bound**: mostly computing. Examples: image resizing, parsing and hashing large data, number crunching.\n\nThen choose:\n\n- **threading / ThreadPoolExecutor**: I/O-bound work with blocking libraries. Simple, moderate overhead, shared memory (so you must protect shared data with locks or, better, avoid sharing).\n- **asyncio**: I/O-bound work at high concurrency (thousands of connections) with async-aware libraries. One thread, cooperative switching at `await`. Lowest overhead per task, but the whole call chain must be async, and one blocking call stalls everything.\n- **multiprocessing / ProcessPoolExecutor**: CPU-bound work. Separate processes, separate GILs, true parallelism, but data must be pickled between processes and start-up has a cost.\n\n```python\nfrom concurrent.futures import ThreadPoolExecutor\nimport urllib.request\n\ndef fetch(url):\n    with urllib.request.urlopen(url, timeout=5) as resp:\n        return resp.status\n\nwith ThreadPoolExecutor(max_workers=16) as pool:\n    statuses = list(pool.map(fetch, urls))     # 16 requests in flight at once\n```\n\nSwap in `ProcessPoolExecutor` for CPU-heavy functions and the same `map` interface applies, which makes it easy to try both and measure.\n\n## An asyncio example\n\nThe same job with asyncio, using a semaphore to cap concurrency so you do not overwhelm the target service:\n\n```python\nimport asyncio\n\nasync def fetch(client, url, sem):\n    async with sem:                       # at most 10 at a time\n        response = await client.get(url, timeout=5)\n        return response.status_code\n\nasync def main(urls):\n    sem = asyncio.Semaphore(10)\n    async with make_client() as client:\n        return await asyncio.gather(*(fetch(client, u, sem) for u in urls))\n\nstatuses = asyncio.run(main(urls))\n```\n\n`await` marks the points where the task may pause and let others run. Using `time.sleep` or a blocking database driver inside a coroutine freezes the entire event loop; use `await asyncio.sleep` and async libraries, or push blocking calls into a thread with `asyncio.to_thread`.\n\n> Important: Always bound concurrency and always set timeouts. Unlimited tasks against a slow dependency exhaust memory and sockets, and a missing timeout turns one slow call into a stuck service.\n\n## Shared state and race conditions\n\nThreads that update shared data can interleave in the middle of an operation. `counter += 1` is a read, an add and a write; two threads can both read the same value and lose an update. Protect shared state with `threading.Lock`, or better, communicate through a `queue.Queue`, which is thread-safe, and keep each worker's data private. Processes avoid the problem by not sharing memory at all, at the cost of serialising messages.\n\n> Mistake: Reaching for concurrency first. Fix the algorithm and add caching before adding threads; concurrency multiplies complexity, makes bugs non-deterministic and rarely rescues an O(n^2) loop.\n\n## Decision shortcut\n\nWaiting on many network calls with ordinary libraries: threads. Thousands of connections or an async framework: asyncio. Heavy computation: processes, or a vectorised library such as NumPy. Not sure: measure a small prototype with realistic load."
   },
   {
    "id": "pyp-capstone-service",
    "chapterId": "pyp-performance-concurrency",
    "title": "Capstone: Designing a Small Production Service",
    "order": 3,
    "summary": "Bring structure, configuration, logging, tests and a deployment checklist together in one small service.",
    "body": "## The scenario\n\nYou are asked to build a **webhook relay**: it receives events from a payment provider over HTTP, validates a signature, stores the event, and forwards it to internal consumers with retries. It is small, but it touches everything this course covered. Here is how a senior engineer lays it out.\n\n## Structure: pure core, thin edges\n\n```text\nrelay/\n  pyproject.toml\n  Dockerfile\n  src/relay/\n    config.py      # frozen Settings dataclass, from_env()\n    logging_setup.py\n    domain.py      # Event dataclass, signature check, routing rules (pure)\n    forwarder.py   # retry + HTTP client wrapper\n    store.py       # persistence behind a Protocol\n    app.py         # HTTP handlers, wiring\n    __main__.py    # composition root\n  tests/\n    test_domain.py\n    test_forwarder.py\n    test_app.py\n```\n\nThe key idea is a **pure core**: `domain.py` has no network, no clock, no global state, so it is trivial to test exhaustively. Everything with side effects sits at the edges behind small interfaces.\n\n```python\n# domain.py\nimport hashlib, hmac\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Event:\n    id: str\n    type: str\n    payload: dict\n\ndef valid_signature(secret: bytes, body: bytes, header: str) -> bool:\n    expected = hmac.new(secret, body, hashlib.sha256).hexdigest()\n    return hmac.compare_digest(expected, header)    # constant-time compare\n```\n\nNote `hmac.compare_digest`: comparing secrets with `==` leaks timing information. Security details like this are part of production quality.\n\n## The composition root\n\nAll wiring happens in one place, so the rest of the code receives its dependencies by argument.\n\n```python\n# __main__.py\ndef main():\n    settings = Settings.from_env()\n    configure_logging(settings.log_level)\n    store = SqlStore(settings.database_url)\n    forwarder = Forwarder(settings.targets, timeout=settings.timeout_s)\n    app = build_app(settings, store, forwarder)\n    serve(app, port=settings.port)\n```\n\nIn tests you call `build_app(Settings(...), FakeStore(), FakeForwarder())` and never need a database or network.\n\n## Configuration and logging\n\nSettings load once at startup from environment variables, validate eagerly, and are immutable. The secret signing key arrives through the environment, never the repository, and is excluded from `repr`. Logging is configured once in `main`, emitting JSON lines with `event_id`, `type` and a per-request correlation id. You log at INFO when an event is accepted and forwarded, WARNING on a retry, and ERROR with a traceback when forwarding finally fails. You never log the raw payload, which may contain personal data.\n\n## Reliability decisions\n\nWrite these down before coding; they are the design.\n\n- **Idempotency**: providers resend events. Store the event id with a unique constraint, and treat a duplicate as success so downstream effects happen once.\n- **Retries**: the forwarder retries transient errors with exponential backoff and jitter, up to a limit, using the decorator from chapter one. After the limit the event goes to a dead-letter table for manual replay rather than being lost.\n- **Timeouts**: every outbound call has one. The inbound handler responds quickly (acknowledge, then process) so the provider does not time out and resend.\n- **Backpressure**: a bounded queue between receiving and forwarding; when full, return 503 so the sender retries later.\n- **Health checks**: a `/healthz` endpoint for liveness and a `/readyz` endpoint that checks the database, so the orchestrator routes traffic only to healthy instances.\n- **Graceful shutdown**: on SIGTERM stop accepting requests, finish in-flight work, then exit.\n\n## Testing strategy\n\nUnit tests cover `domain.py` exhaustively with parametrization (valid, tampered and malformed signatures). The forwarder is tested with a fake HTTP client whose `side_effect` simulates failures, and an injected `sleep` so the retry test runs instantly. A handful of integration tests use a real SQLite or temporary database through a fixture. One smoke test starts the app and hits `/healthz`. CI runs `ruff`, `mypy` and `pytest` on every push.\n\n## Deployment checklist\n\n```text\n[ ] Dependencies pinned in a lock file; image built from it\n[ ] Runs as a non-root user in a slim container image\n[ ] All configuration from environment variables; no secrets in the image\n[ ] Logs go to stdout as JSON; nothing written to local disk\n[ ] Health and readiness endpoints respond\n[ ] Timeouts on every outbound call; concurrency bounded\n[ ] Metrics: request count, error count, forwarding latency, queue depth\n[ ] Alerts on error rate and dead-letter growth\n[ ] Migrations are backward compatible with the previous release\n[ ] Rollback plan tested; deploy is automated\n[ ] README explains how to run, test, and operate it\n```\n\n> Tip: Ship the smallest thing that is observable. If you cannot see error rates and latency, you cannot operate the service, however good the code is.\n\n## Where to go next\n\nYou now have the toolkit: lazy pipelines, decorators, context managers, typed immutable models, composition, tests with fakes, structured logs, measured performance and sensible concurrency. The remaining skill is judgement, choosing the simplest design that meets today's requirements while keeping the next change cheap. Read other people's production code, review pull requests carefully, and write down the trade-offs behind your decisions; that habit is what separates professional engineering from merely working code."
   }
  ],
  "exercises": [
   {
    "id": "pyp-log-stream-generator",
    "chapterId": "pyp-advanced-language",
    "title": "Stream a log with a generator pipeline",
    "instructions": "## Task\n\nYou are building a tiny log analyser that must work on files too large for memory. Each log line looks like `ERROR db connection timed out` (a level, then a message). Build three lazy stages.\n\nCreate these three functions:\n\n- `parse_events(lines)`: a **generator** that takes any iterable of strings and yields `(level, message)` tuples. The level is the first word, upper-cased. The message is the rest of the line, stripped. Blank or whitespace-only lines are skipped.\n- `filter_level(events, level)`: a generator that yields only the events whose level equals `level` (compare case-insensitively).\n- `take(n, iterable)`: returns a **list** of the first `n` items without consuming more than `n` items from the iterable.\n\nThen create a variable `first_errors` holding `take(2, filter_level(parse_events(sample), \"error\"))` using the provided `sample` list.\n\nDo not call `list()` on the whole input; the stages must stay lazy.",
    "language": "python",
    "starter": "sample = [\n    \"INFO service started\",\n    \"\",\n    \"error db connection timed out\",\n    \"WARN cache miss ratio high\",\n    \"ERROR payment gateway returned 502\",\n    \"ERROR disk almost full\",\n]\n\ndef parse_events(lines):\n    # TODO: for each line, skip blanks, split off the first word as level\n    # (upper-case) and keep the rest as the message. Use yield.\n    pass\n\ndef filter_level(events, level):\n    # TODO: yield only events whose level matches (case-insensitive)\n    pass\n\ndef take(n, iterable):\n    # TODO: return a list with the first n items (look at itertools.islice)\n    return []\n\nfirst_errors = take(2, filter_level(parse_events(sample), \"error\"))\nprint(first_errors)\n",
    "solution": "from itertools import islice\n\nsample = [\n    \"INFO service started\",\n    \"\",\n    \"error db connection timed out\",\n    \"WARN cache miss ratio high\",\n    \"ERROR payment gateway returned 502\",\n    \"ERROR disk almost full\",\n]\n\ndef parse_events(lines):\n    for line in lines:\n        line = line.strip()\n        if not line:\n            continue\n        level, _, message = line.partition(\" \")\n        yield level.upper(), message.strip()\n\ndef filter_level(events, level):\n    wanted = level.upper()\n    for event in events:\n        if event[0] == wanted:\n            yield event\n\ndef take(n, iterable):\n    return list(islice(iterable, n))\n\nfirst_errors = take(2, filter_level(parse_events(sample), \"error\"))\nprint(first_errors)\n",
    "hints": [
     "Split with line.partition(' ') to get the level and the rest in one step.",
     "A generator function uses yield instead of return; blank lines just hit `continue`.",
     "itertools.islice(iterable, n) takes at most n items lazily; wrap it in list()."
    ],
    "tests": [
     {
      "name": "parse_events yields (LEVEL, message) tuples",
      "check": "import inspect\nassert inspect.isgeneratorfunction(parse_events), \"parse_events must be a generator function (use yield)\"\ngot = list(parse_events([\"info  hello world \", \"warn x\"]))\nassert got == [(\"INFO\", \"hello world\"), (\"WARN\", \"x\")], f\"expected upper-case level and stripped message, got {got}\""
     },
     {
      "name": "blank lines are skipped",
      "check": "got = list(parse_events([\"\", \"   \", \"ERROR boom\", \"\\n\"]))\nassert got == [(\"ERROR\", \"boom\")], f\"blank lines should be skipped, got {got}\""
     },
     {
      "name": "filter_level is case-insensitive and lazy",
      "check": "import inspect\nassert inspect.isgeneratorfunction(filter_level), \"filter_level must be a generator function\"\nev = [(\"INFO\", \"a\"), (\"ERROR\", \"b\"), (\"ERROR\", \"c\")]\nassert list(filter_level(iter(ev), \"error\")) == [(\"ERROR\", \"b\"), (\"ERROR\", \"c\")], \"should keep only ERROR events\""
     },
     {
      "name": "take stops early without exhausting the source",
      "check": "pulled = []\ndef source():\n    for i in range(1000):\n        pulled.append(i)\n        yield f\"INFO line {i}\"\nres = take(3, parse_events(source()))\nassert len(res) == 3, f\"take(3, ...) should return 3 items, got {len(res)}\"\nassert len(pulled) <= 4, f\"the pipeline read {len(pulled)} lines; it should stay lazy and read about 3\""
     },
     {
      "name": "first_errors holds the first two errors",
      "check": "assert first_errors == [(\"ERROR\", \"db connection timed out\"), (\"ERROR\", \"payment gateway returned 502\")], f\"unexpected first_errors: {first_errors}\""
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyp-retry-decorator",
    "chapterId": "pyp-advanced-language",
    "title": "Mini project: a retry decorator for flaky API calls",
    "instructions": "## Scenario\n\nYour service calls a third-party API that occasionally resets connections. Write a reusable `retry` decorator so call sites stay clean.\n\nCreate `retry(times=3, delay=1.0, exceptions=(Exception,), sleep=time.sleep)` with these rules:\n\n- `times` is the **total** number of attempts (so `times=3` means one call plus up to two retries).\n- Only exceptions listed in `exceptions` are retried. Any other exception propagates immediately.\n- Between attempts call `sleep(wait)` where wait uses exponential backoff: `delay`, then `delay * 2`, then `delay * 4`, and so on. Do not sleep after the final failed attempt.\n- If every attempt fails, re-raise the **last** exception.\n- Return the wrapped function's result on success.\n- Use `functools.wraps` so the decorated function keeps its `__name__` and `__doc__`.\n\nThe `sleep` parameter exists so tests can inject a fake; do not call `time.sleep` directly inside the wrapper.",
    "language": "python",
    "starter": "import functools\nimport time\n\ndef retry(times=3, delay=1.0, exceptions=(Exception,), sleep=time.sleep):\n    # TODO: return a decorator. The decorator returns a wrapper that loops\n    # over attempts, catches `exceptions`, sleeps with exponential backoff,\n    # and re-raises on the final attempt.\n    def decorator(func):\n        return func\n    return decorator\n\n# Try it out\nwaits = []\nattempts = {\"n\": 0}\n\n@retry(times=3, delay=0.5, exceptions=(ConnectionError,), sleep=waits.append)\ndef fetch_profile():\n    \"Fetch a profile.\"\n    attempts[\"n\"] += 1\n    if attempts[\"n\"] < 3:\n        raise ConnectionError(\"reset by peer\")\n    return {\"name\": \"Ada\"}\n\nprint(fetch_profile(), waits)\n",
    "solution": "import functools\nimport time\n\ndef retry(times=3, delay=1.0, exceptions=(Exception,), sleep=time.sleep):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            for attempt in range(1, times + 1):\n                try:\n                    return func(*args, **kwargs)\n                except exceptions:\n                    if attempt == times:\n                        raise\n                    sleep(delay * 2 ** (attempt - 1))\n        return wrapper\n    return decorator\n\nwaits = []\nattempts = {\"n\": 0}\n\n@retry(times=3, delay=0.5, exceptions=(ConnectionError,), sleep=waits.append)\ndef fetch_profile():\n    \"Fetch a profile.\"\n    attempts[\"n\"] += 1\n    if attempts[\"n\"] < 3:\n        raise ConnectionError(\"reset by peer\")\n    return {\"name\": \"Ada\"}\n\nprint(fetch_profile(), waits)\n",
    "hints": [
     "The decorator factory has three layers: retry(...) -> decorator(func) -> wrapper(*args, **kwargs).",
     "Loop `for attempt in range(1, times + 1)`; on the last attempt use a bare `raise` instead of sleeping.",
     "Backoff for attempt k (starting at 1) is delay * 2 ** (k - 1)."
    ],
    "tests": [
     {
      "name": "succeeds after transient failures",
      "check": "slept = []\nstate = {\"n\": 0}\n@retry(times=4, delay=1, exceptions=(ValueError,), sleep=slept.append)\ndef f(x):\n    state[\"n\"] += 1\n    if state[\"n\"] < 3:\n        raise ValueError(\"flaky\")\n    return x * 2\nassert f(21) == 42, \"the decorated function should return the underlying result\"\nassert state[\"n\"] == 3, f\"expected 3 calls, got {state['n']}\""
     },
     {
      "name": "uses exponential backoff",
      "check": "slept = []\n@retry(times=4, delay=1, exceptions=(ValueError,), sleep=slept.append)\ndef g():\n    raise ValueError(\"always\")\ntry:\n    g()\nexcept ValueError:\n    pass\nassert slept == [1, 2, 4], f\"expected sleeps [1, 2, 4] (no sleep after the last attempt), got {slept}\""
     },
     {
      "name": "re-raises the last exception after times attempts",
      "check": "calls = []\n@retry(times=3, delay=0, exceptions=(KeyError,), sleep=lambda s: None)\ndef h():\n    calls.append(1)\n    raise KeyError(len(calls))\ntry:\n    h()\n    raise AssertionError(\"expected KeyError to be raised after the final attempt\")\nexcept KeyError as e:\n    assert e.args == (3,), f\"should re-raise the exception from the last attempt, got {e.args}\"\nassert len(calls) == 3, f\"expected 3 attempts, got {len(calls)}\""
     },
     {
      "name": "does not retry unlisted exceptions",
      "check": "calls = []\nslept = []\n@retry(times=5, delay=1, exceptions=(ConnectionError,), sleep=slept.append)\ndef k():\n    calls.append(1)\n    raise ValueError(\"bug, not transient\")\ntry:\n    k()\nexcept ValueError:\n    pass\nassert len(calls) == 1 and slept == [], \"a ValueError is not in `exceptions`, so it must propagate immediately with no sleep\""
     },
     {
      "name": "keeps function metadata",
      "check": "@retry(sleep=lambda s: None)\ndef documented():\n    \"Docs here.\"\nassert documented.__name__ == \"documented\", f\"use functools.wraps; name is {documented.__name__!r}\"\nassert documented.__doc__ == \"Docs here.\", \"the docstring should be preserved by functools.wraps\""
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "pyp-config-dataclass",
    "chapterId": "pyp-types-structure",
    "title": "Load configuration into a frozen dataclass",
    "instructions": "## Task\n\nYour service reads settings from a dictionary (as parsed from a config file). Turn it into a validated, immutable object.\n\nCreate:\n\n- `LogLevel`: an `Enum` with members `DEBUG`, `INFO`, `WARNING`, `ERROR`, whose values are the lower-case strings `\"debug\"`, `\"info\"`, `\"warning\"`, `\"error\"`.\n- `AppConfig`: a **frozen** dataclass with fields `name: str`, `port: int = 8080`, `log_level: LogLevel = LogLevel.INFO`, `allowed_hosts: tuple = ()`.\n- `AppConfig.__post_init__` raises `ValueError` if `name` is empty or `port` is not between 1 and 65535.\n- `AppConfig.from_dict(data)`: a classmethod that builds an `AppConfig` from a dict. If `log_level` is present it is a string that must be converted with `LogLevel(...)`; if `allowed_hosts` is present it may be a list and must be converted to a tuple. Unknown keys must raise `ValueError`.\n\nFinally create `config = AppConfig.from_dict({\"name\": \"orders\", \"log_level\": \"warning\", \"allowed_hosts\": [\"a.example.com\"]})`.",
    "language": "python",
    "starter": "from dataclasses import dataclass\nfrom enum import Enum\n\n# TODO: define LogLevel (Enum) with DEBUG, INFO, WARNING, ERROR\n\n# TODO: define AppConfig as a frozen dataclass with the listed fields,\n# a __post_init__ that validates, and a from_dict classmethod.\n\nclass LogLevel(Enum):\n    pass\n\nclass AppConfig:\n    pass\n\nconfig = None\nprint(config)\n",
    "solution": "from dataclasses import dataclass, fields\nfrom enum import Enum\n\nclass LogLevel(Enum):\n    DEBUG = \"debug\"\n    INFO = \"info\"\n    WARNING = \"warning\"\n    ERROR = \"error\"\n\n@dataclass(frozen=True)\nclass AppConfig:\n    name: str\n    port: int = 8080\n    log_level: LogLevel = LogLevel.INFO\n    allowed_hosts: tuple = ()\n\n    def __post_init__(self):\n        if not self.name:\n            raise ValueError(\"name must not be empty\")\n        if not 1 <= self.port <= 65535:\n            raise ValueError(f\"port out of range: {self.port}\")\n\n    @classmethod\n    def from_dict(cls, data):\n        known = {f.name for f in fields(cls)}\n        unknown = set(data) - known\n        if unknown:\n            raise ValueError(f\"unknown config keys: {sorted(unknown)}\")\n        data = dict(data)\n        if \"log_level\" in data:\n            data[\"log_level\"] = LogLevel(data[\"log_level\"])\n        if \"allowed_hosts\" in data:\n            data[\"allowed_hosts\"] = tuple(data[\"allowed_hosts\"])\n        return cls(**data)\n\nconfig = AppConfig.from_dict({\"name\": \"orders\", \"log_level\": \"warning\", \"allowed_hosts\": [\"a.example.com\"]})\nprint(config)\n",
    "hints": [
     "Decorate with @dataclass(frozen=True) and give every field a type annotation.",
     "dataclasses.fields(cls) lists the field names so you can detect unknown keys.",
     "Copy the dict before changing it so you do not mutate the caller's data."
    ],
    "tests": [
     {
      "name": "LogLevel enum has the right members",
      "check": "assert [m.name for m in LogLevel] == [\"DEBUG\", \"INFO\", \"WARNING\", \"ERROR\"], \"LogLevel needs DEBUG, INFO, WARNING, ERROR in that order\"\nassert LogLevel(\"warning\") is LogLevel.WARNING, \"LogLevel values should be lower-case strings like 'warning'\""
     },
     {
      "name": "defaults and frozen behaviour",
      "check": "c = AppConfig(\"svc\")\nassert c.port == 8080 and c.log_level is LogLevel.INFO and c.allowed_hosts == (), \"check the default values\"\ntry:\n    c.port = 1\n    raise AssertionError(\"AppConfig should be frozen: assigning to a field must fail\")\nexcept AssertionError:\n    raise\nexcept Exception:\n    pass\nassert hash(c) == hash(AppConfig(\"svc\")), \"frozen dataclasses with eq=True should be hashable\""
     },
     {
      "name": "__post_init__ validates name and port",
      "check": "for bad in ({\"name\": \"\"}, {\"name\": \"x\", \"port\": 0}, {\"name\": \"x\", \"port\": 70000}):\n    try:\n        AppConfig(**bad)\n        raise AssertionError(f\"{bad} should raise ValueError\")\n    except ValueError:\n        pass"
     },
     {
      "name": "from_dict converts level and hosts",
      "check": "assert config.log_level is LogLevel.WARNING, \"from_dict should convert the string to a LogLevel member\"\nassert config.allowed_hosts == (\"a.example.com\",), f\"allowed_hosts should be a tuple, got {config.allowed_hosts!r}\"\nassert config.name == \"orders\" and config.port == 8080"
     },
     {
      "name": "from_dict rejects unknown keys",
      "check": "try:\n    AppConfig.from_dict({\"name\": \"x\", \"prot\": 9})\n    raise AssertionError(\"a typo like 'prot' should raise ValueError\")\nexcept ValueError:\n    pass"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyp-plugin-registry",
    "chapterId": "pyp-types-structure",
    "title": "Mini project: a plugin registry with composition",
    "instructions": "## Scenario\n\nA reporting tool must export rows in several formats, and teammates add new formats often. Build a registry so adding a format never means editing the dispatcher.\n\nCreate:\n\n- `EXPORTERS`: a dict mapping format name to exporter class.\n- `register(name)`: a decorator factory that stores the class in `EXPORTERS[name]` and returns the class unchanged.\n- `CsvExporter` registered as `\"csv\"` and `JsonExporter` registered as `\"json\"`. Each has an `export(rows)` method where `rows` is a list of dicts sharing the same keys. CSV output: a header line of the keys (in the first row's key order) then one line per row, joined with `\"\\n\"`, values separated by commas, no trailing newline. JSON output: `json.dumps(rows, sort_keys=True)`.\n- `get_exporter(name)`: returns a new instance of the registered class. For an unknown name raise `ValueError` whose message contains the unknown name.\n- `ReportService`: constructed with an exporter object (composition), with a method `run(rows)` that returns the exporter's output, or `\"\"` when `rows` is empty without calling the exporter.",
    "language": "python",
    "starter": "import json\n\nEXPORTERS = {}\n\ndef register(name):\n    # TODO: return a decorator that records the class in EXPORTERS\n    def decorator(cls):\n        return cls\n    return decorator\n\n# TODO: CsvExporter and JsonExporter with export(rows), registered via @register\n\ndef get_exporter(name):\n    # TODO: look up the class, raise ValueError for unknown names\n    return None\n\nclass ReportService:\n    # TODO: store the exporter in __init__; implement run(rows)\n    pass\n",
    "solution": "import json\n\nEXPORTERS = {}\n\ndef register(name):\n    def decorator(cls):\n        EXPORTERS[name] = cls\n        return cls\n    return decorator\n\n@register(\"csv\")\nclass CsvExporter:\n    def export(self, rows):\n        keys = list(rows[0])\n        lines = [\",\".join(keys)]\n        for row in rows:\n            lines.append(\",\".join(str(row[k]) for k in keys))\n        return \"\\n\".join(lines)\n\n@register(\"json\")\nclass JsonExporter:\n    def export(self, rows):\n        return json.dumps(rows, sort_keys=True)\n\ndef get_exporter(name):\n    try:\n        cls = EXPORTERS[name]\n    except KeyError:\n        raise ValueError(f\"unknown exporter {name!r}; known: {sorted(EXPORTERS)}\") from None\n    return cls()\n\nclass ReportService:\n    def __init__(self, exporter):\n        self.exporter = exporter\n\n    def run(self, rows):\n        if not rows:\n            return \"\"\n        return self.exporter.export(rows)\n",
    "hints": [
     "The decorator must return cls so the class stays usable by its own name.",
     "Build the CSV with a list of lines and '\\n'.join(lines); str() each value.",
     "Use try/except KeyError in get_exporter and raise ValueError from None."
    ],
    "tests": [
     {
      "name": "register stores the class and returns it",
      "check": "@register(\"demo\")\nclass Demo:\n    pass\nassert EXPORTERS[\"demo\"] is Demo, \"register('demo') should store the class in EXPORTERS\"\nassert Demo.__name__ == \"Demo\", \"the decorator must return the class\""
     },
     {
      "name": "built-in exporters are registered",
      "check": "assert \"csv\" in EXPORTERS and \"json\" in EXPORTERS, \"register CsvExporter as 'csv' and JsonExporter as 'json'\"\nrows = [{\"id\": 1, \"name\": \"a\"}, {\"id\": 2, \"name\": \"b\"}]\nassert get_exporter(\"csv\").export(rows) == \"id,name\\n1,a\\n2,b\", f\"unexpected CSV: {get_exporter('csv').export(rows)!r}\"\nassert get_exporter(\"json\").export([{\"b\": 1, \"a\": 2}]) == '[{\"a\": 2, \"b\": 1}]', \"JSON should use sort_keys=True\""
     },
     {
      "name": "get_exporter returns instances and rejects unknown names",
      "check": "assert not isinstance(get_exporter(\"csv\"), type), \"get_exporter should return an instance, not the class\"\ntry:\n    get_exporter(\"xml\")\n    raise AssertionError(\"unknown format should raise ValueError\")\nexcept ValueError as e:\n    assert \"xml\" in str(e), \"the error message should mention the unknown name\""
     },
     {
      "name": "ReportService composes an exporter",
      "check": "class Spy:\n    def __init__(self): self.calls = 0\n    def export(self, rows):\n        self.calls += 1\n        return \"X\"\nspy = Spy()\nsvc = ReportService(spy)\nassert svc.run([{\"a\": 1}]) == \"X\", \"run should return the exporter's output\"\nassert svc.run([]) == \"\" and spy.calls == 1, \"empty rows should return '' without calling the exporter\""
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "pyp-exception-hierarchy",
    "chapterId": "pyp-reliability",
    "title": "Build an exception hierarchy and translate errors",
    "instructions": "## Task\n\nA pricing client talks to an unreliable service. You will define a small exception hierarchy and a function that translates low-level failures into meaningful application errors.\n\nCreate:\n\n- `AppError(Exception)`: base class for everything you raise on purpose.\n- `ValidationError(AppError)`, `NotFoundError(AppError)`.\n- `UpstreamError(AppError)` with `__init__(self, message, status=None)` storing `self.status`, and a property `retryable` that is `True` when `status` is `None` or `>= 500`, else `False`.\n- `fetch_price(client, sku)`:\n  - If `sku` is not a non-empty string raise `ValidationError`.\n  - Call `client.get(sku)`, which returns a dict like `{\"status\": 200, \"price\": 499}` or raises `ConnectionError`.\n  - `ConnectionError` becomes `UpstreamError(\"price service unreachable\")` raised **from** the original exception.\n  - status `200` returns the `price`; `404` raises `NotFoundError`; any other status raises `UpstreamError` with that status.\n- `price_or_default(client, sku, default)`: returns `default` only when `NotFoundError` occurs. Every other error must propagate.",
    "language": "python",
    "starter": "# TODO: define AppError, ValidationError, NotFoundError, UpstreamError\n\nclass AppError(Exception):\n    pass\n\ndef fetch_price(client, sku):\n    # TODO: validate, call client.get, translate errors\n    pass\n\ndef price_or_default(client, sku, default):\n    # TODO: catch only NotFoundError\n    pass\n",
    "solution": "class AppError(Exception):\n    \"Base class for deliberate errors.\"\n\nclass ValidationError(AppError):\n    pass\n\nclass NotFoundError(AppError):\n    pass\n\nclass UpstreamError(AppError):\n    def __init__(self, message, status=None):\n        super().__init__(message)\n        self.status = status\n\n    @property\n    def retryable(self):\n        return self.status is None or self.status >= 500\n\ndef fetch_price(client, sku):\n    if not isinstance(sku, str) or not sku:\n        raise ValidationError(f\"invalid sku: {sku!r}\")\n    try:\n        resp = client.get(sku)\n    except ConnectionError as exc:\n        raise UpstreamError(\"price service unreachable\") from exc\n    status = resp[\"status\"]\n    if status == 200:\n        return resp[\"price\"]\n    if status == 404:\n        raise NotFoundError(f\"no price for {sku}\")\n    raise UpstreamError(f\"unexpected status {status}\", status=status)\n\ndef price_or_default(client, sku, default):\n    try:\n        return fetch_price(client, sku)\n    except NotFoundError:\n        return default\n",
    "hints": [
     "Make every custom exception inherit from AppError so callers can catch the whole family.",
     "`raise UpstreamError(...) from exc` preserves the original as __cause__.",
     "In price_or_default use `except NotFoundError:` only; do not catch AppError or Exception."
    ],
    "tests": [
     {
      "name": "hierarchy is wired correctly",
      "check": "for cls in (ValidationError, NotFoundError, UpstreamError):\n    assert issubclass(cls, AppError), f\"{cls.__name__} should inherit from AppError\"\nassert issubclass(AppError, Exception)"
     },
     {
      "name": "UpstreamError retryable rules",
      "check": "assert UpstreamError(\"x\").retryable is True, \"no status (network failure) should be retryable\"\nassert UpstreamError(\"x\", status=503).retryable is True, \"5xx should be retryable\"\nassert UpstreamError(\"x\", status=400).retryable is False, \"4xx should not be retryable\"\nassert UpstreamError(\"x\", status=502).status == 502"
     },
     {
      "name": "fetch_price happy path and validation",
      "check": "class C:\n    def get(self, sku): return {\"status\": 200, \"price\": 499}\nassert fetch_price(C(), \"abc\") == 499, \"status 200 should return the price\"\nfor bad in (\"\", None, 12):\n    try:\n        fetch_price(C(), bad)\n        raise AssertionError(f\"{bad!r} should raise ValidationError\")\n    except ValidationError:\n        pass"
     },
     {
      "name": "connection errors are translated with the cause kept",
      "check": "class Down:\n    def get(self, sku): raise ConnectionError(\"reset\")\ntry:\n    fetch_price(Down(), \"abc\")\n    raise AssertionError(\"expected UpstreamError\")\nexcept UpstreamError as e:\n    assert isinstance(e.__cause__, ConnectionError), \"use `raise ... from exc` so __cause__ is the ConnectionError\"\n    assert e.retryable, \"a connection failure should be retryable\""
     },
     {
      "name": "status codes map to errors; default only on not found",
      "check": "class S:\n    def __init__(self, status): self.status = status\n    def get(self, sku): return {\"status\": self.status}\ntry:\n    fetch_price(S(404), \"a\")\n    raise AssertionError(\"404 should raise NotFoundError\")\nexcept NotFoundError:\n    pass\ntry:\n    fetch_price(S(500), \"a\")\n    raise AssertionError(\"500 should raise UpstreamError\")\nexcept UpstreamError as e:\n    assert e.status == 500\nassert price_or_default(S(404), \"a\", -1) == -1, \"NotFoundError should yield the default\"\ntry:\n    price_or_default(S(500), \"a\", -1)\n    raise AssertionError(\"upstream errors must propagate from price_or_default\")\nexcept UpstreamError:\n    pass"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyp-structured-logging",
    "chapterId": "pyp-reliability",
    "title": "Mini project: JSON logging with secret redaction",
    "instructions": "## Scenario\n\nYour team wants one JSON object per log line and a guarantee that secrets never reach the logs. A `ListHandler` is provided so output can be captured without printing.\n\nCreate:\n\n- `redact(data)`: returns a **new** dict where any value whose key (compared case-insensitively) is in `SENSITIVE = {\"password\", \"token\", \"api_key\", \"secret\"}` is replaced by the string `\"***\"`. It must recurse into nested dicts and must not modify the input.\n- `JsonFormatter(logging.Formatter)`: `format(record)` returns `json.dumps(payload, sort_keys=True)` where payload has `level` (levelname), `logger` (record name), `message` (`record.getMessage()`), plus every **extra** field passed via `extra=` (attributes on the record that are not standard `LogRecord` attributes), passed through `redact`. A helper `STANDARD_ATTRS` is provided.\n- `build_logger(name, sink)`: returns a logger named `name` at level INFO with `propagate = False`, with exactly one `ListHandler(sink)` using your `JsonFormatter`. Calling it twice for the same name must not add a second handler.",
    "language": "python",
    "starter": "import json\nimport logging\n\nSENSITIVE = {\"password\", \"token\", \"api_key\", \"secret\"}\nSTANDARD_ATTRS = set(logging.LogRecord(\"\", 0, \"\", 0, \"\", (), None).__dict__) | {\"message\", \"asctime\"}\n\nclass ListHandler(logging.Handler):\n    def __init__(self, sink):\n        super().__init__()\n        self.sink = sink\n    def emit(self, record):\n        self.sink.append(self.format(record))\n\ndef redact(data):\n    # TODO: return a redacted copy, recursing into nested dicts\n    return data\n\nclass JsonFormatter(logging.Formatter):\n    def format(self, record):\n        # TODO: build the payload dict and return json.dumps(..., sort_keys=True)\n        return \"\"\n\ndef build_logger(name, sink):\n    # TODO: configure and return the logger\n    return logging.getLogger(name)\n",
    "solution": "import json\nimport logging\n\nSENSITIVE = {\"password\", \"token\", \"api_key\", \"secret\"}\nSTANDARD_ATTRS = set(logging.LogRecord(\"\", 0, \"\", 0, \"\", (), None).__dict__) | {\"message\", \"asctime\"}\n\nclass ListHandler(logging.Handler):\n    def __init__(self, sink):\n        super().__init__()\n        self.sink = sink\n    def emit(self, record):\n        self.sink.append(self.format(record))\n\ndef redact(data):\n    clean = {}\n    for key, value in data.items():\n        if key.lower() in SENSITIVE:\n            clean[key] = \"***\"\n        elif isinstance(value, dict):\n            clean[key] = redact(value)\n        else:\n            clean[key] = value\n    return clean\n\nclass JsonFormatter(logging.Formatter):\n    def format(self, record):\n        payload = {\n            \"level\": record.levelname,\n            \"logger\": record.name,\n            \"message\": record.getMessage(),\n        }\n        extras = {k: v for k, v in record.__dict__.items() if k not in STANDARD_ATTRS}\n        payload.update(redact(extras))\n        return json.dumps(payload, sort_keys=True)\n\ndef build_logger(name, sink):\n    logger = logging.getLogger(name)\n    logger.setLevel(logging.INFO)\n    logger.propagate = False\n    logger.handlers.clear()\n    handler = ListHandler(sink)\n    handler.setFormatter(JsonFormatter())\n    logger.addHandler(handler)\n    return logger\n",
    "hints": [
     "Iterate over data.items(); for nested dict values call redact recursively.",
     "Extras are the keys of record.__dict__ that are not in STANDARD_ATTRS.",
     "In build_logger clear logger.handlers before adding the handler so repeated calls do not duplicate lines."
    ],
    "tests": [
     {
      "name": "redact masks sensitive keys without mutating input",
      "check": "original = {\"user\": \"ada\", \"Password\": \"p\", \"nested\": {\"token\": \"t\", \"ok\": 1}}\nred = redact(original)\nassert red == {\"user\": \"ada\", \"Password\": \"***\", \"nested\": {\"token\": \"***\", \"ok\": 1}}, f\"unexpected redaction: {red}\"\nassert original[\"Password\"] == \"p\" and original[\"nested\"][\"token\"] == \"t\", \"redact must not modify its input\""
     },
     {
      "name": "formatter emits level, logger, message",
      "check": "import json as _j\nrec = logging.LogRecord(\"svc\", logging.WARNING, \"f.py\", 1, \"disk %s%% full\", (\"90\",), None)\nout = _j.loads(JsonFormatter().format(rec))\nassert out == {\"level\": \"WARNING\", \"logger\": \"svc\", \"message\": \"disk 90% full\"}, f\"unexpected payload: {out}\""
     },
     {
      "name": "extra fields are included and redacted",
      "check": "import json as _j\nsink = []\nlog = build_logger(\"t.extra\", sink)\nlog.info(\"login\", extra={\"user\": \"ada\", \"api_key\": \"abc123\", \"attempt\": 2})\nassert len(sink) == 1, f\"expected one log line, got {len(sink)}\"\nrow = _j.loads(sink[0])\nassert row[\"user\"] == \"ada\" and row[\"attempt\"] == 2, \"extra fields should appear in the JSON\"\nassert row[\"api_key\"] == \"***\", \"api_key must be redacted\"\nassert \"abc123\" not in sink[0], \"the secret value must never appear in the output\""
     },
     {
      "name": "levels and propagation",
      "check": "sink = []\nlog = build_logger(\"t.levels\", sink)\nlog.debug(\"hidden\")\nlog.info(\"shown\")\nassert len(sink) == 1, \"DEBUG messages should be filtered out at INFO level\"\nassert log.level == logging.INFO and log.propagate is False"
     },
     {
      "name": "calling build_logger twice does not duplicate handlers",
      "check": "sink = []\nbuild_logger(\"t.dup\", sink)\nlog = build_logger(\"t.dup\", sink)\nlog.info(\"once\")\nassert len(sink) == 1, f\"one message produced {len(sink)} lines; keep exactly one handler\"\nassert len(log.handlers) == 1"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "pyp-timer-cache",
    "chapterId": "pyp-performance-concurrency",
    "title": "A timing context manager, a cache and bisect",
    "instructions": "## Task\n\nBuild three small performance utilities. Time must never depend on the real clock, so the timer takes an injected clock function.\n\nCreate:\n\n- `Timer`: a context manager class. `Timer(clock)` stores a zero-argument function `clock` that returns the current time as a number. On `__enter__` it records `clock()` and returns the timer. On `__exit__` it sets `self.elapsed = clock() - start`, even if the block raised, and must **not** suppress exceptions.\n- `slow_square(n)`: decorated with `functools.lru_cache(maxsize=None)`. It increments `COMPUTE_CALLS[\"n\"]` each time the body really runs and returns `n * n`.\n- `cache_report()`: returns the tuple `(hits, misses)` of `slow_square`'s cache.\n- `grade(score)`: use `bisect.bisect_right` on `BREAKPOINTS = [60, 70, 80, 90]` to pick a letter from `\"FDCBA\"`. So 59 is `\"F\"`, 60 is `\"D\"`, 85 is `\"B\"`, 90 and above is `\"A\"`.",
    "language": "python",
    "starter": "import bisect\nimport functools\n\nCOMPUTE_CALLS = {\"n\": 0}\nBREAKPOINTS = [60, 70, 80, 90]\n\nclass Timer:\n    # TODO: __init__(self, clock), __enter__, __exit__ (set self.elapsed)\n    pass\n\ndef slow_square(n):\n    # TODO: add the lru_cache decorator and count real computations\n    return n * n\n\ndef cache_report():\n    # TODO: return (hits, misses) from slow_square.cache_info()\n    return (0, 0)\n\ndef grade(score):\n    # TODO: use bisect_right with BREAKPOINTS\n    return \"F\"\n",
    "solution": "import bisect\nimport functools\n\nCOMPUTE_CALLS = {\"n\": 0}\nBREAKPOINTS = [60, 70, 80, 90]\n\nclass Timer:\n    def __init__(self, clock):\n        self.clock = clock\n        self.elapsed = None\n\n    def __enter__(self):\n        self.start = self.clock()\n        return self\n\n    def __exit__(self, exc_type, exc, tb):\n        self.elapsed = self.clock() - self.start\n        return False\n\n@functools.lru_cache(maxsize=None)\ndef slow_square(n):\n    COMPUTE_CALLS[\"n\"] += 1\n    return n * n\n\ndef cache_report():\n    info = slow_square.cache_info()\n    return (info.hits, info.misses)\n\ndef grade(score):\n    return \"FDCBA\"[bisect.bisect_right(BREAKPOINTS, score)]\n",
    "hints": [
     "Store the start time in __enter__ and compute the difference in __exit__; return False from __exit__.",
     "@functools.lru_cache(maxsize=None) goes directly above `def slow_square`.",
     "cache_info() is a named tuple with .hits and .misses; bisect_right returns an index into 'FDCBA'."
    ],
    "tests": [
     {
      "name": "Timer measures with the injected clock",
      "check": "ticks = iter([10.0, 12.5])\nt = Timer(lambda: next(ticks))\nwith t as inside:\n    assert inside is t, \"__enter__ should return the timer itself\"\nassert t.elapsed == 2.5, f\"expected elapsed 2.5, got {t.elapsed}\""
     },
     {
      "name": "Timer records elapsed on error and does not swallow it",
      "check": "ticks = iter([1, 4])\nt = Timer(lambda: next(ticks))\ntry:\n    with t:\n        raise KeyError(\"boom\")\n    raise AssertionError(\"the KeyError must propagate out of the with block\")\nexcept KeyError:\n    pass\nassert t.elapsed == 3, f\"elapsed should still be set after an exception, got {t.elapsed}\""
     },
     {
      "name": "slow_square caches results",
      "check": "slow_square.cache_clear() if hasattr(slow_square, \"cache_clear\") else None\nassert hasattr(slow_square, \"cache_info\"), \"decorate slow_square with functools.lru_cache\"\nCOMPUTE_CALLS[\"n\"] = 0\nassert [slow_square(3), slow_square(3), slow_square(4)] == [9, 9, 16]\nassert COMPUTE_CALLS[\"n\"] == 2, f\"the body should run once per distinct argument, ran {COMPUTE_CALLS['n']} times\""
     },
     {
      "name": "cache_report returns hits and misses",
      "check": "slow_square.cache_clear()\nfor n in (1, 2, 1, 1):\n    slow_square(n)\nassert cache_report() == (2, 2), f\"expected (hits, misses) == (2, 2), got {cache_report()}\""
     },
     {
      "name": "grade uses breakpoints",
      "check": "got = [grade(s) for s in (0, 59, 60, 69, 70, 85, 89, 90, 100)]\nassert got == list(\"FFDDCBBAA\"), f\"unexpected grades: {''.join(got)}\""
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "pyp-rate-limiter",
    "chapterId": "pyp-performance-concurrency",
    "title": "Mini project: a token-bucket rate limiter",
    "instructions": "## Scenario\n\nYour API client must stay under a provider's rate limit. Implement a token bucket whose clock is injected, so it can be tested without waiting.\n\nCreate `TokenBucket(capacity, refill_per_sec, clock)`:\n\n- It starts **full** with `capacity` tokens. `clock()` returns the current time in seconds.\n- Tokens refill continuously at `refill_per_sec` per second but never exceed `capacity`.\n- `allow(cost=1)` first refills based on elapsed time, then returns `True` and removes `cost` tokens if enough are available; otherwise returns `False` and removes nothing.\n- `wait_time(cost=1)` returns how many seconds until `cost` tokens will be available (`0` if they already are), after refilling.\n- A `tokens` property returns the current token count after refilling.\n\nRaise `ValueError` in `__init__` if `capacity` or `refill_per_sec` is not positive.",
    "language": "python",
    "starter": "class TokenBucket:\n    def __init__(self, capacity, refill_per_sec, clock):\n        # TODO: validate, store settings, start full, remember the last refill time\n        pass\n\n    def _refill(self):\n        # TODO: add elapsed * rate tokens, capped at capacity\n        pass\n\n    @property\n    def tokens(self):\n        # TODO\n        return 0\n\n    def allow(self, cost=1):\n        # TODO\n        return False\n\n    def wait_time(self, cost=1):\n        # TODO\n        return 0\n",
    "solution": "class TokenBucket:\n    def __init__(self, capacity, refill_per_sec, clock):\n        if capacity <= 0 or refill_per_sec <= 0:\n            raise ValueError(\"capacity and refill_per_sec must be positive\")\n        self.capacity = capacity\n        self.rate = refill_per_sec\n        self.clock = clock\n        self._tokens = float(capacity)\n        self._last = clock()\n\n    def _refill(self):\n        now = self.clock()\n        elapsed = max(0, now - self._last)\n        self._tokens = min(self.capacity, self._tokens + elapsed * self.rate)\n        self._last = now\n\n    @property\n    def tokens(self):\n        self._refill()\n        return self._tokens\n\n    def allow(self, cost=1):\n        self._refill()\n        if self._tokens >= cost:\n            self._tokens -= cost\n            return True\n        return False\n\n    def wait_time(self, cost=1):\n        self._refill()\n        missing = cost - self._tokens\n        return 0 if missing <= 0 else missing / self.rate\n",
    "hints": [
     "Keep the last refill timestamp; each call adds (now - last) * rate and then updates last.",
     "Cap with min(self.capacity, ...) so idle time cannot build an unlimited burst.",
     "wait_time is the missing tokens divided by the refill rate."
    ],
    "tests": [
     {
      "name": "allows a burst up to capacity",
      "check": "now = [0.0]\nb = TokenBucket(3, 1, lambda: now[0])\nassert [b.allow() for _ in range(4)] == [True, True, True, False], \"a full bucket of 3 should allow 3 calls, then reject the 4th\""
     },
     {
      "name": "refills over time",
      "check": "now = [0.0]\nb = TokenBucket(2, 2, lambda: now[0])\nassert b.allow() and b.allow() and not b.allow()\nnow[0] += 0.5\nassert b.allow(), \"after 0.5s at 2 tokens/sec one token should be available\"\nassert not b.allow(), \"only one token should have been refilled\""
     },
     {
      "name": "never exceeds capacity",
      "check": "now = [0.0]\nb = TokenBucket(2, 1, lambda: now[0])\nnow[0] += 1000\nassert b.tokens == 2, f\"tokens should be capped at capacity, got {b.tokens}\"\nassert [b.allow() for _ in range(3)] == [True, True, False]"
     },
     {
      "name": "cost greater than one and failed calls keep tokens",
      "check": "now = [0.0]\nb = TokenBucket(5, 1, lambda: now[0])\nassert b.allow(cost=4) is True\nassert b.allow(cost=2) is False, \"only 1 token left, cost 2 must be rejected\"\nassert b.tokens == 1, f\"a rejected call must not consume tokens, have {b.tokens}\""
     },
     {
      "name": "wait_time and validation",
      "check": "now = [0.0]\nb = TokenBucket(1, 4, lambda: now[0])\nassert b.wait_time() == 0, \"a full bucket needs no waiting\"\nb.allow()\nassert abs(b.wait_time() - 0.25) < 1e-9, f\"1 token at 4/sec should take 0.25s, got {b.wait_time()}\"\nfor args in ((0, 1), (1, 0), (-1, 1)):\n    try:\n        TokenBucket(*args, lambda: 0)\n        raise AssertionError(f\"TokenBucket{args} should raise ValueError\")\n    except ValueError:\n        pass"
     }
    ],
    "required": false,
    "order": 2
   }
  ],
  "questions": [
   {
    "id": "pyp-q-gen-call",
    "chapterId": "pyp-advanced-language",
    "kind": "multiple_choice",
    "prompt": "What happens when you call a function that contains `yield`?",
    "options": [
     "It returns a generator object and the body does not run until the first next()",
     "It runs the body up to the first yield and returns that value",
     "It runs the whole body and returns a list of yielded values",
     "It raises StopIteration immediately"
    ],
    "correct": "a",
    "explanation": "Calling a generator function only creates the generator object. Execution starts on the first next() call and pauses at each yield.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-wraps",
    "chapterId": "pyp-advanced-language",
    "kind": "multiple_choice",
    "prompt": "What is the main effect of forgetting functools.wraps in a decorator?",
    "options": [
     "The decorated function can no longer accept keyword arguments",
     "The decorated function loses its original __name__ and __doc__",
     "The decorator runs twice on every call",
     "Python raises a SyntaxError at import time"
    ],
    "correct": "b",
    "explanation": "Without wraps the wrapper keeps its own name and docstring, which hurts logs, debugging and introspection. Argument handling is unaffected.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-exit-true",
    "chapterId": "pyp-advanced-language",
    "kind": "multiple_choice",
    "prompt": "In a class-based context manager, what does returning True from __exit__ do?",
    "options": [
     "It re-raises the exception with a cleaner traceback",
     "It makes __exit__ run a second time",
     "It suppresses the exception raised inside the with block",
     "It closes the underlying resource twice"
    ],
    "correct": "c",
    "explanation": "A truthy return from __exit__ tells Python the exception was handled, so it is swallowed. Return False or None unless suppression is the explicit goal.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-cm-finally",
    "chapterId": "pyp-advanced-language",
    "kind": "multiple_choice",
    "prompt": "Why should the yield in a @contextmanager function usually sit inside try/finally?",
    "options": [
     "yield cannot be used outside a try block",
     "It makes the generator run faster",
     "It lets the context manager be reused many times",
     "Exceptions from the with body are thrown in at the yield, so cleanup after it would otherwise be skipped"
    ],
    "correct": "d",
    "explanation": "If the body raises, the exception appears at the yield line. Code after yield only runs if you catch it or use finally.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-gen-twice",
    "chapterId": "pyp-advanced-language",
    "kind": "true_false",
    "prompt": "A generator object can be looped over twice, and the second loop yields the same items again.",
    "options": [],
    "correct": "false",
    "explanation": "Generators are exhausted after one pass; the second loop yields nothing. Re-create the generator or build a list.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-eq-hash",
    "chapterId": "pyp-advanced-language",
    "kind": "true_false",
    "prompt": "If a class defines __eq__ but not __hash__, its instances become unhashable.",
    "options": [],
    "correct": "true",
    "explanation": "Python sets __hash__ to None when __eq__ is defined without __hash__, so instances cannot go in sets or be dict keys.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-co-lazy",
    "chapterId": "pyp-advanced-language",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "def gen():\n    print(\"a\")\n    yield 1\n    print(\"b\")\n    yield 2\n\ng = gen()\nprint(\"start\")\nprint(next(g))\nprint(next(g))",
    "options": [
     "start\na\na\nb\n1\n2",
     "start\na\n1\nb\n2",
     "a\nstart\n1\nb\n2",
     "start\n1\n2"
    ],
    "correct": "b",
    "explanation": "The body does not run until next(). So \"start\" prints first, then \"a\" and 1, then \"b\" and 2.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-co-stack",
    "chapterId": "pyp-advanced-language",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "def tag(name):\n    def deco(f):\n        def wrapper():\n            return f\"<{name}>\" + f() + f\"</{name}>\"\n        return wrapper\n    return deco\n\n@tag(\"b\")\n@tag(\"i\")\ndef text():\n    return \"hi\"\n\nprint(text())",
    "options": [
     "<i><b>hi</b></i>",
     "<b>hi</b>",
     "<b><i>hi</i></b>",
     "<b><i>hi</b></i>"
    ],
    "correct": "c",
    "explanation": "Decorators apply bottom-up, so tag(\"i\") wraps text first and tag(\"b\") wraps that result, giving <b><i>hi</i></b>.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-optional",
    "chapterId": "pyp-types-structure",
    "kind": "multiple_choice",
    "prompt": "Which annotation correctly says a parameter may be a string or None?",
    "options": [
     "name: str = None",
     "name: str | None = None",
     "name: Optional = str",
     "name: str or None = None"
    ],
    "correct": "b",
    "explanation": "Use a union with None (or Optional[str]). Writing str = None lies to the checker about the default.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-protocol",
    "chapterId": "pyp-types-structure",
    "kind": "multiple_choice",
    "prompt": "What is the main advantage of a typing.Protocol over an abstract base class?",
    "options": [
     "It enforces the interface at runtime on every call",
     "It makes method calls faster",
     "Implementations satisfy it by having the right methods, with no subclassing or import needed",
     "It allows multiple inheritance, which ABCs forbid"
    ],
    "correct": "c",
    "explanation": "Protocols are structural: any object with matching methods type-checks. That decouples modules and makes test fakes trivial.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-default-factory",
    "chapterId": "pyp-types-structure",
    "kind": "multiple_choice",
    "prompt": "Why does a dataclass reject `tags: list[str] = []`?",
    "options": [
     "A single list would be shared by every instance",
     "Lists cannot be annotated in dataclasses",
     "Defaults must be immutable numbers",
     "The list would be copied on every attribute access"
    ],
    "correct": "a",
    "explanation": "A mutable default is created once and shared. Use field(default_factory=list) so each instance gets its own list.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-di",
    "chapterId": "pyp-types-structure",
    "kind": "multiple_choice",
    "prompt": "In an OrderService that receives its repository and notifier in __init__, which design principle is being applied?",
    "options": [
     "Inheritance from a common base class",
     "The singleton pattern",
     "Lazy evaluation",
     "Dependency inversion through composition"
    ],
    "correct": "d",
    "explanation": "Collaborators are supplied from outside and used through small interfaces, so implementations can be swapped and faked in tests.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-frozen-shallow",
    "chapterId": "pyp-types-structure",
    "kind": "true_false",
    "prompt": "A frozen dataclass with a list field prevents calling .append() on that list.",
    "options": [],
    "correct": "false",
    "explanation": "Frozen only blocks rebinding attributes. The list object itself is still mutable; use a tuple for real immutability.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-hints-runtime",
    "chapterId": "pyp-types-structure",
    "kind": "true_false",
    "prompt": "Type hints are enforced by the Python interpreter, which raises TypeError when a wrong type is passed.",
    "options": [],
    "correct": "false",
    "explanation": "The interpreter ignores annotations at runtime. Checkers like mypy and pyright enforce them statically.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-co-enum",
    "chapterId": "pyp-types-structure",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "from enum import Enum\n\nclass Color(Enum):\n    RED = \"r\"\n    GREEN = \"g\"\n\nprint(Color(\"g\").name, Color.RED.value, len(Color))",
    "options": [
     "g r 2",
     "GREEN r 2",
     "GREEN RED 2",
     "Color.GREEN r 2"
    ],
    "correct": "b",
    "explanation": "Color(\"g\") looks up by value and returns GREEN; .name is \"GREEN\". RED.value is \"r\". The enum has 2 members.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-co-replace",
    "chapterId": "pyp-types-structure",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "from dataclasses import dataclass, replace\n\n@dataclass(frozen=True)\nclass P:\n    x: int\n    y: int = 0\n\na = P(1)\nb = replace(a, y=5)\nprint(a, b, a == b)",
    "options": [
     "P(x=1, y=0) P(x=1, y=5) False",
     "P(x=1, y=0) P(x=1, y=0) True",
     "P(x=1, y=5) P(x=1, y=5) True",
     "P(x=1, y=0) P(x=1, y=5) True"
    ],
    "correct": "a",
    "explanation": "replace returns a new object and leaves the original untouched. The two differ in y, so they are not equal.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-fixture-scope",
    "chapterId": "pyp-reliability",
    "kind": "multiple_choice",
    "prompt": "Why is the default function scope the best choice for most pytest fixtures?",
    "options": [
     "Each test gets fresh state, so tests cannot affect each other",
     "It makes fixtures run in parallel automatically",
     "It caches the fixture result across the whole session",
     "It prevents the fixture from using yield"
    ],
    "correct": "a",
    "explanation": "Shared state between tests causes order-dependent failures. Use wider scopes only for expensive, read-only setup.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-patch-where",
    "chapterId": "pyp-reliability",
    "kind": "multiple_choice",
    "prompt": "When using monkeypatch or mock.patch to replace `time.time`, where should you patch the name?",
    "options": [
     "Only in the standard library module that defines it",
     "In the module where it is looked up and used",
     "In the test file itself, at import time",
     "It does not matter, any location works"
    ],
    "correct": "b",
    "explanation": "Patching replaces a name in a namespace. The code under test uses the name from its own module, so patch there.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-raise-from",
    "chapterId": "pyp-reliability",
    "kind": "multiple_choice",
    "prompt": "What does `raise UpstreamError(\"down\") from exc` accomplish?",
    "options": [
     "It suppresses exc so it is never shown",
     "It retries the failed operation once",
     "It records the original exception as __cause__ so both appear in the traceback",
     "It converts exc into a subclass of UpstreamError"
    ],
    "correct": "c",
    "explanation": "Chaining keeps the root cause visible while presenting a domain-level error to the caller.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-env-bool",
    "chapterId": "pyp-reliability",
    "kind": "multiple_choice",
    "prompt": "Which is the safest way to read a boolean flag from an environment variable?",
    "options": [
     "bool(os.environ[\"DEBUG\"])",
     "int(os.environ[\"DEBUG\"])",
     "os.environ[\"DEBUG\"] is True",
     "Compare the lower-cased string against a set of accepted truthy values"
    ],
    "correct": "d",
    "explanation": "Environment values are strings, and bool(\"false\") is True. Explicit parsing avoids that trap.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-except-pass",
    "chapterId": "pyp-reliability",
    "kind": "true_false",
    "prompt": "Catching `Exception` and doing nothing is acceptable as a default strategy because it keeps the service running.",
    "options": [],
    "correct": "false",
    "explanation": "Swallowing all exceptions hides bugs and corrupts data silently. Catch narrowly, and log with a traceback at top-level boundaries.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-assert-validate",
    "chapterId": "pyp-reliability",
    "kind": "true_false",
    "prompt": "Using `assert` to validate user input is unsafe because assertions are removed when Python runs with -O.",
    "options": [],
    "correct": "true",
    "explanation": "Optimised mode strips assert statements, so input checks must raise real exceptions.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-co-hier",
    "chapterId": "pyp-reliability",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "class AppError(Exception):\n    pass\n\nclass NotFound(AppError):\n    pass\n\ndef run():\n    try:\n        raise NotFound(\"x\")\n    except ValueError:\n        return \"value\"\n    except AppError as e:\n        return type(e).__name__\n    finally:\n        print(\"cleanup\")\n\nprint(run())",
    "options": [
     "cleanup\nNotFound",
     "cleanup\nAppError",
     "NotFound",
     "value\ncleanup"
    ],
    "correct": "a",
    "explanation": "NotFound is caught by the AppError handler, which returns its class name. The finally block runs before the return reaches the caller, so cleanup prints first.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-co-logging",
    "chapterId": "pyp-reliability",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "import logging, sys\nlogging.basicConfig(stream=sys.stdout, level=logging.WARNING, format=\"%(levelname)s:%(message)s\")\nlog = logging.getLogger(\"app\")\nlog.info(\"a\")\nlog.warning(\"b %s\", 1)\nlog.error(\"c\")",
    "options": [
     "INFO:a\nWARNING:b 1\nERROR:c",
     "WARNING:b 1\nERROR:c",
     "WARNING:b 1",
     "ERROR:c"
    ],
    "correct": "b",
    "explanation": "The level is WARNING, so INFO is dropped. WARNING and ERROR are printed with the given format and the %s argument filled in.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-timeit-min",
    "chapterId": "pyp-performance-concurrency",
    "kind": "multiple_choice",
    "prompt": "When repeating a benchmark with timeit.repeat, which statistic best represents the code itself?",
    "options": [
     "The minimum, because slower runs mostly reflect interference from other processes",
     "The average, because it uses all the data",
     "The maximum, to be safe",
     "The last run, because the cache is warm"
    ],
    "correct": "a",
    "explanation": "Noise only ever adds time. The fastest run is the closest estimate of what the code actually costs.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-gil",
    "chapterId": "pyp-performance-concurrency",
    "kind": "multiple_choice",
    "prompt": "What does the GIL mean for a CPU-bound pure-Python function run in four threads?",
    "options": [
     "It runs four times faster on four cores",
     "It will not run faster than in one thread, because only one thread executes bytecode at a time",
     "It raises an error unless locks are used",
     "It runs faster only on Linux"
    ],
    "correct": "b",
    "explanation": "The GIL serialises bytecode execution. Use processes or vectorised libraries for CPU-bound work.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-cache-maxsize",
    "chapterId": "pyp-performance-concurrency",
    "kind": "multiple_choice",
    "prompt": "Why is lru_cache(maxsize=None) risky for a function keyed by user-supplied values?",
    "options": [
     "It disables caching for string arguments",
     "It makes the function run in a separate thread",
     "The cache grows without bound and behaves like a memory leak",
     "It forbids calling cache_info()"
    ],
    "correct": "c",
    "explanation": "With no bound, every distinct argument stays cached forever. Choose a maxsize that fits your memory budget.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-queue-structure",
    "chapterId": "pyp-performance-concurrency",
    "kind": "multiple_choice",
    "prompt": "You need a queue where items are removed from the front thousands of times per second. Which structure is the best fit?",
    "options": [
     "list with pop(0)",
     "set",
     "tuple",
     "collections.deque"
    ],
    "correct": "d",
    "explanation": "deque pops from either end in O(1). list.pop(0) shifts every remaining element, costing O(n).",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-async-block",
    "chapterId": "pyp-performance-concurrency",
    "kind": "true_false",
    "prompt": "Calling time.sleep(5) inside an asyncio coroutine pauses only that coroutine while others keep running.",
    "options": [],
    "correct": "false",
    "explanation": "time.sleep blocks the whole event loop thread. Use await asyncio.sleep or run blocking code in a thread.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-profile-first",
    "chapterId": "pyp-performance-concurrency",
    "kind": "true_false",
    "prompt": "You should profile with realistic data before optimising, because the bottleneck often is not where you expect.",
    "options": [],
    "correct": "true",
    "explanation": "Measurement finds the true hot spot; guesses frequently optimise code that barely matters.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-co-cache",
    "chapterId": "pyp-performance-concurrency",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef f(x):\n    print(\"compute\", x)\n    return x + 1\n\nprint(f(1) + f(1) + f(2))",
    "options": [
     "compute 1\ncompute 1\ncompute 2\n7",
     "compute 1\ncompute 2\n7",
     "compute 1\ncompute 2\n5",
     "compute 2\ncompute 1\n7"
    ],
    "correct": "b",
    "explanation": "f(1) computes once and is then served from the cache. Results are 2 + 2 + 3 = 7, printed after both computations.",
    "difficulty": "advanced"
   },
   {
    "id": "pyp-q-co-heap",
    "chapterId": "pyp-performance-concurrency",
    "kind": "code_output",
    "prompt": "What does this program print?",
    "code": "import heapq\nfrom collections import deque\n\nh = [5, 1, 4, 2]\nheapq.heapify(h)\nd = deque([1, 2, 3], maxlen=3)\nd.append(4)\nprint(heapq.heappop(h), heapq.nsmallest(2, h), list(d))",
    "options": [
     "1 [2, 5] [2, 3, 4]",
     "5 [1, 2] [1, 2, 3]",
     "1 [2, 4] [2, 3, 4]",
     "1 [2, 4] [1, 2, 3, 4]"
    ],
    "correct": "c",
    "explanation": "heappop returns the smallest item, 1. The remaining two smallest are 2 and 4. The deque has maxlen 3, so appending 4 drops the oldest item.",
    "difficulty": "advanced"
   }
  ]
 }
];
