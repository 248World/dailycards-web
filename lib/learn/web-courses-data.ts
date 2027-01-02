// The built-in Web Development courses (beginner, intermediate, advanced). Drafted with AI help and saved as unpublished drafts: an admin reviews them,
// then publishes with "Publish this course and everything in it". Every exercise's solution was run against its tests in a browser before it was included.

export const WEB_COURSES: Record<string, any>[] = [
 {
  "course": {
   "id": "web-beginner",
   "techId": "html",
   "title": "Web Foundations: HTML, CSS and Your First Website",
   "description": "Start from zero and build real web pages: a recipe page, a profile card, a responsive landing page, a signup form and finally a personal portfolio site. By the end you can write semantic HTML, style and lay out pages that work on phones and desktops, build accessible forms, add a little JavaScript, and publish your site with GitHub Pages. No experience needed, just a computer and curiosity.",
   "category": "web",
   "difficulty": "beginner",
   "objectives": [
    "Explain how browsers, servers and URLs work together to show a web page",
    "Write well-structured, semantic and accessible HTML documents",
    "Style pages with CSS using selectors, the cascade, the box model, colour and typography",
    "Build responsive layouts with flexbox, grid and media queries, mobile-first",
    "Create accessible forms with built-in validation and add simple interactions with JavaScript",
    "Combine everything into a portfolio website and publish it online with Git and GitHub Pages"
   ],
   "minutes": 300,
   "order": 20,
   "status": "draft"
  },
  "chapters": [
   {
    "id": "webb-how-the-web-works",
    "title": "How the Web Works and HTML",
    "description": "Learn how browsers and servers cooperate, then build semantic HTML pages with text, links, images, lists, tables and landmarks. You finish with your first real page: a recipe.",
    "objectives": [
     "Explain how browsers, servers and URLs work together",
     "Write a valid HTML document with head, meta and title",
     "Use headings, paragraphs, links, images and lists correctly",
     "Choose semantic landmarks and tables that match the content"
    ],
    "order": 1,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "webb-css-fundamentals",
    "title": "CSS Fundamentals",
    "description": "Make pages look good: selectors, the cascade and specificity, the box model, colour, typography, units and custom properties. You finish by styling a profile card.",
    "objectives": [
     "Write CSS rules with type, class and combined selectors",
     "Predict which rule wins using specificity and source order",
     "Use the box model, box-sizing and display correctly",
     "Use colour, typography, rem units and custom properties"
    ],
    "order": 2,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "webb-layout-responsive",
    "title": "Layout and Responsive Design",
    "description": "Lay out pages with flexbox and grid, design mobile-first, use media queries and fluid images, and build a responsive landing page.",
    "objectives": [
     "Align and distribute items with flexbox",
     "Build rows and columns with CSS grid",
     "Write mobile-first CSS with min-width media queries",
     "Make images and type fluid"
    ],
    "order": 3,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "webb-forms-a11y-js",
    "title": "Forms, Accessibility and First JavaScript",
    "description": "Build accessible forms with labels and built-in validation, learn the keyboard and contrast basics, and add your first JavaScript: selecting elements, listening to events and toggling classes.",
    "objectives": [
     "Build forms with correct controls and labels",
     "Use validation attributes and checkValidity",
     "Apply basic keyboard, screen reader and contrast practice",
     "Select elements, handle events and toggle classes with JavaScript"
    ],
    "order": 4,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "webb-major-project",
    "title": "Major Project and Final Assessment",
    "description": "Plan, build and publish a personal portfolio website that uses everything from the course. The final assessment covers the whole course: passing it means you are ready for the next level, Interactive Web Apps.",
    "objectives": [
     "Plan a website from requirements to structure",
     "Build a semantic, responsive, accessible portfolio with a validated form and a JavaScript interaction",
     "Publish a site with Git and GitHub Pages",
     "Review work against a checklist and choose next steps"
    ],
    "order": 5,
    "hasAssessment": true,
    "questionCount": 12,
    "passMark": 80
   }
  ],
  "lessons": [
   {
    "id": "webb-web-and-document",
    "chapterId": "webb-how-the-web-works",
    "title": "How the web works and the shape of an HTML page",
    "order": 1,
    "summary": "Browsers ask servers for files, and every HTML page follows the same basic document structure.",
    "body": "## What happens when you visit a page\n\nYou type an address, press Enter, and a page appears. Behind that half second, a small conversation takes place. Understanding it makes everything else in web development less mysterious.\n\n- A **browser** (Chrome, Firefox, Safari, Edge) is the program on your device that asks for pages and displays them.\n- A **server** is a computer somewhere that stores files and sends them when asked. It is not magic: it is just a computer that is always switched on and connected.\n- A **URL** is the address of a resource. In `https://example.com/recipes/pancakes.html` the parts are the protocol (`https`), the domain (`example.com`) and the path (`/recipes/pancakes.html`).\n\nThe browser uses the domain to find the right server, then sends a **request**: \"please give me `/recipes/pancakes.html`\". The server sends back a **response** containing the file. The browser reads it, notices it needs more files (a stylesheet, images, a script), requests those too, and finally draws the page.\n\nThe three languages of the front end share out the work:\n\n- **HTML** describes what things are: a heading, a paragraph, a link, a list.\n- **CSS** describes how things look: colours, spacing, layout.\n- **JavaScript** describes how things behave: what happens when you click.\n\nThis course starts with HTML because everything else builds on it. Think of HTML as the skeleton, CSS as the clothes and JavaScript as the muscles.\n\n## Your first HTML file\n\nAn HTML file is plain text. You could write one in Notepad. The browser reads it from top to bottom and turns **elements** into page content. An element usually has an opening tag, content and a closing tag:\n\n```html\n<p>Hello, web!</p>\n```\n\nHere `<p>` opens a paragraph, `</p>` closes it, and the words between are the content. Some elements have no content and no closing tag, such as `<img>` and `<br>`; these are called **void elements**.\n\nElements can have **attributes**, extra information written inside the opening tag as `name=\"value\"`:\n\n```html\n<a href=\"https://example.com\">A link</a>\n```\n\n## The skeleton every page needs\n\nEvery HTML page has the same outer shape:\n\n```html\n<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>My first page</title>\n  </head>\n  <body>\n    <h1>Hello, web!</h1>\n    <p>This is my very first page.</p>\n  </body>\n</html>\n```\n\nGoing through it line by line:\n\n- `<!DOCTYPE html>` tells the browser to use modern standards mode. Without it, browsers fall back to old quirky behaviour.\n- `<html lang=\"en\">` wraps everything. The `lang` attribute states the page language, which helps screen readers pronounce words and helps translation tools.\n- `<head>` holds information **about** the page that is not displayed in the page area.\n- `<meta charset=\"utf-8\">` makes accents, emoji and non-Latin scripts display correctly.\n- `<meta name=\"viewport\" ...>` tells phones to use the real device width instead of pretending to be a wide desktop. Without it, your page looks tiny on a phone.\n- `<title>` is the text in the browser tab, in bookmarks and in search results. Every page needs a clear, unique one.\n- `<body>` holds everything you can see.\n\nThe result in the browser is a tab titled \"My first page\" showing a large heading and a paragraph underneath.\n\n## Indentation and nesting\n\nElements can sit inside other elements, which is called **nesting**. The rule is that they must close in the reverse order they opened, like nested boxes. The indentation above is not required by the browser, but it is how humans see the structure. Indent each level by two or four spaces and you will spot mistakes quickly.\n\n```html\n<p>This is <strong>important</strong> text.</p>\n```\n\n```html\n<p>This is <strong>wrong</p></strong>\n```\n\nThe first example is correct. The second one overlaps and the browser has to guess what you meant.\n\n## Comments\n\nText between `<!--` and `-->` is ignored by the browser. Use it for notes to yourself.\n\n```html\n<!-- TODO: add a photo here -->\n```\n\n> Tip: Use your browser's developer tools. Right-click a page and choose Inspect to see its HTML. You can learn a lot by looking at how real sites are built.\n\n> Mistake: Forgetting the closing tag or closing tags in the wrong order. The browser will not shout at you; it silently guesses, and the page looks odd. If something looks strange, check your nesting first.\n\n## Quick recap\n\n- A browser requests files from a server using a URL, then displays the response.\n- HTML gives structure, CSS gives appearance, JavaScript gives behaviour.\n- Every page needs a doctype, an `html` element with `lang`, a `head` with charset, viewport and title, and a `body`.\n- Elements nest and must close in the right order.\n\nNext you will fill the body with real content: text, links, images, lists and tables.\n"
   },
   {
    "id": "webb-html-content",
    "chapterId": "webb-how-the-web-works",
    "title": "Text, links, images, lists, tables and semantic landmarks",
    "order": 2,
    "summary": "Choose the HTML element that matches the meaning of your content, and give every image a useful alt text.",
    "body": "## Use elements for what they mean\n\nImagine a library where every book has the same plain cover. You could still read them, but you could not skim, search or navigate. HTML is the opposite idea: we pick elements by **meaning**, so browsers, search engines and screen readers understand the page. How it looks is CSS's job later.\n\n## Headings and text\n\nThere are six heading levels, `h1` to `h6`. They form an outline, like chapters and sections in a book. A page should have **one** `h1`, the main title, and then use `h2` for main sections, `h3` for subsections, and so on without skipping levels.\n\n```html\n<h1>Pancake Recipe</h1>\n<h2>Ingredients</h2>\n<h2>Method</h2>\n<h3>Making the batter</h3>\n```\n\nFor text there are several useful elements:\n\n- `<p>` for a paragraph.\n- `<strong>` for text of strong importance and `<em>` for stress emphasis. Browsers show them bold and italic, but the reason to use them is meaning.\n- `<br>` for a line break inside text, such as in an address. Do not use it to create space between paragraphs.\n- `<blockquote>` for a longer quotation.\n\n## Links\n\nThe anchor element `<a>` is what makes the web a web. The `href` attribute holds the destination.\n\n```html\n<a href=\"https://example.com\">Visit Example</a>\n<a href=\"about.html\">About me</a>\n<a href=\"#ingredients\">Jump to ingredients</a>\n<a href=\"mailto:hi@example.com\">Email me</a>\n```\n\nThe first is an **absolute** URL to another site, the second a **relative** URL to a file next to this one, the third a link to an element on the same page with `id=\"ingredients\"`, and the fourth opens the email program. Write link text that makes sense on its own. \"Read the pancake recipe\" is much better than \"click here\", especially for screen reader users who often list all the links on a page.\n\n## Images\n\n```html\n<img src=\"images/pancakes.jpg\" alt=\"A stack of pancakes with blueberries\" width=\"600\" height=\"400\">\n```\n\n- `src` is the file location.\n- `alt` is the **alternative text**. It is read aloud to people who cannot see the image and shown if the image fails to load. Describe what matters about the image. If an image is purely decorative, use an empty `alt=\"\"` so screen readers skip it.\n- `width` and `height` let the browser reserve space so the page does not jump when the image loads.\n\nWrap an image and its caption in `<figure>` and `<figcaption>` when the caption belongs to it.\n\n## Lists\n\n- `<ul>` is an unordered (bullet) list, `<ol>` is an ordered (numbered) list. Each item is an `<li>`.\n\n```html\n<ul>\n  <li>2 eggs</li>\n  <li>250 ml milk</li>\n</ul>\n<ol>\n  <li>Mix the batter.</li>\n  <li>Fry until golden.</li>\n</ol>\n```\n\nUse `<ol>` when the order matters, as in recipe steps, and `<ul>` when it does not.\n\n## Semantic landmarks\n\nInstead of a pile of generic boxes, HTML offers elements that name the regions of a page:\n\n- `<header>`: introductory content, often the logo and title.\n- `<nav>`: a block of main navigation links.\n- `<main>`: the unique main content. Use exactly one per page.\n- `<section>`: a themed group of content, usually with its own heading.\n- `<article>`: a self-contained piece that would make sense on its own, like a blog post.\n- `<aside>`: side content related to the main content.\n- `<footer>`: closing information such as copyright.\n\n```html\n<body>\n  <header><h1>Tasty Kitchen</h1></header>\n  <nav><a href=\"/\">Home</a> <a href=\"/recipes\">Recipes</a></nav>\n  <main>\n    <article>...</article>\n  </main>\n  <footer><p>Copyright 2027</p></footer>\n</body>\n```\n\nScreen reader users can jump straight to `main` or `nav`. That is a big win for very little work. Use `<div>` and `<span>` only when nothing more meaningful fits.\n\n## Tables\n\nTables are for data with rows and columns, never for page layout.\n\n```html\n<table>\n  <caption>Cooking times</caption>\n  <thead>\n    <tr><th>Food</th><th>Minutes</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Pancake</td><td>3</td></tr>\n    <tr><td>Omelette</td><td>5</td></tr>\n  </tbody>\n</table>\n```\n\n`<tr>` is a row, `<th>` a header cell and `<td>` a data cell. The `<caption>` names the table.\n\n> Tip: Skim your page with the CSS turned off, or read only the headings. If the outline makes sense, your structure is good.\n\n> Mistake: Choosing a heading level for its size, for example an `h4` because it looks small. Pick the level by the outline and change the size with CSS.\n\n## Quick recap\n\n- Pick elements by meaning: headings for outline, `p` for paragraphs, `ul`/`ol` for lists.\n- Links need a meaningful `href` and meaningful text; images need an `alt`.\n- Landmarks (`header`, `nav`, `main`, `footer`) describe page regions.\n- Tables are for tabular data only.\n"
   },
   {
    "id": "webb-mini-recipe-page",
    "chapterId": "webb-how-the-web-works",
    "title": "Mini-project: build a recipe page",
    "order": 3,
    "summary": "Build a complete, semantic recipe page step by step and check it against a short quality checklist.",
    "body": "## The goal\n\nRecipe sites are one of the most common things on the web, and a recipe is a perfect first project: it has a title, a picture, ingredients in a list, steps in order, and a small table. You will build one page, one step at a time. Create a file called `pancakes.html` (or use the lab editor) and follow along.\n\n## Step 1: the skeleton\n\nStart with the structure from the first lesson.\n\n```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Fluffy Pancakes | Tasty Kitchen</title>\n</head>\n<body>\n</body>\n</html>\n```\n\nNotice the title says what the page is about first and the site name second. That reads well in search results and tabs.\n\n## Step 2: landmarks\n\nInside the body, sketch the regions before adding detail.\n\n```html\n<body>\n  <header>\n    <h1>Fluffy Pancakes</h1>\n    <p>Ready in 20 minutes. Makes 8 pancakes.</p>\n  </header>\n  <main>\n    <!-- recipe goes here -->\n  </main>\n  <footer>\n    <p>Recipe by Tasty Kitchen.</p>\n  </footer>\n</body>\n```\n\n## Step 3: picture and introduction\n\nInside `main`, add an `article` for the recipe and a figure for the photo. The alt text describes the photo, it does not repeat the title.\n\n```html\n<article>\n  <figure>\n    <img src=\"pancakes.jpg\" alt=\"A stack of golden pancakes with syrup\" width=\"600\" height=\"400\">\n    <figcaption>Golden pancakes, fresh from the pan.</figcaption>\n  </figure>\n  <p>These pancakes are <strong>soft and fluffy</strong> and need only <em>six</em> basic ingredients.</p>\n</article>\n```\n\nThe image file does not exist in your folder, so the browser will show the alt text instead. That is fine for practice, and a useful reminder of what alt text is for.\n\n## Step 4: ingredients and method\n\nIngredients do not have an order, so use a bullet list. Steps do, so use a numbered list. Each gets an `h2` heading so the outline is clear.\n\n```html\n<section>\n  <h2>Ingredients</h2>\n  <ul>\n    <li>200 g plain flour</li>\n    <li>2 eggs</li>\n    <li>300 ml milk</li>\n    <li>1 tbsp sugar</li>\n  </ul>\n</section>\n<section>\n  <h2>Method</h2>\n  <ol>\n    <li>Whisk the flour, eggs, milk and sugar into a smooth batter.</li>\n    <li>Heat a lightly oiled pan over medium heat.</li>\n    <li>Pour in a ladle of batter and cook until bubbles appear.</li>\n    <li>Flip and cook for one more minute.</li>\n  </ol>\n</section>\n```\n\n## Step 5: a nutrition table\n\nThis is real tabular data, so a table is the right tool.\n\n```html\n<section>\n  <h2>Nutrition per pancake</h2>\n  <table>\n    <caption>Approximate values</caption>\n    <thead>\n      <tr><th>Nutrient</th><th>Amount</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>Calories</td><td>120</td></tr>\n      <tr><td>Protein</td><td>4 g</td></tr>\n    </tbody>\n  </table>\n</section>\n```\n\n## Step 6: a link and a jump link\n\nLet readers skip to the method, and point to another page. Place this paragraph right after the introduction:\n\n```html\n<p><a href=\"#method\">Jump to the method</a></p>\n```\n\nThen add `id=\"method\"` to the method section: `<section id=\"method\">`. Finally, in the footer, add a link with clear text, for example `<a href=\"recipes.html\">Browse more recipes</a>`.\n\n## Final checklist\n\nOpen the page and check each point:\n\n- The page has a doctype, `lang`, charset, viewport and a meaningful title.\n- There is exactly one `h1`, and headings go down one level at a time.\n- The content is inside `header`, `main` and `footer`.\n- Every image has an `alt`.\n- Lists use `ul` and `ol` for the right reasons.\n- The jump link scrolls to the method.\n\nIt will look plain. Times New Roman on white is what HTML looks like with no CSS. That is exactly right: the structure is done, and in the next chapter you will make it beautiful.\n\n> Tip: Write the structure first and the style later. Pages built this way are easier to style, and they already work for screen readers and search engines.\n\n> Mistake: Putting the `id` on the link instead of on the target. The link has `href=\"#method\"`; the **section** has `id=\"method\"`. The two must match exactly, including letter case.\n\n## Quick recap\n\n- Plan the landmarks, then fill in headings, text, media and lists.\n- Choose `ol` for steps and `ul` for unordered things; use a table only for data.\n- Check structure with a short checklist before moving on.\n"
   },
   {
    "id": "webb-selectors-cascade",
    "chapterId": "webb-css-fundamentals",
    "title": "CSS selectors, the cascade and specificity",
    "order": 1,
    "summary": "A CSS rule picks elements with a selector and sets properties; when rules clash, the cascade and specificity decide the winner.",
    "body": "## From skeleton to style\n\nYour recipe page from chapter one works, but it looks like a document from 1995. CSS (Cascading Style Sheets) is the language that fixes that. The good news: CSS is mostly one simple idea repeated many times.\n\nA CSS **rule** has a **selector** (which elements?) and a **declaration block** (what to change?):\n\n```css\nh1 {\n  color: darkblue;\n  font-size: 2rem;\n}\n```\n\n`h1` is the selector. Inside the braces are declarations, each a `property: value;` pair. Forget the semicolon and the next declaration breaks, so get in the habit.\n\n## Three ways to add CSS\n\n- **External file** (best for real sites): `<link rel=\"stylesheet\" href=\"styles.css\">` in the `head`. One file can style many pages, and browsers cache it.\n- **Internal**: a `<style>` element in the `head`. The lab exercises in this course use this, because everything lives in one file.\n- **Inline**: a `style=\"color: red\"` attribute on one element. Avoid it, as it is hard to override and hard to maintain.\n\n## The selectors you will use every day\n\n```css\np { }                 /* type selector: every p */\n.card { }             /* class selector: class=\"card\" */\n#top { }              /* id selector: id=\"top\" (unique per page) */\nnav a { }             /* descendant: any a inside a nav */\nul > li { }           /* child: li directly inside ul */\nh2, h3 { }            /* list: both h2 and h3 */\na:hover { }           /* pseudo-class: while the mouse is over */\na:focus-visible { }   /* keyboard focus */\nli:first-child { }    /* first li among its siblings */\ninput[type=\"email\"] { } /* attribute selector */\n.btn.primary { }      /* both classes on the same element */\n```\n\nClasses are your workhorse. An element can have several: `<a class=\"btn primary\">`. Because the same class can be reused anywhere, classes make consistent design easy. Ids should be kept for jump links and scripts, not for styling.\n\n> Tip: Name classes by what something is (`card`, `price`), not how it looks (`big-red`). Looks change; meanings rarely do.\n\n## What \"cascading\" means\n\nSeveral rules can target one element. Suppose both of these exist:\n\n```css\np { color: grey; }\n.intro { color: darkgreen; }\n```\n\n```html\n<p class=\"intro\">Welcome!</p>\n```\n\nThe paragraph is green. The browser resolves conflicts in this order:\n\n- **Importance:** a declaration with `!important` beats normal ones. Avoid it; it makes future changes painful.\n- **Specificity:** the more specific selector wins.\n- **Source order:** if specificity is tied, the rule written **later** wins.\n\n## Specificity as a score\n\nThink of specificity as three counters, compared from left to right: ids, then classes (plus pseudo-classes and attributes), then type selectors.\n\n- `p` scores 0-0-1.\n- `.intro` scores 0-1-0.\n- `p.intro` scores 0-1-1.\n- `#top` scores 1-0-0.\n- `nav a:hover` scores 0-1-2 (one pseudo-class, two types).\n\nSo `.intro` beats `p` regardless of order, and one id beats any number of classes. When two rules tie, the later one wins:\n\n```css\n.btn { background: grey; }\n.btn { background: teal; }   /* this one wins */\n```\n\n## Inheritance\n\nSome properties, mostly those to do with text, are **inherited** by children: `color`, `font-family`, `font-size`, `line-height`. If you set `body { font-family: sans-serif; }`, every paragraph and list item inherits it without further work. Properties like `border`, `margin` and `padding` are not inherited; it would be silly if giving a section a border gave one to every child.\n\n## Debugging with the inspector\n\nWhen a style does not apply, open developer tools, click Inspect on the element and look at the Styles panel. Rules that lost are shown crossed out, and you can see exactly which rule won. This is the fastest way to understand the cascade.\n\n> Mistake: Fighting specificity with `!important` or by adding ids everywhere. The cleaner fix is a simple class selector written in the right place in the file.\n\n> Mistake: A typo such as `colour: red` or a missing semicolon. CSS does not report errors; it silently ignores the bad line. If nothing happens, check the spelling first.\n\n## Quick recap\n\n- A rule is selector plus declarations.\n- Prefer classes; combine selectors to be precise.\n- Conflicts resolve by importance, then specificity, then source order.\n- Text properties are inherited, box properties are not.\n"
   },
   {
    "id": "webb-box-model-type",
    "chapterId": "webb-css-fundamentals",
    "title": "The box model, colour, typography, units and custom properties",
    "order": 2,
    "summary": "Every element is a box made of content, padding, border and margin, and a handful of properties control colour, text and size.",
    "body": "## Everything is a box\n\nLook at any web page with an inspector and you will find rectangles inside rectangles. The **box model** describes each one, from the inside out:\n\n- **Content**: the text or image itself.\n- **Padding**: space between the content and the border, inside the box.\n- **Border**: a line around the padding.\n- **Margin**: space outside the border, pushing neighbours away.\n\n```css\n.card {\n  width: 300px;\n  padding: 16px;\n  border: 2px solid #333;\n  margin: 24px auto;\n}\n```\n\nBy default, `width` sets only the content width, so the card above is actually 300 + 32 + 4 = 336 pixels wide. That surprises everyone at first. The fix is one line that most developers put at the top of every stylesheet:\n\n```css\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n```\n\nWith `border-box`, the width includes padding and border, so a 300px card really is 300px wide. `margin: 24px auto` means 24px above and below and automatic left and right margins, which centres a block with a set width.\n\nShorthand values go clockwise from the top: `padding: 10px 20px 30px 40px` is top, right, bottom, left. With two values, `10px 20px` is vertical then horizontal.\n\n## Display: block, inline and friends\n\n- **block** elements (`p`, `div`, `h1`, `section`) start on a new line and stretch across the available width.\n- **inline** elements (`a`, `strong`, `span`) flow inside text. Width, height and vertical margin do not apply to them.\n- **inline-block** flows like inline but accepts width, height and padding.\n- **none** removes the element completely.\n- `flex` and `grid` create layout containers. They have their own chapter.\n\n## Colour\n\nColours can be written as names (`tomato`), hex codes (`#1a5276`), or functions: `rgb(26 82 118)` and `hsl(204 64% 27%)`. HSL is easy to reason about: hue is the position on the colour wheel (0 to 360), then saturation and lightness percentages. Use `color` for text, `background-color` for the fill, and remember that text needs enough contrast with its background, something chapter four will check in detail.\n\n## Typography\n\n```css\nbody {\n  font-family: system-ui, -apple-system, \"Segoe UI\", sans-serif;\n  font-size: 1rem;\n  line-height: 1.6;\n}\nh1 { font-weight: 700; letter-spacing: 0.02em; }\na  { text-decoration: none; }\np  { text-align: left; }\n```\n\nList several fonts: the browser uses the first one installed, so end with a generic family (`sans-serif`, `serif`, `monospace`). A unitless `line-height` of about 1.5 to 1.7 makes paragraphs comfortable to read. Avoid very long lines: `max-width: 65ch` keeps a text column readable (`ch` is roughly the width of the digit 0).\n\n## Units\n\n- `px`: absolute pixels. Good for borders and fine details.\n- `rem`: relative to the root font size, which is 16px by default. `1.5rem` is 24px, and respects a user who has chosen larger text. Best for font sizes and spacing.\n- `em`: relative to the current element's font size.\n- `%`: relative to the parent.\n- `vw` and `vh`: one percent of the viewport width and height.\n\nRule of thumb: `rem` for type and spacing, `px` for borders, `%` and `ch` for widths.\n\n## Custom properties (CSS variables)\n\nRepeating `#1a5276` thirty times is a maintenance trap. Define it once, as a custom property, and reuse it:\n\n```css\n:root {\n  --brand: #1a5276;\n  --space: 1rem;\n}\nh1 { color: var(--brand); }\n.card { padding: var(--space); border: 2px solid var(--brand); }\n```\n\n`:root` is the top of the document, so variables defined there are available everywhere. Change `--brand` once and the entire site updates. Variables can also be overridden inside a selector, which makes themes easy, and you will use that for dark mode in chapter four.\n\n> Tip: Keep a small set of variables for colours, spacing and fonts. A site with ten variables looks far more consistent than one with a hundred random values.\n\n> Mistake: Using `px` for all font sizes. Users who raise their default text size in the browser will not see your text grow. Prefer `rem`.\n\n## Quick recap\n\n- Box: content, padding, border, margin. Use `box-sizing: border-box`.\n- Block, inline and inline-block behave differently with width and height.\n- Use `rem` for type and spacing, and choose readable line height and line length.\n- Custom properties keep colours and sizes in one place.\n"
   },
   {
    "id": "webb-mini-profile-card",
    "chapterId": "webb-css-fundamentals",
    "title": "Mini-project: style a profile card",
    "order": 3,
    "summary": "Turn a plain block of HTML into a polished profile card using classes, the box model, variables and hover styles.",
    "body": "## What you are making\n\nA profile card is on almost every site: a name, a role, a short bio and a button. You will start with plain HTML and style it in small steps. You can paste everything into one file, with the CSS inside a `<style>` element in the head.\n\n## Step 1: the markup\n\n```html\n<article class=\"card\">\n  <h2 class=\"card-name\">Maya Lopez</h2>\n  <p class=\"card-role\">Front-end developer</p>\n  <p class=\"card-bio\">I build friendly, fast websites and love good typography.</p>\n  <ul class=\"card-tags\">\n    <li>HTML</li>\n    <li>CSS</li>\n    <li>Accessibility</li>\n  </ul>\n  <a class=\"btn\" href=\"#contact\">Say hello</a>\n</article>\n```\n\nEverything that needs styling has a class. Without CSS this shows as a plain heading, paragraphs, a bullet list and a link.\n\n## Step 2: variables and page basics\n\n```css\n:root {\n  --brand: #1a5276;\n  --surface: #ffffff;\n  --text: #22303c;\n  --page: #eef2f5;\n}\n*, *::before, *::after { box-sizing: border-box; }\nbody {\n  margin: 0;\n  padding: 2rem 1rem;\n  background: var(--page);\n  color: var(--text);\n  font-family: system-ui, sans-serif;\n  line-height: 1.6;\n}\n```\n\nAll colours now live in one place. The page becomes light grey-blue with dark readable text.\n\n## Step 3: the card box\n\n```css\n.card {\n  max-width: 22rem;\n  margin: 0 auto;\n  padding: 1.5rem;\n  background: var(--surface);\n  border: 1px solid #d5dde3;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgb(0 0 0 / 0.08);\n}\n```\n\nThe card is white, rounded and softly lifted off the page. `max-width` lets it shrink on small screens, and `margin: 0 auto` centres it.\n\n## Step 4: text\n\n```css\n.card-name { margin: 0; font-size: 1.5rem; color: var(--brand); }\n.card-role { margin: 0.25rem 0 1rem; font-weight: 600; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.08em; }\n.card-bio  { margin: 0 0 1rem; }\n```\n\nThe margins on headings and paragraphs are reset so you control the spacing precisely: little space between name and role, more before the bio.\n\n## Step 5: tags as pills\n\nThe list items are turned into small rounded labels:\n\n```css\n.card-tags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  margin: 0 0 1.25rem;\n  padding: 0;\n  list-style: none;\n}\n.card-tags li {\n  padding: 0.15rem 0.75rem;\n  background: #d6eaf8;\n  border-radius: 999px;\n  font-size: 0.85rem;\n}\n```\n\nYou used `display: flex` here for a row of pills. The next chapter explains it properly; for now it simply lines the items up with a gap between them.\n\n## Step 6: the button\n\n```css\n.btn {\n  display: inline-block;\n  padding: 0.6rem 1.25rem;\n  background: var(--brand);\n  color: #fff;\n  text-decoration: none;\n  border-radius: 6px;\n  font-weight: 600;\n}\n.btn:hover,\n.btn:focus-visible {\n  background: #154360;\n}\n```\n\nBecause `a` is inline by default, we switched to `inline-block` so that padding works the way we expect. The hover rule darkens the button, and the `:focus-visible` in the same rule gives keyboard users the same feedback. Never add styles for hover only.\n\n## Check your work\n\n- Does the card stay centred and no wider than 22rem?\n- Do all colours come from variables, except one hover colour?\n- Is the text comfortably readable, with white text on a dark blue button?\n\nTo experiment, change `--brand` to a different colour, such as `#7d3c98`. The name, button and everything that uses the variable will change at once.\n\n> Tip: Build in small steps and look at the page after each one. If something breaks, you know it was the last thing you wrote.\n\n> Mistake: Writing `.card .btn` in one place and `.btn` in another for the same job, then wondering which wins. Keep selectors simple and at a similar specificity.\n\n## Quick recap\n\n- Markup first, then variables, then boxes, then text, then details.\n- Reset margins you want to control yourself.\n- Use `inline-block` when a link needs padding like a button.\n- Style `:hover` and `:focus-visible` together.\n"
   },
   {
    "id": "webb-flexbox",
    "chapterId": "webb-layout-responsive",
    "title": "Flexbox: laying things out in a row or column",
    "order": 1,
    "summary": "Flexbox arranges items along one direction and handles alignment, spacing and wrapping for you.",
    "body": "## Why layout needed a better tool\n\nFor years, developers placed things side by side with floats and hacks. Vertical centring was a running joke. Modern CSS gives us two real layout systems. **Flexbox**, in this lesson, lays items out along one line, either a row or a column. **Grid**, in the next, handles rows and columns together.\n\nUse flexbox when you have a set of things in a line: a navigation bar, a row of buttons, a toolbar, a set of cards that should share the space.\n\n## Turning it on\n\nFlexbox has two roles: a **container** (the parent) and its **items** (the direct children). You switch it on with one declaration on the parent:\n\n```html\n<nav class=\"bar\">\n  <a href=\"#\">Home</a>\n  <a href=\"#\">Shop</a>\n  <a href=\"#\">Contact</a>\n</nav>\n```\n\n```css\n.bar {\n  display: flex;\n}\n```\n\nThe three links now sit in a row instead of being stacked, because the default direction is horizontal. Only direct children become flex items; grandchildren are unaffected.\n\n## The main axis and the cross axis\n\nEverything in flexbox is described in terms of two axes. The **main axis** is the direction items flow (horizontal for a row), and the **cross axis** is perpendicular to it. Two properties line up with them:\n\n- `justify-content` distributes items along the **main** axis.\n- `align-items` aligns items along the **cross** axis.\n\n```css\n.bar {\n  display: flex;\n  justify-content: space-between; /* first item left, last item right */\n  align-items: center;            /* vertically centred in the bar */\n}\n```\n\nCommon values for `justify-content` are `flex-start` (default), `center`, `flex-end`, `space-between` and `space-around`. For `align-items` the usual ones are `stretch` (default), `center`, `flex-start` and `flex-end`.\n\nWant to switch direction? `flex-direction: column` makes the main axis vertical, and then `justify-content` works vertically instead. The axes swap, which is the part that confuses beginners.\n\n## Gaps and wrapping\n\nSpace between items used to mean margins on each child. Now there is `gap`:\n\n```css\n.cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n```\n\nBy default flex items try to stay on one line, squashing if needed. With `flex-wrap: wrap`, items that do not fit move to the next line. Together with `gap`, this makes a tidy row of cards that reflows by itself.\n\n## Sizing items: flex-grow, flex-shrink, flex-basis\n\nThe shorthand `flex` controls how an item grows and shrinks. Three values: grow, shrink, basis.\n\n```css\n.card {\n  flex: 1 1 200px;\n}\n```\n\nRead it as: \"start at about 200 pixels wide, grow to share free space equally, shrink if short of space\". With a container of 700px wide and three such cards with a 1rem gap, each card gets about a third of the remaining width. With a container of 400px, only one card fits per row, wraps, and then stretches to the full width. That is a responsive row, with no media query at all.\n\nA very common shorthand is `flex: 1`, which means equal shares of the space. If one item has `flex: 2`, it gets double.\n\n## Perfect centring\n\nThe famous problem is solved in three lines:\n\n```css\n.hero {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 60vh;\n}\n```\n\nWhatever is in `.hero` now sits exactly in the middle, both directions.\n\n## A handy auto-margin trick\n\nIn a flex container, `margin-left: auto` on an item pushes it, and everything after it, to the far end. It is the neatest way to put a logo on the left and links on the right:\n\n```css\n.logo { margin-right: auto; }\n```\n\n> Tip: If you cannot work out why items are not lining up, open the inspector; browsers show a \"flex\" badge and can draw an overlay of the axes, gaps and item sizes.\n\n> Mistake: Setting `display: flex` on the wrong element. Flex properties such as `justify-content` only work on the **parent**, and `flex: 1` only on the **children**. If nothing happens, check that you used the right level.\n\n## Quick recap\n\n- `display: flex` on a parent lines up its children.\n- `justify-content` works along the main axis, `align-items` across it.\n- `gap` creates consistent space; `flex-wrap: wrap` lets items drop to a new line.\n- `flex: 1 1 200px` makes flexible items with a sensible minimum width.\n"
   },
   {
    "id": "webb-grid-responsive",
    "chapterId": "webb-layout-responsive",
    "title": "Grid, mobile-first design and media queries",
    "order": 2,
    "summary": "Grid lays out rows and columns together, and mobile-first CSS with media queries adapts a page to any screen.",
    "body": "## Grid: two dimensions at once\n\nFlexbox handles a line of items. **CSS Grid** handles a whole table-like structure of rows and columns, and lets the parent decide the layout. It is the tool for page frameworks, galleries and dashboards.\n\n```css\n.gallery {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 1rem;\n}\n```\n\nThis creates three equal columns. The `fr` unit means \"a fraction of the free space\", so `1fr 2fr` gives the second column twice the width of the first. Children fill the cells from left to right, wrapping onto new rows automatically. You can mix units: `200px 1fr` is a fixed sidebar and a flexible main area.\n\nWriting the same number repeatedly is tedious, so use `repeat()`:\n\n```css\ngrid-template-columns: repeat(3, 1fr);\n```\n\n## Grid that adapts without media queries\n\nOne of the most useful lines in modern CSS:\n\n```css\n.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 1rem;\n}\n```\n\nIt says: \"make as many columns as fit, each at least 180px wide, and share the leftover space\". On a phone you get one or two columns and on a desktop five or six, with no breakpoint at all.\n\nItems can span cells: `grid-column: span 2` makes an item two columns wide. You can also name regions with `grid-template-areas`, which is lovely for page layouts, but the basics above will carry you a long way.\n\n## Mobile-first thinking\n\nMore than half of web visits come from phones. **Mobile-first** means you write the small-screen layout as your default, then add rules for larger screens. Small screens get the simplest layout, a single column, which needs no special code; larger screens get enhancements.\n\nThe tool for adding those enhancements is the **media query**:\n\n```css\n/* base styles: phone */\n.features {\n  display: grid;\n  gap: 1rem;\n}\n\n/* tablets and up */\n@media (min-width: 600px) {\n  .features {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n\n/* desktops and up */\n@media (min-width: 900px) {\n  .features {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n```\n\nOn a 400px-wide screen there is one column. At 700px, two columns. At 1000px, three. Both media queries use `min-width`, so later rules build on earlier ones. The opposite approach, starting with a desktop layout and using `max-width` to undo things, leads to more code and more overrides.\n\nGood breakpoints are where **your content** starts to look bad, not specific devices. Resize the window, and when a line gets too stretched or too cramped, add a breakpoint there. Around 600px and 900px are common starting points.\n\n## Fluid images and media\n\nAn image wider than its container breaks the layout on a phone. This rule is the standard fix:\n\n```css\nimg {\n  max-width: 100%;\n  height: auto;\n}\n```\n\nThe image can shrink with its container, never grows beyond its natural size, and keeps its proportions. Remember the viewport meta tag from chapter one; without it, none of this works on phones.\n\n## Useful fluid tools\n\n- `min-height: 100vh`: at least as tall as the screen.\n- `max-width: 60rem` with `margin-inline: auto`: a centred column that never gets absurdly wide.\n- `clamp(1.5rem, 4vw, 3rem)`: a font size that scales with the screen but stays between a minimum and a maximum.\n- `padding-inline`: comfortable side spacing so text never touches the screen edge.\n\n```css\nh1 { font-size: clamp(1.75rem, 5vw, 3rem); }\n```\n\nMedia queries can also detect preferences, such as `@media (prefers-color-scheme: dark)` or `@media (prefers-reduced-motion: reduce)`. Respecting these makes your site kinder to people.\n\n> Tip: Test responsiveness by resizing the browser window or using the device toolbar in developer tools. Try 360px (a small phone), 768px and 1200px.\n\n> Mistake: Forgetting to put the media query **after** the base rule it overrides. Equal specificity means the later rule wins, so an earlier media query would lose.\n\n## Quick recap\n\n- Grid is for rows and columns; `repeat(auto-fit, minmax(...))` gives self-adjusting columns.\n- Write the mobile layout first, then add `min-width` media queries.\n- Make images fluid with `max-width: 100%; height: auto`.\n- Choose breakpoints by content, not by device names.\n"
   },
   {
    "id": "webb-mini-landing-page",
    "chapterId": "webb-layout-responsive",
    "title": "Mini-project: a responsive landing page",
    "order": 3,
    "summary": "Build a mobile-first landing page with a hero, a features grid and a footer, using flexbox, grid and one media query.",
    "body": "## The goal\n\nA landing page introduces a product and asks for one action. Yours will be for a fictional app called **Leaf**, a plant-watering reminder. It has a header with navigation, a hero with a call to action, three feature cards, and a footer. On a phone, everything stacks in one column; on a wider screen, the features sit side by side.\n\n## Step 1: the structure\n\n```html\n<body>\n  <header class=\"site-header\">\n    <a class=\"logo\" href=\"#\">Leaf</a>\n    <nav class=\"menu\">\n      <a href=\"#features\">Features</a>\n      <a href=\"#get\">Get the app</a>\n    </nav>\n  </header>\n\n  <main>\n    <section class=\"hero\">\n      <h1>Never forget to water again</h1>\n      <p>Leaf reminds you when each of your plants is thirsty.</p>\n      <a class=\"cta\" href=\"#get\">Try it free</a>\n    </section>\n\n    <section id=\"features\" class=\"features\">\n      <article class=\"feature\"><h2>Simple schedule</h2><p>Add a plant, pick a rhythm.</p></article>\n      <article class=\"feature\"><h2>Gentle reminders</h2><p>One notification a day, never more.</p></article>\n      <article class=\"feature\"><h2>Plant library</h2><p>Care tips for over 200 plants.</p></article>\n    </section>\n  </main>\n\n  <footer class=\"site-footer\"><p>Leaf 2027. Made with care.</p></footer>\n</body>\n```\n\nEverything is semantic, so it is already usable without any CSS.\n\n## Step 2: base styles for phones\n\n```css\n*, *::before, *::after { box-sizing: border-box; }\nbody { margin: 0; font-family: system-ui, sans-serif; line-height: 1.6; color: #1d2b24; }\nimg { max-width: 100%; height: auto; }\n.cta {\n  display: inline-block;\n  padding: 0.75rem 1.5rem;\n  background: #2e7d32;\n  color: #fff;\n  border-radius: 6px;\n  text-decoration: none;\n  font-weight: 700;\n}\n```\n\nNotice there is no width anywhere. The page flows naturally to fit whatever screen it finds.\n\n## Step 3: header with flexbox\n\n```css\n.site-header {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem 1rem;\n  padding: 1rem;\n}\n.logo { font-weight: 800; font-size: 1.5rem; text-decoration: none; color: #2e7d32; }\n.menu { display: flex; gap: 1rem; }\n```\n\nThe logo sits on the left and the menu on the right. On a very narrow screen, `flex-wrap` allows the menu to drop below the logo instead of overflowing.\n\n## Step 4: the hero\n\n```css\n.hero {\n  padding: 3rem 1rem;\n  text-align: center;\n  background: #e8f5e9;\n}\n.hero h1 { font-size: clamp(1.75rem, 6vw, 3rem); margin: 0 0 1rem; }\n```\n\n`clamp` keeps the headline from being too small on a phone or huge on a big monitor.\n\n## Step 5: the features grid\n\n```css\n.features {\n  display: grid;\n  gap: 1rem;\n  padding: 2rem 1rem;\n  max-width: 60rem;\n  margin-inline: auto;\n}\n.feature {\n  padding: 1.25rem;\n  border: 1px solid #c8e6c9;\n  border-radius: 10px;\n}\n\n@media (min-width: 700px) {\n  .features {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n```\n\nThe base rule gives one column on phones, because a grid with no column definition stacks items. At 700px and up, the media query switches to three equal columns. This is mobile-first in action: the big-screen layout is an addition, not the default.\n\n## Step 6: footer\n\n```css\n.site-footer { padding: 1.5rem 1rem; text-align: center; background: #1d2b24; color: #fff; }\n```\n\n## Test like a professional\n\n- Drag the browser window narrower than 400px. Does anything cause a horizontal scrollbar? That is the classic sign of something too wide.\n- Widen it past 700px and check the three cards.\n- Zoom the page to 200%. The layout should still work, and text should stay readable.\n- Press Tab repeatedly; you should be able to reach every link.\n\n> Tip: If you have a horizontal scrollbar, select elements in the inspector until you find the one that sticks out. It is usually an image without `max-width: 100%` or a fixed pixel width.\n\n> Mistake: Setting `width: 1000px` on a container \"to make it look right on my screen\". Use `max-width` instead, so the container can shrink.\n\n## Quick recap\n\n- Mobile-first: plain stacking first, enhancements inside `min-width` queries.\n- Flexbox for the header line; grid for the feature cards.\n- `max-width` and `clamp()` keep layouts fluid.\n- Test at several widths and with keyboard and zoom.\n"
   },
   {
    "id": "webb-forms-validation",
    "chapterId": "webb-forms-a11y-js",
    "title": "Forms: controls, labels and built-in validation",
    "order": 1,
    "summary": "Build forms with the right input types, a label for every control, and let the browser validate with attributes.",
    "body": "## Why forms matter\n\nAlmost everything interactive on the web starts with a form: logging in, searching, signing up, paying, leaving a comment. Forms are also where bad markup hurts most. A missing label can make a field impossible to use for a blind visitor, and a wrong input type forces a phone user to hunt for the @ key.\n\n## The basic shape\n\n```html\n<form action=\"/signup\" method=\"post\">\n  <label for=\"name\">Full name</label>\n  <input id=\"name\" name=\"name\" type=\"text\">\n\n  <button type=\"submit\">Create account</button>\n</form>\n```\n\n- `<form>` wraps the controls. `action` is where the data is sent and `method` is how (`get` or `post`). Sending needs a server, which comes later in your journey; in this course we focus on the page itself.\n- `<input>` is a void element; `type` decides what kind of control it is.\n- `name` is the key under which the value is sent.\n- `<button type=\"submit\">` sends the form. A button inside a form submits by default, so say `type=\"button\"` for buttons that should not.\n\n## Every control needs a label\n\nThe `<label>` tells people what to type. Link it to the control by matching `for` on the label to `id` on the input. Then three things work: screen readers announce the label, clicking the label focuses the field, and the tap target becomes bigger.\n\n```html\n<label for=\"email\">Email address</label>\n<input id=\"email\" name=\"email\" type=\"email\">\n```\n\nYou can also wrap the control inside the label, which needs no ids: `<label>Email <input name=\"email\" type=\"email\"></label>`. Either is fine.\n\nA `placeholder` is **not** a label. It vanishes as soon as you type, it is usually low contrast, and many screen readers ignore it. Use it, if at all, for an example such as `name@example.com`.\n\n## Choosing input types\n\nThe `type` attribute gives you the right keyboard on phones and free built-in checking:\n\n- `text`, `email`, `password`, `tel`, `url`, `search`\n- `number` with `min`, `max` and `step`\n- `date`, `time`, `color`, `range`\n- `checkbox` for yes/no and for many choices, `radio` for exactly one choice from a group (share the same `name`)\n\nOther controls: `<textarea>` for multi-line text, and `<select>` with `<option>` for a drop-down.\n\n```html\n<label for=\"plan\">Plan</label>\n<select id=\"plan\" name=\"plan\">\n  <option value=\"free\">Free</option>\n  <option value=\"pro\">Pro</option>\n</select>\n```\n\nGroup related controls, such as radio buttons, in a `<fieldset>` with a `<legend>`, so the question is announced with each option:\n\n```html\n<fieldset>\n  <legend>How did you hear about us?</legend>\n  <label><input type=\"radio\" name=\"source\" value=\"friend\"> A friend</label>\n  <label><input type=\"radio\" name=\"source\" value=\"search\"> A search</label>\n</fieldset>\n```\n\n## Built-in validation\n\nBefore writing a single line of JavaScript, see what the browser does with attributes:\n\n- `required`: the field cannot be empty.\n- `minlength` and `maxlength`: text length limits.\n- `min` and `max`: number or date limits.\n- `pattern`: a regular expression the value must match, for example `pattern=\"[0-9]{5}\"` for a five-digit code.\n- `type=\"email\"` and `type=\"url\"`: the value must look like an email or URL.\n\n```html\n<label for=\"pw\">Password (at least 8 characters)</label>\n<input id=\"pw\" name=\"pw\" type=\"password\" required minlength=\"8\" autocomplete=\"new-password\">\n```\n\nIf the user tries to submit invalid data, the browser blocks submission, focuses the first problem and shows a message. You can query the state from JavaScript too: `input.checkValidity()` returns `true` or `false`.\n\nAn empty `type=\"email\"` field with `required` is invalid; `\"hello\"` is invalid because it has no @ and domain; `\"me@example.com\"` is valid.\n\nThe `autocomplete` attribute (`name`, `email`, `username`, `new-password`, `current-password`) lets browsers and password managers fill fields safely, which helps everybody and is a requirement for good accessibility.\n\n> Important: Browser validation is a convenience for the user, not security. Anyone can bypass it, so a real server must always validate the data again.\n\n> Tip: Tell people the rules up front (\"at least 8 characters\") in the label or a hint, rather than only showing an error afterwards.\n\n> Mistake: Using only `placeholder=\"Email\"` with no label. Always add a real `<label>`.\n\n## Quick recap\n\n- A form contains labelled controls and a submit button.\n- Match `label for` with `input id`.\n- Pick the right `type`; add `required`, `minlength`, `min`, `max` and `pattern` for free validation.\n- Use `fieldset` and `legend` to group radio buttons and checkboxes.\n- Browser validation does not replace server validation.\n"
   },
   {
    "id": "webb-a11y-js-dom",
    "chapterId": "webb-forms-a11y-js",
    "title": "Accessibility basics and your first JavaScript",
    "order": 2,
    "summary": "Make pages usable by everyone, then make them react to clicks with a few lines of JavaScript.",
    "body": "## Accessibility is just good design\n\nRoughly one in five people has some kind of disability, and everyone has situations such as bright sun, a broken trackpad or a noisy train. **Accessibility** (often shortened to a11y) means your page works for people who use a keyboard, a screen reader, zoom, captions or high contrast. The good news is that most of it comes free if you use HTML properly, as you have been doing.\n\nChecklist of the basics:\n\n- **Semantic elements**: real buttons, links, headings, lists and landmarks.\n- **Text alternatives**: `alt` on images, labels on controls.\n- **Keyboard**: everything clickable must be reachable with Tab and activated with Enter or Space. A real `<button>` and `<a href>` do this automatically; a `<div onclick>` does not.\n- **Visible focus**: never write `outline: none` without giving something equally visible in its place.\n- **Colour contrast**: body text should have a contrast ratio of at least 4.5 to 1 against its background (3 to 1 for large text). Light grey on white fails; mid grey `#767676` on white only just passes. Free checkers are built into browser developer tools.\n- **Do not rely on colour alone**: an error should also have text, such as \"Email is not valid\", not just a red border.\n- **Page language and title**: `lang` on `html` and a descriptive `title`.\n\nTry this test on any page you build: put your mouse aside and use only Tab, Shift+Tab, Enter and Space. Can you do everything? Can you always see where you are?\n\nWhen HTML alone cannot express something, ARIA attributes help, for example `aria-label=\"Close\"` on a button that only shows an X, or `aria-pressed=\"true\"` on a toggle button. The first rule of ARIA: do not use it if a native element already does the job.\n\n## JavaScript in the page\n\nJavaScript is the third language. It runs in the browser and can change the page after it has loaded. You add it with a `<script>` element, usually at the end of the body so the elements exist before the code looks for them:\n\n```html\n<button id=\"greet\">Say hello</button>\n<p id=\"output\"></p>\n\n<script>\n  const button = document.querySelector('#greet');\n  const output = document.querySelector('#output');\n\n  button.addEventListener('click', () => {\n    output.textContent = 'Hello, world!';\n  });\n</script>\n```\n\nClicking the button fills the paragraph with \"Hello, world!\". Three ideas are at work.\n\n- **Selecting**: `document.querySelector('#greet')` finds the first element matching a CSS selector. `document.querySelectorAll('.item')` returns all of them. Because you already know selectors, you already know how to find elements.\n- **Events**: `addEventListener('click', fn)` says \"when this happens, run this function\". Other useful events are `input` (every keystroke in a field), `change`, `submit` and `keydown`.\n- **Changing things**: `textContent` sets the text; `setAttribute`, `classList` and `style` change other things.\n\nIf you have never programmed, the variables (`const`), functions (`() => { }`) and operators here are covered in the site's JavaScript Fundamentals course. You can follow this chapter by copying the patterns.\n\n## Toggling classes\n\nThe cleanest way to change appearance from JavaScript is not to set styles in code but to switch a **class** and let CSS do the styling:\n\n```css\nbody { background: #ffffff; color: #1b1b1b; }\nbody.dark { background: #1b1b1b; color: #f2f2f2; }\n```\n\n```js\nconst toggle = document.querySelector('#theme');\ntoggle.addEventListener('click', () => {\n  document.body.classList.toggle('dark');\n  const isDark = document.body.classList.contains('dark');\n  toggle.setAttribute('aria-pressed', String(isDark));\n});\n```\n\n`classList.toggle('dark')` adds the class if it is missing and removes it if it is there. Other methods are `add`, `remove` and `contains`. Updating `aria-pressed` lets a screen reader say \"Dark mode, toggle button, pressed\". The design lives in CSS, the logic in JS, and the structure in HTML, a tidy separation.\n\n## Reading input\n\n```js\nconst field = document.querySelector('#bio');\nconst count = document.querySelector('#count');\nfield.addEventListener('input', () => {\n  count.textContent = field.value.length + ' / 100';\n});\n```\n\nTyping \"hello\" in the field makes `count` read `5 / 100`. The property `value` holds what is typed.\n\n> Tip: Open the browser console (F12, Console tab) to see errors. If your script does nothing, a red message there usually names the line and problem, such as \"Cannot read properties of null\", which means your selector found nothing.\n\n> Mistake: Placing the script in the `head` before the elements exist, so `querySelector` returns `null`. Put the script at the end of the `body`, or add the `defer` attribute to an external script.\n\n## Quick recap\n\n- Accessible pages use semantic HTML, labels, alt text, visible focus and enough contrast.\n- Check your page with a keyboard only.\n- `querySelector` selects, `addEventListener` reacts, `textContent` and `classList` change the page.\n- Switch classes rather than styling in JavaScript, and keep the script after the elements.\n"
   },
   {
    "id": "webb-mini-signup-form",
    "chapterId": "webb-forms-a11y-js",
    "title": "Mini-project: an accessible signup form with a theme switch",
    "order": 3,
    "summary": "Build a labelled, validated signup form and add a dark-mode toggle and a live character counter.",
    "body": "## The goal\n\nYou will build a signup form for a fictional newsletter, **Weekly Sprout**. It must work with the keyboard, have correct labels, validate in the browser, and include two small interactions: a dark-mode button and a live counter for a short message.\n\n## Step 1: the page structure\n\n```html\n<body>\n  <header>\n    <h1>Weekly Sprout</h1>\n    <button type=\"button\" id=\"theme\" aria-pressed=\"false\">Dark mode</button>\n  </header>\n  <main>\n    <form id=\"signup\">\n      <!-- fields go here -->\n    </form>\n  </main>\n  <script>\n    /* step 5 goes here */\n  </script>\n</body>\n```\n\nThe script element at the end of the body stays empty until step 5. The theme button is `type=\"button\"` so it never submits anything.\n\n## Step 2: the fields\n\n```html\n<p><label for=\"name\">Your name</label><br>\n   <input id=\"name\" name=\"name\" type=\"text\" autocomplete=\"name\" required></p>\n\n<p><label for=\"email\">Email address</label><br>\n   <input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\" required></p>\n\n<p><label for=\"pw\">Password (at least 8 characters)</label><br>\n   <input id=\"pw\" name=\"pw\" type=\"password\" autocomplete=\"new-password\" required minlength=\"8\"></p>\n\n<p><label for=\"bio\">Tell us about your garden (optional)</label><br>\n   <textarea id=\"bio\" name=\"bio\" maxlength=\"100\" rows=\"3\"></textarea><br>\n   <span id=\"count\">0 / 100</span></p>\n\n<p><label><input type=\"checkbox\" name=\"terms\" required> I agree to the terms</label></p>\n<button type=\"submit\">Subscribe</button>\n```\n\nEvery control has a visible label, the rules are stated in the label text, and the optional field says so. `maxlength` stops typing at 100 characters.\n\n## Step 3: style it so it is comfortable\n\n```css\nbody { font-family: system-ui, sans-serif; line-height: 1.5; max-width: 32rem; margin: 0 auto; padding: 1rem; background: #fff; color: #1b1b1b; }\ninput[type=\"text\"], input[type=\"email\"], input[type=\"password\"], textarea {\n  width: 100%;\n  padding: 0.6rem;\n  border: 2px solid #595959;\n  border-radius: 6px;\n  font: inherit;\n}\ninput:focus-visible, textarea:focus-visible, button:focus-visible { outline: 3px solid #1a5fb4; outline-offset: 2px; }\nbutton { padding: 0.7rem 1.4rem; border: 0; border-radius: 6px; background: #1a5fb4; color: #fff; font: inherit; cursor: pointer; }\ninput:user-invalid, textarea:user-invalid { border-color: #b3261e; }\n```\n\nThe border `#595959` on white has a contrast ratio above 4.5, and the focus ring is bold and visible. The last rule uses `:user-invalid`, which marks a field red only after the user has interacted with it, so a fresh form is not shouting at you. Red alone is not enough for accessibility, so a real form would add an error message in text too. Notice also that `font: inherit` makes form controls use your page font, as browsers do not by default.\n\n## Step 4: dark mode with variables\n\nSwitch colours by changing a class. Define the class in CSS:\n\n```css\nbody.dark { background: #121212; color: #f0f0f0; }\nbody.dark input, body.dark textarea { background: #1e1e1e; color: #f0f0f0; border-color: #bbbbbb; }\n```\n\n## Step 5: the script\n\n```html\n<script>\n  const themeButton = document.querySelector('#theme');\n  themeButton.addEventListener('click', () => {\n    const dark = document.body.classList.toggle('dark');\n    themeButton.setAttribute('aria-pressed', String(dark));\n  });\n\n  const bio = document.querySelector('#bio');\n  const count = document.querySelector('#count');\n  bio.addEventListener('input', () => {\n    count.textContent = bio.value.length + ' / 100';\n  });\n</script>\n```\n\n`classList.toggle` returns `true` if the class was added, so you can reuse that result for the ARIA attribute. In the counter, each keystroke updates the text: after typing \"Roses\", the text is `5 / 100`.\n\n## Check your work\n\n- Press Tab from the top. Can you reach the theme button, then every field, then the submit button, in a sensible order?\n- Click on a label. Does its field get focus?\n- Try submitting empty: does the browser stop you and point to the first problem?\n- Type `abc` in the email field: does it refuse? Try `me@example.com`.\n- Does the counter change while you type, and does the dark theme keep text readable?\n\nTo go a step further, save the chosen theme so it persists. That needs `localStorage`, which you will meet in the next course.\n\n> Tip: Use the browser's Lighthouse or accessibility panel to run an automatic audit. It catches missing labels and low contrast in seconds, but it cannot replace your keyboard test.\n\n> Mistake: Hiding the focus ring because \"it looks ugly\". Keyboard users then cannot tell where they are. Restyle it instead.\n\n## Quick recap\n\n- A friendly form: labels, right types, `required` and `minlength`, clear hints.\n- Visible focus and sufficient contrast are part of the design, not extras.\n- JavaScript only toggles a class and updates text; CSS and HTML do the rest.\n"
   },
   {
    "id": "webb-plan-portfolio",
    "chapterId": "webb-major-project",
    "title": "Plan the major project: your portfolio website",
    "order": 1,
    "summary": "Decide what the portfolio must contain, sketch its structure and choose design rules before writing any code.",
    "body": "## Why a portfolio\n\nA portfolio is a single website that says who you are, shows what you have built and tells people how to contact you. It is the perfect final project because it uses everything from this course, and at the end you own something real that you can put online and send to anybody. It also gives you a home for all the projects you build next.\n\nPlanning takes thirty minutes and saves hours. Professionals always start with questions, not with code.\n\n## Step 1: define the purpose and audience\n\nWrite two sentences for yourself:\n\n- **Who is it for?** A hiring manager skimming on a phone? A client looking for a photographer? Friends and family?\n- **What should they do after reading it?** Usually one thing: contact you.\n\nEverything on the page should serve that action. If a section does not help, cut it.\n\n## Step 2: the requirements\n\nThe project you will build is a single page with these parts. Treat this list as your specification, and tick each item off at the end.\n\n- A **header** with your name as the only `h1` and a **navigation** with links that jump to each section.\n- An **About** section with a photo (with `alt`) and a short paragraph.\n- A **Projects** section with at least three project cards. Each card has a heading, a one-line description and a link.\n- A **Contact** section with a form: name, email and message, all labelled, with validation attributes.\n- A **footer** with the year and a line of text.\n- **Responsive layout**: one column on a phone, cards side by side on wider screens, written mobile-first with at least one `min-width` media query.\n- **Styling**: custom properties for colours, a readable type scale, consistent spacing, visible focus states.\n- **JavaScript**: a theme toggle button that switches a `dark` class on the body and updates `aria-pressed`.\n- **Accessibility**: one `h1`, ordered headings, labels for every input, enough contrast and keyboard access.\n\n## Step 3: sketch the structure\n\nBefore opening the editor, draw boxes on paper for the phone layout. Then write the outline of the HTML as a list of landmarks:\n\n```text\nbody\n  header\n    h1  (your name)\n    nav (About, Projects, Contact)\n    button (theme toggle)\n  main\n    section#about     h2, img, p\n    section#projects  h2, 3 x article.project (h3, p, a)\n    section#contact   h2, form (name, email, message, submit)\n  footer\n```\n\nNotice how every page region has a clear name. If you can describe the outline in words, you can write the HTML almost without thinking.\n\n## Step 4: decide the design rules\n\nChoose these once, so you do not decide again on every element:\n\n- **Colours**: a background, a text colour, one brand colour, and a surface colour for cards. Check the contrast of text on each background.\n- **Fonts**: a system font stack is fast and works everywhere, for example `system-ui, sans-serif`.\n- **Spacing scale**: pick a base such as `1rem` and use multiples of it.\n- **Breakpoint**: one at `700px` is enough for this project.\n\nPut them in custom properties at the top of your stylesheet:\n\n```css\n:root {\n  --bg: #ffffff;\n  --text: #1b1b1b;\n  --brand: #1a5fb4;\n  --surface: #f2f5f9;\n  --space: 1rem;\n}\n```\n\n## Step 5: set up the files\n\nOn your own computer, make a folder named `portfolio` and inside it the files you need:\n\n```bash\nmkdir portfolio\ncd portfolio\ntouch index.html styles.css script.js\nmkdir images\n```\n\n`index.html` is the conventional name for a site's main page: web servers, including GitHub Pages, show it when someone visits the folder. Keeping CSS and JavaScript in separate files is better for real projects. In this course's lab, the exercise puts everything in one file because it is a single document, but the code is identical either way; you only move the contents of `<style>` into `styles.css`, and connect it with `<link rel=\"stylesheet\" href=\"styles.css\">`, and the contents of `<script>` into `script.js`, loaded with `<script src=\"script.js\" defer></script>`.\n\n> Tip: Write the content before the design. Real text for your About and projects will show you what the layout needs, much better than \"lorem ipsum\".\n\n> Mistake: Starting with colours and animations and leaving structure and content for later. Structure first, layout second, decoration last.\n\n## Quick recap\n\n- Define the audience and the single action you want.\n- Use the requirements list as your checklist.\n- Sketch the landmark outline before coding.\n- Decide colours, fonts and spacing once, as custom properties.\n"
   },
   {
    "id": "webb-build-portfolio",
    "chapterId": "webb-major-project",
    "title": "Build the portfolio step by step",
    "order": 2,
    "summary": "Construct the portfolio in five checkpoints: structure, base styles, layout, form and interaction.",
    "body": "## Work in checkpoints\n\nBig builds go wrong when you write everything and test nothing. You will work in five checkpoints; after each, open the page and check it before continuing. If something breaks, you only have the last step to inspect.\n\n## Checkpoint 1: structure, no styling\n\nWrite all the HTML first. Here is the core:\n\n```html\n<header>\n  <h1>Maya Lopez</h1>\n  <nav aria-label=\"Main\">\n    <a href=\"#about\">About</a>\n    <a href=\"#projects\">Projects</a>\n    <a href=\"#contact\">Contact</a>\n  </nav>\n  <button type=\"button\" id=\"theme-toggle\" aria-pressed=\"false\">Dark mode</button>\n</header>\n<main>\n  <section id=\"about\">\n    <h2>About me</h2>\n    <img src=\"images/me.jpg\" alt=\"Maya smiling in front of a bookshelf\" width=\"240\" height=\"240\">\n    <p>I am a web developer who loves clear, friendly interfaces.</p>\n  </section>\n  <section id=\"projects\">\n    <h2>Projects</h2>\n    <div class=\"projects\">\n      <article class=\"project\">\n        <h3>Recipe page</h3>\n        <p>A semantic page with a tidy ingredient list.</p>\n        <a href=\"#\">View project</a>\n      </article>\n      <!-- two more articles -->\n    </div>\n  </section>\n  <section id=\"contact\">\n    <h2>Contact</h2>\n    <!-- form comes in checkpoint 4 -->\n  </section>\n</main>\n<footer><p>2027 Maya Lopez</p></footer>\n```\n\n**Check:** the page is plain but complete. Click each nav link; it should scroll to the section. Read only the headings: one `h1`, then `h2`s, then `h3`s. The nav has an `aria-label` so that, if you later add a second navigation, screen reader users can tell them apart.\n\n## Checkpoint 2: base styles and variables\n\n```css\n*, *::before, *::after { box-sizing: border-box; }\nbody { margin: 0; font-family: system-ui, sans-serif; line-height: 1.6; background: var(--bg); color: var(--text); }\nimg { max-width: 100%; height: auto; }\nheader, main, footer { padding: var(--space); }\na { color: var(--brand); }\nh1, h2, h3 { line-height: 1.2; }\na:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {\n  outline: 3px solid var(--brand);\n  outline-offset: 2px;\n}\n```\n\n**Check:** does everything look tidy on a narrow window? The focus outline shows when you press Tab.\n\n## Checkpoint 3: layout\n\nThe header uses flexbox, the project cards use grid, and one media query upgrades the layout.\n\n```css\nheader { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space); }\nnav { display: flex; gap: var(--space); }\n.projects { display: grid; gap: var(--space); }\n.project { padding: var(--space); background: var(--surface); border-radius: 10px; }\n#about img { border-radius: 50%; }\n\n@media (min-width: 700px) {\n  .projects { grid-template-columns: repeat(3, 1fr); }\n  main { max-width: 60rem; margin-inline: auto; }\n}\n```\n\n**Check:** resize the window. Below 700px, cards stack. Above it, three columns appear.\n\n## Checkpoint 4: the contact form\n\n```html\n<form action=\"#\" method=\"post\">\n  <p>\n    <label for=\"c-name\">Your name</label>\n    <input id=\"c-name\" name=\"name\" type=\"text\" required autocomplete=\"name\">\n  </p>\n  <p>\n    <label for=\"c-email\">Email address</label>\n    <input id=\"c-email\" name=\"email\" type=\"email\" required autocomplete=\"email\">\n  </p>\n  <p>\n    <label for=\"c-message\">Message (at least 10 characters)</label>\n    <textarea id=\"c-message\" name=\"message\" required minlength=\"10\" rows=\"4\"></textarea>\n  </p>\n  <button type=\"submit\">Send message</button>\n</form>\n```\n\n```css\nform input, form textarea { display: block; width: 100%; max-width: 30rem; padding: 0.6rem; border: 2px solid #595959; border-radius: 6px; font: inherit; }\nbutton { padding: 0.6rem 1.2rem; border: 0; border-radius: 6px; background: var(--brand); color: #fff; font: inherit; cursor: pointer; }\n```\n\n**Check:** submit empty and the browser should point to the first empty field. Type `abc` into the email and it should complain. Note that the form has nowhere real to send its data: a static site has no server to receive it. To make it work you would later use a form service or your own back end; for now it demonstrates the markup and validation.\n\n## Checkpoint 5: the theme toggle\n\nAdd the dark variables and the script:\n\n```css\nbody.dark { --bg: #121212; --text: #f0f0f0; --surface: #1e1e1e; --brand: #8ab4f8; }\n```\n\n```js\nconst toggle = document.querySelector('#theme-toggle');\ntoggle.addEventListener('click', () => {\n  const dark = document.body.classList.toggle('dark');\n  toggle.setAttribute('aria-pressed', String(dark));\n});\n```\n\nBecause all colours come from variables, switching the class on `body` re-themes the entire page, with no other change.\n\n**Check:** toggle on and off; verify the text contrast in both modes, and that the button is reachable and operable by keyboard.\n\n## Final polish\n\n- Read every line of text for typos.\n- Add a real `alt` to every image.\n- Run the browser's accessibility audit and fix what it finds.\n- View the page at 360px, 768px and 1280px wide.\n\n> Tip: Commit to a tiny polish list and stop. A finished simple site beats an unfinished impressive one.\n\n> Mistake: Redefining the same colour value by hand in many places. If a colour is not a variable, ask yourself whether it should be.\n\n## Quick recap\n\n- Build in order: structure, base, layout, form, interaction.\n- Test after each checkpoint at narrow and wide widths, and by keyboard.\n- Variables make theming a one-class change.\n"
   },
   {
    "id": "webb-ship-and-next",
    "chapterId": "webb-major-project",
    "title": "Review, ship and what comes next",
    "order": 3,
    "summary": "Check your work against the requirements, publish it with Git and GitHub Pages, and plan your next steps.",
    "body": "## Review before you publish\n\nRun through a final review, as a professional would before a launch:\n\n- **Structure**: one `h1`, ordered headings, landmarks present, one `main`.\n- **Content**: real text, no placeholder links left pointing at `#` where they should go somewhere, every image has meaningful `alt`.\n- **Responsive**: no horizontal scrolling at 360px; cards stack, then sit in columns.\n- **Forms**: every field has a label; invalid input is blocked; the submit button is `type=\"submit\"`.\n- **Accessibility**: you can reach and use everything with the keyboard, focus is visible, text contrast is at least 4.5:1 in both themes.\n- **Title and language**: a descriptive `title`, `lang=\"en\"` or your language.\n\n## On your own computer: putting the site online\n\nYou will use **Git**, a version-control tool that records the history of your files, and **GitHub**, a website that stores Git projects and can also host static sites for free through **GitHub Pages**. The lab in this course cannot run Git, so these are commands for your own machine. First install Git and create a free GitHub account.\n\nInside your `portfolio` folder, turn it into a repository and save the first snapshot (a **commit**):\n\n```bash\ngit init\ngit add .\ngit commit -m \"First version of my portfolio\"\ngit branch -M main\n```\n\nOn GitHub, create a new empty repository (for a personal site the special name is `your-username.github.io`, but any name works). GitHub shows you the address of the repository. Connect your folder to it and upload:\n\n```bash\ngit remote add origin https://github.com/your-username/portfolio.git\ngit push -u origin main\n```\n\nThen turn on hosting: in the repository open **Settings**, then **Pages**, and under **Build and deployment** choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, and save. After a minute or two GitHub shows the address of your live site, for example `https://your-username.github.io/portfolio/`.\n\nFrom now on, each time you change something, the update loop is three commands:\n\n```bash\ngit add .\ngit commit -m \"Describe what you changed\"\ngit push\n```\n\nA useful detail: because your site lives in a sub-folder address, use **relative** links such as `images/me.jpg` rather than `/images/me.jpg`, otherwise images will not be found online. If something looks different online, open the browser's developer tools Network tab and look for red 404 entries.\n\n> Important: Never publish private information such as passwords, home addresses or API keys. Everything in a public repository is visible to everyone, and Git keeps the history too.\n\n## What you can now do\n\nLook at how far you have come. After this course you can:\n\n- Explain how a browser, a server and a URL produce a page.\n- Write semantic, accessible HTML with correct landmarks, headings, images, lists, tables and forms.\n- Style pages with CSS: selectors, the cascade, the box model, colour, type, units and custom properties.\n- Build responsive, mobile-first layouts with flexbox, grid and media queries.\n- Add validation with HTML attributes, and make a page react with JavaScript events and `classList`.\n- Publish a site with Git and GitHub Pages.\n\n## Show your work\n\nPut the link to your live site and to the repository in your CV, your GitHub profile and social profiles. Add a short README in the repository: what the site is, what you used, and a screenshot. When people look at your work they care less about fancy effects than about clean, working, thoughtful pages, and you now have exactly that. Keep the repository tidy and the commit messages understandable.\n\n## What comes next\n\nYour pages are static: they look the same for everyone and the JavaScript barely touched the surface. The next course, **Interactive Web Apps**, picks up from here. You will learn JavaScript as a programming language for the browser in much greater depth: variables, functions, arrays and objects, working with the DOM to build dynamic interfaces, handling forms in code, storing data in the browser, and talking to servers with `fetch`. If you want to strengthen your JavaScript first, the **JavaScript Fundamentals** course on this site is a good companion.\n\nMeanwhile, keep improving your portfolio. Add a real project each time you finish something, experiment with a new layout, and read other people's sites in the inspector.\n\n> Tip: The best way to learn now is to build. Pick a website you like and recreate its layout from scratch without copying the code. Each attempt teaches you more than an hour of reading.\n\n> Mistake: Waiting until the site is perfect before publishing it. Ship it, then improve it. Git makes every change safe and reversible.\n\n## Quick recap\n\n- Review structure, content, responsiveness, forms and accessibility before shipping.\n- `git init`, `add`, `commit`, `remote add`, `push`, then enable GitHub Pages.\n- You can build accessible, responsive, styled and lightly interactive pages.\n- Next: Interactive Web Apps for real JavaScript.\n"
   }
  ],
  "exercises": [
   {
    "id": "webb-ex-page-structure",
    "chapterId": "webb-how-the-web-works",
    "title": "Fix the page structure",
    "instructions": "This page looks fine at first glance, but it is built from the wrong elements. Turn it into a well-structured document.\n\n- Give the `html` element a `lang` attribute, and add a `charset` meta tag, a viewport meta tag and a `title` in the `head`.\n- Replace the `div` title with a single `h1` inside a `header`.\n- Put the main content in `main` and the last paragraph in a `footer`.\n- Give the image a descriptive `alt`.\n- Use `h2` (not `h3`) for the two section headings, a `ul` for what you need and an `ol` for the steps.\n- Give the link a real `href`.\n",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html>\n<head>\n  <!-- TODO: add a charset meta, a viewport meta and a title -->\n</head>\n<body>\n  <!-- TODO: wrap the page title in a header, the content in main, and the last paragraph in a footer -->\n  <div class=\"title\">Bike Repair Basics</div>\n\n  <p>Learn to fix a flat tyre in three steps.</p>\n\n  <img src=\"tyre.jpg\">\n\n  <h3>What you need</h3>\n  <p>Tyre levers</p>\n  <p>A spare inner tube</p>\n  <p>A pump</p>\n\n  <h3>Steps</h3>\n  <p>Remove the wheel</p>\n  <p>Replace the tube</p>\n  <p>Pump up the tyre</p>\n\n  <p>Read more on the <a>bike shop page</a>.</p>\n\n  <p>Written by the Bike Club.</p>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Bike Repair Basics</title>\n</head>\n<body>\n  <header>\n    <h1>Bike Repair Basics</h1>\n  </header>\n  <main>\n    <p>Learn to fix a flat tyre in three steps.</p>\n\n    <img src=\"tyre.jpg\" alt=\"A bicycle wheel with the tyre removed\">\n\n    <h2>What you need</h2>\n    <ul>\n      <li>Tyre levers</li>\n      <li>A spare inner tube</li>\n      <li>A pump</li>\n    </ul>\n\n    <h2>Steps</h2>\n    <ol>\n      <li>Remove the wheel</li>\n      <li>Replace the tube</li>\n      <li>Pump up the tyre</li>\n    </ol>\n\n    <p>Read more on the <a href=\"shop.html\">bike shop page</a>.</p>\n  </main>\n  <footer>\n    <p>Written by the Bike Club.</p>\n  </footer>\n</body>\n</html>\n",
    "hints": [
     "The head needs: <meta charset=\"utf-8\">, <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> and a <title>.",
     "A list is a ul or ol containing li elements, one li per item.",
     "Landmarks are header, main and footer. The body should not contain loose content outside them.",
     "Use <a href=\"shop.html\">...</a>. Any non-empty href is accepted."
    ],
    "tests": [
     {
      "name": "Page language is set",
      "check": "assert(document.documentElement.getAttribute('lang'), 'Add a lang attribute, for example lang=\"en\", to the <html> element')"
     },
     {
      "name": "Head has charset, viewport and title",
      "check": "assert($('meta[charset]'), 'Add <meta charset=\"utf-8\"> in the head'); assert($('meta[name=viewport]'), 'Add a viewport meta tag in the head'); assert(document.title.trim().length > 2, 'Add a <title> with a meaningful text')"
     },
     {
      "name": "Exactly one h1 inside a header",
      "check": "const n = $$('h1').length; assert(n === 1, 'The page needs exactly one <h1>, found ' + n); assert($('header h1'), 'Put the <h1> inside a <header>')"
     },
     {
      "name": "Content is in main, footer holds the last paragraph",
      "check": "assert($$('main').length === 1, 'Use exactly one <main> element'); assert($('main p'), 'Put the content paragraphs inside <main>'); assert($('footer') && text('footer').includes('Bike Club'), 'Put the \"Written by the Bike Club.\" paragraph inside a <footer>')"
     },
     {
      "name": "Image has alt text",
      "check": "const im = $('img'); assert(im, 'Keep the image'); assert((im.getAttribute('alt') || '').trim().length > 3, 'Give the image a descriptive alt attribute')"
     },
     {
      "name": "Section headings use h2",
      "check": "assert($$('h3').length === 0, 'There should be no h3 headings, since no h2 comes before them: use h2'); assert($$('h2').length >= 2, 'Use h2 for \"What you need\" and \"Steps\"')"
     },
     {
      "name": "Lists are real lists",
      "check": "const ul = $$('ul li').length, ol = $$('ol li').length; assert(ul >= 3, 'Use a <ul> with three <li> items for what you need'); assert(ol >= 3, 'Use an <ol> with three <li> items for the steps')"
     },
     {
      "name": "Link has an href",
      "check": "const a = $('main a'); assert(a, 'Keep the link inside main'); assert((a.getAttribute('href') || '').trim().length > 0, 'Give the link an href, such as shop.html')"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webb-ex-challenge-article",
    "chapterId": "webb-how-the-web-works",
    "title": "Challenge: a semantic article with navigation",
    "instructions": "Build a small article page using the right semantic elements. The head is already done.\n\n- A `header` containing an `h1` and a `nav` with three links that point to `#intro`, `#facts` and `#tips`.\n- One `main` containing one `article`, which has an `h2` and a `time` element with a `datetime` attribute.\n- Inside the article, three `section` elements with the ids `intro`, `facts` and `tips`, each with an `h3`.\n- The intro section has a `figure` with an `img` (with alt text) and a `figcaption`.\n- The facts section has a `table` with a `caption`, header cells in a row inside `thead`, and at least two rows of data.\n- The tips section has a bulleted list of at least two items.\n- A `footer` at the end.\n\nEvery jump link must point at an element that really exists.\n",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Why Sleep Matters</title>\n</head>\n<body>\n  <!-- TODO 1: a header with an h1 \"The Health Journal\" and a nav with three links:\n       #intro, #facts and #tips -->\n\n  <!-- TODO 2: inside main, one article with an h2 \"Why Sleep Matters\" and a\n       <time datetime=\"2027-01-01\"> element with the publication date -->\n\n  <!-- TODO 3: three sections with the ids intro, facts, tips, each with an h3 -->\n  <!-- intro: a paragraph and a figure with img (alt!) and figcaption -->\n  <!-- facts: a table with a caption, header cells (th) and at least two data rows -->\n  <!-- tips: a bulleted list with at least two items -->\n\n  <!-- TODO 4: a footer -->\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Why Sleep Matters</title>\n</head>\n<body>\n  <header>\n    <h1>The Health Journal</h1>\n    <nav>\n      <a href=\"#intro\">Intro</a>\n      <a href=\"#facts\">Facts</a>\n      <a href=\"#tips\">Tips</a>\n    </nav>\n  </header>\n  <main>\n    <article>\n      <h2>Why Sleep Matters</h2>\n      <p>Published <time datetime=\"2027-01-01\">1 January 2027</time></p>\n\n      <section id=\"intro\">\n        <h3>Introduction</h3>\n        <p>Good sleep helps your body and your mind.</p>\n        <figure>\n          <img src=\"moon.jpg\" alt=\"A crescent moon above a quiet town\">\n          <figcaption>Night time is recovery time.</figcaption>\n        </figure>\n      </section>\n\n      <section id=\"facts\">\n        <h3>Facts</h3>\n        <table>\n          <caption>Recommended sleep</caption>\n          <thead>\n            <tr><th>Age group</th><th>Hours</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>Children</td><td>9 to 12</td></tr>\n            <tr><td>Adults</td><td>7 to 9</td></tr>\n          </tbody>\n        </table>\n      </section>\n\n      <section id=\"tips\">\n        <h3>Tips</h3>\n        <ul>\n          <li>Keep a regular bedtime.</li>\n          <li>Put screens away an hour before bed.</li>\n        </ul>\n      </section>\n    </article>\n  </main>\n  <footer>\n    <p>The Health Journal</p>\n  </footer>\n</body>\n</html>\n",
    "hints": [
     "Each nav link href must match a section id: href=\"#intro\" goes with id=\"intro\".",
     "A figure holds an img and a figcaption. Do not forget the alt attribute.",
     "Table structure: table > caption, thead > tr > th, tbody > tr > td.",
     "The time element looks like <time datetime=\"2027-01-01\">1 January 2027</time>."
    ],
    "tests": [
     {
      "name": "Header with h1 and nav",
      "check": "assert($('header h1'), 'Add an <h1> inside a <header>'); assert($('header nav'), 'Add a <nav> inside the header')"
     },
     {
      "name": "Nav has links to the three sections",
      "check": "['#intro','#facts','#tips'].forEach(h => assert($('nav a[href=\"' + h + '\"]'), 'Add a nav link with href=\"' + h + '\"'))"
     },
     {
      "name": "Jump links have targets",
      "check": "$$('nav a[href^=\"#\"]').forEach(a => assert(document.getElementById(a.getAttribute('href').slice(1)), 'No element has the id for ' + a.getAttribute('href')))"
     },
     {
      "name": "One main with one article",
      "check": "assert($$('main').length === 1, 'Use exactly one <main>'); assert($$('main article').length === 1, 'Put exactly one <article> inside <main>'); assert($('article h2'), 'Give the article an <h2>')"
     },
     {
      "name": "Time element has datetime",
      "check": "const t = $('article time'); assert(t, 'Add a <time> element inside the article'); assert(/^\\d{4}-\\d{2}-\\d{2}/.test(t.getAttribute('datetime') || ''), 'Give <time> a datetime attribute like 2027-01-01')"
     },
     {
      "name": "Three sections with h3",
      "check": "['intro','facts','tips'].forEach(id => { const s = document.getElementById(id); assert(s && s.tagName === 'SECTION', 'Add a <section id=\"' + id + '\">'); assert(s.querySelector('h3'), 'Give section ' + id + ' an <h3>') })"
     },
     {
      "name": "Figure with image, alt and caption",
      "check": "const f = $('#intro figure'); assert(f, 'Put a <figure> in the intro section'); const im = f.querySelector('img'); assert(im && (im.getAttribute('alt')||'').trim().length > 3, 'The figure needs an img with alt text'); assert(f.querySelector('figcaption'), 'Add a <figcaption>')"
     },
     {
      "name": "Table is structured properly",
      "check": "const tb = $('#facts table'); assert(tb, 'Add a table in the facts section'); assert(tb.querySelector('caption'), 'Add a <caption>'); assert(tb.querySelectorAll('thead th').length >= 2, 'Put at least two <th> cells in a <thead> row'); assert(tb.querySelectorAll('tbody tr').length >= 2, 'Add at least two data rows in <tbody>')"
     },
     {
      "name": "Tips list and footer",
      "check": "assert($$('#tips ul li').length >= 2, 'Add a <ul> with at least two <li> in the tips section'); assert($('footer') && text('footer').length > 0, 'Add a <footer> with some text')"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webb-ex-style-notices",
    "chapterId": "webb-css-fundamentals",
    "title": "Style a notice board",
    "instructions": "Use the CSS in the `<style>` element to style this notice board. Do not change the HTML.\n\n- Define a custom property `--accent` with the value `#1a5276` on `:root`.\n- `body`: font size `18px` and a sans-serif font family.\n- `h1`: colour taken from the variable, using `var(--accent)`.\n- `.note`: background `#fef9e7`, padding `16px`, a `2px solid` border of any colour, rounded corners of `8px`, a width of `320px` with `box-sizing: border-box`, and a bottom margin of `1rem`.\n- `.note.urgent`: text colour `#b03a2e`. Notice that the `p` rule also sets a colour: the more specific selector wins.\n",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Notice board</title>\n  <style>\n    /* TODO 1: define --accent: #1a5276 on :root */\n\n    /* TODO 2: body font-size 18px, font-family sans-serif */\n\n    /* TODO 3: h1 colour uses var(--accent) */\n\n    p { color: #333; }\n\n    /* TODO 4: .note: background #fef9e7, padding 16px, border 2px solid, border-radius 8px,\n       width 320px with box-sizing border-box, margin-bottom 1rem */\n\n    /* TODO 5: .note.urgent: text colour #b03a2e */\n  </style>\n</head>\n<body>\n  <h1>Notice board</h1>\n  <p class=\"note\">Library closes at five today.</p>\n  <p class=\"note urgent\">Fire drill at noon!</p>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Notice board</title>\n  <style>\n    :root { --accent: #1a5276; }\n    body { font-size: 18px; font-family: sans-serif; }\n    h1 { color: var(--accent); }\n    p { color: #333; }\n    .note {\n      background: #fef9e7;\n      padding: 16px;\n      border: 2px solid #d4ac0d;\n      border-radius: 8px;\n      width: 320px;\n      box-sizing: border-box;\n      margin-bottom: 1rem;\n    }\n    .note.urgent { color: #b03a2e; }\n  </style>\n</head>\n<body>\n  <h1>Notice board</h1>\n  <p class=\"note\">Library closes at five today.</p>\n  <p class=\"note urgent\">Fire drill at noon!</p>\n</body>\n</html>\n",
    "hints": [
     "Custom properties start with two dashes: :root { --accent: #1a5276; }",
     "Use the variable with color: var(--accent);",
     "Write the .note rule as a normal class selector and set each property listed.",
     ".note.urgent has two classes, so it beats p and .note. Just set color there."
    ],
    "tests": [
     {
      "name": "--accent is defined",
      "check": "const v = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().toLowerCase(); assert(v === '#1a5276', 'Define --accent: #1a5276 on :root, found \"' + v + '\"')"
     },
     {
      "name": "body font",
      "check": "assert(css('body','font-size') === '18px', 'Set body font-size to 18px'); assert(/sans-serif/i.test(css('body','font-family')), 'Set the body font-family to include sans-serif')"
     },
     {
      "name": "h1 uses the variable",
      "check": "assert(css('h1','color') === 'rgb(26, 82, 118)', 'The h1 colour should be #1a5276'); const st = Array.from(document.querySelectorAll('style')).map(s => s.textContent).join(''); assert(/var\\(\\s*--accent/.test(st), 'Use var(--accent) for the h1 colour')"
     },
     {
      "name": ".note colours and spacing",
      "check": "const n = $('.note'); assert(css(n,'background-color') === 'rgb(254, 249, 231)', 'Background should be #fef9e7'); assert(css(n,'padding-top') === '16px' && css(n,'padding-left') === '16px', 'Padding should be 16px'); assert(css(n,'margin-bottom') === '16px', 'margin-bottom should be 1rem (16px)')"
     },
     {
      "name": ".note border and corners",
      "check": "const n = $('.note'); assert(css(n,'border-top-style') === 'solid' && css(n,'border-top-width') === '2px', 'Use a 2px solid border'); assert(css(n,'border-top-left-radius') === '8px', 'Round the corners with border-radius: 8px')"
     },
     {
      "name": ".note width uses border-box",
      "check": "const n = $('.note'); assert(css(n,'box-sizing') === 'border-box', 'Set box-sizing: border-box on .note'); assert(css(n,'width') === '320px', 'The width should be 320px')"
     },
     {
      "name": "Urgent note is red",
      "check": "assert(css('.note.urgent','color') === 'rgb(176, 58, 46)', 'Set color: #b03a2e on .note.urgent'); assert(css('.note:not(.urgent)','color') === 'rgb(51, 51, 51)', 'The normal note should keep the #333 colour')"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webb-ex-challenge-menu",
    "chapterId": "webb-css-fundamentals",
    "title": "Challenge: a navigation menu and a button",
    "instructions": "Style a horizontal site menu and a call-to-action button using only the CSS in the style element.\n\n- The menu list has no bullets and no margin or padding, and its items sit in a row (`display: inline-block` is fine).\n- Menu links have no underline, `0.5rem 1rem` padding and the brand colour from the variable.\n- Links get a pale background `#d1f2eb` on `:hover` and on `:focus-visible` (write both).\n- `.button` looks like a button: inline-block, brand background using the variable, white text, `0.75rem 1.5rem` padding, `6px` rounded corners and bold text. Remove the underline too.\n",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Site menu</title>\n  <style>\n    :root {\n      --brand: #0b5345;\n    }\n    body { font-family: sans-serif; margin: 0; }\n\n    /* TODO 1: nav ul has no bullets, no margin or padding;\n       its li items are display: inline-block */\n\n    /* TODO 2: nav a: no underline, padding 0.5rem 1rem, colour var(--brand) */\n\n    /* TODO 3: nav a:hover and nav a:focus-visible: background #d1f2eb */\n\n    /* TODO 4: .button is display inline-block, background var(--brand),\n       white text, padding 0.75rem 1.5rem, border-radius 6px, bold */\n  </style>\n</head>\n<body>\n  <nav>\n    <ul>\n      <li><a href=\"#home\">Home</a></li>\n      <li><a href=\"#about\">About</a></li>\n      <li><a href=\"#contact\">Contact</a></li>\n    </ul>\n  </nav>\n  <main>\n    <h1>Green Garden Club</h1>\n    <p>Grow, share and eat your own vegetables.</p>\n    <a class=\"button\" href=\"#join\">Join the club</a>\n  </main>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Site menu</title>\n  <style>\n    :root {\n      --brand: #0b5345;\n    }\n    body { font-family: sans-serif; margin: 0; }\n    nav ul { list-style: none; margin: 0; padding: 0; }\n    nav li { display: inline-block; }\n    nav a { text-decoration: none; padding: 0.5rem 1rem; color: var(--brand); display: inline-block; }\n    nav a:hover, nav a:focus-visible { background: #d1f2eb; }\n    .button {\n      display: inline-block;\n      background: var(--brand);\n      color: #fff;\n      padding: 0.75rem 1.5rem;\n      border-radius: 6px;\n      font-weight: 700;\n      text-decoration: none;\n    }\n  </style>\n</head>\n<body>\n  <nav>\n    <ul>\n      <li><a href=\"#home\">Home</a></li>\n      <li><a href=\"#about\">About</a></li>\n      <li><a href=\"#contact\">Contact</a></li>\n    </ul>\n  </nav>\n  <main>\n    <h1>Green Garden Club</h1>\n    <p>Grow, share and eat your own vegetables.</p>\n    <a class=\"button\" href=\"#join\">Join the club</a>\n  </main>\n</body>\n</html>\n",
    "hints": [
     "Remove bullets with list-style: none; reset margin and padding to 0 on the ul.",
     "Separate selectors with a comma: nav a:hover, nav a:focus-visible { ... }",
     "For the button, background: var(--brand); color: #fff; font-weight: 700;",
     "Links are underlined by default: text-decoration: none."
    ],
    "tests": [
     {
      "name": "Menu list is reset",
      "check": "const u = $('nav ul'); assert(css(u,'list-style-type') === 'none', 'Remove the bullets with list-style: none'); assert(css(u,'padding-left') === '0px' && css(u,'margin-top') === '0px', 'Set margin and padding on the ul to 0')"
     },
     {
      "name": "Menu items in a row",
      "check": "const d = css('nav li','display'); assert(d === 'inline-block' || d === 'inline' || d === 'flex' || d === 'inline-flex', 'Make the li items sit in a row, e.g. display: inline-block; found ' + d)"
     },
     {
      "name": "Menu links",
      "check": "const a = $('nav a'); assert(css(a,'text-decoration-line') === 'none', 'Remove the underline from menu links'); assert(css(a,'padding-left') === '16px' && css(a,'padding-top') === '8px', 'Padding should be 0.5rem 1rem'); assert(css(a,'color') === 'rgb(11, 83, 69)', 'Link colour should come from --brand (#0b5345)')"
     },
     {
      "name": "Hover and focus styles exist",
      "check": "const rules = []; Array.from(document.styleSheets).forEach(s => Array.from(s.cssRules).forEach(r => { if (r.selectorText) rules.push(r) })); const has = (p) => rules.some(r => r.selectorText.includes(p) && /d1f2eb|209, 242, 235/i.test(r.cssText)); assert(has(':hover'), 'Add a :hover rule with background #d1f2eb'); assert(has(':focus-visible'), 'Add a :focus-visible rule with background #d1f2eb')"
     },
     {
      "name": "Button colours",
      "check": "const b = $('.button'); assert(css(b,'background-color') === 'rgb(11, 83, 69)', 'Button background should use var(--brand)'); assert(css(b,'color') === 'rgb(255, 255, 255)', 'Button text should be white'); assert(/var\\(\\s*--brand/.test(Array.from(document.querySelectorAll('style')).map(s=>s.textContent).join('')), 'Use var(--brand) somewhere in your CSS')"
     },
     {
      "name": "Button shape",
      "check": "const b = $('.button'); assert(css(b,'display') === 'inline-block', 'The button should be inline-block'); assert(css(b,'padding-top') === '12px' && css(b,'padding-left') === '24px', 'Padding should be 0.75rem 1.5rem'); assert(css(b,'border-top-left-radius') === '6px', 'Use border-radius: 6px'); assert(parseInt(css(b,'font-weight')) >= 600, 'Make the text bold'); assert(css(b,'text-decoration-line') === 'none', 'Remove the underline')"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webb-ex-flex-toolbar",
    "chapterId": "webb-layout-responsive",
    "title": "Flexbox header and card row",
    "instructions": "Use flexbox to lay out this page. Edit only the CSS.\n\n- `.site-header` is a flex container. The logo is at the left and the menu at the right (`justify-content: space-between`), and the items are vertically centred (`align-items: center`).\n- `.menu` is a flex container with a `1rem` gap between the links.\n- `.cards` is a flex container that wraps, with a `16px` gap.\n- Each `.card` can grow (`flex-grow: 1`) and has a base size (`flex-basis`) of `200px`. The `flex: 1 1 200px` shorthand does both.\n",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Flex toolbar and cards</title>\n  <style>\n    *, *::before, *::after { box-sizing: border-box; }\n    body { margin: 0; font-family: sans-serif; }\n    .site-header { padding: 1rem; background: #ececec; }\n    .card { padding: 1rem; background: #dbeafe; border-radius: 8px; }\n\n    /* TODO 1: make .site-header a flex container: logo on the left, nav on the right,\n       everything vertically centred */\n\n    /* TODO 2: make .menu a flex container with a 1rem gap */\n\n    /* TODO 3: make .cards a flex container that wraps, with a 16px gap */\n\n    /* TODO 4: each .card should grow to share space, with a base size of 200px */\n  </style>\n</head>\n<body>\n  <header class=\"site-header\">\n    <span class=\"logo\">Daily Bites</span>\n    <nav class=\"menu\">\n      <a href=\"#a\">Recipes</a>\n      <a href=\"#b\">About</a>\n      <a href=\"#c\">Contact</a>\n    </nav>\n  </header>\n  <main class=\"cards\">\n    <article class=\"card\">One</article>\n    <article class=\"card\">Two</article>\n    <article class=\"card\">Three</article>\n  </main>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Flex toolbar and cards</title>\n  <style>\n    *, *::before, *::after { box-sizing: border-box; }\n    body { margin: 0; font-family: sans-serif; }\n    .site-header { padding: 1rem; background: #ececec; }\n    .card { padding: 1rem; background: #dbeafe; border-radius: 8px; }\n\n    .site-header { display: flex; justify-content: space-between; align-items: center; }\n    .menu { display: flex; gap: 1rem; }\n    .cards { display: flex; flex-wrap: wrap; gap: 16px; padding: 1rem; }\n    .card { flex: 1 1 200px; }\n  </style>\n</head>\n<body>\n  <header class=\"site-header\">\n    <span class=\"logo\">Daily Bites</span>\n    <nav class=\"menu\">\n      <a href=\"#a\">Recipes</a>\n      <a href=\"#b\">About</a>\n      <a href=\"#c\">Contact</a>\n    </nav>\n  </header>\n  <main class=\"cards\">\n    <article class=\"card\">One</article>\n    <article class=\"card\">Two</article>\n    <article class=\"card\">Three</article>\n  </main>\n</body>\n</html>\n",
    "hints": [
     "display: flex goes on the parent, here .site-header.",
     "justify-content: space-between pushes the first and last child apart.",
     "flex-wrap: wrap and gap: 16px go on .cards.",
     "flex: 1 1 200px on .card means grow 1, shrink 1, basis 200px."
    ],
    "tests": [
     {
      "name": "Header is a flex container",
      "check": "assert(css('.site-header','display') === 'flex', 'Set display: flex on .site-header')"
     },
     {
      "name": "Header spreads and centres",
      "check": "assert(css('.site-header','justify-content') === 'space-between', 'Use justify-content: space-between on .site-header'); assert(css('.site-header','align-items') === 'center', 'Use align-items: center on .site-header')"
     },
     {
      "name": "Menu is flex with a gap",
      "check": "assert(css('.menu','display') === 'flex', 'Set display: flex on .menu'); assert(css('.menu','column-gap') === '16px', 'Give .menu a gap of 1rem (16px)')"
     },
     {
      "name": "Cards container wraps",
      "check": "assert(css('.cards','display') === 'flex', 'Set display: flex on .cards'); assert(css('.cards','flex-wrap') === 'wrap', 'Set flex-wrap: wrap on .cards')"
     },
     {
      "name": "Cards container gap",
      "check": "assert(css('.cards','column-gap') === '16px' && css('.cards','row-gap') === '16px', 'Set gap: 16px on .cards')"
     },
     {
      "name": "Cards grow from 200px",
      "check": "const c = $('.card'); assert(css(c,'flex-grow') === '1', 'Each .card needs flex-grow: 1'); assert(css(c,'flex-basis') === '200px', 'Each .card needs a flex-basis of 200px')"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webb-ex-challenge-gallery",
    "chapterId": "webb-layout-responsive",
    "title": "Challenge: a mobile-first responsive gallery",
    "instructions": "Make the gallery responsive, mobile-first.\n\n- The base `.gallery` rule (outside any media query) uses `display: grid`, a `1rem` gap and a single column.\n- Images never overflow: `max-width: 100%` and `height: auto`.\n- A `min-width: 600px` media query changes `.gallery` to two equal columns.\n- A `min-width: 900px` media query changes `.gallery` to four equal columns.\n- Use only `min-width` queries (mobile-first): no `max-width` queries.\n\nHint: `repeat(2, 1fr)` is the short way to write two equal columns.\n",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Responsive gallery</title>\n  <style>\n    *, *::before, *::after { box-sizing: border-box; }\n    body { margin: 0; font-family: sans-serif; padding: 1rem; }\n\n    /* TODO 1 (mobile first): .gallery is a grid with a 1rem gap and one column (no media query yet) */\n\n    /* TODO 2: images never overflow their cell: max-width 100% and height auto */\n\n    /* TODO 3: inside @media (min-width: 600px), make .gallery two equal columns */\n\n    /* TODO 4: inside @media (min-width: 900px), make .gallery four equal columns */\n\n    .tile { background: #fde68a; padding: 1rem; border-radius: 8px; }\n  </style>\n</head>\n<body>\n  <h1>Trip photos</h1>\n  <section class=\"gallery\">\n    <figure class=\"tile\"><img src=\"a.jpg\" alt=\"Mountain lake at sunrise\" width=\"800\" height=\"600\"><figcaption>Lake</figcaption></figure>\n    <figure class=\"tile\"><img src=\"b.jpg\" alt=\"Narrow street in an old town\" width=\"800\" height=\"600\"><figcaption>Old town</figcaption></figure>\n    <figure class=\"tile\"><img src=\"c.jpg\" alt=\"Boats in a harbour\" width=\"800\" height=\"600\"><figcaption>Harbour</figcaption></figure>\n    <figure class=\"tile\"><img src=\"d.jpg\" alt=\"A forest path in autumn\" width=\"800\" height=\"600\"><figcaption>Forest</figcaption></figure>\n  </section>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Responsive gallery</title>\n  <style>\n    *, *::before, *::after { box-sizing: border-box; }\n    body { margin: 0; font-family: sans-serif; padding: 1rem; }\n\n    .gallery { display: grid; gap: 1rem; grid-template-columns: 1fr; }\n    img { max-width: 100%; height: auto; }\n\n    @media (min-width: 600px) {\n      .gallery { grid-template-columns: repeat(2, 1fr); }\n    }\n    @media (min-width: 900px) {\n      .gallery { grid-template-columns: repeat(4, 1fr); }\n    }\n\n    .tile { background: #fde68a; padding: 1rem; border-radius: 8px; }\n  </style>\n</head>\n<body>\n  <h1>Trip photos</h1>\n  <section class=\"gallery\">\n    <figure class=\"tile\"><img src=\"a.jpg\" alt=\"Mountain lake at sunrise\" width=\"800\" height=\"600\"><figcaption>Lake</figcaption></figure>\n    <figure class=\"tile\"><img src=\"b.jpg\" alt=\"Narrow street in an old town\" width=\"800\" height=\"600\"><figcaption>Old town</figcaption></figure>\n    <figure class=\"tile\"><img src=\"c.jpg\" alt=\"Boats in a harbour\" width=\"800\" height=\"600\"><figcaption>Harbour</figcaption></figure>\n    <figure class=\"tile\"><img src=\"d.jpg\" alt=\"A forest path in autumn\" width=\"800\" height=\"600\"><figcaption>Forest</figcaption></figure>\n  </section>\n</body>\n</html>\n",
    "hints": [
     ".gallery { display: grid; gap: 1rem; } is the base. One column is the default for a grid without columns defined, but you can write grid-template-columns: 1fr.",
     "img { max-width: 100%; height: auto; }",
     "@media (min-width: 600px) { .gallery { grid-template-columns: repeat(2, 1fr); } }",
     "Write the 900px query after the 600px one so it overrides it."
    ],
    "tests": [
     {
      "name": "Gallery is a grid with a gap",
      "check": "assert(css('.gallery','display') === 'grid', 'Set display: grid on .gallery'); assert(css('.gallery','row-gap') === '16px', 'Set gap: 1rem on .gallery')"
     },
     {
      "name": "Images are fluid",
      "check": "const i = $('img'); assert(css(i,'max-width') === '100%', 'Set max-width: 100% on images'); const st = Array.from(document.querySelectorAll('style')).map(s=>s.textContent).join(''); assert(/height\\s*:\\s*auto/.test(st), 'Set height: auto on images')"
     },
     {
      "name": "Uses min-width media queries",
      "check": "const m = media(); assert(m.length >= 2, 'Add two media queries, found ' + m.length); assert(m.every(q => !/max-width|width\\s*<=?/.test(q)), 'Use only min-width queries (mobile first)'); assert(m.some(q => /600px/.test(q)), 'Add a query for 600px'); assert(m.some(q => /900px/.test(q)), 'Add a query for 900px')"
     },
     {
      "name": "Base layout is one column",
      "check": "const inMedia = []; const base = []; function walk(rules, m) { Array.prototype.forEach.call(rules, r => { if (r.media) walk(r.cssRules, r.media.mediaText); else if (r.selectorText) (m ? inMedia : base).push({sel: r.selectorText, cols: r.style.getPropertyValue('grid-template-columns'), media: m}); }); } Array.from(document.styleSheets).forEach(s => walk(s.cssRules, null)); const colCount = v => v.replace(/repeat\\(\\s*(\\d+)\\s*,[^)]*\\)/g, (_, n) => ' x'.repeat(+n)).trim().split(/\\s+/).filter(Boolean).length; const b = base.filter(r => r.sel.includes('gallery') && r.cols); assert(b.length === 0 || colCount(b[b.length-1].cols) === 1, 'Outside of media queries the gallery should have a single column')"
     },
     {
      "name": "600px query gives two columns",
      "check": "const inMedia = []; const base = []; function walk(rules, m) { Array.prototype.forEach.call(rules, r => { if (r.media) walk(r.cssRules, r.media.mediaText); else if (r.selectorText) (m ? inMedia : base).push({sel: r.selectorText, cols: r.style.getPropertyValue('grid-template-columns'), media: m}); }); } Array.from(document.styleSheets).forEach(s => walk(s.cssRules, null)); const colCount = v => v.replace(/repeat\\(\\s*(\\d+)\\s*,[^)]*\\)/g, (_, n) => ' x'.repeat(+n)).trim().split(/\\s+/).filter(Boolean).length; const r = inMedia.find(x => x.sel.includes('gallery') && /600/.test(x.media)); assert(r, 'Add a .gallery rule inside the 600px media query'); assert(colCount(r.cols) === 2, 'The 600px rule should define two columns, found ' + colCount(r.cols))"
     },
     {
      "name": "900px query gives four columns",
      "check": "const inMedia = []; const base = []; function walk(rules, m) { Array.prototype.forEach.call(rules, r => { if (r.media) walk(r.cssRules, r.media.mediaText); else if (r.selectorText) (m ? inMedia : base).push({sel: r.selectorText, cols: r.style.getPropertyValue('grid-template-columns'), media: m}); }); } Array.from(document.styleSheets).forEach(s => walk(s.cssRules, null)); const colCount = v => v.replace(/repeat\\(\\s*(\\d+)\\s*,[^)]*\\)/g, (_, n) => ' x'.repeat(+n)).trim().split(/\\s+/).filter(Boolean).length; const r = inMedia.find(x => x.sel.includes('gallery') && /900/.test(x.media)); assert(r, 'Add a .gallery rule inside the 900px media query'); assert(colCount(r.cols) === 4, 'The 900px rule should define four columns, found ' + colCount(r.cols))"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webb-ex-signup-form",
    "chapterId": "webb-forms-a11y-js",
    "title": "Make the form accessible and validated",
    "instructions": "This signup form has no labels and uses plain text inputs everywhere. Fix it without removing any control.\n\nGive the five controls the names `name`, `email`, `password`, `age` and `rules` (using the `name` attribute), and for each one:\n\n- Add a visible `<label>` connected with `for` and `id` (or by wrapping).\n- `name`: required.\n- `email`: `type=\"email\"`, required.\n- `password`: `type=\"password\"`, required, at least 8 characters (`minlength`).\n- `age`: `type=\"number\"` with `min=\"13\"` and `max=\"120\"`. Not required.\n- `rules`: `type=\"checkbox\"`, required.\n- The button must explicitly be `type=\"submit\"`.\n",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Join the Reading Club</title>\n</head>\n<body>\n  <h1>Join the Reading Club</h1>\n  <form action=\"/join\" method=\"post\">\n    <!-- TODO: give every control a <label> linked with for/id -->\n    <!-- TODO: use the right type and validation attributes -->\n    <input type=\"text\" placeholder=\"Your name\">\n\n    <input type=\"text\" placeholder=\"Email\">\n\n    <input type=\"text\" placeholder=\"Password\">\n\n    <input type=\"text\" placeholder=\"Age\">\n\n    <input type=\"text\"> I agree to the club rules\n\n    <button>Join</button>\n  </form>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Join the Reading Club</title>\n</head>\n<body>\n  <h1>Join the Reading Club</h1>\n  <form action=\"/join\" method=\"post\">\n    <p>\n      <label for=\"name\">Your name</label>\n      <input id=\"name\" name=\"name\" type=\"text\" required autocomplete=\"name\">\n    </p>\n    <p>\n      <label for=\"email\">Email address</label>\n      <input id=\"email\" name=\"email\" type=\"email\" required autocomplete=\"email\">\n    </p>\n    <p>\n      <label for=\"password\">Password (at least 8 characters)</label>\n      <input id=\"password\" name=\"password\" type=\"password\" required minlength=\"8\" autocomplete=\"new-password\">\n    </p>\n    <p>\n      <label for=\"age\">Age</label>\n      <input id=\"age\" name=\"age\" type=\"number\" min=\"13\" max=\"120\">\n    </p>\n    <p>\n      <input id=\"rules\" name=\"rules\" type=\"checkbox\" required>\n      <label for=\"rules\">I agree to the club rules</label>\n    </p>\n    <button type=\"submit\">Join</button>\n  </form>\n</body>\n</html>\n",
    "hints": [
     "Each control needs an id and a label with a matching for: <label for=\"email\">...</label><input id=\"email\" ...>",
     "Add the attribute name=\"email\" etc. to each input so the tests can find them.",
     "Boolean attributes such as required are written without a value.",
     "For the checkbox, type=\"checkbox\" required, and a label with for pointing at its id."
    ],
    "tests": [
     {
      "name": "Controls have the expected names",
      "check": "['name','email','password','age','rules'].forEach(n => assert($('[name=' + n + ']'), 'Add name=\"' + n + '\" to its input'))"
     },
     {
      "name": "Every control has a label",
      "check": "['name','email','password','age','rules'].forEach(n => { const e = $('[name=' + n + ']'); assert(e && e.labels && e.labels.length > 0 && e.labels[0].textContent.trim().length > 1, 'The ' + n + ' field needs a <label> linked with for/id') })"
     },
     {
      "name": "Email field validates emails",
      "check": "const e = $('[name=email]'); assert(e.type === 'email', 'Use type=\"email\" for the email field'); assert(e.required, 'The email field must be required'); type(e, 'hello'); assert(!e.checkValidity(), 'hello should not be a valid email'); type(e, 'me@example.com'); assert(e.checkValidity(), 'me@example.com should be valid')"
     },
     {
      "name": "Name is required",
      "check": "const e = $('[name=name]'); assert(e.required, 'The name field must be required'); type(e, ''); assert(!e.checkValidity(), 'An empty name should be invalid')"
     },
     {
      "name": "Password type and length",
      "check": "const e = $('[name=password]'); assert(e.type === 'password', 'Use type=\"password\"'); assert(e.required, 'The password must be required'); assert(parseInt(e.getAttribute('minlength')) >= 8, 'Set minlength=\"8\" on the password')"
     },
     {
      "name": "Age is a limited number",
      "check": "const e = $('[name=age]'); assert(e.type === 'number', 'Use type=\"number\" for age'); assert(e.getAttribute('min') === '13' && e.getAttribute('max') === '120', 'Set min=\"13\" and max=\"120\"'); type(e, '9'); assert(!e.checkValidity(), '9 is below the minimum and should be invalid'); type(e, '30'); assert(e.checkValidity(), '30 should be valid'); type(e, ''); assert(e.checkValidity(), 'Age is optional, so empty must be valid')"
     },
     {
      "name": "Rules checkbox is required",
      "check": "const e = $('[name=rules]'); assert(e.type === 'checkbox', 'Use type=\"checkbox\" for the rules'); assert(e.required, 'The checkbox must be required'); e.checked = false; assert(!e.checkValidity(), 'An unchecked required checkbox should be invalid')"
     },
     {
      "name": "Submit button is explicit",
      "check": "const b = $('form button'); assert(b && b.getAttribute('type') === 'submit', 'Give the button type=\"submit\"')"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webb-ex-challenge-interactions",
    "chapterId": "webb-forms-a11y-js",
    "title": "Challenge: theme toggle and live counter",
    "instructions": "Add two small interactions to this page with CSS and JavaScript.\n\n- CSS: `body.dark` has background `#121212` and text colour `#f0f0f0`.\n- JavaScript: clicking `#theme` toggles the class `dark` on `document.body` and sets the button's `aria-pressed` attribute to `\"true\"` when dark and `\"false\"` otherwise.\n- JavaScript: each time the user types in `#note`, `#count` shows the text length in the form `5 / 40`.\n\nUse `querySelector`, `addEventListener`, `classList.toggle` and `textContent`.\n",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Note with theme switch</title>\n  <style>\n    body { font-family: sans-serif; background: #ffffff; color: #1b1b1b; padding: 1rem; }\n    /* TODO 1: body.dark gets a dark background (#121212) and light text (#f0f0f0) */\n  </style>\n</head>\n<body>\n  <h1>Quick note</h1>\n  <button type=\"button\" id=\"theme\" aria-pressed=\"false\">Dark mode</button>\n\n  <p>\n    <label for=\"note\">Your note (max 40 characters)</label><br>\n    <textarea id=\"note\" maxlength=\"40\" rows=\"3\"></textarea>\n  </p>\n  <p id=\"count\">0 / 40</p>\n\n  <script>\n    // TODO 2: when #theme is clicked, toggle the class \"dark\" on document.body\n    //         and keep aria-pressed on the button as \"true\" or \"false\"\n\n    // TODO 3: on every \"input\" event in #note, set #count to: <length> / 40\n  </script>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Note with theme switch</title>\n  <style>\n    body { font-family: sans-serif; background: #ffffff; color: #1b1b1b; padding: 1rem; }\n    body.dark { background: #121212; color: #f0f0f0; }\n  </style>\n</head>\n<body>\n  <h1>Quick note</h1>\n  <button type=\"button\" id=\"theme\" aria-pressed=\"false\">Dark mode</button>\n\n  <p>\n    <label for=\"note\">Your note (max 40 characters)</label><br>\n    <textarea id=\"note\" maxlength=\"40\" rows=\"3\"></textarea>\n  </p>\n  <p id=\"count\">0 / 40</p>\n\n  <script>\n    const theme = document.querySelector('#theme');\n    theme.addEventListener('click', () => {\n      const dark = document.body.classList.toggle('dark');\n      theme.setAttribute('aria-pressed', String(dark));\n    });\n\n    const note = document.querySelector('#note');\n    const count = document.querySelector('#count');\n    note.addEventListener('input', () => {\n      count.textContent = note.value.length + ' / 40';\n    });\n  </script>\n</body>\n</html>\n",
    "hints": [
     "document.body.classList.toggle(\"dark\") returns true if the class is now present.",
     "button.setAttribute(\"aria-pressed\", String(isDark)) keeps the state available to screen readers.",
     "The input event fires on every keystroke: note.addEventListener(\"input\", () => { ... })",
     "count.textContent = note.value.length + \" / 40\""
    ],
    "tests": [
     {
      "name": "Dark class styles exist",
      "check": "document.body.classList.add('dark'); const bg = css('body','background-color'), fg = css('body','color'); document.body.classList.remove('dark'); assert(bg === 'rgb(18, 18, 18)', 'body.dark needs background #121212, found ' + bg); assert(fg === 'rgb(240, 240, 240)', 'body.dark needs text colour #f0f0f0, found ' + fg)"
     },
     {
      "name": "Click toggles the dark class on",
      "check": "document.body.classList.remove('dark'); click('#theme'); assert(document.body.classList.contains('dark'), 'Clicking #theme should add the class dark to the body'); click('#theme'); assert(!document.body.classList.contains('dark'), 'A second click should remove the class dark')"
     },
     {
      "name": "aria-pressed follows the state",
      "check": "document.body.classList.remove('dark'); $('#theme').setAttribute('aria-pressed','false'); click('#theme'); assert($('#theme').getAttribute('aria-pressed') === 'true', 'After turning dark mode on, aria-pressed should be \"true\"'); click('#theme'); assert($('#theme').getAttribute('aria-pressed') === 'false', 'After turning it off, aria-pressed should be \"false\"')"
     },
     {
      "name": "Counter shows the length",
      "check": "type('#note', 'hello'); assert(text('#count').replace(/\\s+/g,'') === '5/40', 'After typing hello, #count should read \"5 / 40\", found \"' + text('#count') + '\"')"
     },
     {
      "name": "Counter follows edits",
      "check": "type('#note', 'hello world'); assert(text('#count').replace(/\\s+/g,'') === '11/40', 'After typing hello world, #count should read \"11 / 40\"'); type('#note', ''); assert(text('#count').replace(/\\s+/g,'') === '0/40', 'With an empty note #count should read \"0 / 40\"')"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webb-ex-major-portfolio",
    "chapterId": "webb-major-project",
    "title": "Major project: the portfolio page",
    "instructions": "Build the core of your portfolio as one complete HTML document. Use your own name and words; the tests check structure, behaviour and styles, not your content.\n\n- **Head**: `lang` on `html`, charset, viewport and a title.\n- **Header**: one `h1` in a `header`, a `nav` whose links point to `#about`, `#projects` and `#contact`, and a button `#theme-toggle` (`type=\"button\"`, `aria-pressed`).\n- **Main** with three `section` elements (ids `about`, `projects`, `contact`), each with an `h2`.\n- **About** includes an `img` with `alt`.\n- **Projects**: a `.projects` container with at least three `article.project`, each with an `h3` and a link with an `href`.\n- **Contact form**: labelled controls named `name`, `email` (type email, required) and `message` (textarea, required, `minlength` of at least 10), and a submit button.\n- **CSS**: custom properties on `:root` used with `var()`, `box-sizing: border-box` on everything, `.projects` as grid or flex, a mobile-first `min-width` media query, a `:focus-visible` rule.\n- **JavaScript**: clicking `#theme-toggle` toggles the class `dark` on the body and updates `aria-pressed`. Colours must change in dark mode (redefine your variables in `body.dark`).\n",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html>\n<head>\n  <!-- TODO 1: charset, viewport and title -->\n  <style>\n    /* TODO 2: custom properties on :root: --bg, --text, --brand, --surface */\n    /* body uses var(--bg) and var(--text), font-family sans-serif, margin 0 */\n    /* *: box-sizing border-box */\n    /* .projects: grid with a gap; at min-width 700px three columns */\n    /* a:focus-visible, button:focus-visible: a visible outline */\n    /* body.dark re-defines the variables for a dark theme */\n  </style>\n</head>\n<body>\n  <!-- TODO 3: header (one h1 with your name, nav with links to #about, #projects, #contact,\n       and a button id=\"theme-toggle\" type=\"button\" aria-pressed=\"false\") -->\n\n  <!-- TODO 4: main with three sections with ids about, projects, contact, each with an h2.\n       about: an img with alt + paragraph.\n       projects: <div class=\"projects\"> with three <article class=\"project\"> (h3, p, a with href)\n       contact: a form with name, email and message fields (labels!) and a submit button -->\n\n  <!-- TODO 5: footer -->\n\n  <script>\n    // TODO 6: #theme-toggle click toggles the class \"dark\" on document.body\n    //         and updates aria-pressed (\"true\" / \"false\")\n  </script>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Maya Lopez | Web Developer</title>\n  <style>\n    :root { --bg: #ffffff; --text: #1b1b1b; --brand: #1a5fb4; --surface: #f2f5f9; }\n    body.dark { --bg: #121212; --text: #f0f0f0; --brand: #8ab4f8; --surface: #1e1e1e; }\n    *, *::before, *::after { box-sizing: border-box; }\n    body { margin: 0; font-family: sans-serif; line-height: 1.6; background: var(--bg); color: var(--text); }\n    img { max-width: 100%; height: auto; }\n    a { color: var(--brand); }\n    header, main, footer { padding: 1rem; }\n    header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; }\n    nav { display: flex; gap: 1rem; }\n    .projects { display: grid; gap: 1rem; }\n    .project { padding: 1rem; background: var(--surface); border-radius: 10px; }\n    form input, form textarea { display: block; width: 100%; max-width: 30rem; padding: 0.5rem; font: inherit; }\n    a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }\n    @media (min-width: 700px) {\n      .projects { grid-template-columns: repeat(3, 1fr); }\n    }\n  </style>\n</head>\n<body>\n  <header>\n    <h1>Maya Lopez</h1>\n    <nav aria-label=\"Main\">\n      <a href=\"#about\">About</a>\n      <a href=\"#projects\">Projects</a>\n      <a href=\"#contact\">Contact</a>\n    </nav>\n    <button type=\"button\" id=\"theme-toggle\" aria-pressed=\"false\">Dark mode</button>\n  </header>\n  <main>\n    <section id=\"about\">\n      <h2>About me</h2>\n      <img src=\"me.jpg\" alt=\"Maya smiling in front of a bookshelf\" width=\"200\" height=\"200\">\n      <p>I build friendly, accessible websites.</p>\n    </section>\n    <section id=\"projects\">\n      <h2>Projects</h2>\n      <div class=\"projects\">\n        <article class=\"project\"><h3>Recipe page</h3><p>A semantic recipe.</p><a href=\"recipe.html\">View project</a></article>\n        <article class=\"project\"><h3>Profile card</h3><p>A styled card.</p><a href=\"card.html\">View project</a></article>\n        <article class=\"project\"><h3>Landing page</h3><p>A responsive page.</p><a href=\"landing.html\">View project</a></article>\n      </div>\n    </section>\n    <section id=\"contact\">\n      <h2>Contact</h2>\n      <form action=\"#\" method=\"post\">\n        <p><label for=\"c-name\">Your name</label>\n          <input id=\"c-name\" name=\"name\" type=\"text\" required autocomplete=\"name\"></p>\n        <p><label for=\"c-email\">Email address</label>\n          <input id=\"c-email\" name=\"email\" type=\"email\" required autocomplete=\"email\"></p>\n        <p><label for=\"c-message\">Message</label>\n          <textarea id=\"c-message\" name=\"message\" rows=\"4\" required minlength=\"10\"></textarea></p>\n        <button type=\"submit\">Send message</button>\n      </form>\n    </section>\n  </main>\n  <footer><p>2027 Maya Lopez</p></footer>\n  <script>\n    const toggle = document.querySelector('#theme-toggle');\n    toggle.addEventListener('click', () => {\n      const dark = document.body.classList.toggle('dark');\n      toggle.setAttribute('aria-pressed', String(dark));\n    });\n  </script>\n</body>\n</html>\n",
    "hints": [
     "Build it in the order of the checkpoints: structure, variables and base styles, layout, form, script.",
     "Define colours as variables on :root, and re-define them in body.dark. Use background: var(--bg) on body.",
     "Each jump link href (#about and so on) needs a section with the same id.",
     "classList.toggle returns true when the class was added: use it to set aria-pressed."
    ],
    "tests": [
     {
      "name": "Head essentials",
      "check": "assert(document.documentElement.getAttribute('lang'), 'Add lang to <html>'); assert($('meta[charset]'), 'Add <meta charset>'); assert($('meta[name=viewport]'), 'Add a viewport meta tag'); assert(document.title.trim().length > 2, 'Add a <title>')"
     },
     {
      "name": "Header with one h1",
      "check": "assert($$('h1').length === 1, 'Use exactly one <h1>, found ' + $$('h1').length); assert($('header h1'), 'Put the <h1> in the <header>'); assert($$('main').length === 1 && $('footer'), 'You need exactly one <main> and a <footer>')"
     },
     {
      "name": "Navigation links work",
      "check": "['about','projects','contact'].forEach(id => { assert($('header nav a[href=\"#' + id + '\"]'), 'Add a nav link to #' + id); assert(document.getElementById(id), 'Add an element with id=\"' + id + '\"') })"
     },
     {
      "name": "Sections have headings",
      "check": "['about','projects','contact'].forEach(id => { const s = document.getElementById(id); assert(s && s.tagName === 'SECTION' && s.closest('main'), '#' + id + ' should be a <section> inside <main>'); assert(s.querySelector('h2'), 'Give #' + id + ' an <h2>') })"
     },
     {
      "name": "About has an image with alt",
      "check": "const i = $('#about img'); assert(i, 'Add an <img> to the About section'); assert((i.getAttribute('alt') || '').trim().length > 3, 'Give the image a descriptive alt')"
     },
     {
      "name": "Project cards",
      "check": "const p = $$('.projects article.project'); assert(p.length >= 3, 'Add at least three <article class=\"project\"> inside .projects, found ' + p.length); p.forEach(a => { assert(a.querySelector('h3'), 'Each project needs an <h3>'); const l = a.querySelector('a[href]'); assert(l && l.getAttribute('href').length > 0, 'Each project needs a link with an href') })"
     },
     {
      "name": "Contact form fields",
      "check": "['name','email','message'].forEach(n => { const e = $('#contact form [name=' + n + ']'); assert(e, 'Add a form field named ' + n); assert(e.labels && e.labels.length > 0, 'The ' + n + ' field needs a label'); assert(e.required, 'The ' + n + ' field must be required') }); assert($('#contact form [name=email]').type === 'email', 'Use type=\"email\" for the email'); assert($('#contact form textarea[name=message]'), 'The message should be a <textarea>'); assert(parseInt($('[name=message]').getAttribute('minlength')) >= 10, 'Give the message minlength=\"10\" or more'); assert($('#contact form button[type=submit]'), 'Add a button with type=\"submit\"')"
     },
     {
      "name": "Email validation works",
      "check": "const e = $('#contact [name=email]'); type(e, 'nope'); assert(!e.checkValidity(), 'nope should be an invalid email'); type(e, 'a@b.co'); assert(e.checkValidity(), 'a@b.co should be valid')"
     },
     {
      "name": "Custom properties and base styles",
      "check": "const st = Array.from(document.querySelectorAll('style')).map(s => s.textContent).join(''); assert(/:root\\s*\\{[^}]*--[\\w-]+\\s*:/.test(st), 'Define custom properties on :root'); assert(/var\\(\\s*--/.test(st), 'Use your variables with var()'); assert(css('main','box-sizing') === 'border-box', 'Set box-sizing: border-box on all elements (*, *::before, *::after)')"
     },
     {
      "name": "Responsive layout rules",
      "check": "const d = css('.projects','display'); assert(d === 'grid' || d === 'flex', '.projects should be a grid or flex container, found ' + d); const m = media(); assert(m.some(q => /min-width|width\\s*>=/.test(q)), 'Add a mobile-first @media (min-width: ...) query'); assert(!m.some(q => /max-width/.test(q)), 'Use min-width queries only (mobile first)')"
     },
     {
      "name": "Focus styles exist",
      "check": "let found = false; Array.from(document.styleSheets).forEach(s => Array.from(s.cssRules).forEach(r => { if (r.selectorText && r.selectorText.includes(':focus-visible')) found = true })); assert(found, 'Add a :focus-visible rule so keyboard users can see where they are')"
     },
     {
      "name": "Theme toggle works",
      "check": "const b = $('#theme-toggle'); assert(b && b.getAttribute('type') === 'button', 'Add <button type=\"button\" id=\"theme-toggle\">'); document.body.classList.remove('dark'); const before = css('body','background-color'); click(b); assert(document.body.classList.contains('dark'), 'Clicking the button should add the class dark to the body'); assert(b.getAttribute('aria-pressed') === 'true', 'Set aria-pressed to \"true\" when dark'); const after = css('body','background-color'); click(b); assert(!document.body.classList.contains('dark') && b.getAttribute('aria-pressed') === 'false', 'A second click should switch dark off and set aria-pressed to \"false\"'); assert(before !== after, 'The body background must change in dark mode (redefine your variables in body.dark)')"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webb-ex-stretch-filter",
    "chapterId": "webb-major-project",
    "title": "Stretch: filter projects by tag",
    "instructions": "A portfolio with many projects often lets visitors filter them. The logic behind the buttons is plain JavaScript, and you can write it as two small functions.\n\n- `filterByTag(projects, tag)` returns a new array with the projects whose `tags` include `tag`. The special tag `\"all\"` returns every project. The original array must not be changed.\n- `countByTag(projects)` returns an object such as `{ html: 2, css: 2, grid: 1 }` counting how many projects use each tag.\n",
    "language": "javascript",
    "starter": "// A portfolio has a list of projects. Each project: { title: string, tags: string[] }\n// Write two small pure functions.\n\n// filterByTag(projects, tag): returns the projects whose tags include tag.\n// If tag is \"all\", return every project. Do not change the original array.\nfunction filterByTag(projects, tag) {\n  // TODO\n}\n\n// countByTag(projects): returns an object that maps each tag to how many projects use it,\n// for example { html: 2, css: 3 }\nfunction countByTag(projects) {\n  // TODO\n}\n",
    "solution": "function filterByTag(projects, tag) {\n  if (tag === 'all') return projects.slice();\n  return projects.filter(p => p.tags.includes(tag));\n}\n\nfunction countByTag(projects) {\n  const counts = {};\n  for (const p of projects) {\n    for (const t of p.tags) {\n      counts[t] = (counts[t] || 0) + 1;\n    }\n  }\n  return counts;\n}\n",
    "hints": [
     "Array.prototype.filter builds a new array, and includes checks whether an array has a value.",
     "For \"all\", return projects.slice() to return a copy.",
     "Loop over projects and then over each tag. counts[t] = (counts[t] || 0) + 1"
    ],
    "tests": [
     {
      "name": "filters by a tag",
      "check": "const list = [{title:'Recipe',tags:['html']},{title:'Card',tags:['html','css']},{title:'Landing',tags:['css','grid']}]; const r = filterByTag(list, 'css'); assert(Array.isArray(r) && r.length === 2, 'Expected 2 css projects, got ' + (r && r.length)); assert(r[0].title === 'Card' && r[1].title === 'Landing', 'Keep the original order')"
     },
     {
      "name": "all returns everything",
      "check": "const list = [{title:'Recipe',tags:['html']},{title:'Card',tags:['html','css']},{title:'Landing',tags:['css','grid']}]; const r = filterByTag(list, 'all'); assert(r.length === 3, 'all should return all 3 projects'); assert(r !== list, 'Return a new array, not the original')"
     },
     {
      "name": "unknown tag gives an empty array",
      "check": "const list = [{title:'Recipe',tags:['html']},{title:'Card',tags:['html','css']},{title:'Landing',tags:['css','grid']}]; const r = filterByTag(list, 'python'); assert(Array.isArray(r) && r.length === 0, 'An unknown tag should give []')"
     },
     {
      "name": "does not change the input",
      "check": "const list = [{title:'Recipe',tags:['html']},{title:'Card',tags:['html','css']},{title:'Landing',tags:['css','grid']}]; const copy = JSON.stringify(list); filterByTag(list, 'html'); countByTag(list); assert(JSON.stringify(list) === copy, 'Do not modify the original list')"
     },
     {
      "name": "counts tags",
      "check": "const list = [{title:'Recipe',tags:['html']},{title:'Card',tags:['html','css']},{title:'Landing',tags:['css','grid']}]; const c = countByTag(list); assert(c.html === 2 && c.css === 2 && c.grid === 1, 'Expected html 2, css 2, grid 1 but got ' + JSON.stringify(c))"
     },
     {
      "name": "counts nothing for an empty list",
      "check": "const c = countByTag([]); assert(c && typeof c === 'object' && Object.keys(c).length === 0, 'An empty list should give {}')"
     }
    ],
    "required": false,
    "order": 2
   }
  ],
  "questions": [
   {
    "id": "webb-q-browser-role",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "What is the job of a web browser?",
    "options": [
     "To store every website on your own computer",
     "To write the HTML for a site automatically",
     "To connect your computer to the internet cable",
     "To request pages from servers and display them"
    ],
    "correct": "d",
    "explanation": "The browser asks servers for files using URLs and then renders the response into the page you see. It does not store the web locally or write the code.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-url-parts",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "In https://example.com/recipes/pancakes.html, which part is the path?",
    "options": [
     "example.com",
     "https",
     ".com",
     "/recipes/pancakes.html"
    ],
    "correct": "d",
    "explanation": "The path says which resource on the server is wanted. https is the protocol and example.com is the domain.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-html-role",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "Which statement about HTML, CSS and JavaScript is correct?",
    "options": [
     "HTML gives appearance, CSS gives structure, JavaScript gives data",
     "HTML runs only on servers, CSS only in browsers",
     "JavaScript describes headings, HTML describes colours",
     "HTML gives structure, CSS gives appearance, JavaScript gives behaviour"
    ],
    "correct": "d",
    "explanation": "Each language has a separate job. Keeping them separate makes pages easier to maintain.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-doctype",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "What does <!DOCTYPE html> do?",
    "options": [
     "Sets the title of the page",
     "Links the page to a stylesheet",
     "Declares that the page is written in English",
     "Tells the browser to use modern standards mode"
    ],
    "correct": "d",
    "explanation": "The doctype switches the browser out of old quirks mode. The language is set by the lang attribute and the title by the title element.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-viewport-meta",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "Why do pages include <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">?",
    "options": [
     "So the page loads faster on slow networks",
     "So images are automatically compressed",
     "So phones show the page at the real device width instead of a zoomed-out desktop view",
     "So that the page works without JavaScript"
    ],
    "correct": "c",
    "explanation": "Without the viewport meta tag, mobile browsers assume a wide virtual screen and shrink the page. It is the first requirement for responsive design.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-where-title",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "Where does the text of the <title> element appear?",
    "options": [
     "As the first heading on the page",
     "Below the first image",
     "In the browser tab and in search results",
     "Only in the page source"
    ],
    "correct": "c",
    "explanation": "The title is not shown in the page area. It labels the tab, bookmarks and search results, so it should be clear and unique.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-nesting",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "Which snippet is correctly nested?",
    "options": [
     "<p>Hello <strong>world</p></strong>",
     "<p>Hello <strong>world</strong>",
     "<p>Hello <strong>world</strong></p>",
     "<p>Hello </strong>world<strong></p>"
    ],
    "correct": "c",
    "explanation": "Elements must close in the reverse order they were opened. The inner strong must be closed before the outer p.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-one-h1",
    "chapterId": "webb-how-the-web-works",
    "kind": "true_false",
    "prompt": "A page should normally have exactly one h1 that names the main topic.",
    "options": [],
    "correct": "true",
    "explanation": "The h1 is the page title in the outline. Use h2 to h6 for the sub-levels.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-heading-size",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "A designer wants small text for a sub-heading, so a developer uses an h5 even though it follows an h2. What is the best fix?",
    "options": [
     "Use h3 for the correct outline and make it small with CSS",
     "Keep the h5 because it looks right",
     "Replace the heading by a bold paragraph",
     "Use two h1 elements"
    ],
    "correct": "a",
    "explanation": "Headings describe the outline, not the size. Choose the level by structure and use CSS for the look.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-alt-text",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "Which alt text is best for a photo of a golden retriever catching a frisbee?",
    "options": [
     "A golden retriever leaping to catch a red frisbee",
     "image1.jpg",
     "Photo",
     "A dog"
    ],
    "correct": "a",
    "explanation": "Good alt text conveys what the image shows in context, briefly. File names and one-word labels help nobody.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-decorative-alt",
    "chapterId": "webb-how-the-web-works",
    "kind": "true_false",
    "prompt": "For a purely decorative image, an empty alt=\"\" tells screen readers to skip it.",
    "options": [],
    "correct": "true",
    "explanation": "An empty alt marks the image as decoration. Leaving alt out entirely is different: some screen readers then read the file name.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-link-text",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "Which link text is the most accessible?",
    "options": [
     "Click here",
     "Read the pancake recipe",
     "Here",
     "More"
    ],
    "correct": "b",
    "explanation": "Link text should make sense out of context, because screen reader users often jump through a list of links.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-ol-ul",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "A recipe has numbered steps. Which markup fits best?",
    "options": [
     "<ul> with one <li> per step",
     "<ol> with one <li> per step",
     "Several <p> elements starting with 1. 2. 3.",
     "A <table> with one row"
    ],
    "correct": "b",
    "explanation": "When order matters, an ordered list states that in the markup. The browser numbers it for you.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-main-count",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "How many main elements should a page have?",
    "options": [
     "As many as there are sections",
     "Two: one for content and one for the sidebar",
     "One",
     "None; use div"
    ],
    "correct": "c",
    "explanation": "main marks the primary content of the page and must be unique.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-article-vs-section",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "Which content is the best fit for an article element?",
    "options": [
     "A blog post that makes sense on its own",
     "A group of navigation links",
     "A decorative divider",
     "The copyright line"
    ],
    "correct": "a",
    "explanation": "article is for self-contained content. Navigation goes in nav and the copyright in footer.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-table-use",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "When is a table the right element?",
    "options": [
     "For data arranged in rows and columns",
     "For positioning a page into columns",
     "For making a menu",
     "For adding space between paragraphs"
    ],
    "correct": "a",
    "explanation": "Tables are for tabular data. Layout is done with CSS.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-jump-link",
    "chapterId": "webb-how-the-web-works",
    "kind": "multiple_choice",
    "prompt": "A link has href=\"#method\". What must exist for it to work?",
    "options": [
     "An element with id=\"method\"",
     "A file named method.html",
     "A heading that contains the word method",
     "A class=\"method\" on the link"
    ],
    "correct": "a",
    "explanation": "A fragment link scrolls to the element whose id matches after the hash.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-which-output",
    "chapterId": "webb-how-the-web-works",
    "kind": "code_output",
    "prompt": "What will the browser show for this code?",
    "options": [
     "The text <a href=\"index.html\">Home</a>",
     "A link reading Home that goes to the file index.html",
     "A bold word Home",
     "An image"
    ],
    "correct": "b",
    "explanation": "The a element with an href is a hyperlink. The browser shows the content, Home, as a clickable link.",
    "difficulty": "beginner",
    "code": "<a href=\"index.html\">Home</a>"
   },
   {
    "id": "webb-q-br-spacing",
    "chapterId": "webb-how-the-web-works",
    "kind": "true_false",
    "prompt": "You should use several br elements to create space between paragraphs.",
    "options": [],
    "correct": "false",
    "explanation": "Spacing is a styling job for CSS margins. Use p for paragraphs and br only for line breaks inside text like an address.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-css-rule",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "In the rule h1 { color: red; }, what is h1?",
    "options": [
     "The property",
     "The selector",
     "The value",
     "The declaration block"
    ],
    "correct": "b",
    "explanation": "The selector chooses which elements the rule applies to. color is the property and red is the value.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-link-stylesheet",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "Which is the best way to attach a stylesheet to many pages?",
    "options": [
     "A style attribute on every element",
     "A style element copied into each page",
     "An h1 element with a class",
     "An external file linked with <link rel=\"stylesheet\">"
    ],
    "correct": "d",
    "explanation": "An external stylesheet is written once, reused across pages and cached by the browser.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-class-sel",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "Which selector targets elements with class=\"card\"?",
    "options": [
     "#card",
     ".card",
     "card",
     "@card"
    ],
    "correct": "b",
    "explanation": "A dot means class, a hash means id, and a bare name means an element type.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-specificity-1",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "Given p { color: grey; } and .intro { color: green; }, what colour is <p class=\"intro\">?",
    "options": [
     "Grey, because p comes first",
     "Green, because a class is more specific than an element",
     "Grey, because grey is darker",
     "Green, because it is alphabetically later"
    ],
    "correct": "b",
    "explanation": "Class selectors outrank type selectors regardless of order.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-specificity-2",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "Which selector has the highest specificity?",
    "options": [
     "nav ul li a",
     ".menu.open",
     "a:hover",
     "#menu"
    ],
    "correct": "d",
    "explanation": "One id (1-0-0) beats any number of classes or types. The others score 0-0-4, 0-2-0 and 0-1-1.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-source-order",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "Two rules have identical specificity and set different colours. Which wins?",
    "options": [
     "The one written first",
     "The one written later in the CSS",
     "Neither; the browser shows an error",
     "The one with shorter property names"
    ],
    "correct": "b",
    "explanation": "When importance and specificity tie, the later rule wins. This is the \"cascade\".",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-important",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "A style will not apply and !important looks tempting. What is the best response?",
    "options": [
     "Check specificity in the inspector and fix the selector or order",
     "Add !important to every declaration",
     "Use an inline style on every element",
     "Switch to a different browser"
    ],
    "correct": "a",
    "explanation": "!important makes later overrides harder. The inspector shows the winning rule so you can fix the real cause.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-inherit",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "Which property is inherited by child elements by default?",
    "options": [
     "border",
     "margin",
     "color",
     "padding"
    ],
    "correct": "c",
    "explanation": "Text-related properties such as color and font-family inherit. Box properties do not.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-box-order",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "From the inside out, what is the order of the box model layers?",
    "options": [
     "Content, margin, border, padding",
     "Padding, content, margin, border",
     "Content, padding, border, margin",
     "Content, border, padding, margin"
    ],
    "correct": "c",
    "explanation": "Padding sits between content and border. Margin is the space outside the border.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-border-box-calc",
    "chapterId": "webb-css-fundamentals",
    "kind": "code_output",
    "prompt": "What is the total rendered width of this element?",
    "options": [
     "336px",
     "300px",
     "316px",
     "304px"
    ],
    "correct": "b",
    "explanation": "With box-sizing: border-box, the 300px width includes the padding and border. Without it, the element would be 336px.",
    "difficulty": "intermediate",
    "code": ".box {\n  box-sizing: border-box;\n  width: 300px;\n  padding: 16px;\n  border: 2px solid black;\n}"
   },
   {
    "id": "webb-q-content-box-calc",
    "chapterId": "webb-css-fundamentals",
    "kind": "code_output",
    "prompt": "With the default box-sizing, how wide is this box including padding and border?",
    "options": [
     "300px",
     "336px",
     "332px",
     "316px"
    ],
    "correct": "b",
    "explanation": "Default content-box adds padding (16 + 16) and border (2 + 2) to the 300px content width: 300 + 32 + 4 = 336.",
    "difficulty": "intermediate",
    "code": ".box {\n  width: 300px;\n  padding: 16px;\n  border: 2px solid black;\n}"
   },
   {
    "id": "webb-q-shorthand",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "What does margin: 10px 20px set?",
    "options": [
     "10px left and right, 20px top and bottom",
     "10px top, 20px everywhere else",
     "10px top and bottom, 20px left and right",
     "10px on all sides"
    ],
    "correct": "c",
    "explanation": "With two values the first is vertical and the second horizontal.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-center",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "Which declaration centres a block-level box that has a fixed width?",
    "options": [
     "margin: 0 auto",
     "text-align: center on the box itself",
     "float: center",
     "position: middle"
    ],
    "correct": "a",
    "explanation": "Automatic left and right margins split the leftover space equally. text-align centres inline content inside a box, not the box itself.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-inline-width",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "Why does width: 200px have no effect on a plain a element?",
    "options": [
     "a is inline by default and ignores width",
     "Width only works on images",
     "Links cannot have a width",
     "200px is too small"
    ],
    "correct": "a",
    "explanation": "Inline elements ignore width and height. Switch to inline-block or block.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-rem",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "What is 1.5rem when the root font size is the default 16px?",
    "options": [
     "16px",
     "21px",
     "15px",
     "24px"
    ],
    "correct": "d",
    "explanation": "1.5 multiplied by 16 is 24. rem is relative to the root size.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-why-rem",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "Why is rem preferred over px for font sizes?",
    "options": [
     "It respects the user's chosen default text size",
     "It always makes text larger",
     "It works only on mobile",
     "It avoids needing a doctype"
    ],
    "correct": "a",
    "explanation": "If a user raises their browser text size, rem-based sizes scale along with it.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-custom-prop-use",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "How do you read a custom property named --brand?",
    "options": [
     "$brand",
     "@brand",
     "var(--brand)",
     "get(--brand)"
    ],
    "correct": "c",
    "explanation": "Custom properties are defined with two dashes and read with the var() function.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-root-vars",
    "chapterId": "webb-css-fundamentals",
    "kind": "true_false",
    "prompt": "Custom properties defined on :root can be used anywhere in the document.",
    "options": [],
    "correct": "true",
    "explanation": ":root matches the top element, and custom properties inherit, so every element can read them.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-hover-focus",
    "chapterId": "webb-css-fundamentals",
    "kind": "multiple_choice",
    "prompt": "Why should a :hover style usually be paired with :focus-visible?",
    "options": [
     "Because hover does not work in Chrome",
     "To make the page load faster",
     "So keyboard users get the same feedback as mouse users",
     "Because focus-visible adds a border"
    ],
    "correct": "c",
    "explanation": "People who navigate with the keyboard never trigger hover. Styling focus too keeps the interface usable for them.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-typo-ignored",
    "chapterId": "webb-css-fundamentals",
    "kind": "true_false",
    "prompt": "If you misspell a CSS property name, the browser shows an error message on the page.",
    "options": [],
    "correct": "false",
    "explanation": "CSS fails silently. The invalid declaration is ignored, so check spelling when nothing happens.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-flex-axis",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "In a flex container with the default direction, which property aligns items vertically (across the row)?",
    "options": [
     "justify-content",
     "align-items",
     "flex-wrap",
     "gap"
    ],
    "correct": "b",
    "explanation": "align-items works on the cross axis, which is vertical for a row. justify-content works on the main axis.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-flex-parent",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "Which element gets display: flex to place three links side by side?",
    "options": [
     "Each link",
     "The body only",
     "The html element",
     "The parent element that contains the links"
    ],
    "correct": "d",
    "explanation": "Flexbox turns the parent into a container and its direct children into items.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-flex-column",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "After setting flex-direction: column, what does justify-content control?",
    "options": [
     "Horizontal distribution of items",
     "The colour of the items",
     "Vertical distribution of items",
     "Nothing; it stops working"
    ],
    "correct": "c",
    "explanation": "The main axis follows the flex direction, so with a column the main axis is vertical and justify-content works vertically.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-wrap",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "What does flex-wrap: wrap do?",
    "options": [
     "Wraps text in quotation marks",
     "Lets items move onto a new line when there is not enough room",
     "Hides items that do not fit",
     "Shrinks all items to zero"
    ],
    "correct": "b",
    "explanation": "By default a flex row keeps everything on one line. Wrapping allows flowing onto more lines.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-flex-shorthand",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "What does flex: 1 1 200px mean for a card?",
    "options": [
     "It is always exactly 200px wide",
     "It is 1px wide and 200px tall",
     "It has 200 columns",
     "It can grow and shrink, starting from 200px"
    ],
    "correct": "d",
    "explanation": "The three values are grow, shrink and basis. The item starts at 200px and flexes with the space.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-centre-flex",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "Which pair of declarations centres a child both ways in a flex container?",
    "options": [
     "justify-content: center and align-items: center",
     "text-align: center and vertical-align: middle",
     "margin: auto and gap: center",
     "float: center and clear: both"
    ],
    "correct": "a",
    "explanation": "On a flex container these two properties centre on the main and cross axes.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-grid-fr",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "What does grid-template-columns: 1fr 2fr create?",
    "options": [
     "Two columns of 1px and 2px",
     "Two columns where the second is twice as wide as the first",
     "Three columns of equal width",
     "A column of 1 row and 2 frames"
    ],
    "correct": "b",
    "explanation": "fr is a share of the available space. The second column gets two shares to the first one.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-grid-vs-flex",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "Which task suits CSS grid better than flexbox?",
    "options": [
     "A single row of buttons",
     "Centring one icon in a circle",
     "A list of tags that wrap",
     "A page layout with rows and columns together"
    ],
    "correct": "d",
    "explanation": "Grid controls both dimensions at once. Flexbox is best for one dimension at a time.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-auto-fit",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "What does grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)) achieve?",
    "options": [
     "Exactly 180 columns",
     "As many columns as fit, each at least 180px, sharing the extra space",
     "One column that is 180px tall",
     "Columns that hide at 180px"
    ],
    "correct": "b",
    "explanation": "The grid adapts its number of columns to the width, with no media query required.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-mobile-first",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "What does \"mobile-first\" CSS mean?",
    "options": [
     "Design only for mobile and ignore desktops",
     "Write the small-screen layout as the default, then enhance with min-width queries",
     "Use max-width queries to remove desktop features",
     "Make the page an app for phones"
    ],
    "correct": "b",
    "explanation": "Base styles suit small screens, and larger layouts are added progressively.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-min-vs-max",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "Which media query applies from 700px wide upwards?",
    "options": [
     "@media (max-width: 700px)",
     "@media (width: 700)",
     "@media (up: 700px)",
     "@media (min-width: 700px)"
    ],
    "correct": "d",
    "explanation": "min-width is \"at least this wide\". max-width applies to screens up to a certain width.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-media-order",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "Why should a min-width media query be written after the base rule it overrides?",
    "options": [
     "Browsers ignore queries at the top of the file",
     "Media queries only work at the end of the file",
     "It makes the page load faster",
     "Rules with equal specificity are decided by source order, and the later one wins"
    ],
    "correct": "d",
    "explanation": "Media queries do not add specificity. If the base rule came later, it would override the query.",
    "difficulty": "advanced"
   },
   {
    "id": "webb-q-fluid-img",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "Which rule stops an image from overflowing a narrow container and keeps its proportions?",
    "options": [
     "img { width: 1000px; }",
     "img { overflow: hidden; }",
     "img { max-width: 100%; height: auto; }",
     "img { position: fixed; }"
    ],
    "correct": "c",
    "explanation": "max-width lets the image shrink with its container, and auto height preserves the aspect ratio.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-clamp",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "What does font-size: clamp(1.5rem, 4vw, 3rem) do?",
    "options": [
     "Always sets 4vw",
     "Picks a random size",
     "Scales with the screen but never below 1.5rem or above 3rem",
     "Sets three font sizes at once"
    ],
    "correct": "c",
    "explanation": "clamp takes a minimum, a preferred value and a maximum.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-breakpoint-content",
    "chapterId": "webb-layout-responsive",
    "kind": "true_false",
    "prompt": "Good breakpoints are chosen where the content starts to look bad, not only at popular device widths.",
    "options": [],
    "correct": "true",
    "explanation": "Devices change constantly. Resizing your page and watching the content is a more durable way to pick breakpoints.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-no-viewport",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "A page looks zoomed out and tiny on a phone even though it has responsive CSS. What is the most likely missing piece?",
    "options": [
     "The viewport meta tag in the head",
     "A larger font size",
     "A wider container",
     "The grid display"
    ],
    "correct": "a",
    "explanation": "Without the viewport meta tag, phones lay out the page at a wide virtual width and scale it down.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-scrollbar-cause",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "A page has a horizontal scrollbar on phones. Which is the most likely cause?",
    "options": [
     "An element with a fixed width larger than the screen",
     "Too many paragraphs",
     "Using rem units",
     "A missing doctype in the footer"
    ],
    "correct": "a",
    "explanation": "Fixed wide widths or images without max-width are the classic culprits. Use max-width and fluid images instead.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-gap-vs-margin",
    "chapterId": "webb-layout-responsive",
    "kind": "multiple_choice",
    "prompt": "Which property adds equal spacing between flex or grid items without margins on each child?",
    "options": [
     "spacing",
     "space-between",
     "gap",
     "item-margin"
    ],
    "correct": "c",
    "explanation": "gap sets the space between rows and columns. justify-content: space-between distributes leftover space and is a different idea.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-grid-output",
    "chapterId": "webb-layout-responsive",
    "kind": "code_output",
    "prompt": "How many columns does this grid have?",
    "options": [
     "1",
     "3",
     "4",
     "6"
    ],
    "correct": "b",
    "explanation": "repeat(3, 1fr) expands to three equal columns. The gap does not add columns.",
    "difficulty": "beginner",
    "code": ".grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}"
   },
   {
    "id": "webb-q-max-width-vs-width",
    "chapterId": "webb-layout-responsive",
    "kind": "true_false",
    "prompt": "Using max-width: 60rem on a container lets it shrink on small screens, whereas width: 60rem would not.",
    "options": [],
    "correct": "true",
    "explanation": "max-width is an upper limit. A fixed width forces the box to that size and can cause overflow on phones.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-label-link",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "How do you connect a label to a text input so that clicking the label focuses the field?",
    "options": [
     "Put the label after the input",
     "Give them the same class",
     "Give the label a for attribute equal to the input's id",
     "Use the same value attribute"
    ],
    "correct": "c",
    "explanation": "The for attribute must match the id of the control (or the control can be wrapped by the label).",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-placeholder",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "Why is placeholder text not a replacement for a label?",
    "options": [
     "It cannot contain text",
     "It is only for password fields",
     "It disappears when typing and is often low contrast and poorly announced",
     "It is slower to render"
    ],
    "correct": "c",
    "explanation": "A label stays visible and is announced reliably. Placeholders are hints at best.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-email-type",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "What is the main advantage of type=\"email\" over type=\"text\" for an email field?",
    "options": [
     "It encrypts the address",
     "It sends the email automatically",
     "It makes the field required",
     "Built-in format validation and a better mobile keyboard"
    ],
    "correct": "d",
    "explanation": "The browser checks that the value looks like an address and phones show an @ key. It does not make the field required by itself.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-radio-name",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "How do radio buttons become a single group where only one can be chosen?",
    "options": [
     "They share the same id",
     "They are inside a div",
     "They have the same value",
     "They share the same name attribute"
    ],
    "correct": "d",
    "explanation": "Radio buttons with the same name form one group. ids must be unique.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-fieldset",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "What are fieldset and legend for?",
    "options": [
     "Grouping related controls and naming the group for assistive tech",
     "Adding a border only",
     "Sending the form by email",
     "Validating the input"
    ],
    "correct": "a",
    "explanation": "A legend is announced with each control in the group, which gives radio options their question.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-button-type",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "What happens when you click a <button> with no type inside a form?",
    "options": [
     "It submits the form",
     "Nothing",
     "It resets the form",
     "It shows a dialog"
    ],
    "correct": "a",
    "explanation": "The default type of a button is submit. Use type=\"button\" for buttons that should not send the form.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-required-attr",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "Which markup makes a field that cannot be left empty?",
    "options": [
     "<input name=\"city\" mandatory>",
     "<input name=\"city\" type=\"required\">",
     "<input name=\"city\" notempty=\"true\">",
     "<input name=\"city\" required>"
    ],
    "correct": "d",
    "explanation": "required is a boolean attribute. The browser blocks submission until it has a value.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-pattern",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "Which attribute restricts a field to exactly five digits, such as a postcode?",
    "options": [
     "minlength=\"digits\"",
     "type=\"postcode\"",
     "pattern=\"[0-9]{5}\"",
     "range=\"5\""
    ],
    "correct": "c",
    "explanation": "pattern takes a regular expression that the whole value must match.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-client-validation",
    "chapterId": "webb-forms-a11y-js",
    "kind": "true_false",
    "prompt": "Browser validation attributes are enough to keep invalid data out of your system.",
    "options": [],
    "correct": "false",
    "explanation": "Users can bypass the page, so a server must always validate again. Browser validation is a usability feature.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-contrast",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "What is the minimum contrast ratio recommended for normal body text?",
    "options": [
     "4.5 to 1",
     "1.5 to 1",
     "2 to 1",
     "10 to 1"
    ],
    "correct": "a",
    "explanation": "WCAG asks 4.5:1 for normal text and 3:1 for large text.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-keyboard-div",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "A developer makes a clickable box with <div onclick=\"...\"> instead of a button. What is the main accessibility problem?",
    "options": [
     "It is slower",
     "It cannot have a colour",
     "It cannot be reached or activated with the keyboard by default",
     "It uses too much memory"
    ],
    "correct": "c",
    "explanation": "Native buttons are focusable and work with Enter and Space. A div is neither focusable nor announced as a button without extra work.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-outline-none",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "What is the best practice for focus outlines?",
    "options": [
     "Remove them on all elements",
     "Show them only on hover",
     "Keep a clearly visible focus style, restyling it if needed",
     "Use colour alone"
    ],
    "correct": "c",
    "explanation": "Keyboard users depend on visible focus. You may restyle the outline but should never remove it without a replacement.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-colour-only",
    "chapterId": "webb-forms-a11y-js",
    "kind": "true_false",
    "prompt": "An error message that is only shown by turning the field border red is accessible for everyone.",
    "options": [],
    "correct": "false",
    "explanation": "Some users cannot distinguish the colour. Add text that explains the problem.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-select-el",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "Which method returns the first element that matches a CSS selector?",
    "options": [
     "document.getAll()",
     "document.querySelector()",
     "document.findCss()",
     "document.select()"
    ],
    "correct": "b",
    "explanation": "querySelector takes any CSS selector and returns one element or null. querySelectorAll returns all matches.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-null-error",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "Your script says \"Cannot read properties of null\" on document.querySelector(\"#btn\").addEventListener(...). What is the most likely cause?",
    "options": [
     "addEventListener is deprecated",
     "The button has no text",
     "No element with id btn exists yet or the id is misspelled",
     "The script uses const"
    ],
    "correct": "c",
    "explanation": "querySelector returns null when nothing matches. A common cause is a script placed before the element or a typo.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-event-input",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "Which event fires every time the user types in a text field?",
    "options": [
     "submit",
     "input",
     "load",
     "hover"
    ],
    "correct": "b",
    "explanation": "The input event fires on each change of the value. change fires when the field loses focus after editing.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-toggle-result",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "A body already has the class \"dark\". What does document.body.classList.toggle(\"dark\") do?",
    "options": [
     "Removes the class and returns false",
     "Adds the class a second time",
     "Throws an error",
     "Returns the element"
    ],
    "correct": "a",
    "explanation": "toggle adds the class when missing and removes it when present, returning whether it is now present.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-class-vs-style",
    "chapterId": "webb-forms-a11y-js",
    "kind": "multiple_choice",
    "prompt": "Why is toggling a class usually better than setting many style properties from JavaScript?",
    "options": [
     "The styling stays in CSS and is easy to change in one place",
     "Classes run faster than any code",
     "Inline styles are not allowed",
     "JavaScript cannot set colours"
    ],
    "correct": "a",
    "explanation": "A class switch keeps presentation in the stylesheet and logic in the script.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-counter-output",
    "chapterId": "webb-forms-a11y-js",
    "kind": "code_output",
    "prompt": "After the user types the word \"Roses\" into the field, what does the paragraph show?",
    "options": [
     "Roses / 100",
     "5 / 100",
     "6 / 100",
     "0 / 100"
    ],
    "correct": "b",
    "explanation": "\"Roses\" has five characters, and value.length is 5.",
    "difficulty": "beginner",
    "code": "<textarea id=\"bio\"></textarea>\n<p id=\"count\">0 / 100</p>\n<script>\n  const bio = document.querySelector('#bio');\n  const count = document.querySelector('#count');\n  bio.addEventListener('input', () => {\n    count.textContent = bio.value.length + ' / 100';\n  });\n</script>"
   },
   {
    "id": "webb-q-final-dom-1",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "Which is the correct order of steps when building a page?",
    "options": [
     "Animations, colours, then write the text",
     "Structure, base styles, layout, forms and interaction, polish",
     "JavaScript, then HTML, then CSS",
     "Layout, then content, then the doctype"
    ],
    "correct": "b",
    "explanation": "Content and structure come first, then styling and layout, with decoration and polish last. Each step can be tested on its own.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-request",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "What does a browser send to a server to get a page?",
    "options": [
     "A copy of your CSS",
     "An image of the screen",
     "A request for the URL path",
     "The server's password"
    ],
    "correct": "c",
    "explanation": "The browser sends a request, and the server returns a response with the requested file.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-lang",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "Why should the html element have a lang attribute?",
    "options": [
     "Screen readers and translators use it to know the page language",
     "It makes the page load faster",
     "It selects the font",
     "It enables CSS"
    ],
    "correct": "a",
    "explanation": "lang lets assistive technology pronounce text correctly and helps translation and spell checking.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-alt-decorative",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "A photo is purely decorative. What should its alt be?",
    "options": [
     "The file name",
     "An empty alt=\"\"",
     "\"image\"",
     "No img element and no alt rule at all"
    ],
    "correct": "b",
    "explanation": "An empty alt tells assistive technology to skip it. A missing alt can lead to the file name being read aloud.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-final-heading",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "Which heading structure is best for a portfolio page?",
    "options": [
     "One h1 (name), h2 for each section, h3 for each project",
     "h1 for every section",
     "h3 for everything, since it looks smaller",
     "h2 first, then h1"
    ],
    "correct": "a",
    "explanation": "Headings form an outline. One h1 names the page, and each level nests below the previous one.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-specificity",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "Which selector wins for the colour of <p class=\"lead\" id=\"intro\">?",
    "options": [
     "#intro",
     ".lead",
     "p",
     "p.lead"
    ],
    "correct": "a",
    "explanation": "An id selector beats classes and element selectors. Specificity compares ids, then classes, then types.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-final-box",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "A box has width: 200px; padding: 10px; border: 5px solid; and the default box-sizing. How wide is it in total?",
    "options": [
     "230px",
     "200px",
     "215px",
     "220px"
    ],
    "correct": "a",
    "explanation": "With content-box, 200 + 2x10 padding + 2x5 border = 230px. border-box would keep it at 200px.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-final-rem",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "Why are rem units good for spacing and type?",
    "options": [
     "They are fixed like pixels",
     "They scale with the user's root font size",
     "They ignore the browser settings",
     "They only work in flexbox"
    ],
    "correct": "b",
    "explanation": "rem is relative to the root size, so it respects user preferences.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-var",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "What is the advantage of custom properties for a theme?",
    "options": [
     "Change a value in one place, or override it in a class, and everything updates",
     "They make images load faster",
     "They replace HTML",
     "They are required by browsers"
    ],
    "correct": "a",
    "explanation": "Colours defined once as variables can be redefined inside body.dark to re-theme the whole page.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-flex-grid",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "Which choice fits best: a three-card row that becomes a column on phones, and a nav bar with logo left and links right?",
    "options": [
     "Flexbox for the cards only",
     "Tables for both",
     "Floats for both",
     "Grid for the cards, flexbox for the navigation bar"
    ],
    "correct": "d",
    "explanation": "Grid suits a set of equal cards, and flexbox suits a single row of items with space-between alignment. Both are modern layout tools.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-final-mobile-first",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "Which CSS approach is mobile-first?",
    "options": [
     "Desktop base styles and @media (max-width: 700px) to undo them",
     "Base styles for phones and @media (min-width: 700px) for larger screens",
     "A separate site for phones",
     "Fixed widths in px for every device"
    ],
    "correct": "b",
    "explanation": "Mobile-first adds complexity as the screen grows, which results in less code and fewer overrides.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-viewport",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "What happens on phones if the viewport meta tag is missing?",
    "options": [
     "The page does not load",
     "The page is laid out at a wide virtual width and shrunk",
     "Images are removed",
     "JavaScript is disabled"
    ],
    "correct": "b",
    "explanation": "Mobile browsers assume a desktop width unless told otherwise, so responsive CSS seems not to work.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-label",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "Which form field is accessible?",
    "options": [
     "<input type=\"email\" placeholder=\"Email\">",
     "<input type=\"text\"> Email",
     "<label for=\"e\">Email</label><input id=\"e\" type=\"email\">",
     "<span>Email</span><input type=\"email\">"
    ],
    "correct": "c",
    "explanation": "Only the first has a label programmatically linked to the input. Placeholders and nearby text are not enough.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-validity",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "Which attribute makes the browser refuse an empty field on submit?",
    "options": [
     "required",
     "placeholder",
     "autocomplete",
     "name"
    ],
    "correct": "a",
    "explanation": "required marks the field as mandatory. The others do not affect validation.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-server-validate",
    "chapterId": "webb-major-project",
    "kind": "true_false",
    "prompt": "If a form uses required and type=\"email\", the server no longer needs to validate the data.",
    "options": [],
    "correct": "false",
    "explanation": "Attributes can be bypassed by sending a request directly, so the server must always validate.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-final-toggle",
    "chapterId": "webb-major-project",
    "kind": "code_output",
    "prompt": "The body starts without the class \"dark\". What does this code log?",
    "options": [
     "true",
     "undefined",
     "false",
     "An error"
    ],
    "correct": "c",
    "explanation": "The first toggle adds the class and the second removes it again, so contains returns false.",
    "difficulty": "beginner",
    "code": "const b = document.body;\nb.classList.toggle(\"dark\");\nb.classList.toggle(\"dark\");\nconsole.log(b.classList.contains(\"dark\"));"
   },
   {
    "id": "webb-q-final-null",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "You write document.querySelector(\"#theme-toggle\").addEventListener(...) in a script in the head and get an error about null. What is the best fix?",
    "options": [
     "Rename the function",
     "Move the script to the end of the body or add defer to an external script",
     "Use !important",
     "Add a doctype"
    ],
    "correct": "b",
    "explanation": "The script ran before the element existed. Putting it after the element or deferring it fixes that.",
    "difficulty": "intermediate"
   },
   {
    "id": "webb-q-final-focus",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "A designer asks you to remove the focus outline because it looks ugly. What is the best response?",
    "options": [
     "Remove it as asked",
     "Show it only on hover",
     "Make it the same colour as the background",
     "Restyle it to match the design but keep it clearly visible"
    ],
    "correct": "d",
    "explanation": "Keyboard users rely on the focus indicator, so it should be customised rather than removed.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-git",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "Which sequence uploads a local folder to a new empty GitHub repository the first time?",
    "options": [
     "git push, then git init",
     "git copy, git paste",
     "git init, git add ., git commit, git remote add origin, git push",
     "git upload --site"
    ],
    "correct": "c",
    "explanation": "Create the repository, stage and commit the files, add the remote address and push the branch.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-pages",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "After pushing your site to GitHub, how do you publish it with GitHub Pages?",
    "options": [
     "Email the files to GitHub",
     "Rename the repository to .html",
     "Install a browser extension",
     "In the repository Settings, open Pages and choose a branch to deploy from"
    ],
    "correct": "d",
    "explanation": "Pages is enabled in the repository settings by choosing the branch and folder to publish.",
    "difficulty": "beginner"
   },
   {
    "id": "webb-q-final-relative",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "Why use relative links such as images/me.jpg on a project site?",
    "options": [
     "Relative links are encrypted",
     "Absolute links are not allowed in HTML",
     "The site is served from a sub-folder address, so a leading slash would point to the wrong place",
     "They are shorter to type only"
    ],
    "correct": "c",
    "explanation": "A leading slash starts from the domain root, which is not your project folder on GitHub Pages.",
    "difficulty": "advanced"
   },
   {
    "id": "webb-q-final-table",
    "chapterId": "webb-major-project",
    "kind": "multiple_choice",
    "prompt": "When should you use a table element?",
    "options": [
     "For tabular data with rows and columns",
     "To lay out the whole page in columns",
     "To put the navigation in a row",
     "To add space"
    ],
    "correct": "a",
    "explanation": "Tables describe data relationships. Layout is the job of flexbox and grid.",
    "difficulty": "beginner"
   }
  ]
 }
];
