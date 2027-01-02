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
 },
 {
  "course": {
   "id": "web-intermediate",
   "techId": "javascript",
   "title": "Interactive Web Apps: Modern JavaScript, the DOM and APIs",
   "description": "Turn static pages into interactive apps. You will write modern JavaScript, build UIs with the DOM and events, shape API data and model loading and error states, persist state safely, and finish with a Weather and Tasks dashboard. By the end you will be able to structure an app as state plus render functions, handle events with delegation, turn an API response into view data, build URLs and retry logic, persist data through a storage adapter, and explain the Git, npm and Vite workflow. Before you start, you should know basic HTML and CSS and have seen a little JavaScript (the Web Foundations course or JavaScript Fundamentals). Exercises run in the browser lab; real tools like Git, npm and Vite are taught with commands to run on your own computer.",
   "category": "web",
   "difficulty": "intermediate",
   "objectives": [
    "Write modern JavaScript with destructuring, spread, array methods and ES modules",
    "Build and update the DOM safely, handling events with delegation",
    "Structure an interface as state plus a render function, with accessible dynamic UI",
    "Fetch and transform JSON with promises and async/await, and handle loading, error and empty states",
    "Persist and restore app state with a storage adapter and the URL",
    "Use Git, npm, Vite, DevTools and a tiny test runner in your workflow",
    "Combine everything into an interactive dashboard app"
   ],
   "minutes": 360,
   "order": 21,
   "status": "draft"
  },
  "chapters": [
   {
    "id": "webi-modern-js",
    "title": "Modern JavaScript for the Web",
    "description": "The syntax and data-shaping tools every modern web app relies on: destructuring, spread, array methods, modules, and pure functions that prepare data for the screen.",
    "objectives": [
     "Use const, arrow functions, destructuring, spread, rest and template literals fluently",
     "Handle missing data with optional chaining and nullish coalescing",
     "Transform lists with map, filter, find, reduce and sort without mutating the input",
     "Model data as plain objects and organise code with modules and closures",
     "Build a small toolkit of pure data-shaping functions"
    ],
    "order": 1,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "webi-dom-events",
    "title": "The DOM and Events in Depth",
    "description": "Find and build elements safely, handle events with delegation, structure a UI as state plus render, work with forms, and keep dynamic pages accessible with sensible focus handling.",
    "objectives": [
     "Query, create and update elements safely with textContent and createElement",
     "Handle many elements with one delegated event listener using closest",
     "Structure an interface as state plus a render function",
     "Read and validate forms in JavaScript with submit and FormData",
     "Announce changes and manage focus so dynamic UI works for everyone"
    ],
    "order": 2,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "webi-async-apis",
    "title": "Asynchronous JavaScript and APIs",
    "description": "The event loop, promises and async/await, fetching JSON, HTTP status codes, UI states, CORS, cancelling and debouncing. Exercises test the pure parts, since the lab has no network.",
    "objectives": [
     "Explain the event loop and order asynchronous code correctly",
     "Write promises and async/await code with proper error handling",
     "Fetch JSON, check response.ok and interpret HTTP status codes",
     "Model idle, loading, success, empty and error states with a reducer",
     "Build URLs, retry delays and debounce functions that can be tested without a network"
    ],
    "order": 3,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "webi-state-tooling",
    "title": "State, Storage and Tooling",
    "description": "Persist state with an injected storage, keep shareable state in the URL, and learn the daily tools: Git, npm, Vite, DevTools and a first unit-testing runner.",
    "objectives": [
     "Save and restore state with Web Storage through an injectable adapter",
     "Keep filters and page numbers in the URL with URLSearchParams",
     "Use Git branches, commits and pull requests",
     "Explain package.json, npm scripts and the Vite dev and build workflow",
     "Debug with DevTools breakpoints and write a tiny assert-based test runner"
    ],
    "order": 4,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "id": "webi-major-project",
    "title": "Major Project and Final Assessment",
    "description": "Build an interactive Weather and Tasks dashboard that combines the whole course, learn how it is structured and deployed as a Vite project, then take the final assessment: passing it means you are ready for Full-Stack Web Development.",
    "objectives": [
     "Plan an app with requirements, state shape and function responsibilities",
     "Build a dashboard with render functions, event delegation, filters and loading and error states",
     "Persist data through an injected storage adapter",
     "Structure the same project as modules in a Vite project and describe how to deploy it",
     "Review work against a checklist and present it in a portfolio"
    ],
    "order": 5,
    "hasAssessment": true,
    "questionCount": 12,
    "passMark": 80
   }
  ],
  "lessons": [
   {
    "id": "webi-modern-syntax",
    "chapterId": "webi-modern-js",
    "title": "Modern Syntax You Will Use Every Day",
    "order": 1,
    "summary": "let and const, arrow functions, destructuring, spread and rest, template literals, optional chaining and nullish coalescing in the code real web apps are made of.",
    "body": "## Why this matters before touching the DOM\n\nOpen the source of almost any modern web app and you will see lines like `const { name, price = 0 } = product;` and `items.map(item => `<li>${item.name}</li>`)`. This syntax arrived with ES2015 and later releases, and it is now the normal way to write JavaScript. If you can read it fluently, every later lesson gets easier. If you want the absolute basics first, the optional \"JavaScript Fundamentals\" course covers them; here we move quickly.\n\n## const first, let when needed\n\nUse `const` for every binding by default. It does not make values frozen; it only means the name cannot be reassigned. Reach for `let` only when you really reassign (a counter, an accumulator). Avoid `var`: it is function-scoped and hoisted, which causes surprising bugs.\n\n```js\nconst tags = ['sale'];\ntags.push('new');        // fine: the array is mutated, the binding is not\n// tags = [];            // TypeError: Assignment to constant variable.\n\nlet total = 0;\nfor (const n of [1, 2, 3]) total += n;\nconsole.log(total);\n```\n\n```text\n6\n```\n\n## Arrow functions\n\nAn arrow function is a compact function expression. With one expression after `=>` the value is returned implicitly.\n\n```js\nconst double = n => n * 2;\nconst add = (a, b) => a + b;\nconst makeUser = name => ({ name, active: true }); // parentheses: object literal, not a block\nconsole.log(double(4), add(2, 3), makeUser('Ada'));\n```\n\n```text\n8 5 { name: 'Ada', active: true }\n```\n\nArrows also do not have their own `this`; they use the `this` of the surrounding code. That is why they are handy as callbacks inside methods.\n\n> Mistake: `x => { name: x }` looks like it returns an object but the braces are parsed as a function body, so it returns `undefined`. Wrap the object in parentheses: `x => ({ name: x })`.\n\n## Destructuring\n\nDestructuring pulls values out of objects and arrays into variables in one statement. You can rename, give defaults, and dig into nested data.\n\n```js\nconst product = { id: 7, title: 'Desk lamp', price: 24.5, dims: { w: 20, h: 40 } };\n\nconst { title, price, stock = 0 } = product;       // stock is missing, so 0\nconst { dims: { h: height } } = product;           // nested, renamed\nconst [first, , third = 'none'] = ['a', 'b'];      // skip one, default for third\n\nconsole.log(title, price, stock, height, first, third);\n```\n\n```text\nDesk lamp 24.5 0 40 a none\n```\n\nDestructuring in parameters is very common, because it documents what a function needs:\n\n```js\nfunction label({ title, price }) {\n  return `${title}: $${price.toFixed(2)}`;\n}\nconsole.log(label(product));\n```\n\n```text\nDesk lamp: $24.50\n```\n\n## Spread and rest\n\nThe three dots do two jobs. In a call or literal, **spread** expands an iterable or object. In a parameter list or destructuring pattern, **rest** collects the remaining items.\n\n```js\nconst base = { theme: 'dark', lang: 'en' };\nconst settings = { ...base, lang: 'fr' };          // copy and override\nconst more = [...[1, 2], 3, ...[4]];               // [1, 2, 3, 4]\n\nfunction sum(first, ...others) {\n  return others.reduce((acc, n) => acc + n, first);\n}\nconst { theme, ...rest } = settings;               // rest = { lang: 'fr' }\nconsole.log(settings, more, sum(1, 2, 3), rest);\n```\n\n```text\n{ theme: 'dark', lang: 'fr' } [ 1, 2, 3, 4 ] 6 { lang: 'fr' }\n```\n\nSpread makes a **shallow** copy: nested objects are still shared. Copy the level you change and leave the rest alone, which is the idea behind every \"immutable update\" you will write later.\n\n## Template literals\n\nBackticks give you interpolation and multi-line strings. Any expression works inside `${...}`.\n\n```js\nconst items = ['tea', 'milk'];\nconsole.log(`You have ${items.length} item${items.length === 1 ? '' : 's'}: ${items.join(', ')}`);\n```\n\n```text\nYou have 2 items: tea, milk\n```\n\n> Important: Building HTML from user-provided text with template literals and then assigning it to `innerHTML` is a security hole. We return to this in the DOM chapter; for now, use templates for plain text and URLs.\n\n## Optional chaining and nullish coalescing\n\nReal data is messy. `?.` stops and returns `undefined` if the left side is `null` or `undefined`; `??` supplies a fallback only for `null` or `undefined` (unlike `||`, which also replaces `0`, `''` and `false`).\n\n```js\nconst user = { profile: null, visits: 0 };\nconsole.log(user.profile?.city);             // undefined, no crash\nconsole.log(user.visits || 10, user.visits ?? 10);\nconsole.log(user.getName?.() ?? 'Guest');    // safe method call\n```\n\n```text\nundefined\n10 0\nGuest\n```\n\n> Mistake: using `||` for defaults when `0` or an empty string is a valid value. A quantity of `0` would silently become the default. Use `??`.\n\n## Recap\n\n- Default to `const`; use `let` for reassignment; skip `var`.\n- Arrows are short functions; wrap returned object literals in parentheses.\n- Destructuring and defaults document inputs; spread copies, rest collects.\n- Template literals for strings; `?.` and `??` for missing data."
   },
   {
    "id": "webi-arrays-objects-modules",
    "chapterId": "webi-modern-js",
    "title": "Array Methods, Objects as Data and ES Modules",
    "order": 2,
    "summary": "Transform lists with map, filter, reduce, find and sort, treat objects as data, and organise code with closures, a little class syntax and import/export.",
    "body": "## Lists of objects are the shape of web data\n\nAn API returns a list of products, a to-do app holds a list of tasks, a dashboard shows a list of readings. The skill that pays off most is turning one list into another without writing manual loops. The array methods below do that, and none of them needs an index variable.\n\n```js\nconst products = [\n  { id: 1, name: 'Desk lamp', price: 24.5, tags: ['home'], stock: 5 },\n  { id: 2, name: 'Notebook', price: 4, tags: ['office', 'paper'], stock: 0 },\n  { id: 3, name: 'Headphones', price: 59, tags: ['audio'], stock: 12 },\n];\n```\n\n## map, filter, find, some, every\n\n- `map(fn)` returns a new array with `fn` applied to each item.\n- `filter(fn)` keeps items for which `fn` returns a truthy value.\n- `find(fn)` returns the first matching item or `undefined`; `findIndex` returns the position or `-1`.\n- `some(fn)` and `every(fn)` answer yes/no questions.\n\n```js\nconst names = products.map(p => p.name);\nconst inStock = products.filter(p => p.stock > 0);\nconst headphones = products.find(p => p.name === 'Headphones');\nconsole.log(names);\nconsole.log(inStock.length, headphones.price, products.some(p => p.price > 50));\n```\n\n```text\n[ 'Desk lamp', 'Notebook', 'Headphones' ]\n2 59 true\n```\n\n## reduce\n\n`reduce` folds a list into a single value: a number, an object, even another array. You provide the starting value (always do) and a function `(accumulator, item) => newAccumulator`.\n\n```js\nconst totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);\n\nconst byId = products.reduce((map, p) => ({ ...map, [p.id]: p }), {});\nconsole.log(totalValue, Object.keys(byId));\n```\n\n```text\n830.5 [ '1', '2', '3' ]\n```\n\nCheck: 24.5 * 5 = 122.5, plus 0, plus 59 * 12 = 708, giving 830.5.\n\n> Mistake: forgetting the initial value. Without it, `reduce` uses the first item as the starting accumulator, and on an empty array it throws a `TypeError`.\n\n## sort, and why to copy first\n\n`sort` changes the array **in place** and, by default, compares items as strings. Always pass a comparator, and copy first when the original must stay intact.\n\n```js\nconsole.log([10, 9, 1].sort());                    // string order!\nconst cheapestFirst = [...products].sort((a, b) => a.price - b.price);\nconsole.log(cheapestFirst.map(p => p.name));\nconsole.log('b'.localeCompare('a'));               // for text use localeCompare\n```\n\n```text\n[ 1, 10, 9 ]\n[ 'Notebook', 'Desk lamp', 'Headphones' ]\n1\n```\n\nComparator rule: return a negative number if `a` goes first, positive if `b` goes first, zero if they tie. Newer engines also offer `toSorted()`, which returns a copy, but `[...arr].sort()` works everywhere.\n\n## Objects as data\n\nTreat plain objects as records and dictionaries. `Object.keys`, `Object.values` and `Object.entries` convert them to arrays so the methods above work; `Object.fromEntries` converts back. Use `Map` or objects keyed by id for fast lookup.\n\n```js\nconst prices = { lamp: 24.5, pen: 1.2 };\nconst cents = Object.fromEntries(\n  Object.entries(prices).map(([key, value]) => [key, Math.round(value * 100)])\n);\nconsole.log(cents);\n```\n\n```text\n{ lamp: 2450, pen: 120 }\n```\n\n## Closures in one minute\n\nA function remembers the variables of the place where it was created. That gives you private state and configurable helpers, and it is how event handlers keep their data.\n\n```js\nfunction makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = makeCounter();\nnext(); next();\nconsole.log(next());\n```\n\n```text\n3\n```\n\n## Classes, briefly\n\nA class bundles data and the functions that work on it. Most front-end code uses plain functions and objects, but you will read classes in libraries, so know the shape.\n\n```js\nclass Cart {\n  #items = [];                       // private field\n  add(product) { this.#items.push(product); return this; }\n  get total() { return this.#items.reduce((s, p) => s + p.price, 0); }\n}\nconsole.log(new Cart().add({ price: 2 }).add({ price: 3 }).total);\n```\n\n```text\n5\n```\n\n## ES modules\n\nModules let each file expose a small public surface. Use **named exports** for most things and one **default export** at most.\n\n```js\n// money.js\nexport const formatPrice = n => `$${n.toFixed(2)}`;\nexport default function discount(n, pct) { return n * (1 - pct / 100); }\n\n// app.js\nimport discount, { formatPrice } from './money.js';\nconsole.log(formatPrice(discount(50, 10)));   // $45.00\n```\n\nIn a page you load the entry file with `<script type=\"module\" src=\"app.js\"></script>`. Modules are deferred by default, run in strict mode, and have their own scope, so nothing leaks onto `window`. Note that modules need to be served over HTTP (a dev server), not opened from `file://`. The exercises in this lab run as single files, so you will practise the code without the import lines.\n\n## Recap\n\n- `map`, `filter`, `find`, `some`, `every` and `reduce` replace most loops.\n- `sort` mutates and needs a comparator; copy first.\n- `Object.entries` and `Object.fromEntries` bridge objects and arrays.\n- Closures keep state; classes are an option; modules give each file a public surface."
   },
   {
    "id": "webi-project-data-toolkit",
    "chapterId": "webi-modern-js",
    "title": "Mini-project: A Data-Shaping Toolkit for a Product List",
    "order": 3,
    "summary": "Build four small pure functions, search, group, summarise and format, that turn a raw product list into exactly what a screen needs.",
    "body": "## The problem\n\nA shop page needs to show a filtered, sorted list, a count per category and a total stock value. The data arrives as one flat array. Instead of writing all of this inside click handlers, you will build a **toolkit of pure functions**: each takes data in and returns new data, with no side effects. Pure functions are trivial to test, and later your render code just calls them.\n\nOur data:\n\n```js\nconst catalog = [\n  { id: 1, name: 'Desk lamp', category: 'home', price: 24.5, stock: 5 },\n  { id: 2, name: 'Notebook', category: 'office', price: 4, stock: 0 },\n  { id: 3, name: 'Headphones', category: 'audio', price: 59, stock: 12 },\n  { id: 4, name: 'Pen set', category: 'office', price: 7.25, stock: 40 },\n];\n```\n\n## Step 1: search\n\nMatch a query against the name, ignoring case and surrounding spaces. An empty query must return everything.\n\n```js\nconst search = (list, query) => {\n  const q = query.trim().toLowerCase();\n  return q === '' ? list : list.filter(p => p.name.toLowerCase().includes(q));\n};\nconsole.log(search(catalog, ' PEN ').map(p => p.name));\n```\n\n```text\n[ 'Pen set' ]\n```\n\n## Step 2: group by a key\n\nGrouping is the classic `reduce`. Accept a function that computes the key so it works for categories, price bands, anything.\n\n```js\nconst groupBy = (list, keyFn) =>\n  list.reduce((groups, item) => {\n    const key = keyFn(item);\n    (groups[key] ??= []).push(item);\n    return groups;\n  }, {});\n\nconst byCategory = groupBy(catalog, p => p.category);\nconsole.log(Object.keys(byCategory), byCategory.office.length);\n```\n\n```text\n[ 'home', 'office', 'audio' ] 2\n```\n\nThe `??=` operator assigns only when the left side is `null` or `undefined`: \"create the array the first time we see this key\".\n\n## Step 3: summarise\n\nTurn groups into rows a table can show: a count and a stock value per category, sorted by value, highest first.\n\n```js\nconst summarise = groups =>\n  Object.entries(groups)\n    .map(([category, items]) => ({\n      category,\n      count: items.length,\n      value: items.reduce((sum, p) => sum + p.price * p.stock, 0),\n    }))\n    .sort((a, b) => b.value - a.value);\n\nconsole.log(summarise(byCategory));\n```\n\n```text\n[\n  { category: 'audio', count: 1, value: 708 },\n  { category: 'office', count: 2, value: 290 },\n  { category: 'home', count: 1, value: 122.5 }\n]\n```\n\nOffice: 4 * 0 + 7.25 * 40 = 290.\n\n## Step 4: format\n\nFormatting belongs at the edge, just before display. Never store `\"$24.50\"` strings in your data, or you cannot sort or add them later. `Intl.NumberFormat` handles currency and locale for you.\n\n```js\nconst money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });\nconst row = ({ category, count, value }) => `${category}: ${count} item(s), ${money.format(value)}`;\nconsole.log(summarise(byCategory).map(row));\n```\n\n```text\n[\n  'audio: 1 item(s), $708.00',\n  'office: 2 item(s), $290.00',\n  'home: 1 item(s), $122.50'\n]\n```\n\n## Step 5: compose\n\nBecause each piece takes data and returns data, they chain naturally:\n\n```js\nconst report = query => summarise(groupBy(search(catalog, query), p => p.category)).map(row);\nconsole.log(report('e'));\n```\n\n```text\n[\n  'audio: 1 item(s), $708.00',\n  'office: 2 item(s), $290.00',\n  'home: 1 item(s), $122.50'\n]\n```\n\nEvery product name here contains an \"e\", so all four items pass the search and the report equals the full summary. Try `report('pen')` yourself: you should get a single office row.\n\n> Tip: When the output surprises you, shrink the input. Call `search(catalog, 'o')` alone, then `groupBy`, then `summarise`. Small pure functions make this easy.\n\n## On your own computer\n\nSave the code as `toolkit.js` and run `node toolkit.js`, or paste it in the DevTools console. Export the four functions and import them into other files; that is the first step toward the modules structure used in the final project.\n\n## Your turn\n\nThe optional challenge for this chapter asks you to write a richer toolkit with these same ideas: a multi-field filter, a sort helper, and an immutable update.\n\n> Mistake: mutating the input. `list.sort(...)` or `item.stock = 0` inside a toolkit function changes the caller's data and causes bugs that appear far away. Return new arrays and objects.\n\n## Recap\n\n- Pure functions in, new data out: search, group, summarise, format.\n- Group with `reduce`; compute keys with a function.\n- Keep raw numbers in data and format only for display."
   },
   {
    "id": "webi-dom-and-events",
    "chapterId": "webi-dom-events",
    "title": "The DOM and Events: Querying, Creating and Delegating",
    "order": 1,
    "summary": "Find elements, change them safely with textContent, and handle many elements with one delegated event listener.",
    "body": "## A page is a tree you can edit\n\nThe browser turns your HTML into a tree of objects called the **DOM** (Document Object Model). JavaScript can read that tree, change it, and react when the user clicks, types or presses a key. Every interactive feature you have ever used, from an accordion to a chat box, is just code doing those three things. This lesson gives you the core toolkit; the next one shows how to organise it so it stays manageable.\n\n## Finding elements\n\n`document.querySelector(css)` returns the first match (or `null`); `querySelectorAll(css)` returns a static list of all matches. Any CSS selector works, and you can search inside an element instead of the whole document.\n\n```html\n<ul id=\"menu\">\n  <li class=\"item\">Home</li>\n  <li class=\"item active\">Shop</li>\n</ul>\n<script>\n  const menu = document.querySelector('#menu');\n  const active = menu.querySelector('.item.active');\n  const items = [...menu.querySelectorAll('.item')];   // real array: map, filter...\n  console.log(active.textContent, items.length);\n</script>\n```\n\n```text\nShop 2\n```\n\nAlways check for `null` if the element might not exist, and store the result in a `const` at the top of your script instead of searching again and again.\n\n## Changing elements safely\n\nMost of what you change is text, attributes, classes and data attributes.\n\n```js\nconst title = document.querySelector('h1');\ntitle.textContent = 'Hello';                    // text only\ntitle.classList.add('highlight');               // also remove, toggle, contains\ntitle.setAttribute('aria-live', 'polite');\ntitle.dataset.userId = '42';                    // becomes data-user-id=\"42\"\ndocument.querySelector('#panel').hidden = true; // the hidden attribute\n```\n\nTo create new content, build elements and attach them:\n\n```js\nconst li = document.createElement('li');\nli.textContent = 'Write the report';\ndocument.querySelector('#tasks').append(li);    // append accepts nodes and strings\n```\n\n`replaceChildren()` with no arguments empties an element, which is the simplest way to clear a list before re-rendering it.\n\n## textContent versus innerHTML\n\n`textContent` treats everything as plain text. `innerHTML` parses the string as HTML, including scripts in attributes. If the string contains anything a user typed, a fetched comment or a URL parameter, `innerHTML` lets that person run code on your page (cross-site scripting, or XSS).\n\n```js\nconst comment = '<img src=x onerror=\"alert(1)\">';\nbox.textContent = comment;    // shows the characters literally. Safe.\nbox.innerHTML = comment;      // creates an <img> whose error handler runs. Dangerous.\n```\n\n> Important: Default to `textContent` and `createElement`. Use `innerHTML` only with strings you wrote yourself, never with data that came from outside your code.\n\n## Events\n\nYou register a function with `addEventListener(type, handler)`. The browser calls it with an **event object** describing what happened.\n\n```js\nconst button = document.querySelector('#save');\nbutton.addEventListener('click', (event) => {\n  console.log(event.type, event.target.id);    // click save\n});\n\ndocument.querySelector('form').addEventListener('submit', (event) => {\n  event.preventDefault();   // stop the browser from reloading the page\n});\n```\n\nUseful events: `click`, `input` (every keystroke in a field), `change` (value committed), `submit`, `keydown`, `focus` and `blur`.\n\n## Bubbling and event delegation\n\nMost events **bubble**: after firing on the clicked element, they travel up through each ancestor. That means a single listener on a parent can handle clicks for all its children, even children that do not exist yet. This is **event delegation**, and it is how you handle lists that are re-rendered.\n\n```js\nconst list = document.querySelector('#tasks');\nlist.addEventListener('click', (event) => {\n  const button = event.target.closest('button[data-action=\"delete\"]');\n  if (!button) return;                      // the click was somewhere else\n  const item = button.closest('li');\n  console.log('delete task', item.dataset.id);\n});\n```\n\nWhy `closest`? `event.target` is the innermost element clicked. If your button contains an icon `<svg>`, the target may be the icon. `closest(selector)` walks up from the target to the nearest matching ancestor (or returns `null`), which is exactly what you want.\n\nWhy delegation is better than a listener per item:\n\n- one listener instead of hundreds, so less memory and no cleanup;\n- new items work automatically, without re-attaching anything;\n- re-rendering the list cannot lose handlers.\n\n> Mistake: adding listeners to each button right after building them, then rebuilding the list on every change. The old buttons are thrown away together with their handlers, and bugs such as double handlers creep in when code re-attaches them. Attach one listener to the stable parent, once.\n\n## Keyboard comes for free with the right element\n\nA `<button>` is focusable and responds to Enter and Space with a `click` event. A `<div onclick>` does neither. Use real buttons and links and you get keyboard support without writing any key handlers.\n\n## Recap\n\n- `querySelector` and `querySelectorAll` find elements; cache them in constants.\n- Change text with `textContent`, classes with `classList`, custom data with `dataset`.\n- Never put outside data into `innerHTML`.\n- Events bubble, so delegate: one listener on a stable parent plus `closest`."
   },
   {
    "id": "webi-state-render-forms-a11y",
    "chapterId": "webi-dom-events",
    "title": "State and Render, Forms in JavaScript, and Accessible Dynamic UI",
    "order": 2,
    "summary": "Keep data in one state object, redraw from it with a render function, read forms properly, and keep dynamic pages usable with a keyboard and a screen reader.",
    "body": "## The problem with poking the DOM everywhere\n\nImagine a shopping cart with a count in the header, a list, a total and an empty message. If each button handler updates its own bits of the page, sooner or later one of them forgets something: the count says 2 while the list shows 3. The fix is a simple pattern used by every framework you will meet later: **state in, DOM out**.\n\n- Keep the truth in plain variables (the **state**).\n- Event handlers only change state, then call `render()`.\n- `render()` reads the state and makes the page match it.\n\n```js\nlet state = { items: [], filter: 'all' };\n\nfunction setState(changes) {\n  state = { ...state, ...changes };   // new object each time\n  render();\n}\n\nfunction render() {\n  list.replaceChildren();\n  for (const item of state.items) {\n    const li = document.createElement('li');\n    li.textContent = item;\n    list.append(li);\n  }\n  count.textContent = `${state.items.length} item(s)`;\n}\n\naddButton.addEventListener('click', () => {\n  setState({ items: [...state.items, input.value] });\n});\n```\n\nRebuilding a small list from scratch is fast enough for hundreds of items, and you never have to reason about what the page \"used to\" look like. Update state immutably (`[...items, x]`, `filter`, `map`) so you can compare old and new and avoid accidental sharing.\n\n> Tip: If you catch yourself reading the DOM to decide what to do (`if (li.classList.contains('done'))`), stop. Read the state instead, and let the DOM be a result.\n\n## Forms in JavaScript\n\nForms already do a lot: labels, validation, Enter to submit. Let them, and add JavaScript on top.\n\n```js\nform.addEventListener('submit', (event) => {\n  event.preventDefault();                     // we handle it ourselves\n  const data = new FormData(form);            // reads every named field\n  const name = data.get('name').trim();\n  if (!form.checkValidity()) return;          // uses required, minlength, type=\"email\"...\n  console.log(Object.fromEntries(data));      // { name: 'Ada', ... }\n});\n```\n\n- Listen to `submit` on the **form**, not `click` on the button, so pressing Enter works too.\n- `input.value` is always a string; convert with `Number(...)`.\n- A checkbox's state is `checked`, not `value`.\n- `input` fires on every edit (live search); `change` fires when the edit is committed.\n- Show validation messages next to the field and connect them with `aria-describedby`.\n\n## Accessible dynamic UI\n\nWhen JavaScript changes the page, assistive technology does not know unless you tell it. Four habits cover most cases.\n\n- **Use the right element.** Buttons for actions, links for navigation, `<label for>` for every field, lists for lists.\n- **Announce changes** with a live region. An element with `role=\"status\"` (polite) or `role=\"alert\"` (urgent) is read out when its text changes. Create it in the HTML first, then update its text.\n- **Expose state** with attributes: `aria-pressed=\"true\"` on toggle buttons, `aria-expanded` on disclosure buttons, `aria-current=\"page\"` on the active link, `hidden` to remove things for everyone.\n- **Name icon-only buttons** with `aria-label`, and make the name specific: \"Delete Buy milk\", not just \"Delete\".\n\n```html\n<p id=\"status\" role=\"status\"></p>\n<button type=\"button\" aria-pressed=\"false\" id=\"mute\">Mute</button>\n<script>\n  mute.addEventListener('click', () => {\n    const on = mute.getAttribute('aria-pressed') !== 'true';\n    mute.setAttribute('aria-pressed', String(on));\n    status.textContent = on ? 'Sound muted' : 'Sound on';\n  });\n</script>\n```\n\n## Focus management\n\nFocus is where the keyboard acts. When your code removes or hides the focused element, focus falls back to the page body and a keyboard user loses their place. Decide where it should go.\n\n- After adding an item, return focus to the input: `input.focus()`.\n- After deleting an item, move focus to a sensible neighbour, such as the next item's button or the list heading.\n- When opening a dialog, move focus inside it; when closing, return to the button that opened it.\n- To focus something not normally focusable, such as a heading, give it `tabindex=\"-1\"` first, then call `focus()`.\n\n```js\nconst heading = document.querySelector('#results-heading');\nheading.tabIndex = -1;\nheading.focus();       // screen readers announce it; keyboard users continue from here\n```\n\n> Mistake: removing `outline` from focused elements in CSS without a replacement. Keyboard users then cannot see where they are. Keep the default, or design a clear `:focus-visible` style.\n\n## Recap\n\n- State in, DOM out: handlers change state, `render()` redraws.\n- Handle forms through `submit`, `FormData` and `checkValidity`.\n- Announce updates with live regions, expose state with ARIA attributes, name controls clearly.\n- Move focus deliberately when content appears or disappears."
   },
   {
    "id": "webi-project-todo-app",
    "chapterId": "webi-dom-events",
    "title": "Mini-project: A To-do List App",
    "order": 3,
    "summary": "Build an accessible to-do list step by step: state, render, add, toggle, delete, filter, status message and focus handling.",
    "body": "## What we are building\n\nA to-do list with a form to add tasks, a checkbox and delete button on each task, three filters (All, Active, Done), a \"N items left\" message and a friendly empty state. The challenge exercise at the end of this chapter asks you to build exactly this in the lab, so read the steps with it open in mind.\n\n## Step 1: write the HTML first\n\nStart with meaningful structure and no JavaScript. Everything the script will need has an id or a data attribute.\n\n```html\n<form id=\"todo-form\">\n  <label for=\"todo-input\">New task</label>\n  <input id=\"todo-input\" autocomplete=\"off\">\n  <button type=\"submit\">Add</button>\n</form>\n<div id=\"filters\" role=\"group\" aria-label=\"Filter tasks\">\n  <button type=\"button\" data-filter=\"all\" aria-pressed=\"true\">All</button>\n  <button type=\"button\" data-filter=\"active\" aria-pressed=\"false\">Active</button>\n  <button type=\"button\" data-filter=\"done\" aria-pressed=\"false\">Done</button>\n</div>\n<p id=\"status\" role=\"status\"></p>\n<p id=\"empty\">Nothing here yet.</p>\n<ul id=\"todo-list\"></ul>\n```\n\nCheck: with only this HTML you can already tab through every control and the form submits on Enter (we will intercept that).\n\n## Step 2: the state\n\n```js\nlet todos = [];        // { id, text, done }\nlet filter = 'all';\nlet nextId = 1;\n```\n\nThree variables describe the whole app. Notice that \"which items are visible\" is not stored; it is calculated from `todos` and `filter`:\n\n```js\nfunction visibleTodos() {\n  if (filter === 'active') return todos.filter(t => !t.done);\n  if (filter === 'done') return todos.filter(t => t.done);\n  return todos;\n}\n```\n\n## Step 3: render\n\nOne function draws everything. It clears the list, builds each row with `createElement` and `textContent`, and then updates the message, the empty state and the pressed state of the filter buttons.\n\n```js\nfunction render() {\n  const shown = visibleTodos();\n  listEl.replaceChildren();\n  for (const t of shown) {\n    const li = document.createElement('li');\n    li.dataset.id = t.id;\n    li.classList.toggle('done', t.done);\n    const label = document.createElement('label');\n    const box = document.createElement('input');\n    box.type = 'checkbox';\n    box.checked = t.done;\n    const span = document.createElement('span');\n    span.textContent = t.text;\n    label.append(box, ' ', span);\n    const del = document.createElement('button');\n    del.type = 'button';\n    del.dataset.action = 'delete';\n    del.textContent = 'Delete';\n    del.setAttribute('aria-label', 'Delete ' + t.text);\n    li.append(label, ' ', del);\n    listEl.append(li);\n  }\n  const left = todos.filter(t => !t.done).length;\n  statusEl.textContent = left + (left === 1 ? ' item left' : ' items left');\n  emptyEl.hidden = shown.length > 0;\n  for (const b of filtersEl.querySelectorAll('button')) {\n    b.setAttribute('aria-pressed', String(b.dataset.filter === filter));\n  }\n}\n```\n\nExpected: with `todos = []` the page shows \"0 items left\" and the empty message. Call `render()` once at the end of the script so the first paint is correct.\n\n## Step 4: add a task\n\n```js\nform.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const text = input.value.trim();\n  if (!text) { input.focus(); return; }\n  todos.push({ id: nextId++, text, done: false });\n  input.value = '';\n  input.focus();\n  render();\n});\n```\n\nTwo details matter. `trim()` stops blank tasks made of spaces. `input.focus()` keeps a keyboard user typing without having to tab back.\n\n## Step 5: toggle and delete with delegation\n\n```js\nlistEl.addEventListener('click', (e) => {\n  const li = e.target.closest('li');\n  if (!li) return;\n  const id = Number(li.dataset.id);\n  if (e.target.closest('button[data-action=\"delete\"]')) {\n    todos = todos.filter(t => t.id !== id);\n    render();\n  } else if (e.target.matches('input[type=\"checkbox\"]')) {\n    todos = todos.map(t => (t.id === id ? { ...t, done: e.target.checked } : t));\n    render();\n  }\n});\n```\n\n`dataset.id` is always a string, so convert it before comparing with a numeric id. Comparing `'3' !== 3` would be true for every item and nothing would ever be deleted.\n\n> Mistake: after toggling, reading the new state from the DOM class instead of the checkbox. Use `e.target.checked` (the new value the user chose), and write it into the state.\n\n## Step 6: filters\n\n```js\nfiltersEl.addEventListener('click', (e) => {\n  const b = e.target.closest('button[data-filter]');\n  if (!b) return;\n  filter = b.dataset.filter;\n  render();\n});\n```\n\nNothing else is needed: `render()` already computes the visible list and the pressed state.\n\n## Step 7: test like a user\n\n- Add \"Buy milk\": the list shows one row and the status says \"1 item left\".\n- Add a blank task: nothing happens.\n- Check the box: the row is struck through and the status says \"0 items left\".\n- Click Done, then Active: each shows the right rows.\n- Add `<b>hello</b>`: it appears as the literal characters.\n- Use only the keyboard: Tab, type, Enter, Space on the checkbox.\n\n## Where to go next\n\nPersistence (localStorage) is in chapter 4. Adding an \"edit\" button would need focus management: move focus into an edit field, and back to the row afterwards. Try it as an extension.\n\n## Recap\n\n- Write semantic HTML first; the script only adds behaviour.\n- State is three variables; the visible list is derived.\n- One render function, one listener per area, and focus after each action."
   },
   {
    "id": "webi-async-basics",
    "chapterId": "webi-async-apis",
    "title": "Asynchronous JavaScript: the Event Loop, Promises and async/await",
    "order": 1,
    "summary": "Understand why JavaScript never waits, then write callbacks, promises and async/await with proper error handling.",
    "body": "## Why code cannot just wait\n\nWhen you click \"Load forecast\", the request may take two seconds. If JavaScript froze for those two seconds, the whole page would freeze: no scrolling, no typing, no clicks. So the browser does slow things (network, timers, file access) in the background, and JavaScript continues. When the slow work finishes, your code gets a turn. That is **asynchronous** programming, and it is the backbone of every app that talks to a server.\n\n## The event loop in one picture\n\nJavaScript runs one piece of code at a time on a single thread. Finished background tasks place their callbacks in queues. The **event loop** takes the next callback only when the current code has completely finished. Promise callbacks wait in a faster queue (microtasks) that is emptied before timers and events (tasks) get their turn.\n\n```js\nconsole.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');\n```\n\n```text\nA\nD\nC\nB\n```\n\n`A` and `D` run first because they are part of the current code. `C` (a promise callback) runs next. `B` comes last even with a delay of 0, because a timer callback is a task that must wait for the current code and the microtasks. A good mental rule: **synchronous code finishes first, always.**\n\n> Mistake: assuming `setTimeout(fn, 0)` runs `fn` immediately. It only means \"as soon as nothing else is running\", which is after the current code.\n\n## Callbacks\n\nThe oldest pattern: pass a function to be called later.\n\n```js\nfunction loadUser(id, done) {\n  setTimeout(() => done(null, { id, name: 'Ada' }), 100);\n}\nloadUser(1, (error, user) => {\n  if (error) return console.error(error);\n  console.log(user.name);\n});\n```\n\nIt works, but when step two depends on step one and step three on step two, the code nests deeper and deeper (\"callback hell\"), and error handling must be repeated at every level.\n\n## Promises\n\nA **promise** is an object representing a value that is not ready yet. It is in one of three states: pending, fulfilled (with a value) or rejected (with an error). You attach handlers with `then`, `catch` and `finally`, and they can be chained because each returns a new promise.\n\n```js\nconst wait = (ms, value) => new Promise(resolve => setTimeout(() => resolve(value), ms));\n\nwait(100, 21)\n  .then(n => n * 2)\n  .then(n => console.log('result', n))\n  .catch(err => console.error('failed', err))\n  .finally(() => console.log('done'));\n```\n\n```text\nresult 42\ndone\n```\n\nAn error thrown in any `then`, or a rejected promise, skips ahead to the nearest `catch`. One `catch` at the end covers the whole chain.\n\n## async and await\n\n`async`/`await` is syntax that lets you write promise code as if it were sequential. An `async` function always returns a promise. Inside, `await` pauses that function (not the page) until the promise settles, and gives you the value, or throws the rejection so `try/catch` works.\n\n```js\nasync function showUser(id) {\n  try {\n    const user = await loadUserPromise(id);\n    console.log('Hello', user.name);\n  } catch (error) {\n    console.error('Could not load', error.message);\n  } finally {\n    console.log('finished');\n  }\n}\n```\n\nBecause each `await` waits, independent requests written one after another run one after another, which is slower than needed. Start them together with `Promise.all`:\n\n```js\nconst [user, posts] = await Promise.all([getUser(1), getPosts(1)]);   // both run at once\n```\n\n`Promise.all` rejects as soon as any input rejects. `Promise.allSettled` waits for all and reports each outcome, which is better when partial results are useful (for example, three city forecasts where one city fails).\n\n> Mistake: forgetting `await`. `const user = getUser(1)` gives you a promise, and `user.name` is `undefined`. If a value prints as `Promise { <pending> }`, you forgot to await it.\n\n> Important: Errors inside an `async` function become rejections. If you call it without `await` or `catch`, the error is silently \"unhandled\". Always handle the outcome: await it in a `try`, or add `.catch`.\n\n## Testing async code\n\nTests in this course's lab are synchronous, so we split work into two parts: the **pure parts** (building a URL, shaping data, deciding a retry delay, computing the next state) that you can test instantly, and a very thin **async shell** that calls `fetch` and feeds results to the pure parts. Keeping the shell tiny is good design in any environment.\n\n## Recap\n\n- JavaScript runs one thing at a time; slow work happens elsewhere and calls back later.\n- Synchronous code first, then promise callbacks, then timers and events.\n- Promises chain; one `catch` handles errors from the whole chain.\n- `async`/`await` reads sequentially; use `try/catch` and `Promise.all` for parallel work."
   },
   {
    "id": "webi-fetch-and-states",
    "chapterId": "webi-async-apis",
    "title": "Fetching Data: JSON, Status Codes, UI States, CORS and Cancelling",
    "order": 2,
    "summary": "Use fetch correctly, check response.ok, design loading, error and empty states, understand CORS errors, and cancel or debounce requests.",
    "body": "## The shape of a request\n\nAn API is a server that answers requests with data, usually JSON. `fetch(url, options)` returns a promise for a `Response`. A response has a `status` number, an `ok` flag (true for 200 to 299), headers, and a body you must read with `response.json()` or `response.text()`, which return promises too.\n\n```js\nasync function getForecast(city) {\n  const url = `https://api.example.com/v1/forecast?city=${encodeURIComponent(city)}`;\n  const response = await fetch(url);\n  if (!response.ok) {\n    throw new Error(`Request failed with status ${response.status}`);\n  }\n  return response.json();\n}\n```\n\nThis is the single most important line to remember: `if (!response.ok)`. **`fetch` only rejects on network failure.** A 404 or a 500 is a perfectly successful HTTP exchange, so the promise resolves and you must inspect the status yourself.\n\n> Mistake: writing `const data = await (await fetch(url)).json()` and calling it done. On a 500 error page, `.json()` throws a confusing \"Unexpected token <\" error instead of telling you the server failed.\n\n## HTTP status codes worth knowing\n\n- **200** OK, **201** Created, **204** No Content (success, no body).\n- **301/302** redirects, **304** not modified (cached copy is fine).\n- **400** bad request (your input is wrong), **401** not signed in, **403** signed in but not allowed, **404** not found, **429** too many requests (slow down).\n- **500** server bug, **502/503/504** server or gateway unavailable or timed out.\n\nThe first digit tells the story: 2 success, 3 redirect, 4 **you** made a mistake, 5 **they** did. Retrying a 4xx is usually pointless (except 429 after waiting); retrying a 5xx or a network failure often helps.\n\n## Sending data\n\n```js\nconst response = await fetch('https://api.example.com/v1/tasks', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ title: 'Buy milk' }),\n});\n```\n\n`JSON.stringify` turns an object into text; `JSON.parse` (or `response.json()`) turns text back. JSON has no `undefined`, functions or dates: dates arrive as strings and must be converted.\n\n## Loading, error and empty states\n\nA request is never just \"the data\". Every screen that loads something has **five** situations: nothing requested yet (idle), waiting (loading), got data (success), got an empty list (empty), failed (error). Design all of them on purpose.\n\n```js\nlet state = { status: 'idle', data: null, error: null };\n\nfunction render() {\n  if (state.status === 'loading') return show('Loading forecast...');\n  if (state.status === 'error')   return show(`Something went wrong: ${state.error}. Try again.`);\n  if (state.status === 'empty')   return show('No cities match your search.');\n  if (state.status === 'success') return showForecast(state.data);\n}\n```\n\nUse one `status` string instead of several booleans (`isLoading`, `hasError`, ...): with booleans, impossible combinations such as \"loading and error\" can exist. Announce changes with a `role=\"status\"` region, and give the error state a retry button. Also, ignore responses that arrive after a newer request started (stale responses), or an old slow answer can overwrite a fresh one.\n\n## CORS, explained\n\nBrowsers run pages from many sites, so they protect users with the **same-origin policy**: a page at `https://myapp.dev` may not read responses from `https://api.other.com` unless that server agrees. The server agrees by sending a header such as `Access-Control-Allow-Origin: https://myapp.dev`. This is **CORS** (cross-origin resource sharing).\n\n- The request usually still reaches the server; the **browser blocks your script from reading the reply**.\n- Fixing it is the server's job (adding the headers) or yours if you own the server. It cannot be fixed from front-end code.\n- Non-simple requests (for example POST with JSON) trigger a \"preflight\" `OPTIONS` request first, asking permission.\n- During development, a dev-server proxy can forward `/api` calls so the browser sees one origin (chapter 4).\n\nA \"CORS error\" in the console means \"the server did not grant my origin access\", not \"the internet is broken\".\n\n## Cancelling and debouncing\n\nSearch-as-you-type would send a request per keystroke. **Debounce** waits until typing pauses, then runs once. **AbortController** cancels a request that is no longer needed.\n\n```js\nlet controller;\nasync function search(term) {\n  controller?.abort();                       // cancel the previous request\n  controller = new AbortController();\n  try {\n    const res = await fetch(url(term), { signal: controller.signal });\n    return await res.json();\n  } catch (error) {\n    if (error.name === 'AbortError') return null;   // expected, not a failure\n    throw error;\n  }\n}\n```\n\nA debounce function remembers a timer in a closure and resets it on each call. You will write one, with the timer functions injected so it can be tested instantly, in the exercises.\n\n## Recap\n\n- Always check `response.ok`; fetch does not reject on 404 or 500.\n- Read the status family: 4xx is your request, 5xx is the server.\n- Model loading, error, empty and success explicitly with one status value.\n- CORS is a server permission the browser enforces; you cannot bypass it in client code.\n- Abort stale requests and debounce fast input."
   },
   {
    "id": "webi-project-weather-data-layer",
    "chapterId": "webi-async-apis",
    "title": "Mini-project: The Data Layer of a Weather Dashboard",
    "order": 3,
    "summary": "Design the pure building blocks of a weather dashboard: URL builder, response-to-view-data mapping, a load state machine, and a thin async shell around them.",
    "body": "## Plan: thin shell, pure core\n\nA weather dashboard asks an API for a city's forecast and draws it. Rather than writing one large function full of `fetch`, we split it:\n\n- **Pure core** (tested instantly): `buildUrl`, `toForecast`, `reducer`, `retryDelay`, `debounce`.\n- **Async shell** (a few lines): calls `fetch`, passes results to the core, dispatches actions.\n\nThere is no network in the lab, so the fake API response below stands in for a real server. Real weather APIs have different field names, but the method is identical: **read the response shape, then write one function that maps it to what your screen needs.**\n\n```js\nconst response = {\n  location: { name: 'Oslo', country: 'NO' },\n  current: { temp_c: 3.4, condition: 'Light rain', humidity: 81, wind_kph: 14 },\n  daily: [\n    { date: '2027-01-02', max_c: 4, min_c: -1, condition: 'Cloudy', rain_mm: 0 },\n    { date: '2027-01-03', max_c: 2.6, min_c: -3.2, condition: 'Snow', rain_mm: 4.5 },\n  ],\n};\n```\n\n## Step 1: build the URL\n\n```js\nconst url = buildUrl('https://api.example.com', '/v1/forecast', { city: 'Oslo', days: 2, units: 'metric' });\nconsole.log(url);\n```\n\n```text\nhttps://api.example.com/v1/forecast?city=Oslo&days=2&units=metric\n```\n\nA city such as \"Sao Paulo\" would become `Sao%20Paulo`. Always encode values, never glue raw user text into a URL.\n\n## Step 2: map the response to view data\n\nThe screen does not want `temp_c: 3.4`. It wants the string `3°C`, a title, a summary and rows. A mapping function also protects the UI from missing fields, using `?.` and `??`.\n\n```js\nfunction toForecast(r) {\n  const cur = r?.current;\n  return {\n    title: r?.location?.name ? `${r.location.name}, ${r.location.country}` : 'Unknown location',\n    temperature: cur?.temp_c != null ? `${Math.round(cur.temp_c)}°C` : '--',\n    summary: cur?.condition ?? 'No data',\n    days: (r?.daily ?? []).map(d => ({\n      date: d.date,\n      range: `${Math.round(d.min_c)}° / ${Math.round(d.max_c)}°`,\n      rainy: (d.rain_mm ?? 0) >= 1,\n    })),\n  };\n}\nconsole.log(toForecast(response).days[1]);\n```\n\n```text\n{ date: '2027-01-03', range: '-3° / 3°', rainy: true }\n```\n\nThe Snow day: min -3.2 rounds to -3, max 2.6 rounds to 3, and 4.5 mm of precipitation is at least 1, so `rainy` is true.\n\n## Step 3: the state machine\n\n```js\nconst initialState = { status: 'idle', data: null, error: null };\n\nfunction reducer(state, action) {\n  switch (action.type) {\n    case 'fetch':   return { ...state, status: 'loading', error: null };\n    case 'success':\n      if (state.status !== 'loading') return state;   // stale response: ignore\n      return { status: action.items.length ? 'success' : 'empty', data: action.items, error: null };\n    case 'failure':\n      if (state.status !== 'loading') return state;\n      return { ...state, status: 'error', error: action.error };\n    default: return state;\n  }\n}\n```\n\nEvery state change goes through one function, so you can list and test all transitions. Ignoring `success` when not loading prevents an old response from overwriting the screen after the user pressed \"Cancel\".\n\n## Step 4: the async shell with retry\n\nThe shell is where time and the network live. We inject `fetcher` and `wait` so the shell itself can be tested or replaced.\n\n```js\nasync function loadForecast(city, dispatch, { fetcher = fetch, wait = ms => new Promise(r => setTimeout(r, ms)), retries = 2 } = {}) {\n  dispatch({ type: 'fetch' });\n  for (let attempt = 1; attempt <= retries + 1; attempt++) {\n    try {\n      const res = await fetcher(buildUrl('https://api.example.com', '/v1/forecast', { city }));\n      if (res.ok) {\n        const forecast = toForecast(await res.json());\n        return dispatch({ type: 'success', items: forecast.days });\n      }\n      if (!shouldRetry(res.status) || attempt > retries) {\n        return dispatch({ type: 'failure', error: statusMessage(res.status) });\n      }\n    } catch (networkError) {\n      if (attempt > retries) return dispatch({ type: 'failure', error: 'Network problem' });\n    }\n    await wait(retryDelay(attempt));\n  }\n}\n```\n\nWith `retries = 2` there are at most three attempts, waiting 500 ms then 1000 ms in between. 404 fails immediately (no point retrying); 503 and network failures are retried.\n\n## Step 5: wiring to the UI\n\n```js\nlet state = initialState;\nconst dispatch = action => { state = reducer(state, action); render(); };\nconst onType = debounce(term => loadForecast(term, dispatch), 400);\nsearchInput.addEventListener('input', e => onType(e.target.value.trim()));\n```\n\nTyping \"Oslo\" quickly triggers one request after a 400 ms pause, not four.\n\n## On your own computer\n\nPaste the functions into the DevTools console and call `loadForecast('Oslo', console.log, { fetcher: async () => ({ ok: true, json: async () => response }) })`. The injected fake fetcher lets you try the whole flow without any server. The Network tab of DevTools shows real requests, with their status and timing.\n\n> Mistake: putting `fetch` calls inside render functions. Render must be fast and repeatable; starting a request on every redraw creates request storms.\n\n## Recap\n\n- Split pure core from a thin async shell; inject `fetch` and timers.\n- Map API shapes to view data in one place, tolerating missing fields.\n- One reducer owns loading, error, empty and success.\n- Retry only what can succeed later, with growing delays."
   },
   {
    "id": "webi-storage-and-url-state",
    "chapterId": "webi-state-tooling",
    "title": "Persisting State: Web Storage, Storage Adapters and the URL",
    "order": 1,
    "summary": "Save app state in localStorage or sessionStorage safely, inject the storage so code is testable, and keep shareable state in the query string.",
    "body": "## Why persistence matters\n\nYou build a task list, the user refreshes the page, and everything is gone. Persistence fixes that. The browser offers several places to keep data; choosing the right one is part of good design.\n\n- **localStorage**: key/value text that survives closing the browser, scoped to your site's origin.\n- **sessionStorage**: the same API, but cleared when the tab closes. Good for a half-finished form or a wizard step.\n- **The URL**: filters, the current page or a search term that people should be able to bookmark and share.\n- **Cookies and server databases**: for login sessions and data that must follow the user across devices (covered in the next course).\n\n## The Web Storage API\n\n```js\nlocalStorage.setItem('theme', 'dark');\nconsole.log(localStorage.getItem('theme'));     // 'dark'\nconsole.log(localStorage.getItem('nothing'));   // null\nlocalStorage.removeItem('theme');\n```\n\nFacts to remember:\n\n- Keys and values are **strings only**. Store objects with `JSON.stringify` and read them with `JSON.parse`. Storing an object directly saves the useless text `[object Object]`.\n- The API is synchronous and limited in size (around 5 MB per origin), so it suits small settings and lists, not big data.\n- Any script on your page can read it. **Never store passwords, tokens you cannot afford to leak, or personal data.**\n- Users can edit or clear it in DevTools, so treat what you read as untrusted and validate its shape.\n- Access can fail: private modes, blocked storage and a full quota throw errors. Wrap calls in `try/catch`.\n\n```js\nfunction load(key, fallback) {\n  try {\n    const raw = localStorage.getItem(key);\n    return raw === null ? fallback : JSON.parse(raw);\n  } catch {\n    return fallback;\n  }\n}\n```\n\n> Mistake: `JSON.parse(localStorage.getItem('tasks'))` on first visit works (`JSON.parse(null)` is `null`) but crashes with a `SyntaxError` the day the stored text is corrupted. Always have a fallback.\n\n## The storage adapter pattern\n\nCode that calls `localStorage` directly cannot be tested without a browser, and it cannot run where the global does not exist (the preview in this course's lab has none). The cure is **dependency injection**: the function receives the storage as a parameter.\n\n```js\nfunction createSettings(storage) {\n  return {\n    get: () => load(storage, 'settings', { theme: 'light' }),\n    set: value => storage.setItem('settings', JSON.stringify(value)),\n  };\n}\n\nconst settings = createSettings(localStorage);     // in the real page\n```\n\nAny object with `getItem`, `setItem` and `removeItem` is a valid storage. For tests, and for pages where storage is unavailable, use a memory version:\n\n```js\nfunction memoryStorage() {\n  const data = new Map();\n  return {\n    getItem: key => (data.has(key) ? data.get(key) : null),\n    setItem: (key, value) => { data.set(key, String(value)); },\n    removeItem: key => { data.delete(key); },\n  };\n}\n```\n\nThe real page picks the implementation once, at the edge. The rest of the app never knows the difference, which is exactly the \"thin shell, pure core\" idea from the last chapter.\n\n> Tip: Put a version in the key (`tasks-v1`). When you change the data shape later you can read `tasks-v2` and migrate, instead of crashing on old data.\n\n## State in the URL\n\nA URL like `/tasks?status=done&q=milk` reproduces a view: reload works, the back button works, and you can send it to a colleague. `URLSearchParams` parses and builds query strings so you never do it by hand.\n\n```js\nconst params = new URLSearchParams('?status=done&q=buy+milk');\nconsole.log(params.get('status'), params.get('q'), params.get('page'));\n\nconst next = new URLSearchParams();\nnext.set('q', 'a&b');\nconsole.log(next.toString());\n```\n\n```text\ndone buy milk null\nq=a%26b\n```\n\nNote that `get` returns `null` for an absent key, and that spaces become `+` and special characters are percent-encoded automatically.\n\nTo update the address bar without reloading, use the History API:\n\n```js\nhistory.replaceState(null, '', '?status=done');   // change the URL, no new history entry\nhistory.pushState(null, '', '?status=done');      // change the URL and add a history entry\nwindow.addEventListener('popstate', () => applyFiltersFrom(location.search));\n```\n\nUse `replaceState` for small changes like typing in a filter box, `pushState` for steps the user may want to go back to. Keep the conversion in two pure functions, `parseFilters(search)` and `toSearch(filters)`, and validate anything read from the URL, since anyone can type anything there.\n\n## Deciding where state belongs\n\n- A filter or page number everyone should share: the URL.\n- A preference or saved list for this browser: localStorage.\n- A temporary draft: sessionStorage or memory.\n- Anything secret or long-lived across devices: a server.\n\n## Recap\n\n- Web Storage holds strings; use JSON, a fallback and `try/catch`.\n- Inject the storage so code is testable and works without `localStorage`.\n- `URLSearchParams` and the History API make views shareable.\n- Validate everything you read back, from storage or from the URL."
   },
   {
    "id": "webi-git-npm-vite-devtools",
    "chapterId": "webi-state-tooling",
    "title": "Tooling: Git, npm, Vite and Debugging with DevTools",
    "order": 2,
    "summary": "Track changes with Git branches and pull requests, manage dependencies with npm, run a Vite dev server and build, and debug with breakpoints.",
    "body": "## Tools that make projects survivable\n\nA single HTML file is fine for learning, but real projects need history, dependencies, a fast feedback loop and a way to find bugs. None of the tools below run inside this course's lab; this lesson shows the commands as you would type them on your own computer.\n\n## Git: history you can trust\n\nGit records snapshots (commits) of your project so you can go back, compare, and work on features in isolation. Install it, then in your project folder:\n\n```bash\ngit init                        # start tracking this folder\ngit status                      # what changed?\ngit add index.html app.js       # stage files for the next commit\ngit commit -m \"Add task list\"   # save a snapshot with a message\ngit log --oneline               # the history, one line per commit\n```\n\nGood commits are small and have messages that say what changed and why. A `.gitignore` file lists things never to commit, such as `node_modules/`, `dist/` and anything with secrets.\n\n**Branches** let you develop a feature without disturbing the working version.\n\n```bash\ngit switch -c feature/filters   # create and move to a new branch\n# edit, then add and commit as above\ngit switch main                 # go back to the main branch\ngit merge feature/filters       # bring the feature in\n```\n\nOn a team, the flow goes through a hosting site such as GitHub: push your branch (`git push -u origin feature/filters`), open a **pull request** to propose the change, get review, and merge when approved. Reviews catch bugs and spread knowledge; a small pull request is easy to review.\n\n> Mistake: committing everything with the message \"stuff\" and working directly on main. Small commits on a branch are how you undo a bad idea in seconds.\n\n## npm and package.json\n\nNode.js runs JavaScript outside the browser, and **npm** (its package manager) installs libraries and tools. Your project describes itself in `package.json`.\n\n```bash\nnpm init -y                     # create package.json\nnpm install date-fns            # add a dependency\nnpm install -D vite             # add a development-only tool\nnpm run dev                     # run a script from package.json\n```\n\n```json\n{\n  \"name\": \"weather-tasks\",\n  \"private\": true,\n  \"type\": \"module\",\n  \"scripts\": { \"dev\": \"vite\", \"build\": \"vite build\", \"preview\": \"vite preview\", \"test\": \"node tests.js\" },\n  \"devDependencies\": { \"vite\": \"^7.0.0\" }\n}\n```\n\nThe version numbers here are examples; npm writes the current ones when you install.\n\n`dependencies` ship with your app, `devDependencies` are only for building and testing. `package-lock.json` pins exact versions, so commit it. `node_modules/` is generated from these files by `npm install`, so never commit it. The `^` means \"compatible updates within the same major version\".\n\n## Vite: a dev server and a build\n\nVite serves your files with instant reload while you work, understands ES modules, and bundles a small optimised copy for production.\n\n```bash\nnpm create vite@latest my-app -- --template vanilla\ncd my-app\nnpm install\nnpm run dev        # dev server, usually http://localhost:5173\nnpm run build      # optimised files in dist/\nnpm run preview    # serve dist/ locally to check the build\n```\n\nThe entry point is `index.html`, which loads your code with `<script type=\"module\" src=\"/src/main.js\"></script>`; inside it you use normal `import` and `export`. Only the build output in `dist/` is uploaded to a host.\n\n## Debugging with DevTools\n\nPress F12 (or right-click, Inspect). The panels you will use most:\n\n- **Console**: errors with file and line, and your `console.log`, `console.table(items)` and `console.error`.\n- **Elements**: the live DOM and computed CSS; you can edit them to try ideas.\n- **Network**: every request with status, timing, headers and response body. Look here when an API call misbehaves.\n- **Sources**: open your file, click a line number to set a **breakpoint**, and reload or trigger the code. Execution stops there; inspect variables, then step over, step into or resume. Writing `debugger;` in code has the same effect while DevTools is open.\n- **Application**: view and edit localStorage, sessionStorage and cookies.\n\nA reliable method: reproduce the bug, find the first place where a value is not what you expected (read the stack trace from the top, then set a breakpoint just before it), fix one thing, and check again. Guessing and changing five things at once hides the cause.\n\n## Testing in one paragraph\n\nA **unit test** calls a function with known input and checks the output. Even without a framework, a test is just a function that throws when something is wrong. In the next lesson you will write a tiny runner. Real projects use tools such as Vitest, which works well with Vite, and run them with `npm test`.\n\n## Recap\n\n- Git: small commits, a branch per feature, pull requests for review.\n- npm: `package.json` lists dependencies and scripts; do not commit `node_modules`.\n- Vite: `npm run dev` while coding, `npm run build` for the files you deploy.\n- DevTools: Console for errors, Network for requests, Sources for breakpoints, Application for storage."
   },
   {
    "id": "webi-project-task-tracker",
    "chapterId": "webi-state-tooling",
    "title": "Mini-project: A Persisted, Filterable Task Tracker and a Tiny Test Runner",
    "order": 3,
    "summary": "Write the logic layer of a task tracker with an injected storage, then test it with an assert-based runner you write yourself.",
    "body": "## Goal\n\nThe previous chapter's to-do app forgot everything on refresh. Here we write its **logic layer**: a `createTracker(storage)` object that adds, toggles, removes, filters and persists tasks. It knows nothing about the DOM, so a page only needs to call it and render the result, and it can be tested with a fake storage. The chapter's challenge exercise asks for exactly this, so follow along.\n\n## Step 1: load and save defensively\n\n```js\nfunction createTracker(storage, key = 'tasks-v1') {\n  let state = { tasks: [], nextId: 1 };\n  try {\n    const saved = JSON.parse(storage.getItem(key));\n    if (saved && Array.isArray(saved.tasks)) state = saved;\n  } catch {\n    // corrupted or unavailable: start empty\n  }\n\n  function save() {\n    try { storage.setItem(key, JSON.stringify(state)); }\n    catch { /* quota or blocked: keep working in memory */ }\n  }\n  // ...methods follow\n}\n```\n\n`JSON.parse(null)` returns `null`, which fails the `saved &&` check and leaves the empty state. The shape check protects against data someone edited by hand. We save `nextId` too, so ids are never reused after a removal, which would confuse anything keyed by id.\n\n## Step 2: change state immutably, then save\n\n```js\nadd(title) {\n  const clean = String(title).trim();\n  if (!clean) return null;\n  const task = { id: state.nextId, title: clean, done: false };\n  state = { tasks: [...state.tasks, task], nextId: state.nextId + 1 };\n  save();\n  return task;\n},\ntoggle(id) {\n  if (!state.tasks.some(t => t.id === id)) return false;\n  state = { ...state, tasks: state.tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)) };\n  save();\n  return true;\n},\n```\n\nReturning `true/false` or the created task gives the caller something to act on (for example, \"focus the new row\"). Every change ends with `save()`, so storage never lags behind memory.\n\n## Step 3: filtering is a pure read\n\n```js\nlist({ status = 'all', query = '' } = {}) {\n  const q = query.trim().toLowerCase();\n  return state.tasks.filter(t =>\n    (status === 'all' || (status === 'done') === t.done) &&\n    t.title.toLowerCase().includes(q));\n},\n```\n\n`(status === 'done') === t.done` reads oddly but works: for `'done'` it keeps `done === true` tasks; for `'active'` it compares `false === t.done` and keeps unfinished ones. Filtering does not save, because it changes nothing. Combine it with `parseFilters(location.search)` from the URL and the view is both persistent and shareable.\n\n## Step 4: a tiny test runner\n\nYou do not need a framework to start testing. A runner is a list of named functions and a loop.\n\n```js\nfunction assertEqual(actual, expected) {\n  const a = JSON.stringify(actual), e = JSON.stringify(expected);\n  if (a !== e) throw new Error(`Expected ${e} but got ${a}`);\n}\n\nfunction createTestRunner() {\n  const tests = [];\n  return {\n    test(name, fn) { tests.push({ name, fn }); },\n    run() {\n      const results = tests.map(({ name, fn }) => {\n        try { fn(); return { name, ok: true }; }\n        catch (e) { return { name, ok: false, error: e.message }; }\n      });\n      const passed = results.filter(r => r.ok).length;\n      return { passed, failed: results.length - passed, results };\n    },\n  };\n}\n```\n\nNow use it on the tracker:\n\n```js\nconst memory = () => { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; };\nconst runner = createTestRunner();\n\nrunner.test('add trims and ignores blanks', () => {\n  const t = createTracker(memory());\n  assertEqual(t.add('  milk ').title, 'milk');\n  assertEqual(t.add('   '), null);\n});\nrunner.test('state survives a reload', () => {\n  const store = memory();\n  createTracker(store).add('milk');\n  assertEqual(createTracker(store).list().length, 1);\n});\n\nconst { passed, failed } = runner.run();\nconsole.log(`${passed} passed, ${failed} failed`);\n```\n\n```text\n2 passed, 0 failed\n```\n\nA failing test prints what it expected and what it got, which points straight at the bug. Keep each test small and independent: each creates its own tracker and its own memory storage.\n\n> Mistake: tests that share one tracker. One test's leftovers change the next test's results, and failures depend on the order. Build fresh state in every test.\n\n## On your own computer\n\nSave the tracker and the tests in `tracker.js` and `tests.js`, export from the first and import in the second, then run `node tests.js`. Add `\"test\": \"node tests.js\"` to `package.json` and run `npm test`. Later you can swap the runner for Vitest, whose `test` and `expect` look just like ours.\n\n## Wiring it into a page\n\nIn the browser you would write `const tracker = createTracker(localStorage)` and a render function that reads `tracker.list(parseFilters(location.search))`. A guard makes the page work even where storage is missing: `const storage = (() => { try { return window.localStorage; } catch { return memoryStorage(); } })();`.\n\n## Recap\n\n- Logic layer: load defensively, change immutably, save after every change.\n- Filtering is a pure read; ids come from a persisted counter.\n- A test runner is an array of functions plus try/catch; build fresh state per test."
   },
   {
    "id": "webi-plan-dashboard",
    "chapterId": "webi-major-project",
    "title": "Plan the Major Project: The Weather and Tasks Dashboard",
    "order": 1,
    "summary": "Turn a vague idea into requirements, a data model, a state shape and a file structure before writing code.",
    "body": "## Why plan first\n\nSmall apps grow tangled when code is written in the order ideas arrive. A short plan, about one page, saves hours: you decide what the app does, what data it holds, which functions exist, and how the pieces talk. In this project you will build a **Weather and Tasks dashboard**: a page with a weather card for a chosen city and a task list that remembers its contents. It uses every skill from the course, and the graded exercise at the end of this chapter is a compact version of it.\n\n## Requirements\n\nWrite requirements as observable behaviours you can check.\n\n- The user picks a city; the card shows a loading message, then either the forecast (city, rounded temperature, condition) or a readable error.\n- The user adds tasks with a form. Blank text is ignored, and what they type is shown as text, never parsed as HTML.\n- Each task can be ticked done and deleted. A status line says how many are left.\n- Three filters show all, active or done tasks, and the current filter is marked.\n- Tasks survive a page refresh through a storage adapter.\n- The page works with a keyboard alone, and changes are announced with a live region.\n\nThings we deliberately leave out: accounts, a real weather service, editing tasks. Naming what is out of scope protects you from endless growth.\n\n## The data\n\nThere is no network in the lab, so the weather comes from fake JSON embedded in the page. The shape copies a typical API:\n\n```js\nconst API = {\n  oslo: { location: { name: 'Oslo', country: 'NO' }, current: { temp_c: 3.4, condition: 'Light rain' } },\n  lima: { location: { name: 'Lima', country: 'PE' }, current: { temp_c: 24, condition: 'Sunny' } },\n};\n```\n\n`fakeFetch(city)` returns `{ status: 200, body }` for a known city and `{ status: 404 }` otherwise, exactly the information a real `fetch` would give you. Because the rest of the app only depends on that shape, swapping in the real `fetch` later changes one function.\n\nA task is a small record:\n\n```js\n{ id: 3, title: 'Write report', done: false }\n```\n\n## State\n\nList everything that can change, and keep it in as few variables as possible.\n\n- `tasks`: the array of records (persisted).\n- `filter`: `'all' | 'active' | 'done'` (could also live in the URL).\n- weather state: `status` (`'loading'`, `'success'`, `'error'`), plus `data` or `error`.\n\nThings you can **calculate** are not state: the visible tasks, the \"N items left\" text, which filter button is pressed. Calculate them inside render.\n\n## Functions and responsibilities\n\nDecide the functions before coding, and give each one job.\n\n- `loadWeather(city)`: the only place that talks to the fake API and produces weather state.\n- `renderWeather(state)`: state in, DOM out. Never fetches.\n- `loadTasks(storage)` and `save()`: the only code that touches storage.\n- `renderTasks()`: draws list, status line and filter buttons from `tasks` and `filter`.\n- Event listeners: each changes state, calls `save()` if tasks changed, then calls a render function.\n\n> Tip: If you cannot describe a function in one sentence without the word \"and\", it is probably two functions.\n\n## Decisions and trade-offs\n\n- **One HTML file now, modules later.** A single document is easy to run and share. The same code moves into modules (`weather.js`, `tasks.js`, `storage.js`, `main.js`) in a Vite project; the next lesson shows how.\n- **Event delegation** on the list and on the filter group, so re-rendering cannot lose handlers.\n- **Full re-render** of the list on every change. It is simple and fast at this size.\n- **Injected storage.** The page owns `const storage = ...` and passes it to the code. In a real browser you would pass `localStorage` (inside try/catch); the lab preview has no storage, so we use an in-memory object with the same two methods.\n- **Text, not HTML.** Every user-visible string from data goes through `textContent`.\n\n## Checkpoints\n\nYou will build in five checkpoints, and can test each in the page before continuing: static HTML, weather card, task list rendering, add/toggle/delete, filters plus persistence.\n\n> Mistake: starting with the fancy part (filters, persistence) before the basic render works. Each checkpoint must be running before you add the next layer.\n\n## Recap\n\n- Requirements are checkable behaviours; out-of-scope items are written down too.\n- State is the minimum; everything else is calculated in render.\n- One job per function; only one place touches the network and only one touches storage.\n- Decide the structure now, so moving to modules later is cutting along lines you already drew."
   },
   {
    "id": "webi-build-dashboard",
    "chapterId": "webi-major-project",
    "title": "Build the Dashboard Step by Step, Then Structure It for Vite",
    "order": 2,
    "summary": "Build in checkpoints: HTML, weather card, task rendering, events, filters and persistence, then split the same code into modules.",
    "body": "## Checkpoint 1: the HTML skeleton\n\nStart with structure and no script. A city `<select>` with a label, a `<div id=\"weather\">` for the card, a labelled form (`<label for=\"task-input\">`, input, submit button), a group of filter buttons with `data-filter` and `aria-pressed`, a status paragraph with `role=\"status\"`, and an empty `<ul id=\"tasks\">`.\n\nCheck: you can tab through every control, and the form has a visible label.\n\n## Checkpoint 2: the weather card\n\nTwo small helpers keep the rest of the code short and safe:\n\n```js\nconst $id = (id) => document.getElementById(id);\nfunction el(tag, txt, parent) {\n  const e = document.createElement(tag);\n  e.textContent = txt;\n  parent?.append(e);\n  return e;\n}\n```\n\nNow the render function, driven entirely by a state object:\n\n```js\nconst weatherEl = $id('weather');\nfunction renderWeather(s) {\n  weatherEl.dataset.status = s.status;\n  weatherEl.replaceChildren();\n  if (s.status === 'loading') return void el('p', 'Loading...', weatherEl);\n  if (s.status === 'error') return void el('p', 'Error: ' + s.error, weatherEl);\n  const b = s.data;\n  el('h3', b.location.name + ', ' + b.location.country, weatherEl);\n  el('p', Math.round(b.current.temp_c) + '°C ' + b.current.condition, weatherEl);\n}\n\nfunction loadWeather(city) {\n  renderWeather({ status: 'loading' });\n  const r = fakeFetch(city);\n  renderWeather(r.status === 200\n    ? { status: 'success', data: r.body }\n    : { status: 'error', error: 'Not found' });\n}\n$id('city').addEventListener('change', (e) => loadWeather(e.target.value));\nloadWeather('oslo');\n```\n\nExpected for Oslo: a heading `Oslo, NO` and the line `3°C Light rain` (3.4 rounds to 3). With a real network, `loadWeather` would be `async`, `await fetch`, check `response.ok`, and only then render; the loading state would be visible during the wait. The fake is instant, so the render function handles `loading` anyway, and tests can call `renderWeather({ status: 'loading' })` directly.\n\n## Checkpoint 3: task storage and rendering\n\n```js\nconst KEY = 'dash-v1';\nfunction loadTasks(s) {\n  try {\n    const d = JSON.parse(s.getItem(KEY));\n    return Array.isArray(d?.tasks) ? d.tasks : [];\n  } catch { return []; }\n}\nlet tasks = loadTasks(storage), filter = 'all';\nconst save = () => storage.setItem(KEY, JSON.stringify({ tasks }));\n```\n\n`renderTasks()` filters `tasks` with the current `filter`, creates each `<li>` (checkbox, `<span>` set with `textContent`, delete button with `aria-label=\"Delete <title>\"`), writes the `N items left` status and sets `aria-pressed` on the three filter buttons. Call it once at the end of the script so the first paint is correct.\n\n## Checkpoint 4: add, toggle, delete\n\nThe form's `submit` handler calls `preventDefault()`, trims the input, ignores blanks, appends `{ id, title, done: false }`, clears the input, saves, renders and focuses the input. Compute a unique id with `Math.max(0, ...tasks.map(t => t.id)) + 1`.\n\nA single listener on the list does both other jobs:\n\n```js\n$id('tasks').addEventListener('click', (e) => {\n  const id = Number(e.target.closest('li')?.dataset.id);\n  if (e.target.closest('[data-action=\"delete\"]')) tasks = tasks.filter((t) => t.id !== id);\n  else if (e.target.matches('input')) tasks = tasks.map((t) => (t.id === id ? { ...t, done: e.target.checked } : t));\n  else return;\n  save();\n  renderTasks();\n});\n```\n\nNote the shape: change the data immutably, `save()`, then `renderTasks()`. Every mutation follows those three steps.\n\n## Checkpoint 5: filters\n\n```js\n$id('filters').addEventListener('click', (e) => {\n  const b = e.target.closest('[data-filter]');\n  if (b) { filter = b.dataset.filter; renderTasks(); }\n});\n```\n\nNo save is needed: the filter is view state. To make it shareable, put it in the URL (chapter 4).\n\n## The same project as a Vite project\n\nOn your own computer, the same code becomes several files:\n\n```text\nweather-tasks/\n  index.html          (markup + <script type=\"module\" src=\"/src/main.js\">)\n  package.json\n  src/\n    main.js           (wires events, calls render functions)\n    weather.js        (fakeFetch / fetchWeather, renderWeather, loadWeather)\n    tasks.js          (loadTasks, save, pure task helpers)\n    storage.js        (createStorage: localStorage with memory fallback)\n    dom.js            ($id, el)\n    style.css\n  tests.js\n```\n\n```js\n// src/storage.js\nexport function createStorage() {\n  try {\n    const probe = '__probe__';\n    localStorage.setItem(probe, '1');\n    localStorage.removeItem(probe);\n    return localStorage;\n  } catch {\n    const m = new Map();\n    return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };\n  }\n}\n\n// src/main.js\nimport { createStorage } from './storage.js';\nimport { loadTasks } from './tasks.js';\nconst storage = createStorage();\nlet tasks = loadTasks(storage);\n```\n\nRun it with `npm run dev`. The import graph replaces the order-dependent single script, and each module can be unit-tested on its own by passing a fake storage.\n\n> Mistake: using `window.localStorage` in a module at load time without a guard. In private or sandboxed contexts the property access itself can throw and crash the whole app before it starts.\n\n## Recap\n\n- Build in checkpoints and run each one.\n- Every task change: update immutably, save, render.\n- One delegated listener per region; view state (filter) needs no save.\n- Moving to Vite is splitting along the function boundaries you planned."
   },
   {
    "id": "webi-review-ship-next",
    "chapterId": "webi-major-project",
    "title": "Review, Ship and What Comes Next",
    "order": 3,
    "summary": "Review the project against a checklist, deploy the built files, present the work in a portfolio, and see what you can now do and what the next course covers.",
    "body": "## Review before you call it done\n\nRead your code the way a reviewer would. Go through this list and fix what fails.\n\n- **Behaviour**: every requirement from your plan works, including blank input, deleting the last task, and switching to a city that does not exist.\n- **Safety**: no user-controlled string reaches `innerHTML`; storage reads are wrapped in `try/catch` and validated.\n- **State**: each fact lives in exactly one place; render functions do not fetch or mutate.\n- **Accessibility**: labels on fields, `aria-pressed` on toggles, a live region for the status, focus returned to the input after adding, and a visible focus outline.\n- **Readability**: small functions with clear names, no copy-pasted blocks, no leftover `console.log`.\n- **Tests**: the pure parts (`loadTasks`, URL helpers, the tracker logic, the weather mapping) each have a few tests written with your tiny runner.\n\n> Tip: Use the browser's DevTools for a last pass. The Console should be free of errors, the Network tab (with real requests) should show no failed calls, and the Application tab should show your tasks stored under `dash-v1`.\n\n## Ship it\n\nThese are commands for your own computer; the lab does not run them.\n\n```bash\ngit init\ngit add .\ngit commit -m \"Weather and Tasks dashboard\"\nnpm install\nnpm run build        # creates dist/\nnpm run preview      # check the production build locally\n```\n\nThe contents of `dist/` are plain static files, so any static host can serve them: GitHub Pages, Netlify, Vercel or Cloudflare Pages. A common route is to push the repository to GitHub and connect it to one of these hosts, telling it to run `npm run build` and publish the `dist` folder. If you deploy to a repository page such as `https://name.github.io/weather-tasks/`, tell Vite the sub-path in `vite.config.js`:\n\n```js\nimport { defineConfig } from 'vite';\nexport default defineConfig({ base: '/weather-tasks/' });\n```\n\nWithout `base`, the built page would ask for `/assets/...` at the domain root and show a blank screen.\n\n> Important: Never put secrets such as API keys into front-end code. Everything you ship to the browser can be read by anyone. Keys that must stay secret belong on a server, which is where the next course begins.\n\n## Show your work in a portfolio\n\nEmployers and collaborators look for evidence, not lists of skills. For this project:\n\n- Publish the repository with a README: one screenshot, a one-paragraph description, how to run it (`npm install`, `npm run dev`), and the decisions you made (state plus render, injected storage, event delegation).\n- Link the live deployed page at the top of the README.\n- Keep your commit history readable: small commits with messages such as \"Add task filters\".\n- Mention what you would do next (real API, URL-based filters, edit tasks), which shows that you see the limits of your own work.\n\n## What you can now do\n\n- Write modern JavaScript: destructuring, spread, array methods, optional chaining, modules.\n- Build and update the DOM safely, handle events with delegation, and keep a UI consistent with state plus render.\n- Handle forms and keep dynamic pages accessible, with live regions and focus management.\n- Fetch and shape JSON, interpret HTTP status codes, and model loading, error and empty states; build URLs, retry delays and debounce logic.\n- Persist state through a storage adapter and the URL, and test pure logic with your own small runner.\n- Explain and use the everyday toolchain: Git branches and pull requests, npm and package.json, Vite dev and build, DevTools debugging.\n\n## What comes next\n\nThe next course, **Full-Stack Web Development**, moves to the other side of the network. You will build a server that answers the requests your front end makes, store data in a database instead of the browser, validate and secure input on the server, and connect the two halves so your dashboard talks to a real API. Everything you practised here, especially status codes, JSON shapes, error states and separating pure logic from I/O, carries straight over.\n\n## Recap\n\n- Review with a checklist: behaviour, safety, state, accessibility, readability, tests.\n- Ship static files from `dist/`; set `base` for sub-path hosting; never ship secrets.\n- Present the project with a README, a live link and your design decisions.\n- Next: Full-Stack Web Development."
   }
  ],
  "exercises": [
   {
    "id": "webi-ex-reshape-products",
    "chapterId": "webi-modern-js",
    "title": "Reshape a product list",
    "instructions": "## Task\n\nPractise modern syntax and array methods by writing five small functions for a shop. None of them may change the array or objects passed in.\n\n- `inStockNames(products)`: return the names of products whose `stock` is greater than 0, sorted alphabetically (use `localeCompare`). Do not reorder the original array.\n- `withTax(products, rate = 0.2)`: return a new array of new objects. Each copies the original fields (use spread) and adds `priceWithTax`, the price times `1 + rate` rounded to 2 decimals.\n- `totalStock(products)`: the sum of all `stock` values using `reduce` (0 for an empty list).\n- `describe({ name, price, discount })`: return a string like `Lamp: $18.00`. `discount` is a percentage and may be missing or `0`; use `??` for the default. Format with `toFixed(2)`.\n- `getCity(user)`: return `user.profile.address.city` using optional chaining, or `'Unknown'` when any part is missing.",
    "language": "javascript",
    "starter": "const products = [\n  { id: 1, name: 'Notebook', price: 4, stock: 0 },\n  { id: 2, name: 'Desk lamp', price: 24.5, stock: 5 },\n  { id: 3, name: 'Headphones', price: 59, stock: 12 },\n];\n\nfunction inStockNames(products) {\n  // TODO: filter, map, then sort a copy\n  return [];\n}\n\nfunction withTax(products, rate = 0.2) {\n  // TODO: map to new objects that add priceWithTax\n  return products;\n}\n\nfunction totalStock(products) {\n  // TODO: reduce\n  return 0;\n}\n\nfunction describe({ name, price, discount }) {\n  // TODO: default the discount with ??, then build the string\n  return '';\n}\n\nfunction getCity(user) {\n  // TODO: optional chaining and a fallback\n  return '';\n}\n",
    "solution": "const products = [\n  { id: 1, name: 'Notebook', price: 4, stock: 0 },\n  { id: 2, name: 'Desk lamp', price: 24.5, stock: 5 },\n  { id: 3, name: 'Headphones', price: 59, stock: 12 },\n];\n\nfunction inStockNames(products) {\n  return products\n    .filter(p => p.stock > 0)\n    .map(p => p.name)\n    .sort((a, b) => a.localeCompare(b));\n}\n\nfunction withTax(products, rate = 0.2) {\n  return products.map(p => ({ ...p, priceWithTax: Math.round(p.price * (1 + rate) * 100) / 100 }));\n}\n\nfunction totalStock(products) {\n  return products.reduce((sum, p) => sum + p.stock, 0);\n}\n\nfunction describe({ name, price, discount }) {\n  const pct = discount ?? 0;\n  return `${name}: $${(price * (1 - pct / 100)).toFixed(2)}`;\n}\n\nfunction getCity(user) {\n  return user?.profile?.address?.city ?? 'Unknown';\n}\n",
    "hints": [
     "Chain filter, map and sort: `products.filter(...).map(...).sort(...)`. map already returns a new array, so sorting it is safe.",
     "For withTax: `({ ...p, priceWithTax: ... })`. Wrap the object in parentheses.",
     "Round to 2 decimals with `Math.round(x * 100) / 100`.",
     "`discount ?? 0` keeps a real 0 and replaces only undefined or null."
    ],
    "tests": [
     {
      "name": "inStockNames filters and sorts",
      "check": "const got = inStockNames([{name:'b',stock:1},{name:'a',stock:3},{name:'c',stock:0}]);\nassert(JSON.stringify(got) === '[\"a\",\"b\"]', 'expected [\"a\",\"b\"], got ' + JSON.stringify(got));"
     },
     {
      "name": "inStockNames does not reorder the input",
      "check": "const input = [{name:'z',stock:1},{name:'a',stock:1}];\ninStockNames(input);\nassert(input[0].name === 'z', 'The input array was reordered; sort a copy (map/filter already make one).');"
     },
     {
      "name": "withTax adds priceWithTax with the default rate",
      "check": "const got = withTax([{id:1,name:'x',price:10},{id:2,name:'y',price:24.5}]);\nassert(got.length === 2, 'withTax should return one item per product');\nassert(got[0].priceWithTax === 12 && got[1].priceWithTax === 29.4, 'expected 12 and 29.4, got ' + got.map(p => p.priceWithTax));\nassert(got[0].name === 'x' && got[1].id === 2, 'The original fields must be kept (use spread).');"
     },
     {
      "name": "withTax uses a custom rate and leaves originals untouched",
      "check": "const src = [{id:1,price:100}];\nconst got = withTax(src, 0.1);\nassert(got[0].priceWithTax === 110, 'rate 0.1 on 100 should give 110, got ' + got[0].priceWithTax);\nassert(!('priceWithTax' in src[0]), 'The original object was modified; create new objects.');\nassert(got[0] !== src[0], 'Return new objects, not the originals.');"
     },
     {
      "name": "totalStock sums with reduce",
      "check": "assert(totalStock(products) === 17, 'expected 17, got ' + totalStock(products));\nassert(totalStock([]) === 0, 'An empty list should give 0.');"
     },
     {
      "name": "describe handles missing and zero discounts",
      "check": "assert(describe({name:'Lamp',price:20,discount:10}) === 'Lamp: $18.00', 'got ' + describe({name:'Lamp',price:20,discount:10}));\nassert(describe({name:'Pen',price:3}) === 'Pen: $3.00', 'A missing discount should count as 0, got ' + describe({name:'Pen',price:3}));\nassert(describe({name:'Pen',price:3,discount:0}) === 'Pen: $3.00', 'A discount of 0 is valid.');"
     },
     {
      "name": "getCity is safe on missing data",
      "check": "assert(getCity({profile:{address:{city:'Oslo'}}}) === 'Oslo', 'Should return the city when present.');\nassert(getCity({profile:null}) === 'Unknown', 'Missing profile should give Unknown.');\nassert(getCity({}) === 'Unknown' && getCity(undefined) === 'Unknown', 'Should never throw on missing data.');"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webi-ex-toolkit-challenge",
    "chapterId": "webi-modern-js",
    "title": "Challenge: the product data toolkit",
    "instructions": "## Task\n\nBuild the toolkit from the mini-project lesson as a set of **pure functions** (none may mutate their inputs).\n\n- `filterProducts(list, { query = '', category = 'all', inStockOnly = false, maxPrice = Infinity } = {})`: keep products whose name contains `query` (case-insensitive, trimmed), whose category equals `category` (unless it is `'all'`), with `stock > 0` if `inStockOnly`, and `price <= maxPrice`.\n- `sortBy(list, key, direction = 'asc')`: return a sorted copy. Numbers compare numerically, strings with `localeCompare`. `'desc'` reverses the order. Ties keep their original order.\n- `groupBy(list, keyFn)`: return an object of arrays keyed by `keyFn(item)`.\n- `summarise(groups)`: return an array of `{ category, count, value }` where value is the sum of `price * stock`, sorted by value descending (ties alphabetical by category).\n- `restock(list, id, qty)`: return a new list where the product with that id has `stock` increased by `qty`; other products are the same objects. Unknown ids change nothing.",
    "language": "javascript",
    "starter": "const catalog = [\n  { id: 1, name: 'Desk lamp', category: 'home', price: 24.5, stock: 5 },\n  { id: 2, name: 'Notebook', category: 'office', price: 4, stock: 0 },\n  { id: 3, name: 'Headphones', category: 'audio', price: 59, stock: 12 },\n  { id: 4, name: 'Pen set', category: 'office', price: 7.25, stock: 40 },\n];\n\nfunction filterProducts(list, options = {}) {\n  // TODO\n  return list;\n}\n\nfunction sortBy(list, key, direction = 'asc') {\n  // TODO: sort a copy\n  return list;\n}\n\nfunction groupBy(list, keyFn) {\n  // TODO: reduce into an object of arrays\n  return {};\n}\n\nfunction summarise(groups) {\n  // TODO: entries -> map -> sort\n  return [];\n}\n\nfunction restock(list, id, qty) {\n  // TODO: map, changing only the matching product\n  return list;\n}\n",
    "solution": "const catalog = [\n  { id: 1, name: 'Desk lamp', category: 'home', price: 24.5, stock: 5 },\n  { id: 2, name: 'Notebook', category: 'office', price: 4, stock: 0 },\n  { id: 3, name: 'Headphones', category: 'audio', price: 59, stock: 12 },\n  { id: 4, name: 'Pen set', category: 'office', price: 7.25, stock: 40 },\n];\n\nfunction filterProducts(list, { query = '', category = 'all', inStockOnly = false, maxPrice = Infinity } = {}) {\n  const q = query.trim().toLowerCase();\n  return list.filter(p =>\n    p.name.toLowerCase().includes(q) &&\n    (category === 'all' || p.category === category) &&\n    (!inStockOnly || p.stock > 0) &&\n    p.price <= maxPrice\n  );\n}\n\nfunction sortBy(list, key, direction = 'asc') {\n  const sign = direction === 'desc' ? -1 : 1;\n  return list\n    .map((item, index) => ({ item, index }))\n    .sort((a, b) => {\n      const x = a.item[key], y = b.item[key];\n      const c = typeof x === 'string' ? x.localeCompare(y) : x - y;\n      return c * sign || a.index - b.index;\n    })\n    .map(w => w.item);\n}\n\nfunction groupBy(list, keyFn) {\n  return list.reduce((groups, item) => {\n    const k = keyFn(item);\n    (groups[k] ??= []).push(item);\n    return groups;\n  }, {});\n}\n\nfunction summarise(groups) {\n  return Object.entries(groups)\n    .map(([category, items]) => ({\n      category,\n      count: items.length,\n      value: items.reduce((s, p) => s + p.price * p.stock, 0),\n    }))\n    .sort((a, b) => b.value - a.value || a.category.localeCompare(b.category));\n}\n\nfunction restock(list, id, qty) {\n  return list.map(p => (p.id === id ? { ...p, stock: p.stock + qty } : p));\n}\n",
    "hints": [
     "Destructure the options in the parameter list with defaults, then combine all conditions with && inside one filter.",
     "For sortBy, copy with [...list] first. Multiply the comparison by -1 for desc. Modern engines sort stably, so ties keep their order unless you reverse the whole array.",
     "Note: for desc with stable ties, negate the comparator rather than calling reverse().",
     "In summarise the comparator can be `b.value - a.value || a.category.localeCompare(b.category)`."
    ],
    "tests": [
     {
      "name": "filterProducts combines conditions",
      "check": "assert(filterProducts(catalog).length === 4, 'No options should return everything.');\nassert(filterProducts(catalog,{query:'  PEN '}).map(p=>p.id).join() === '4', 'Query should be trimmed and case-insensitive.');\nassert(filterProducts(catalog,{category:'office',inStockOnly:true}).map(p=>p.id).join() === '4', 'category + inStockOnly should leave only the pen set.');\nassert(filterProducts(catalog,{maxPrice:7.25}).map(p=>p.id).join() === '2,4', 'maxPrice is inclusive.');\nassert(filterProducts(catalog,{category:'all'}).length === 4, \"'all' means no category filter.\");"
     },
     {
      "name": "filterProducts does not modify the list",
      "check": "const copy = JSON.stringify(catalog);\nconst out = filterProducts(catalog,{query:'o'});\nassert(JSON.stringify(catalog) === copy, 'The input list was changed.');\nassert(out !== catalog, 'Return a new array.');"
     },
     {
      "name": "sortBy sorts numbers and strings",
      "check": "assert(sortBy(catalog,'price').map(p=>p.id).join() === '2,4,1,3', 'price ascending should be 2,4,1,3');\nassert(sortBy(catalog,'price','desc').map(p=>p.id).join() === '3,1,4,2', 'price descending should be 3,1,4,2');\nassert(sortBy(catalog,'name').map(p=>p.name).join() === 'Desk lamp,Headphones,Notebook,Pen set', 'names should be alphabetical');"
     },
     {
      "name": "sortBy returns a copy and keeps ties stable",
      "check": "const before = catalog.map(p=>p.id).join();\nconst byCat = sortBy(catalog,'category');\nassert(catalog.map(p=>p.id).join() === before, 'sortBy must not reorder the original list.');\nassert(byCat.map(p=>p.id).join() === '3,1,2,4', 'category ascending with stable ties should give 3,1,2,4, got ' + byCat.map(p=>p.id));\nassert(sortBy(catalog,'category','desc').map(p=>p.id).join() === '2,4,1,3', 'desc should give 2,4,1,3 (ties still in original order).');"
     },
     {
      "name": "groupBy builds arrays per key",
      "check": "const g = groupBy(catalog, p => p.category);\nassert(Object.keys(g).sort().join() === 'audio,home,office', 'keys should be the categories, got ' + Object.keys(g));\nassert(g.office.length === 2 && g.audio[0].id === 3, 'items are placed under their key');\nconst byBand = groupBy([1,2,3,4,5], n => n % 2 ? 'odd' : 'even');\nassert(byBand.odd.join() === '1,3,5', 'the key function can compute anything');"
     },
     {
      "name": "summarise counts, totals and orders rows",
      "check": "const rows = summarise(groupBy(catalog, p => p.category));\nassert(JSON.stringify(rows) === JSON.stringify([{category:'audio',count:1,value:708},{category:'office',count:2,value:290},{category:'home',count:1,value:122.5}]), 'unexpected rows: ' + JSON.stringify(rows));\nconst tie = summarise({b:[{price:1,stock:1}],a:[{price:1,stock:1}]});\nassert(tie[0].category === 'a', 'Ties are sorted alphabetically by category.');"
     },
     {
      "name": "restock updates one product immutably",
      "check": "const out = restock(catalog, 2, 10);\nassert(out.find(p=>p.id===2).stock === 10, 'Product 2 should now have stock 10.');\nassert(catalog.find(p=>p.id===2).stock === 0, 'The original product was mutated.');\nassert(out[0] === catalog[0], 'Unchanged products should be the same objects.');\nassert(restock(catalog, 99, 5).map(p=>p.stock).join() === '5,0,12,40', 'An unknown id changes nothing.');"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webi-ex-team-list",
    "chapterId": "webi-dom-events",
    "title": "Render a list safely and remove items with event delegation",
    "instructions": "## Task\n\nThe page holds an array called `people`. Finish the script so the list is rendered from the data and items can be removed.\n\n- `render()` must rebuild `#list`: one `<li>` per person containing a `<span>` with the person's name and a `<button type=\"button\">Remove</button>`.\n- Set the name with `textContent` (never `innerHTML`): one person is named `Grace <b>Hopper</b>` and that text must appear literally on the page.\n- Each button needs `data-id` (the person's id), `data-action=\"remove\"` and an `aria-label` such as `Remove Ada Lovelace`, so screen-reader users know which person it removes.\n- `render()` also sets `#count` to `3 people`, `1 person`, `0 people` and so on.\n- Attach **one** click listener on `#list` (event delegation). It finds the clicked remove button with `closest`, removes that person from `people`, and calls `render()` again.",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Team list</title>\n</head>\n<body>\n  <h1>Team</h1>\n  <p id=\"count\"></p>\n  <ul id=\"list\"></ul>\n  <script>\n    let people = [\n      { id: 1, name: 'Ada Lovelace' },\n      { id: 2, name: 'Grace <b>Hopper</b>' },\n      { id: 3, name: 'Alan Turing' },\n    ];\n    const list = document.getElementById('list');\n    const count = document.getElementById('count');\n\n    function render() {\n      // TODO: clear the list, then for each person create li > span + button\n      // TODO: set the count text (\"3 people\", \"1 person\")\n    }\n\n    // TODO: one delegated click listener on list that removes a person\n\n    render();\n  </script>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Team list</title>\n</head>\n<body>\n  <h1>Team</h1>\n  <p id=\"count\"></p>\n  <ul id=\"list\"></ul>\n  <script>\n    let people = [\n      { id: 1, name: 'Ada Lovelace' },\n      { id: 2, name: 'Grace <b>Hopper</b>' },\n      { id: 3, name: 'Alan Turing' },\n    ];\n    const list = document.getElementById('list');\n    const count = document.getElementById('count');\n\n    function render() {\n      list.replaceChildren();\n      for (const p of people) {\n        const li = document.createElement('li');\n        const span = document.createElement('span');\n        span.textContent = p.name;\n        const btn = document.createElement('button');\n        btn.type = 'button';\n        btn.textContent = 'Remove';\n        btn.dataset.id = p.id;\n        btn.dataset.action = 'remove';\n        btn.setAttribute('aria-label', 'Remove ' + p.name);\n        li.append(span, ' ', btn);\n        list.append(li);\n      }\n      count.textContent = people.length === 1 ? '1 person' : people.length + ' people';\n    }\n\n    list.addEventListener('click', (e) => {\n      const btn = e.target.closest('button[data-action=\"remove\"]');\n      if (!btn) return;\n      people = people.filter((p) => p.id !== Number(btn.dataset.id));\n      render();\n    });\n\n    render();\n  </script>\n</body>\n</html>\n",
    "hints": [
     "Start render with `list.replaceChildren()` so repeated calls do not duplicate items.",
     "Create elements with `document.createElement`, set `span.textContent = p.name`, then `li.append(span, button)`.",
     "Data attributes: `btn.dataset.id = p.id` creates `data-id`. Read it back with `btn.dataset.id` (a string).",
     "In the listener: `const btn = e.target.closest(\"button[data-action=remove]\"); if (!btn) return;`",
     "Use `people = people.filter(p => p.id !== Number(btn.dataset.id))` then render()."
    ],
    "tests": [
     {
      "name": "One list item per person",
      "check": "const n = $$('#list li').length;\nassert(n === 3, 'Expected 3 <li> items inside #list, found ' + n);\nassert($$('#list li span').length === 3, 'Each <li> needs a <span> holding the name.');"
     },
     {
      "name": "Names are inserted as text, not HTML",
      "check": "assert($$('#list b').length === 0, 'A <b> element was created: the name was inserted as HTML. Use textContent.');\nassert(text('#list').includes('Grace <b>Hopper</b>'), 'The text \"Grace <b>Hopper</b>\" should appear literally on the page.');"
     },
     {
      "name": "Remove buttons carry data and an accessible name",
      "check": "const lis = $$('#list li');\nassert(lis.length > 0, 'No list items yet.');\nlis.forEach(li => {\n  const b = li.querySelector('button');\n  assert(b, 'Each <li> needs a <button>.');\n  assert(b.getAttribute('type') === 'button', 'Give the button type=\"button\".');\n  assert(b.dataset.action === 'remove' && /^\\d+$/.test(b.dataset.id || ''), 'Buttons need data-action=\"remove\" and a numeric data-id.');\n  assert((b.getAttribute('aria-label') || '').indexOf('Remove ') === 0, 'Add aria-label=\"Remove <name>\" to each button.');\n});"
     },
     {
      "name": "The count text matches the list",
      "check": "const n = $$('#list li').length;\nassert(text('#count') === (n === 1 ? '1 person' : n + ' people'), 'Expected the count \"' + n + (n === 1 ? ' person' : ' people') + '\", got \"' + text('#count') + '\"');"
     },
     {
      "name": "Clicking Remove deletes that person",
      "check": "const before = $$('#list li').length;\nconst firstName = text('#list li span');\nclick('#list li button');\nassert($$('#list li').length === before - 1, 'Clicking Remove should remove one item (had ' + before + ', now ' + $$('#list li').length + ').');\nassert(!text('#list').includes(firstName), firstName + ' should be gone from the list.');"
     },
     {
      "name": "Delegation still works after a re-render",
      "check": "const before = $$('#list li').length;\nassert(before >= 1, 'Expected at least one person left.');\nclick('#list li button');\nassert($$('#list li').length === before - 1, 'After render() rebuilt the buttons, clicking a new button should still work. Use one delegated listener on #list instead of listeners on each button.');"
     },
     {
      "name": "The singular form is used for one person",
      "check": "while ($$('#list li').length > 1) click('#list li button');\nassert($$('#list li').length === 1, 'Expected exactly one person left.');\nassert(text('#count') === '1 person', 'With one person the count should read \"1 person\", got \"' + text('#count') + '\"');\nclick('#list li button');\nassert(text('#count') === '0 people' && $$('#list li').length === 0, 'With nobody left the count should read \"0 people\".');"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webi-ex-todo-app",
    "chapterId": "webi-dom-events",
    "title": "Challenge: a to-do list app",
    "instructions": "## Task\n\nBuild a small accessible to-do app. The HTML structure and a little CSS are given; you write the state and the render logic in the script.\n\n- **State**: `todos` (objects with `id`, `text`, `done`), `filter` (`'all'`, `'active'`, `'done'`) and `nextId`.\n- **Add**: on the form's `submit` event call `preventDefault()`, trim the text, ignore blank text (keep focus in the input), otherwise add a todo, clear the input and **move focus back to the input**.\n- **render()** rebuilds `#todo-list` from the visible todos. Each `<li>` has `data-id`, a checkbox (checked when done), the task text in a `<span>` set with `textContent`, and a delete `<button>` with `data-action=\"delete\"` and an `aria-label` like `Delete Buy milk`. Done items get the class `done` on the `<li>`.\n- **Toggle and delete** use one delegated listener on `#todo-list`.\n- **Filters**: a delegated listener on `#filters` sets `filter`. The active filter button has `aria-pressed=\"true\"`, the others `\"false\"`.\n- **Status**: `#status` says `N items left` (`1 item left` for one) counting **all** unfinished todos, whatever the filter. Give it `role=\"status\"` in the HTML so screen readers announce changes.\n- **Empty state**: `#empty` is hidden (`hidden` property) when the visible list has items and shown when it is empty.",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>To-do</title>\n  <style>\n    .done span { text-decoration: line-through; color: #666; }\n    [aria-pressed=\"true\"] { font-weight: bold; }\n  </style>\n</head>\n<body>\n  <h1>To-do</h1>\n  <form id=\"todo-form\">\n    <label for=\"todo-input\">New task</label>\n    <input id=\"todo-input\" autocomplete=\"off\">\n    <button type=\"submit\">Add</button>\n  </form>\n  <div id=\"filters\" role=\"group\" aria-label=\"Filter tasks\">\n    <button type=\"button\" data-filter=\"all\" aria-pressed=\"true\">All</button>\n    <button type=\"button\" data-filter=\"active\" aria-pressed=\"false\">Active</button>\n    <button type=\"button\" data-filter=\"done\" aria-pressed=\"false\">Done</button>\n  </div>\n  <p id=\"status\"></p>\n  <p id=\"empty\">Nothing here yet.</p>\n  <ul id=\"todo-list\"></ul>\n  <script>\n    let todos = [];\n    let filter = 'all';\n    let nextId = 1;\n    const form = document.getElementById('todo-form');\n    const input = document.getElementById('todo-input');\n    const listEl = document.getElementById('todo-list');\n\n    function visibleTodos() {\n      // TODO: apply the filter\n      return todos;\n    }\n\n    function render() {\n      // TODO: rebuild the list (li with checkbox + label text + delete button),\n      // toggle class \"done\", set #status (\"2 items left\"), show/hide #empty,\n      // and update aria-pressed on the filter buttons.\n    }\n\n    // TODO: finish this submit handler (trim, ignore blanks, add, clear, focus)\n    form.addEventListener('submit', (e) => {\n      e.preventDefault();\n    });\n    // TODO: delegated change/click listener on listEl for toggle and delete\n    // TODO: delegated click listener on #filters\n\n    render();\n  </script>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>To-do</title>\n  <style>\n    .done span { text-decoration: line-through; color: #666; }\n    [aria-pressed=\"true\"] { font-weight: bold; }\n  </style>\n</head>\n<body>\n  <h1>To-do</h1>\n  <form id=\"todo-form\">\n    <label for=\"todo-input\">New task</label>\n    <input id=\"todo-input\" autocomplete=\"off\">\n    <button type=\"submit\">Add</button>\n  </form>\n  <div id=\"filters\" role=\"group\" aria-label=\"Filter tasks\">\n    <button type=\"button\" data-filter=\"all\" aria-pressed=\"true\">All</button>\n    <button type=\"button\" data-filter=\"active\" aria-pressed=\"false\">Active</button>\n    <button type=\"button\" data-filter=\"done\" aria-pressed=\"false\">Done</button>\n  </div>\n  <p id=\"status\" role=\"status\"></p>\n  <p id=\"empty\">Nothing here yet.</p>\n  <ul id=\"todo-list\"></ul>\n  <script>\n    let todos = [];\n    let filter = 'all';\n    let nextId = 1;\n    const form = document.getElementById('todo-form');\n    const input = document.getElementById('todo-input');\n    const listEl = document.getElementById('todo-list');\n    const statusEl = document.getElementById('status');\n    const emptyEl = document.getElementById('empty');\n    const filtersEl = document.getElementById('filters');\n\n    function visibleTodos() {\n      if (filter === 'active') return todos.filter((t) => !t.done);\n      if (filter === 'done') return todos.filter((t) => t.done);\n      return todos;\n    }\n\n    function render() {\n      const shown = visibleTodos();\n      listEl.replaceChildren();\n      for (const t of shown) {\n        const li = document.createElement('li');\n        li.dataset.id = t.id;\n        li.classList.toggle('done', t.done);\n        const label = document.createElement('label');\n        const box = document.createElement('input');\n        box.type = 'checkbox';\n        box.checked = t.done;\n        const span = document.createElement('span');\n        span.textContent = t.text;\n        label.append(box, ' ', span);\n        const del = document.createElement('button');\n        del.type = 'button';\n        del.dataset.action = 'delete';\n        del.textContent = 'Delete';\n        del.setAttribute('aria-label', 'Delete ' + t.text);\n        li.append(label, ' ', del);\n        listEl.append(li);\n      }\n      const left = todos.filter((t) => !t.done).length;\n      statusEl.textContent = left + (left === 1 ? ' item left' : ' items left');\n      emptyEl.hidden = shown.length > 0;\n      for (const b of filtersEl.querySelectorAll('button')) {\n        b.setAttribute('aria-pressed', String(b.dataset.filter === filter));\n      }\n    }\n\n    form.addEventListener('submit', (e) => {\n      e.preventDefault();\n      const text = input.value.trim();\n      if (!text) { input.focus(); return; }\n      todos.push({ id: nextId++, text, done: false });\n      input.value = '';\n      input.focus();\n      render();\n    });\n\n    listEl.addEventListener('click', (e) => {\n      const li = e.target.closest('li');\n      if (!li) return;\n      const id = Number(li.dataset.id);\n      if (e.target.closest('button[data-action=\"delete\"]')) {\n        todos = todos.filter((t) => t.id !== id);\n        render();\n      } else if (e.target.matches('input[type=\"checkbox\"]')) {\n        todos = todos.map((t) => (t.id === id ? { ...t, done: e.target.checked } : t));\n        render();\n      }\n    });\n\n    filtersEl.addEventListener('click', (e) => {\n      const b = e.target.closest('button[data-filter]');\n      if (!b) return;\n      filter = b.dataset.filter;\n      render();\n    });\n\n    render();\n  </script>\n</body>\n</html>\n",
    "hints": [
     "Keep the truth in `todos`; render() only reads state and writes the DOM.",
     "Submit: `e.preventDefault(); const text = input.value.trim(); if (!text) return;` then push, clear, `input.focus()`, render().",
     "A delegated click on the list: check `e.target.closest(\"button[data-action=delete]\")` first, then `e.target.matches(\"input[type=checkbox]\")`.",
     "Toggle without mutating: `todos = todos.map(t => t.id === id ? { ...t, done: e.target.checked } : t)`.",
     "`el.hidden = shown.length > 0` controls the empty message; `String(b.dataset.filter === filter)` gives \"true\"/\"false\" for aria-pressed."
    ],
    "tests": [
     {
      "name": "Starts empty with an empty-state message",
      "check": "assert($$('#todo-list li').length === 0, 'The list should start empty.');\nassert(!$('#empty').hidden, 'The #empty message should be visible when there are no tasks.');\nassert(text('#status') === '0 items left', 'Status should start as \"0 items left\", got \"' + text('#status') + '\"');\nassert($('#status').getAttribute('role') === 'status', 'Give #status role=\"status\" so changes are announced.');"
     },
     {
      "name": "Adding a task renders it and resets the form",
      "check": "const add = t => { type('#todo-input', t); click('#todo-form button[type=\"submit\"]'); };\nadd('Buy milk');\nassert($$('#todo-list li').length === 1, 'Submitting should add one <li>, found ' + $$('#todo-list li').length);\nassert(text('#todo-list li span') === 'Buy milk', 'The task text should appear in a <span>.');\nassert($('#todo-input').value === '', 'Clear the input after adding.');\nassert($('#empty').hidden, 'Hide #empty once there is a task.');\nassert(text('#status') === '1 item left', 'Expected \"1 item left\", got \"' + text('#status') + '\"');"
     },
     {
      "name": "Focus returns to the input after adding",
      "check": "const add = t => { type('#todo-input', t); click('#todo-form button[type=\"submit\"]'); };\nadd('Walk dog');\nassert(document.activeElement === $('#todo-input'), 'After adding, call input.focus() so the user can keep typing.');"
     },
     {
      "name": "Blank tasks are ignored",
      "check": "const add = t => { type('#todo-input', t); click('#todo-form button[type=\"submit\"]'); };\nconst n = $$('#todo-list li').length;\nadd('    ');\nadd('');\nassert($$('#todo-list li').length === n, 'Blank or whitespace-only text must not add a task.');"
     },
     {
      "name": "Task text is never parsed as HTML",
      "check": "const add = t => { type('#todo-input', t); click('#todo-form button[type=\"submit\"]'); };\nadd('<img src=x onerror=alert(1)> ok');\nassert($$('#todo-list img').length === 0, 'An <img> element was created from user text. Use textContent.');\nassert(text('#todo-list').includes('<img src=x'), 'The typed characters should be visible as text.');"
     },
     {
      "name": "Delete buttons are labelled",
      "check": "const lis = $$('#todo-list li');\nassert(lis.length >= 1, 'Add tasks first.');\nconst li = lis[0];\nconst b = li.querySelector('button[data-action=\"delete\"]');\nassert(b, 'Each <li> needs a button with data-action=\"delete\".');\nassert(b.getAttribute('aria-label') === 'Delete ' + text(li.querySelector('span')), 'aria-label should be \"Delete \" followed by the task text.');\nassert(li.dataset.id, 'Each <li> needs a data-id.');"
     },
     {
      "name": "Checking a task marks it done and updates the status",
      "check": "const lis0 = $$('#todo-list li');\nconst left0 = $$('#todo-list li:not(.done)').length;\nconst box = lis0[0].querySelector('input[type=\"checkbox\"]');\nassert(box, 'Each <li> needs a checkbox.');\nclick(box);\nconst first = $$('#todo-list li')[0];\nassert(first.classList.contains('done'), 'The toggled <li> should get the class \"done\".');\nassert(first.querySelector('input[type=\"checkbox\"]').checked, 'The checkbox should stay checked after re-rendering.');\nconst left = $$('#todo-list li:not(.done)').length;\nassert(left === left0 - 1, 'One fewer unfinished task expected.');\nassert(text('#status') === left + (left === 1 ? ' item left' : ' items left'), 'Status should count unfinished tasks, got \"' + text('#status') + '\"');"
     },
     {
      "name": "Filters show the right tasks and set aria-pressed",
      "check": "click('#filters [data-filter=\"done\"]');\nconst done = $$('#todo-list li');\nassert(done.length >= 1 && done.every(li => li.classList.contains('done')), 'The Done filter should show only finished tasks.');\nassert($('[data-filter=\"done\"]').getAttribute('aria-pressed') === 'true' && $('[data-filter=\"all\"]').getAttribute('aria-pressed') === 'false', 'Update aria-pressed: \"true\" on the active filter, \"false\" on the others.');\nclick('#filters [data-filter=\"active\"]');\nconst act = $$('#todo-list li');\nassert(act.length >= 1 && act.every(li => !li.classList.contains('done')), 'The Active filter should show only unfinished tasks.');\nconst all = text('#status');\nclick('#filters [data-filter=\"all\"]');\nassert(text('#status') === all, 'The status counts every unfinished task, whatever filter is selected.');"
     },
     {
      "name": "An empty filter result shows the empty message",
      "check": "click('#filters [data-filter=\"all\"]');\nwhile ($$('#todo-list li').length) { click('#todo-list li button[data-action=\"delete\"]'); }\nassert(text('#status') === '0 items left', 'With no tasks the status should be \"0 items left\", got \"' + text('#status') + '\"');\nassert(!$('#empty').hidden, 'Show #empty when the visible list is empty.');\ntype('#todo-input', 'Only one');\nclick('#todo-form button[type=\"submit\"]');\nclick('#filters [data-filter=\"done\"]');\nassert($$('#todo-list li').length === 0 && !$('#empty').hidden, 'With the Done filter and no finished tasks, the list is empty and #empty is visible.');"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webi-ex-api-helpers",
    "chapterId": "webi-async-apis",
    "title": "API helpers: URLs, status messages, safe JSON and retry rules",
    "instructions": "## Task\n\nWrite five small pure functions that an API layer needs. They are synchronous, so they are easy to test (the lab has no network).\n\n- `buildUrl(base, path, params = {})`: join `base` and `path` with exactly one `/` (strip trailing slashes from the base and leading slashes from the path). Then append a query string built from `params` in the object's key order: `key=value` pairs joined with `&`, both sides passed through `encodeURIComponent`. Skip parameters whose value is `undefined`, `null` or `''` (but keep `0` and `false`). An array value is joined with `,` first. With no parameters left, return the URL without a `?`.\n- `statusMessage(status)`: return `'OK'` for 200 to 299, `'Bad request'` for 400, `'Sign in required'` for 401, `'Access denied'` for 403, `'Not found'` for 404, `'Too many requests, try again later'` for 429, `'Server error, try again later'` for 500 to 599, and `'Unexpected response (' + status + ')'` for anything else.\n- `parseJsonSafe(text)`: return `{ ok: true, data }` when `JSON.parse` works, otherwise `{ ok: false, error: 'Invalid JSON' }`. It must never throw.\n- `shouldRetry(status)`: `true` for 0 (network failure), 429 and any 500 to 599; `false` for everything else.\n- `retryDelay(attempt, { base = 500, factor = 2, max = 8000 } = {})`: the wait in milliseconds before retry number `attempt` (1 for the first retry): `base * factor ** (attempt - 1)`, never more than `max`. Return 0 if `attempt` is less than 1.",
    "language": "javascript",
    "starter": "function buildUrl(base, path, params = {}) {\n  // TODO: join with one slash, then add ?key=value&... with encodeURIComponent\n  return base + path;\n}\n\nfunction statusMessage(status) {\n  // TODO: map status codes to messages\n  return '';\n}\n\nfunction parseJsonSafe(text) {\n  // TODO: try JSON.parse, return { ok, data } or { ok: false, error }\n  return null;\n}\n\nfunction shouldRetry(status) {\n  // TODO\n  return false;\n}\n\nfunction retryDelay(attempt, { base = 500, factor = 2, max = 8000 } = {}) {\n  // TODO: exponential backoff with a cap\n  return 0;\n}\n",
    "solution": "function buildUrl(base, path, params = {}) {\n  const root = base.replace(/\\/+$/, '');\n  const tail = path.replace(/^\\/+/, '');\n  const url = tail ? root + '/' + tail : root;\n  const parts = Object.entries(params)\n    .filter(([, v]) => v !== undefined && v !== null && v !== '')\n    .map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(Array.isArray(v) ? v.join(',') : v));\n  return parts.length ? url + '?' + parts.join('&') : url;\n}\n\nfunction statusMessage(status) {\n  if (status >= 200 && status <= 299) return 'OK';\n  if (status >= 500 && status <= 599) return 'Server error, try again later';\n  const known = {\n    400: 'Bad request',\n    401: 'Sign in required',\n    403: 'Access denied',\n    404: 'Not found',\n    429: 'Too many requests, try again later',\n  };\n  return known[status] ?? 'Unexpected response (' + status + ')';\n}\n\nfunction parseJsonSafe(text) {\n  try {\n    return { ok: true, data: JSON.parse(text) };\n  } catch {\n    return { ok: false, error: 'Invalid JSON' };\n  }\n}\n\nfunction shouldRetry(status) {\n  return status === 0 || status === 429 || (status >= 500 && status <= 599);\n}\n\nfunction retryDelay(attempt, { base = 500, factor = 2, max = 8000 } = {}) {\n  if (attempt < 1) return 0;\n  return Math.min(base * factor ** (attempt - 1), max);\n}\n",
    "hints": [
     "Strip slashes with `base.replace(/\\/+$/, \"\")` and `path.replace(/^\\/+/, \"\")`.",
     "Build the query with `Object.entries(params).filter(...).map(([k, v]) => ...)` then `join(\"&\")`.",
     "Wrap the body of parseJsonSafe in try/catch; return inside both branches.",
     "Backoff: `Math.min(base * factor ** (attempt - 1), max)`."
    ],
    "tests": [
     {
      "name": "buildUrl joins base and path with one slash",
      "check": "assert(buildUrl('https://api.example.com/', '/v1/items') === 'https://api.example.com/v1/items', 'got ' + buildUrl('https://api.example.com/', '/v1/items'));\nassert(buildUrl('https://api.example.com', 'v1/items') === 'https://api.example.com/v1/items', 'A missing slash should be added.');\nassert(buildUrl('https://a.io//', '//x') === 'https://a.io/x', 'Extra slashes should collapse to one.');"
     },
     {
      "name": "buildUrl encodes query parameters in order",
      "check": "const u = buildUrl('https://api.example.com', '/search', { q: 'rain & snow', limit: 5 });\nassert(u === 'https://api.example.com/search?q=rain%20%26%20snow&limit=5', 'got ' + u);"
     },
     {
      "name": "buildUrl skips empty values but keeps 0 and false",
      "check": "const u = buildUrl('https://x.io', 'a', { q: '', page: undefined, city: null, n: 0, flag: false });\nassert(u === 'https://x.io/a?n=0&flag=false', 'got ' + u);\nassert(buildUrl('https://x.io', 'a', { q: '' }) === 'https://x.io/a', 'With no usable parameters there must be no \"?\".');"
     },
     {
      "name": "buildUrl joins array values with commas",
      "check": "const u = buildUrl('https://x.io', 'a', { fields: ['temp', 'wind'] });\nassert(u === 'https://x.io/a?fields=temp%2Cwind', 'got ' + u);"
     },
     {
      "name": "statusMessage covers the listed codes",
      "check": "const cases = { 200: 'OK', 204: 'OK', 299: 'OK', 400: 'Bad request', 401: 'Sign in required', 403: 'Access denied', 404: 'Not found', 429: 'Too many requests, try again later', 500: 'Server error, try again later', 503: 'Server error, try again later' };\nfor (const [code, msg] of Object.entries(cases)) assert(statusMessage(Number(code)) === msg, 'Status ' + code + ' should give \"' + msg + '\", got \"' + statusMessage(Number(code)) + '\"');\nassert(statusMessage(418) === 'Unexpected response (418)', 'got ' + statusMessage(418));\nassert(statusMessage(302) === 'Unexpected response (302)', 'got ' + statusMessage(302));"
     },
     {
      "name": "parseJsonSafe returns a result object and never throws",
      "check": "const good = parseJsonSafe('{\"a\":[1,2]}');\nassert(good && good.ok === true && good.data.a[1] === 2, 'Valid JSON should give { ok: true, data }.');\nlet bad;\ntry { bad = parseJsonSafe('{oops'); } catch (e) { assert(false, 'parseJsonSafe threw: ' + e.message); }\nassert(bad.ok === false && bad.error === 'Invalid JSON', 'Invalid JSON should give { ok: false, error: \"Invalid JSON\" }.');\nassert(parseJsonSafe('').ok === false, 'An empty string is not valid JSON.');"
     },
     {
      "name": "shouldRetry only retries transient failures",
      "check": "[0, 429, 500, 502, 599].forEach(s => assert(shouldRetry(s) === true, 'Status ' + s + ' should be retried.'));\n[200, 301, 400, 401, 404].forEach(s => assert(shouldRetry(s) === false, 'Status ' + s + ' should not be retried.'));"
     },
     {
      "name": "retryDelay grows exponentially and is capped",
      "check": "assert([1,2,3,4].map(a => retryDelay(a)).join() === '500,1000,2000,4000', 'defaults should give 500,1000,2000,4000, got ' + [1,2,3,4].map(a => retryDelay(a)));\nassert(retryDelay(10) === 8000, 'The delay must be capped at max (8000).');\nassert(retryDelay(3, { base: 100, factor: 3, max: 10000 }) === 900, 'base 100, factor 3, attempt 3 should be 900.');\nassert(retryDelay(0) === 0, 'attempt 0 gives 0.');"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webi-ex-weather-data-layer",
    "chapterId": "webi-async-apis",
    "title": "Challenge: the weather dashboard data layer",
    "instructions": "## Task\n\nBuild the pure core of a weather dashboard's data layer: a load state machine, a debounce with an injected scheduler, and a function that turns the API response into view data.\n\n**1. `initialState` and `reducer(state, action)`.** `initialState` is `{ status: 'idle', data: null, error: null }`. Actions:\n\n- `{ type: 'fetch' }`: `status: 'loading'`, `error: null`, keep the previous `data`.\n- `{ type: 'success', items }` (only when currently `'loading'`): `data: items` and `status: 'success'`, or `'empty'` when `items` is an empty array. `error: null`.\n- `{ type: 'failure', error }` (only when currently `'loading'`): `status: 'error'`, `error` set, keep previous `data`.\n- `{ type: 'reset' }`: back to `initialState`.\n- Any other action, or `success`/`failure` arriving when not loading (a stale response), returns the **same state object** unchanged.\n\nNever mutate the old state.\n\n**2. `debounce(fn, wait, scheduler)`.** `scheduler` is `{ set(callback, ms) -> id, clear(id) }`, defaulting to one built on `setTimeout` and `clearTimeout`. The returned function cancels any pending call (`scheduler.clear`) and schedules a new one with `scheduler.set(..., wait)` that calls `fn` with the **latest** arguments. It also has a `.cancel()` method that clears a pending call.\n\n**3. `toForecast(response)`** returns `{ title, temperature, summary, details, days }`:\n\n- `title`: `'Oslo, NO'` (or `'Unknown location'` when the name is missing).\n- `temperature`: the rounded `current.temp_c` followed by `°C`, or `'--'` when missing.\n- `summary`: `current.condition`, or `'No data'`.\n- `details`: `'Humidity 81% | Wind 14 km/h'`, or `''` if either value is missing.\n- `days`: one object per `daily` entry (or `[]` when missing): `{ date, range, condition, rainy }` where `range` is `'-1° / 4°'` (rounded min, then max) and `rainy` is true when `rain_mm` is at least 1 (missing counts as 0).",
    "language": "javascript",
    "starter": "const initialState = { status: 'idle', data: null, error: null };\n\nfunction reducer(state, action) {\n  // TODO: switch on action.type; return new objects, or the same state for ignored actions\n  return state;\n}\n\nfunction debounce(fn, wait, scheduler = {\n  set: (cb, ms) => setTimeout(cb, ms),\n  clear: (id) => clearTimeout(id),\n}) {\n  // TODO: keep the pending id in a closure variable\n  return function () {};\n}\n\nfunction toForecast(response) {\n  // TODO: use optional chaining and ?? for missing parts\n  return {};\n}\n",
    "solution": "const initialState = { status: 'idle', data: null, error: null };\n\nfunction reducer(state, action) {\n  switch (action.type) {\n    case 'fetch':\n      return { ...state, status: 'loading', error: null };\n    case 'success':\n      if (state.status !== 'loading') return state;\n      return { status: action.items.length === 0 ? 'empty' : 'success', data: action.items, error: null };\n    case 'failure':\n      if (state.status !== 'loading') return state;\n      return { ...state, status: 'error', error: action.error };\n    case 'reset':\n      return initialState;\n    default:\n      return state;\n  }\n}\n\nfunction debounce(fn, wait, scheduler = {\n  set: (cb, ms) => setTimeout(cb, ms),\n  clear: (id) => clearTimeout(id),\n}) {\n  let pending = null;\n  const debounced = (...args) => {\n    if (pending !== null) scheduler.clear(pending);\n    pending = scheduler.set(() => {\n      pending = null;\n      fn(...args);\n    }, wait);\n  };\n  debounced.cancel = () => {\n    if (pending !== null) scheduler.clear(pending);\n    pending = null;\n  };\n  return debounced;\n}\n\nfunction toForecast(response) {\n  const loc = response?.location;\n  const cur = response?.current;\n  const hasDetails = cur?.humidity != null && cur?.wind_kph != null;\n  return {\n    title: loc?.name ? loc.name + ', ' + loc.country : 'Unknown location',\n    temperature: cur?.temp_c != null ? Math.round(cur.temp_c) + '°C' : '--',\n    summary: cur?.condition ?? 'No data',\n    details: hasDetails ? 'Humidity ' + cur.humidity + '% | Wind ' + cur.wind_kph + ' km/h' : '',\n    days: (response?.daily ?? []).map((d) => ({\n      date: d.date,\n      range: Math.round(d.min_c) + '° / ' + Math.round(d.max_c) + '°',\n      condition: d.condition,\n      rainy: (d.rain_mm ?? 0) >= 1,\n    })),\n  };\n}\n",
    "hints": [
     "A switch on action.type keeps the reducer readable. Spread the old state and override only what changes.",
     "For stale responses: `if (state.status !== \"loading\") return state;` returns the identical object.",
     "debounce needs one variable that lives between calls (a closure): `let pending = null`.",
     "Inside the scheduled callback, set `pending = null` before calling `fn(...args)`.",
     "`cur?.temp_c != null` is true for 0 as well, unlike a plain truthiness check."
    ],
    "tests": [
     {
      "name": "reducer: fetch moves to loading and keeps old data",
      "check": "assert(initialState.status === 'idle' && initialState.data === null && initialState.error === null, 'initialState should be { status: \"idle\", data: null, error: null }');\nconst s1 = reducer({ status: 'error', data: [1], error: 'x' }, { type: 'fetch' });\nassert(s1.status === 'loading' && s1.error === null, 'fetch should give status \"loading\" and clear the error.');\nassert(JSON.stringify(s1.data) === '[1]', 'fetch should keep the previous data.');"
     },
     {
      "name": "reducer: success and empty",
      "check": "const loading = reducer(initialState, { type: 'fetch' });\nconst ok = reducer(loading, { type: 'success', items: ['a'] });\nassert(ok.status === 'success' && ok.data.join() === 'a' && ok.error === null, 'got ' + JSON.stringify(ok));\nconst none = reducer(loading, { type: 'success', items: [] });\nassert(none.status === 'empty' && none.data.length === 0, 'An empty array should give status \"empty\", got ' + JSON.stringify(none));"
     },
     {
      "name": "reducer: failure keeps data and stores the error",
      "check": "const loading = reducer({ status: 'success', data: ['a'], error: null }, { type: 'fetch' });\nconst bad = reducer(loading, { type: 'failure', error: 'Not found' });\nassert(bad.status === 'error' && bad.error === 'Not found', 'got ' + JSON.stringify(bad));\nassert(bad.data.join() === 'a', 'Previous data should be kept so the UI can still show it.');"
     },
     {
      "name": "reducer: stale and unknown actions return the same object",
      "check": "const idle = initialState;\nassert(reducer(idle, { type: 'success', items: [1] }) === idle, 'A success that arrives when not loading must be ignored (same object).');\nassert(reducer(idle, { type: 'failure', error: 'x' }) === idle, 'A failure that arrives when not loading must be ignored.');\nassert(reducer(idle, { type: 'bogus' }) === idle, 'Unknown actions return the same state.');"
     },
     {
      "name": "reducer: reset and no mutation",
      "check": "const loading = reducer(initialState, { type: 'fetch' });\nassert(loading !== initialState && initialState.status === 'idle', 'Do not mutate the old state.');\nconst done = reducer(loading, { type: 'success', items: [1, 2] });\nassert(loading.status === 'loading', 'The previous state object must stay unchanged.');\nassert(JSON.stringify(reducer(done, { type: 'reset' })) === JSON.stringify(initialState), 'reset returns to the initial state.');"
     },
     {
      "name": "debounce schedules one call with the latest arguments",
      "check": "const jobs = new Map(); let nextId = 1; const cleared = [];\nconst sched = { set(cb, ms) { const id = nextId++; jobs.set(id, { cb, ms }); return id; }, clear(id) { cleared.push(id); jobs.delete(id); } };\nconst calls = [];\nconst d = debounce((x) => calls.push(x), 300, sched);\nd('a'); d('ab'); d('abc');\nassert(calls.length === 0, 'fn must not run before the scheduled time.');\nassert(jobs.size === 1, 'Each new call must clear the previous pending one; pending jobs: ' + jobs.size);\nassert([...jobs.values()][0].ms === 300, 'The wait should be passed to scheduler.set.');\n[...jobs.values()][0].cb();\nassert(calls.join() === 'abc', 'Only the last call should run, got ' + calls.join());"
     },
     {
      "name": "debounce can run again and be cancelled",
      "check": "const jobs = new Map(); let nextId = 1;\nconst sched = { set(cb) { const id = nextId++; jobs.set(id, () => { jobs.delete(id); cb(); }); return id; }, clear(id) { jobs.delete(id); } };\nconst calls = [];\nconst d = debounce((...a) => calls.push(a.join('-')), 50, sched);\nd(1, 2); [...jobs.values()][0]();\nd(3, 4); [...jobs.values()][0]();\nassert(calls.join('|') === '1-2|3-4', 'Each quiet period should trigger one call with all arguments, got ' + calls.join('|'));\nd(5); assert(typeof d.cancel === 'function', 'Add a cancel method.');\nd.cancel();\nassert(jobs.size === 0, 'cancel() should clear the pending call.');\nassert(calls.length === 2, 'A cancelled call must not run.');"
     },
     {
      "name": "toForecast maps a full response",
      "check": "const r = {\n  location: { name: 'Oslo', country: 'NO' },\n  current: { temp_c: 3.4, condition: 'Light rain', humidity: 81, wind_kph: 14 },\n  daily: [\n    { date: '2027-01-02', max_c: 4, min_c: -1, condition: 'Cloudy', rain_mm: 0 },\n    { date: '2027-01-03', max_c: 2.6, min_c: -3.2, condition: 'Snow', rain_mm: 4.5 },\n  ],\n};\nconst f = toForecast(r);\nassert(f.title === 'Oslo, NO' && f.temperature === '3°C' && f.summary === 'Light rain', 'header fields wrong: ' + JSON.stringify(f));\nassert(f.details === 'Humidity 81% | Wind 14 km/h', 'details wrong: ' + f.details);\nassert(f.days.length === 2, 'Expected 2 days.');\nassert(f.days[0].range === '-1° / 4°' && f.days[0].rainy === false && f.days[0].condition === 'Cloudy' && f.days[0].date === '2027-01-02', 'day 1 wrong: ' + JSON.stringify(f.days[0]));\nassert(f.days[1].range === '-3° / 3°' && f.days[1].rainy === true, 'day 2 wrong: ' + JSON.stringify(f.days[1]));"
     },
     {
      "name": "toForecast survives missing data",
      "check": "const f = toForecast({});\nassert(f.title === 'Unknown location' && f.temperature === '--' && f.summary === 'No data' && f.details === '', 'got ' + JSON.stringify(f));\nassert(Array.isArray(f.days) && f.days.length === 0, 'days should be an empty array.');\nconst z = toForecast({ location: { name: 'X', country: 'Y' }, current: { temp_c: 0, condition: 'Clear', humidity: 0, wind_kph: 0 } });\nassert(z.temperature === '0°C' && z.details === 'Humidity 0% | Wind 0 km/h', 'Zero is a real value, not missing: ' + JSON.stringify(z));\nassert(toForecast(null).title === 'Unknown location', 'null should not crash.');"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webi-ex-storage-url-runner",
    "chapterId": "webi-state-tooling",
    "title": "Safe storage, URL state and a tiny test runner",
    "instructions": "## Task\n\nWrite the building blocks for persistence and testing. Storage is **injected**: every function receives a `storage` object with `getItem`, `setItem` and `removeItem`, so the same code works with `localStorage`, `sessionStorage` or a fake.\n\n- `loadJson(storage, key, fallback)`: return the parsed JSON stored under `key`. Return `fallback` when the key is missing, the text is not valid JSON, or `getItem` throws.\n- `saveJson(storage, key, value)`: store `JSON.stringify(value)`. Return `true` on success and `false` if `setItem` throws (quota exceeded, blocked storage).\n- `parseFilters(search)`: read a query string (with or without the leading `?`) using `URLSearchParams` and return `{ q, status, page }`. `q` is a string (default `''`). `status` must be `'all'`, `'active'` or `'done'` (default `'all'`, and any other value falls back to `'all'`). `page` is a positive whole number (default `1`; invalid values fall back to `1`).\n- `toSearch({ q = '', status = 'all', page = 1 })`: build a query string from the filters, in the order `q`, `status`, `page`, leaving out values that equal their default. Return `''` when nothing is left, otherwise a string starting with `?`. Use `URLSearchParams` for encoding.\n- `createTestRunner()`: return `{ test(name, fn), run() }`. `run()` calls every registered function in order, catching errors, and returns `{ passed, failed, results }` where `results` is an array of `{ name, ok }` (plus `error`, the message string, for failures). Also write `assertEqual(actual, expected)`, which throws an `Error` whose message contains both values (compare with `JSON.stringify`) when they differ.",
    "language": "javascript",
    "starter": "function loadJson(storage, key, fallback) {\n  // TODO: getItem, JSON.parse, and fall back safely\n  return fallback;\n}\n\nfunction saveJson(storage, key, value) {\n  // TODO: setItem(JSON.stringify(value)); return true/false\n  return false;\n}\n\nfunction parseFilters(search) {\n  // TODO: new URLSearchParams(search) and validate each value\n  return { q: '', status: 'all', page: 1 };\n}\n\nfunction toSearch({ q = '', status = 'all', page = 1 } = {}) {\n  // TODO: add only non-default values, in the order q, status, page\n  return '';\n}\n\nfunction assertEqual(actual, expected) {\n  // TODO: throw an Error mentioning both values when they differ\n}\n\nfunction createTestRunner() {\n  // TODO: keep an array of { name, fn }; run() executes each in a try/catch\n  return { test() {}, run() { return { passed: 0, failed: 0, results: [] }; } };\n}\n",
    "solution": "function loadJson(storage, key, fallback) {\n  try {\n    const raw = storage.getItem(key);\n    if (raw === null || raw === undefined) return fallback;\n    return JSON.parse(raw);\n  } catch {\n    return fallback;\n  }\n}\n\nfunction saveJson(storage, key, value) {\n  try {\n    storage.setItem(key, JSON.stringify(value));\n    return true;\n  } catch {\n    return false;\n  }\n}\n\nfunction parseFilters(search) {\n  const params = new URLSearchParams(search);\n  const status = params.get('status');\n  const page = Number(params.get('page'));\n  return {\n    q: params.get('q') ?? '',\n    status: ['all', 'active', 'done'].includes(status) ? status : 'all',\n    page: Number.isInteger(page) && page > 0 ? page : 1,\n  };\n}\n\nfunction toSearch({ q = '', status = 'all', page = 1 } = {}) {\n  const params = new URLSearchParams();\n  if (q !== '') params.set('q', q);\n  if (status !== 'all') params.set('status', status);\n  if (page !== 1) params.set('page', String(page));\n  const s = params.toString();\n  return s ? '?' + s : '';\n}\n\nfunction assertEqual(actual, expected) {\n  const a = JSON.stringify(actual);\n  const e = JSON.stringify(expected);\n  if (a !== e) throw new Error('Expected ' + e + ' but got ' + a);\n}\n\nfunction createTestRunner() {\n  const tests = [];\n  return {\n    test(name, fn) {\n      tests.push({ name, fn });\n    },\n    run() {\n      const results = tests.map(({ name, fn }) => {\n        try {\n          fn();\n          return { name, ok: true };\n        } catch (e) {\n          return { name, ok: false, error: String((e && e.message) || e) };\n        }\n      });\n      const passed = results.filter((r) => r.ok).length;\n      return { passed, failed: results.length - passed, results };\n    },\n  };\n}\n",
    "hints": [
     "Wrap everything in loadJson in try/catch, including getItem, because some browsers throw when storage is blocked.",
     "`Number(null)` is 0 and `Number(\"abc\")` is NaN: both fail `Number.isInteger(n) && n > 0`, which is what you want.",
     "`params.set(\"q\", q)` only for non-default values; finish with `const s = params.toString(); return s ? \"?\" + s : \"\"`.",
     "The runner needs no framework: an array, a loop and try/catch are enough."
    ],
    "tests": [
     {
      "name": "loadJson returns stored data or the fallback",
      "check": "const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, data: m }; };\n\nconst s = mem();\ns.setItem('k', '{\"a\":[1,2]}');\nassert(loadJson(s, 'k', null).a[1] === 2, 'Stored JSON should be parsed.');\nassert(loadJson(s, 'missing', 'fb') === 'fb', 'A missing key should return the fallback.');\ns.setItem('bad', '{oops');\nassert(loadJson(s, 'bad', 7) === 7, 'Invalid JSON should return the fallback, not throw.');"
     },
     {
      "name": "loadJson survives a storage that throws",
      "check": "const broken = { getItem() { throw new Error('blocked'); } };\nlet r;\ntry { r = loadJson(broken, 'k', 'safe'); } catch (e) { assert(false, 'loadJson must not throw when getItem throws.'); }\nassert(r === 'safe', 'Expected the fallback, got ' + r);"
     },
     {
      "name": "saveJson stores JSON and reports failure",
      "check": "const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, data: m }; };\n\nconst s = mem();\nassert(saveJson(s, 'k', { a: 1 }) === true, 'Return true on success.');\nassert(s.data.k === '{\"a\":1}', 'The value should be stored as JSON text, got ' + s.data.k);\nconst full = { setItem() { throw new Error('QuotaExceededError'); } };\nlet r;\ntry { r = saveJson(full, 'k', 1); } catch (e) { assert(false, 'saveJson must not throw.'); }\nassert(r === false, 'Return false when setItem throws.');"
     },
     {
      "name": "parseFilters reads and validates the query string",
      "check": "const f = parseFilters('?q=buy+milk&status=done&page=3');\nassert(f.q === 'buy milk' && f.status === 'done' && f.page === 3, 'got ' + JSON.stringify(f));\nconst g = parseFilters('q=x');\nassert(g.q === 'x' && g.status === 'all' && g.page === 1, 'Without the leading ? it should still work, and use defaults: ' + JSON.stringify(g));"
     },
     {
      "name": "parseFilters rejects bad values",
      "check": "const f = parseFilters('?status=weird&page=-2');\nassert(f.status === 'all', 'Unknown status should become \"all\".');\nassert(f.page === 1, 'A negative page should become 1.');\nassert(parseFilters('?page=abc').page === 1 && parseFilters('?page=2.5').page === 1 && parseFilters('?page=0').page === 1, 'Non-integer and zero pages become 1.');\nconst d = parseFilters('');\nassert(d.q === '' && d.status === 'all' && d.page === 1, 'An empty string gives all defaults.');"
     },
     {
      "name": "toSearch leaves out defaults and encodes",
      "check": " \nassert(toSearch({}) === '', 'No filters should give an empty string, got \"' + toSearch({}) + '\"');\nassert(toSearch({ q: 'buy milk', status: 'done', page: 2 }) === '?q=buy+milk&status=done&page=2', 'got ' + toSearch({ q: 'buy milk', status: 'done', page: 2 }));\nassert(toSearch({ status: 'active' }) === '?status=active', 'Only non-default values belong in the URL.');\nconst f = { q: 'a&b', status: 'done', page: 4 };\nassert(JSON.stringify(parseFilters(toSearch(f))) === JSON.stringify(f), 'parseFilters(toSearch(f)) should give back f (special characters must be encoded).');"
     },
     {
      "name": "assertEqual throws a helpful error",
      "check": "assertEqual({ a: [1] }, { a: [1] });\nlet msg = null;\ntry { assertEqual(1, 2); } catch (e) { msg = e.message; }\nassert(msg !== null, 'assertEqual(1, 2) should throw.');\nassert(msg.includes('1') && msg.includes('2'), 'The message should include both values, got \"' + msg + '\"');"
     },
     {
      "name": "the test runner runs all tests and reports results",
      "check": "const r = createTestRunner();\nconst order = [];\nr.test('passes', () => { order.push('a'); });\nr.test('fails', () => { order.push('b'); assertEqual(1, 2); });\nr.test('throws', () => { order.push('c'); throw new Error('boom'); });\nr.test('passes too', () => { order.push('d'); });\nconst out = r.run();\nassert(order.join('') === 'abcd', 'A failing test must not stop the others; ran: ' + order.join(''));\nassert(out.passed === 2 && out.failed === 2, 'Expected 2 passed and 2 failed, got ' + out.passed + '/' + out.failed);\nassert(out.results.length === 4 && out.results[0].name === 'passes' && out.results[0].ok === true, 'results should list each test in order.');\nassert(out.results[2].ok === false && out.results[2].error === 'boom', 'Failures should include the error message.');"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webi-ex-task-tracker",
    "chapterId": "webi-state-tooling",
    "title": "Challenge: persisted, filterable task tracker logic",
    "instructions": "## Task\n\nWrite `createTracker(storage, key = 'tasks-v1')`, the logic layer of a task tracker. It is independent of the DOM, so a page only has to call it and render the result.\n\n- On creation it loads `{ tasks, nextId }` from `storage` (JSON under `key`). If nothing is stored, the JSON is invalid, or the stored value is not an object with a `tasks` array, start with `{ tasks: [], nextId: 1 }`.\n- `add(title)`: trim the title; blank titles return `null` and change nothing. Otherwise create `{ id, title, done: false }` with the next id, save, and return the task.\n- `toggle(id)` flips `done`; `remove(id)` deletes. Both save and return `true` if the task existed, `false` otherwise (without saving).\n- `list({ status = 'all', query = '' } = {})` returns a new array of the matching tasks in insertion order. `status` is `'all'`, `'active'` or `'done'`; `query` matches the title case-insensitively as a substring (trim it).\n- `counts()` returns `{ all, active, done }`.\n- `clearDone()` removes finished tasks, saves, and returns how many were removed.\n- Saving writes `JSON.stringify({ tasks, nextId })` with `storage.setItem`. If `setItem` throws, the tracker must keep working in memory.\n- A second tracker created on the same storage and key must see the same tasks, and ids must never be reused after a removal.",
    "language": "javascript",
    "starter": "function createTracker(storage, key = 'tasks-v1') {\n  let state = { tasks: [], nextId: 1 };\n  // TODO: load saved state safely (try/catch, validate the shape)\n\n  function save() {\n    // TODO: storage.setItem(key, JSON.stringify(state)) inside try/catch\n  }\n\n  return {\n    add(title) { return null; },\n    toggle(id) { return false; },\n    remove(id) { return false; },\n    list(options = {}) { return []; },\n    counts() { return { all: 0, active: 0, done: 0 }; },\n    clearDone() { return 0; },\n  };\n}\n",
    "solution": "function createTracker(storage, key = 'tasks-v1') {\n  let state = { tasks: [], nextId: 1 };\n  try {\n    const raw = storage.getItem(key);\n    const saved = raw == null ? null : JSON.parse(raw);\n    if (saved && Array.isArray(saved.tasks)) {\n      const maxId = saved.tasks.reduce((m, t) => Math.max(m, t.id), 0);\n      state = { tasks: saved.tasks, nextId: Math.max(Number(saved.nextId) || 1, maxId + 1) };\n    }\n  } catch {\n    // keep the empty state\n  }\n\n  function save() {\n    try {\n      storage.setItem(key, JSON.stringify(state));\n    } catch {\n      // storage unavailable: keep working in memory\n    }\n  }\n\n  return {\n    add(title) {\n      const clean = String(title).trim();\n      if (!clean) return null;\n      const task = { id: state.nextId, title: clean, done: false };\n      state = { tasks: [...state.tasks, task], nextId: state.nextId + 1 };\n      save();\n      return task;\n    },\n    toggle(id) {\n      if (!state.tasks.some((t) => t.id === id)) return false;\n      state = { ...state, tasks: state.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) };\n      save();\n      return true;\n    },\n    remove(id) {\n      if (!state.tasks.some((t) => t.id === id)) return false;\n      state = { ...state, tasks: state.tasks.filter((t) => t.id !== id) };\n      save();\n      return true;\n    },\n    list({ status = 'all', query = '' } = {}) {\n      const q = query.trim().toLowerCase();\n      return state.tasks.filter((t) =>\n        (status === 'all' || (status === 'done') === t.done) &&\n        t.title.toLowerCase().includes(q)\n      );\n    },\n    counts() {\n      const done = state.tasks.filter((t) => t.done).length;\n      return { all: state.tasks.length, active: state.tasks.length - done, done };\n    },\n    clearDone() {\n      const before = state.tasks.length;\n      state = { ...state, tasks: state.tasks.filter((t) => !t.done) };\n      const removed = before - state.tasks.length;\n      if (removed) save();\n      return removed;\n    },\n  };\n}\n",
    "hints": [
     "Keep `state = { tasks, nextId }` in a closure variable and replace it with a new object on each change.",
     "Load inside try/catch: `JSON.parse(storage.getItem(key))` can throw, and `JSON.parse(null)` gives null.",
     "`nextId` is stored so ids are never reused even after removals.",
     "For status filtering: `status === \"all\" || (status === \"done\") === t.done`.",
     "Wrap `storage.setItem` in its own try/catch inside save()."
    ],
    "tests": [
     {
      "name": "add creates tasks with increasing ids and ignores blanks",
      "check": "const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, data: m }; };\n\nconst t = createTracker(mem());\nconst a = t.add('  Buy milk ');\nassert(a && a.id === 1 && a.title === 'Buy milk' && a.done === false, 'got ' + JSON.stringify(a));\nassert(t.add('Walk dog').id === 2, 'The next id should be 2.');\nassert(t.add('   ') === null && t.add('') === null, 'Blank titles return null.');\nassert(t.counts().all === 2, 'Blank titles must not be added.');"
     },
     {
      "name": "toggle and remove report whether the task existed",
      "check": "const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, data: m }; };\n\nconst t = createTracker(mem());\nt.add('a'); t.add('b');\nassert(t.toggle(1) === true && t.list({ status: 'done' }).length === 1, 'toggle(1) should mark task 1 done.');\nassert(t.toggle(1) === true && t.list({ status: 'done' }).length === 0, 'toggle again should undo it.');\nassert(t.toggle(99) === false && t.remove(99) === false, 'Unknown ids return false.');\nassert(t.remove(1) === true && t.list().length === 1, 'remove(1) should delete task 1.');"
     },
     {
      "name": "list filters by status and query",
      "check": "const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, data: m }; };\n\nconst t = createTracker(mem());\nt.add('Buy milk'); t.add('Walk dog'); t.add('Buy bread'); t.toggle(1);\nassert(t.list().map(x => x.id).join() === '1,2,3', 'all tasks in insertion order');\nassert(t.list({ status: 'active' }).map(x => x.id).join() === '2,3', 'active tasks');\nassert(t.list({ status: 'done' }).map(x => x.id).join() === '1', 'done tasks');\nassert(t.list({ query: ' BUY ' }).map(x => x.id).join() === '1,3', 'query is trimmed and case-insensitive');\nassert(t.list({ status: 'active', query: 'buy' }).map(x => x.id).join() === '3', 'status and query combine');"
     },
     {
      "name": "counts and clearDone",
      "check": "const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, data: m }; };\n\nconst t = createTracker(mem());\nt.add('a'); t.add('b'); t.add('c'); t.toggle(1); t.toggle(3);\nassert(JSON.stringify(t.counts()) === '{\"all\":3,\"active\":1,\"done\":2}', 'got ' + JSON.stringify(t.counts()));\nassert(t.clearDone() === 2, 'clearDone returns how many were removed.');\nassert(t.list().length === 1 && t.counts().done === 0, 'Only the unfinished task should remain.');\nassert(t.clearDone() === 0, 'Nothing left to clear.');"
     },
     {
      "name": "changes are saved as JSON",
      "check": "const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, data: m }; };\n\nconst s = mem();\nconst t = createTracker(s, 'my-key');\nt.add('Buy milk');\nassert(typeof s.data['my-key'] === 'string', 'Save under the given key with setItem.');\nconst saved = JSON.parse(s.data['my-key']);\nassert(Array.isArray(saved.tasks) && saved.tasks[0].title === 'Buy milk' && saved.nextId === 2, 'Saved shape should be { tasks, nextId }, got ' + s.data['my-key']);"
     },
     {
      "name": "a new tracker restores saved tasks",
      "check": "const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, data: m }; };\n\nconst s = mem();\nconst a = createTracker(s);\na.add('one'); a.add('two'); a.toggle(2);\nconst b = createTracker(s);\nassert(b.list().length === 2 && b.list({ status: 'done' })[0].title === 'two', 'The second tracker should see the saved tasks.');\nassert(b.add('three').id === 3, 'ids continue where they left off.');\nassert(Object.keys(s.data).join() === 'tasks-v1', 'The default key is \"tasks-v1\".');"
     },
     {
      "name": "ids are never reused after removal",
      "check": "const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, data: m }; };\n\nconst s = mem();\nconst t = createTracker(s);\nt.add('a'); t.add('b'); t.remove(2);\nassert(t.add('c').id === 3, 'After removing the last task the next id must still be 3.');\nconst u = createTracker(s);\nassert(u.add('d').id === 4, 'Reloaded trackers must also continue at 4.');"
     },
     {
      "name": "bad or missing storage does not break the tracker",
      "check": "const mem = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, data: m }; };\n\nconst s = mem(); s.setItem('tasks-v1', '{oops');\nlet t;\ntry { t = createTracker(s); } catch (e) { assert(false, 'Invalid stored JSON must not throw: ' + e.message); }\nassert(t.list().length === 0, 'Start empty after invalid JSON.');\nconst s2 = mem(); s2.setItem('tasks-v1', '{\"tasks\":\"nope\"}');\nassert(createTracker(s2).list().length === 0, 'A wrong shape should also start empty.');\nconst full = { getItem: () => null, setItem() { throw new Error('quota'); } };\nconst f = createTracker(full);\nassert(f.add('still works').id === 1 && f.list().length === 1, 'If setItem throws the tracker must keep working in memory.');"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webi-ex-dashboard-major",
    "chapterId": "webi-major-project",
    "title": "Major project: the Weather and Tasks dashboard",
    "instructions": "## The project\n\nFinish a small dashboard that combines everything from the course: modern JavaScript, safe DOM rendering, events and delegation, a loading/error state, filters and persistence through an injected storage adapter. The HTML, the fake API (`API`, `fakeFetch`) and a memory-backed `storage` object with `getItem` and `setItem` are already in the starter. Do not change them; write the missing logic. The helpers `$id(id)` and `el(tag, text, parent)` are provided (`el` sets `textContent`, so it is safe).\n\n**Weather**\n\n- `renderWeather(state)` takes `{ status, data, error }`. It sets `#weather`'s `data-status` to the status and rebuilds its content: for `'loading'` one `<p>` reading `Loading...`; for `'error'` a `<p>` reading `Error: ` followed by `state.error`; for `'success'` (where `state.data` is an API body) an `<h3>` like `Oslo, NO` and a `<p>` like `3°C Light rain` (temperature rounded).\n- `loadWeather(city)` renders the loading state, calls `fakeFetch(city)`, then renders success when the status is 200, or an error state with the message `Not found` otherwise.\n- Changing the `#city` select loads that city, and Oslo is loaded when the page starts.\n\n**Tasks**\n\n- `loadTasks(storage)` reads JSON under `KEY` and returns its `tasks` array. It returns `[]` when nothing is stored, the JSON is invalid, or there is no `tasks` array. It must never throw.\n- `save()` writes `JSON.stringify({ tasks })` to `storage` under `KEY`.\n- `renderTasks()` rebuilds `#tasks` from the tasks matching `filter` (`'all'`, `'active'`, `'done'`). Each `<li>` has `data-id`, class `done` when finished, a checkbox (checked when done), a `<span>` with the title (set with `textContent`) and a delete `<button data-action=\"delete\">` with `aria-label=\"Delete <title>\"`. It also sets `#task-status` to `N items left` (`1 item left` for one, counting all unfinished tasks) and `aria-pressed` (`\"true\"`/`\"false\"`) on the filter buttons.\n- Submitting the form adds a task (ids must be unique), ignores blank text, clears the input, saves, re-renders and returns focus to the input.\n- One delegated click listener on `#tasks` handles checkbox toggling and deleting, and one on `#filters` changes the filter. Every change to the tasks must be saved.",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Dashboard</title></head>\n<body>\n<h1>Weather and Tasks</h1>\n<select id=\"city\" aria-label=\"City\"><option value=\"oslo\">Oslo</option><option value=\"lima\">Lima</option></select>\n<div id=\"weather\"></div>\n<h2>Tasks</h2>\n<form id=\"task-form\">\n<label for=\"task-input\">New task</label>\n<input id=\"task-input\"> <button type=\"submit\">Add</button>\n</form>\n<div id=\"filters\"><button data-filter=\"all\" aria-pressed=\"true\">All</button> <button data-filter=\"active\" aria-pressed=\"false\">Active</button> <button data-filter=\"done\" aria-pressed=\"false\">Done</button></div>\n<p id=\"task-status\" role=\"status\"></p><ul id=\"tasks\"></ul>\n<script>\nconst API = {\n  oslo: { location: { name: 'Oslo', country: 'NO' }, current: { temp_c: 3.4, condition: 'Light rain' } },\n  lima: { location: { name: 'Lima', country: 'PE' }, current: { temp_c: 24, condition: 'Sunny' } },\n};\nconst fakeFetch = (c) => (API[c] ? { status: 200, body: API[c] } : { status: 404 });\nconst mem = new Map(), KEY = 'dash-v1';\nconst storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)) };\nconst $id = (id) => document.getElementById(id);\nfunction el(tag, txt, parent) {\n  const e = document.createElement(tag);\n  e.textContent = txt;\n  parent?.append(e);\n  return e;\n}\n\n// 1. WEATHER\nconst weatherEl = $id('weather');\nfunction renderWeather(s) {\n  // TODO: weatherEl.dataset.status = s.status; then\n  //   loading -> p \"Loading...\", error -> p \"Error: \" + s.error,\n  //   success (s.data is an API body) -> h3 \"Oslo, NO\", p \"3°C Light rain\" (rounded). Use el().\n}\nfunction loadWeather(city) {\n  // TODO: render loading, call fakeFetch, render success or error (\"Not found\")\n}\n// TODO: loadWeather when #city changes, and loadWeather('oslo') at the end\n\n// 2. TASKS, persisted through the storage adapter\nfunction loadTasks(s) {\n  // TODO: parse JSON from s.getItem(KEY); return its tasks array, or [] if missing or invalid\n  return [];\n}\nlet tasks = loadTasks(storage), filter = 'all';\nfunction save() { /* TODO: storage.setItem(KEY, JSON.stringify({ tasks })) in try/catch */ }\nfunction renderTasks() {\n  // TODO: li[data-id] (class \"done\") holding checkbox + span (title) + button\n  //   (data-action=\"delete\", aria-label \"Delete <title>\"); \"N item(s) left\" in #task-status;\n  //   aria-pressed on the filter buttons\n}\n$id('task-form').addEventListener('submit', (e) => {\n  e.preventDefault();\n  // TODO: trim, skip blanks, add {id, title, done:false}, clear, save, render, focus input\n});\n// TODO: delegated click on #tasks (toggle, delete) and on #filters\nrenderTasks();\n</script>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Dashboard</title></head>\n<body>\n<h1>Weather and Tasks</h1>\n<select id=\"city\" aria-label=\"City\"><option value=\"oslo\">Oslo</option><option value=\"lima\">Lima</option></select>\n<div id=\"weather\"></div>\n<h2>Tasks</h2>\n<form id=\"task-form\">\n<label for=\"task-input\">New task</label>\n<input id=\"task-input\"> <button type=\"submit\">Add</button>\n</form>\n<div id=\"filters\"><button data-filter=\"all\" aria-pressed=\"true\">All</button> <button data-filter=\"active\" aria-pressed=\"false\">Active</button> <button data-filter=\"done\" aria-pressed=\"false\">Done</button></div>\n<p id=\"task-status\" role=\"status\"></p><ul id=\"tasks\"></ul>\n<script>\nconst API = {\n  oslo: { location: { name: 'Oslo', country: 'NO' }, current: { temp_c: 3.4, condition: 'Light rain' } },\n  lima: { location: { name: 'Lima', country: 'PE' }, current: { temp_c: 24, condition: 'Sunny' } },\n};\nconst fakeFetch = (c) => (API[c] ? { status: 200, body: API[c] } : { status: 404 });\nconst mem = new Map(), KEY = 'dash-v1';\nconst storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)) };\nconst $id = (id) => document.getElementById(id);\nfunction el(tag, txt, parent) {\n  const e = document.createElement(tag);\n  e.textContent = txt;\n  parent?.append(e);\n  return e;\n}\n\nconst weatherEl = $id('weather');\nfunction renderWeather(s) {\n  weatherEl.dataset.status = s.status;\n  weatherEl.replaceChildren();\n  const msg = { loading: 'Loading...', error: 'Error: ' + s.error }[s.status];\n  if (msg) return void el('p', msg, weatherEl);\n  const b = s.data;\n  el('h3', b.location.name + ', ' + b.location.country, weatherEl);\n  el('p', Math.round(b.current.temp_c) + '°C ' + b.current.condition, weatherEl);\n}\nfunction loadWeather(city) {\n  renderWeather({ status: 'loading' });\n  const r = fakeFetch(city);\n  renderWeather(r.status === 200 ? { status: 'success', data: r.body } : { status: 'error', error: 'Not found' });\n}\n$id('city').addEventListener('change', (e) => loadWeather(e.target.value));\nfunction loadTasks(s) {\n  try { const d = JSON.parse(s.getItem(KEY)); return Array.isArray(d?.tasks) ? d.tasks : []; } catch { return []; }\n}\nlet tasks = loadTasks(storage), filter = 'all';\nconst save = () => storage.setItem(KEY, JSON.stringify({ tasks }));\nfunction renderTasks() {\n  const list = $id('tasks');\n  list.replaceChildren();\n  tasks.filter((t) => filter === 'all' || (filter === 'done') === t.done).forEach((t) => {\n    const li = el('li', '', list);\n    li.innerHTML = '<input type=\"checkbox\"><span></span> <button data-action=\"delete\">Delete</button>';\n    li.dataset.id = t.id;\n    li.classList.toggle('done', t.done);\n    li.firstChild.checked = t.done;\n    li.querySelector('span').textContent = t.title;\n    li.querySelector('button').setAttribute('aria-label', 'Delete ' + t.title);\n  });\n  const n = tasks.filter((t) => !t.done).length;\n  $id('task-status').textContent = n + (n === 1 ? ' item left' : ' items left');\n  for (const b of $id('filters').children) b.setAttribute('aria-pressed', String(b.dataset.filter === filter));\n}\n$id('task-form').addEventListener('submit', (e) => {\n  e.preventDefault();\n  const input = $id('task-input'), title = input.value.trim();\n  if (title) {\n    tasks = [...tasks, { id: Math.max(0, ...tasks.map((t) => t.id)) + 1, title, done: false }];\n    input.value = '';\n    save();\n    renderTasks();\n  }\n  input.focus();\n});\n$id('tasks').addEventListener('click', (e) => {\n  const id = Number(e.target.closest('li')?.dataset.id);\n  if (e.target.closest('[data-action=\"delete\"]')) tasks = tasks.filter((t) => t.id !== id);\n  else if (e.target.matches('input')) tasks = tasks.map((t) => (t.id === id ? { ...t, done: e.target.checked } : t));\n  else return;\n  save();\n  renderTasks();\n});\n$id('filters').addEventListener('click', (e) => {\n  const b = e.target.closest('[data-filter]');\n  if (b) { filter = b.dataset.filter; renderTasks(); }\n});\nloadWeather('oslo');\nrenderTasks();\n</script>\n</body></html>\n",
    "hints": [
     "Work top to bottom: weather first, then loadTasks and save, then renderTasks, then the listeners.",
     "`el(\"p\", \"Loading...\", weatherEl)` creates and appends a paragraph with safe text.",
     "In renderTasks, set the title with `span.textContent` rather than putting it inside an innerHTML string.",
     "Delegation: `e.target.closest('[data-action=\"delete\"]')` for delete, `e.target.matches(\"input\")` for the checkbox; the id comes from `Number(e.target.closest(\"li\").dataset.id)`.",
     "After every change to `tasks` call `save()` and then `renderTasks()`."
    ],
    "tests": [
     {
      "name": "Oslo weather is loaded on start",
      "check": "assert(weatherEl.dataset.status === 'success', 'After loading, #weather should have data-status=\"success\", got \"' + weatherEl.dataset.status + '\"');\nassert(text('#weather h3') === 'Oslo, NO', 'The <h3> should read \"Oslo, NO\", got \"' + text('#weather h3') + '\"');\nassert(text('#weather p') === '3°C Light rain', 'The <p> should read \"3°C Light rain\", got \"' + text('#weather p') + '\"');"
     },
     {
      "name": "Changing the city loads that city",
      "check": "type('#city', 'lima');\nassert(text('#weather h3') === 'Lima, PE' && text('#weather p') === '24°C Sunny', 'Lima should show \"Lima, PE\" and \"24°C Sunny\", got \"' + text('#weather') + '\"');\ntype('#city', 'oslo');\nassert(text('#weather h3') === 'Oslo, NO', 'Switching back should show Oslo.');"
     },
     {
      "name": "An unknown city shows the error state",
      "check": "loadWeather('atlantis');\nassert(weatherEl.dataset.status === 'error', 'data-status should be \"error\", got \"' + weatherEl.dataset.status + '\"');\nassert(text('#weather') === 'Error: Not found', 'Expected \"Error: Not found\", got \"' + text('#weather') + '\"');\nassert($$('#weather h3').length === 0, 'The error state must not show a forecast.');\nloadWeather('oslo');"
     },
     {
      "name": "renderWeather has a loading state",
      "check": "renderWeather({ status: 'loading' });\nassert(weatherEl.dataset.status === 'loading', 'data-status should be \"loading\".');\nassert(text('#weather') === 'Loading...', 'Expected \"Loading...\", got \"' + text('#weather') + '\"');\nloadWeather('oslo');\nassert(weatherEl.dataset.status === 'success', 'loadWeather should finish in the success state.');"
     },
     {
      "name": "loadTasks reads saved tasks and never throws",
      "check": "const good = loadTasks({ getItem: () => JSON.stringify({ tasks: [{ id: 5, title: 'x', done: false }] }) });\nassert(Array.isArray(good) && good.length === 1 && good[0].id === 5, 'Valid saved data should give its tasks array.');\nassert(loadTasks({ getItem: () => null }).length === 0, 'Nothing stored gives [].');\nassert(loadTasks({ getItem: () => '{oops' }).length === 0, 'Invalid JSON gives [].');\nassert(loadTasks({ getItem: () => '{\"tasks\":\"x\"}' }).length === 0, 'A wrong shape gives [].');\nassert(loadTasks({ getItem() { throw new Error('blocked'); } }).length === 0, 'A throwing storage gives [].');"
     },
     {
      "name": "Adding a task renders it, clears and refocuses the input",
      "check": "const add = t => { type('#task-input', t); click('#task-form button[type=\"submit\"]'); };\n\nconst before = $$('#tasks li').length;\nadd('   ');\nassert($$('#tasks li').length === before, 'Blank text must not add a task.');\nadd('Write report');\nassert($$('#tasks li').length === before + 1, 'A new <li> should appear.');\nassert($$('#tasks li span').some(s => text(s) === 'Write report'), 'The title should appear in a <span>.');\nassert($('#task-input').value === '', 'Clear the input after adding.');\nassert(document.activeElement === $('#task-input'), 'Return focus to the input.');\nassert(text('#task-status') === '1 item left', 'Expected \"1 item left\", got \"' + text('#task-status') + '\"');"
     },
     {
      "name": "Task titles are never parsed as HTML",
      "check": "const add = t => { type('#task-input', t); click('#task-form button[type=\"submit\"]'); };\n\nadd('<img src=x onerror=alert(1)>');\nassert($$('#tasks img').length === 0, 'User text created an <img>. Use textContent.');\nassert(text('#tasks').includes('<img src=x'), 'The typed characters should be visible as text.');"
     },
     {
      "name": "Each row has data, a labelled delete button and a checkbox",
      "check": "const lis = $$('#tasks li');\nassert(lis.length >= 2, 'Add some tasks first.');\nconst ids = lis.map(li => li.dataset.id);\nassert(ids.every(Boolean) && new Set(ids).size === ids.length, 'Each <li> needs a unique data-id, got ' + ids);\nconst li = lis[0];\nassert(li.querySelector('input[type=\"checkbox\"]'), 'Each row needs a checkbox.');\nconst b = li.querySelector('button[data-action=\"delete\"]');\nassert(b && b.getAttribute('aria-label') === 'Delete ' + text(li.querySelector('span')), 'The delete button needs aria-label=\"Delete <title>\".');"
     },
     {
      "name": "Toggling marks a task done and updates the count",
      "check": "const before = $$('#tasks li:not(.done)').length;\nclick($('#tasks li input[type=\"checkbox\"]'));\nconst first = $('#tasks li');\nassert(first.classList.contains('done') && first.querySelector('input').checked, 'The toggled row should have class \"done\" and a checked box.');\nconst left = $$('#tasks li:not(.done)').length;\nassert(left === before - 1, 'One fewer unfinished task expected.');\nassert(text('#task-status') === left + (left === 1 ? ' item left' : ' items left'), 'Status should count unfinished tasks, got \"' + text('#task-status') + '\"');"
     },
     {
      "name": "Filters change the list and aria-pressed",
      "check": "click('#filters [data-filter=\"done\"]');\nlet rows = $$('#tasks li');\nassert(rows.length >= 1 && rows.every(li => li.classList.contains('done')), 'The Done filter should show only finished tasks.');\nassert($('[data-filter=\"done\"]').getAttribute('aria-pressed') === 'true' && $('[data-filter=\"all\"]').getAttribute('aria-pressed') === 'false', 'Set aria-pressed \"true\" on the active filter and \"false\" on the others.');\nclick('#filters [data-filter=\"active\"]');\nrows = $$('#tasks li');\nassert(rows.length >= 1 && rows.every(li => !li.classList.contains('done')), 'The Active filter should show only unfinished tasks.');\nclick('#filters [data-filter=\"all\"]');"
     },
     {
      "name": "Changes are saved to the storage adapter",
      "check": "click('#filters [data-filter=\"all\"]');\nconst saved = JSON.parse(storage.getItem('dash-v1'));\nconst shown = $$('#tasks li').map(li => text(li.querySelector('span')) + ':' + li.classList.contains('done'));\nconst stored = saved.tasks.map(t => t.title + ':' + t.done);\nassert(shown.join('|') === stored.join('|'), 'The saved tasks should match the list on screen.\\nscreen: ' + shown.join('|') + '\\nstored: ' + stored.join('|'));"
     },
     {
      "name": "Delete works through delegation, even after re-rendering and saves",
      "check": "click('#filters [data-filter=\"all\"]');\nconst n = $$('#tasks li').length;\nassert(n >= 2, 'Need at least two tasks.');\nclick('#tasks li button[data-action=\"delete\"]');\nclick('#tasks li button[data-action=\"delete\"]');\nassert($$('#tasks li').length === n - 2, 'Two clicks should remove two tasks (use one delegated listener on #tasks).');\nassert(JSON.parse(storage.getItem('dash-v1')).tasks.length === n - 2, 'Deleting must also be saved.');"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webi-ex-dashboard-stretch",
    "chapterId": "webi-major-project",
    "title": "Stretch: forecast statistics and a safe CSV export",
    "instructions": "## Task\n\nTwo extra helpers a dashboard could use. Both are pure functions.\n\n- `forecastStats(days)`: `days` is an array of `{ date, max_c, min_c, rain_mm }`. Return `{ warmest, coldest, rainiest, avgMax }` where `warmest` is the `date` of the day with the highest `max_c`, `coldest` the date with the lowest `min_c`, `rainiest` the date with the most `rain_mm` (or `null` if no day has any rain), and `avgMax` the average of `max_c` rounded to one decimal. For an empty array return `null`. On ties the earliest day wins.\n- `tasksToCsv(tasks)`: return CSV text with the header line `id,title,done` followed by one line per task, joined with `\\n` (no trailing newline). `done` is written as `yes` or `no`. A title containing a comma, a double quote or a newline must be wrapped in double quotes, with inner double quotes doubled.",
    "language": "javascript",
    "starter": "function forecastStats(days) {\n  // TODO: return null for an empty list; otherwise find the best day for each statistic\n  return null;\n}\n\nfunction tasksToCsv(tasks) {\n  // TODO: header line, then one escaped line per task\n  return '';\n}\n",
    "solution": "function forecastStats(days) {\n  if (!days.length) return null;\n  const pick = (better) => days.reduce((best, d) => (better(d, best) ? d : best));\n  const rainiest = pick((d, b) => d.rain_mm > b.rain_mm);\n  const avg = days.reduce((s, d) => s + d.max_c, 0) / days.length;\n  return {\n    warmest: pick((d, b) => d.max_c > b.max_c).date,\n    coldest: pick((d, b) => d.min_c < b.min_c).date,\n    rainiest: rainiest.rain_mm > 0 ? rainiest.date : null,\n    avgMax: Math.round(avg * 10) / 10,\n  };\n}\n\nfunction tasksToCsv(tasks) {\n  const cell = (v) => {\n    const s = String(v);\n    return /[\",\\n]/.test(s) ? '\"' + s.replace(/\"/g, '\"\"') + '\"' : s;\n  };\n  const rows = tasks.map((t) => [t.id, t.title, t.done ? 'yes' : 'no'].map(cell).join(','));\n  return ['id,title,done', ...rows].join('\\n');\n}\n",
    "hints": [
     "Use reduce to keep the \"best so far\" day; use a strict comparison so ties keep the earlier day.",
     "avgMax: sum / length, then `Math.round(x * 10) / 10`.",
     "A helper `cell(value)` that quotes only when the text contains a comma, quote or newline keeps tasksToCsv short.",
     "Double the quotes with `s.replace(/\"/g, '\"\"')` before wrapping."
    ],
    "tests": [
     {
      "name": "forecastStats finds warmest, coldest and rainiest days",
      "check": "const days = [\n  { date: 'd1', max_c: 4, min_c: -1, rain_mm: 0 },\n  { date: 'd2', max_c: 7, min_c: 2, rain_mm: 3 },\n  { date: 'd3', max_c: 7, min_c: -4, rain_mm: 9.5 },\n];\nconst s = forecastStats(days);\nassert(s && s.warmest === 'd2', 'Warmest should be d2 (tie with d3, earliest wins), got ' + (s && s.warmest));\nassert(s.coldest === 'd3', 'Coldest should be d3, got ' + s.coldest);\nassert(s.rainiest === 'd3', 'Rainiest should be d3, got ' + s.rainiest);\nassert(s.avgMax === 6, 'avgMax should be 6, got ' + s.avgMax);"
     },
     {
      "name": "forecastStats handles no rain, rounding and empty input",
      "check": "assert(forecastStats([]) === null, 'An empty list gives null.');\nconst s = forecastStats([{ date: 'a', max_c: 1, min_c: 0, rain_mm: 0 }, { date: 'b', max_c: 2, min_c: 0, rain_mm: 0 }, { date: 'c', max_c: 2, min_c: 1, rain_mm: 0 }]);\nassert(s.rainiest === null, 'With no rain anywhere, rainiest is null.');\nassert(s.avgMax === 1.7, 'avgMax should be rounded to one decimal (1.7), got ' + s.avgMax);\nassert(s.coldest === 'a', 'Ties keep the earliest day.');"
     },
     {
      "name": "tasksToCsv writes a header and yes/no values",
      "check": "const out = tasksToCsv([{ id: 1, title: 'Milk', done: false }, { id: 2, title: 'Bread', done: true }]);\nassert(out === 'id,title,done\\n1,Milk,no\\n2,Bread,yes', 'got ' + JSON.stringify(out));\nassert(tasksToCsv([]) === 'id,title,done', 'No tasks gives just the header.');"
     },
     {
      "name": "tasksToCsv escapes commas, quotes and newlines",
      "check": "const out = tasksToCsv([{ id: 1, title: 'a, b', done: false }, { id: 2, title: 'say \"hi\"', done: true }, { id: 3, title: 'two\\nlines', done: false }]);\nconst lines = out.split('\\n');\nassert(lines[1] === '1,\"a, b\",no', 'A comma needs quotes, got ' + lines[1]);\nassert(lines[2] === '2,\"say \"\"hi\"\"\",yes', 'Quotes are doubled and wrapped, got ' + lines[2]);\nassert(out.includes('3,\"two\\nlines\",no'), 'A newline inside a title needs quotes.');"
     }
    ],
    "required": false,
    "order": 2
   }
  ],
  "questions": [
   {
    "id": "webi-q-const-meaning",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "What does declaring an array with `const` guarantee?",
    "options": [
     "The array contents can never change",
     "The array is automatically copied when passed to functions",
     "The name cannot be reassigned to a different value",
     "The array becomes available before its declaration line"
    ],
    "correct": "c",
    "explanation": "`const` protects the binding, not the value. You can still push to a const array; you just cannot write `tags = []` afterwards.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-arrow-object",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "What does `const f = x => { name: x };` return when called as `f(1)`?",
    "options": [
     "An object with a name property equal to 1",
     "undefined, because the braces are a function body",
     "A SyntaxError at definition time",
     "The number 1"
    ],
    "correct": "b",
    "explanation": "Braces after `=>` start a function body, and `name: x` is parsed as a label. Wrap the object literal in parentheses to return it.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-default-nullish",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "What is the value of `const { qty = 5 } = { qty: 0 };` for `qty`?",
    "options": [
     "0, because defaults apply only to undefined",
     "5, because 0 is falsy",
     "undefined",
     "It throws a TypeError"
    ],
    "correct": "a",
    "explanation": "A destructuring default is used only when the value is `undefined`. 0 is a real value, so it is kept.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-nullish-vs-or",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "Given `const n = 0;`, which expression evaluates to 0?",
    "options": [
     "n || 10",
     "n && 10 + 1",
     "!n ? 10 : n + 10",
     "n ?? 10"
    ],
    "correct": "d",
    "explanation": "`??` falls back only for null and undefined, so 0 stays. `||` replaces any falsy value, including 0.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-spread-copy",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "After `const a = { user: { name: \"A\" } }; const b = { ...a }; b.user.name = \"B\";` what is `a.user.name`?",
    "options": [
     "\"A\", because spread deep-copies",
     "undefined",
     "\"B\", because spread is a shallow copy",
     "It throws because a is frozen"
    ],
    "correct": "c",
    "explanation": "Spread copies only the top level. `a.user` and `b.user` are the same object, so the change is visible through both.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-sort-default",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "What does `[10, 9, 1].sort()` return?",
    "options": [
     "[1, 9, 10]",
     "[1, 10, 9]",
     "[10, 9, 1]",
     "[9, 10, 1]"
    ],
    "correct": "b",
    "explanation": "Without a comparator, `sort` converts items to strings and compares them, so \"10\" comes before \"9\". Pass `(a, b) => a - b` for numbers.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-reduce-empty",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "What happens with `[].reduce((a, b) => a + b)` (no initial value)?",
    "options": [
     "It throws a TypeError",
     "It returns undefined",
     "It returns 0",
     "It returns an empty array"
    ],
    "correct": "a",
    "explanation": "With no items and no initial value there is nothing to start from, so reduce throws. Always pass an initial value.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-find-result",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "What does `[3, 8, 12].find(n => n > 20)` return?",
    "options": [
     "-1",
     "null",
     "An empty array",
     "undefined"
    ],
    "correct": "d",
    "explanation": "`find` returns undefined when nothing matches. `-1` is what `findIndex` and `indexOf` return.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-optional-call",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "What does `const city = user?.address?.city ?? \"n/a\";` give when `user.address` is `null`?",
    "options": [
     "It throws a TypeError",
     "null",
     "\"n/a\"",
     "undefined"
    ],
    "correct": "c",
    "explanation": "Optional chaining short-circuits to undefined when `address` is null, and `??` then supplies the fallback \"n/a\".",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-map-mutation",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "Which choice returns a sorted copy of `items` and leaves `items` unchanged?",
    "options": [
     "items.sort((a, b) => a - b)",
     "[...items].sort((a, b) => a - b)",
     "items.reverse()",
     "items.forEach(x => x)"
    ],
    "correct": "b",
    "explanation": "Spread makes a new array first, so the in-place `sort` only reorders the copy.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-module-export",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "Which import correctly loads the named export `formatPrice` from `./money.js`?",
    "options": [
     "import { formatPrice } from \"./money.js\";",
     "import formatPrice from \"./money.js\";",
     "import * formatPrice from \"./money.js\";",
     "require { formatPrice } \"./money.js\";"
    ],
    "correct": "a",
    "explanation": "Named exports are imported with braces. Without braces you would receive the default export instead.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-closure-counter",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "What does this print? `const mk = () => { let c = 0; return () => ++c; }; const a = mk(), b = mk(); a(); a(); console.log(b());`",
    "options": [
     "0",
     "2",
     "3",
     "1"
    ],
    "correct": "d",
    "explanation": "Each call of `mk` creates its own `c`. `b` has a separate count, so its first call returns 1.",
    "difficulty": "advanced"
   },
   {
    "id": "webi-q-entries-back",
    "chapterId": "webi-modern-js",
    "kind": "multiple_choice",
    "prompt": "Which expression turns `{ a: 1, b: 2 }` into `{ a: 2, b: 4 }`?",
    "options": [
     "Object.entries(o).map(([k, v]) => [k, v * 2])",
     "Object.values(o).map(v => v * 2)",
     "Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v * 2]))",
     "Object.keys(o).map(k => k * 2)"
    ],
    "correct": "c",
    "explanation": "`entries` gives pairs, `map` doubles the value, and `fromEntries` rebuilds an object. The other options return arrays.",
    "difficulty": "advanced"
   },
   {
    "id": "webi-q-qs-null",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "What does `document.querySelector(\".missing\")` return when nothing matches?",
    "options": [
     "undefined",
     "An empty array",
     "It throws an error",
     "null"
    ],
    "correct": "d",
    "explanation": "querySelector returns `null` for no match, so code that uses the result should check for it first.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-textcontent-why",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "Why is `el.textContent = userComment` safer than `el.innerHTML = userComment`?",
    "options": [
     "textContent is faster for every case",
     "textContent never changes the layout",
     "textContent treats the string as plain text and does not create elements",
     "textContent removes all spaces from the comment"
    ],
    "correct": "c",
    "explanation": "innerHTML parses markup, so a comment such as an img tag with an onerror attribute would run code. textContent only inserts characters.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-delegation-benefit",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "What is the main benefit of attaching one click listener to a parent `<ul>` instead of one per `<li>`?",
    "options": [
     "It makes clicks happen faster",
     "It works for items added later and survives re-rendering the list",
     "It prevents the event from bubbling",
     "It lets you use innerHTML safely"
    ],
    "correct": "b",
    "explanation": "Events bubble up to the parent, so the single listener also handles new items and is not lost when children are rebuilt.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-closest-use",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "Inside a delegated handler, why use `event.target.closest(\"button\")` rather than just `event.target`?",
    "options": [
     "target may be a child of the button such as an icon, and closest finds the button itself",
     "closest is needed to stop bubbling",
     "target is always the li element",
     "closest converts the event to a click"
    ],
    "correct": "a",
    "explanation": "If the button contains an icon or span, the innermost clicked element is that child. `closest` walks up to the matching ancestor, or returns null if the click was elsewhere.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-prevent-default",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "Why does a JavaScript-handled form call `event.preventDefault()` in its submit handler?",
    "options": [
     "To make the submit event fire only once",
     "To disable the validation attributes",
     "To stop the form fields from receiving focus",
     "To stop the browser from navigating or reloading the page"
    ],
    "correct": "d",
    "explanation": "The default action of submitting is to send the form and load a new page. preventDefault cancels that so your script can handle the data.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-dataset-type",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "A row is `<li data-id=\"7\">`. What does `li.dataset.id === 7` evaluate to?",
    "options": [
     "true",
     "It throws a TypeError",
     "false, because dataset values are strings",
     "undefined"
    ],
    "correct": "c",
    "explanation": "Every dataset value is a string, so \"7\" is not strictly equal to 7. Convert with Number() before comparing.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-state-render",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "In the state-to-render pattern, what should a click handler normally do?",
    "options": [
     "Directly edit every affected DOM node",
     "Update the state, then call render()",
     "Read values from the DOM and store them in CSS classes",
     "Call location.reload()"
    ],
    "correct": "b",
    "explanation": "Handlers change state and render() makes the page match it. This keeps the count, the list and the messages from disagreeing.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-live-region",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "Which change makes \"3 items left\" announced by screen readers when its text changes?",
    "options": [
     "Give the element role=\"status\" (a live region) and update its text",
     "Set its tabindex to -1",
     "Give the paragraph the class \"live\"",
     "Hide the element with display: none"
    ],
    "correct": "a",
    "explanation": "A live region such as role=\"status\" tells assistive technology to read out text changes. It must exist in the page before the text changes.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-focus-after-add",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "After a task is added through a form, what is the best focus behaviour?",
    "options": [
     "Leave focus wherever it falls when the button is removed",
     "Move focus to the page body",
     "Focus the first task in the list",
     "Return focus to the input so the user can add another task"
    ],
    "correct": "d",
    "explanation": "Returning focus to the input supports keyboard users who want to keep typing, and avoids focus being lost.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-tabindex-minus",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "Why would you set `tabindex=\"-1\"` on a heading before calling `heading.focus()`?",
    "options": [
     "It puts the heading in the normal tab order",
     "It hides the heading from screen readers",
     "It makes the heading focusable by script without adding it to the tab order",
     "It is required for any element to receive a click"
    ],
    "correct": "c",
    "explanation": "tabindex -1 allows programmatic focus while keeping the element out of the Tab sequence, which is right for a heading you move focus to.",
    "difficulty": "advanced"
   },
   {
    "id": "webi-q-submit-vs-click",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "Why listen for `submit` on the form rather than `click` on the Add button?",
    "options": [
     "click cannot be used on buttons",
     "submit also fires when the user presses Enter in a field",
     "submit is the only event that bubbles",
     "click does not give access to the input value"
    ],
    "correct": "b",
    "explanation": "Forms submit by Enter as well as by clicking the button. A click listener misses the keyboard path.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-replace-children",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "What does `list.replaceChildren()` with no arguments do?",
    "options": [
     "Removes all of the list's child nodes, emptying it",
     "Removes the list element from the page",
     "Clones the list",
     "Replaces the list with a text node named undefined"
    ],
    "correct": "a",
    "explanation": "Called with no arguments it replaces the children with nothing. It is a concise way to clear a list before re-rendering.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-aria-pressed",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "What is `aria-pressed=\"true\"` used for?",
    "options": [
     "Marking a link as the current page",
     "Hiding an element from assistive technology",
     "Telling the browser to submit the form",
     "Exposing that a toggle button is currently on"
    ],
    "correct": "d",
    "explanation": "aria-pressed conveys the on/off state of a toggle button, such as an active filter. aria-current is the attribute for the current page link.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-checked-read",
    "chapterId": "webi-dom-events",
    "kind": "multiple_choice",
    "prompt": "After a user ticks a checkbox in a delegated click handler, what is the most direct way to read its new value?",
    "options": [
     "event.target.textContent",
     "event.target.value",
     "event.target.checked",
     "event.target.dataset.checked"
    ],
    "correct": "c",
    "explanation": "The `checked` property reflects the current state. `value` is the text submitted with the form and does not change when ticked.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-order-output",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "What does this log, in order? `console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);`",
    "options": [
     "1, 4, 3, 2",
     "1, 2, 3, 4",
     "1, 3, 4, 2",
     "1, 4, 2, 3"
    ],
    "correct": "a",
    "explanation": "Synchronous code (1 and 4) finishes first. Then the promise callback (3) runs as a microtask, and the timer callback (2) runs last as a task.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-fetch-404",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "A `fetch` call receives a 404 response. What happens to the promise?",
    "options": [
     "It rejects with a TypeError",
     "It resolves with an empty object automatically",
     "It stays pending until a timeout",
     "It resolves, and `response.ok` is false"
    ],
    "correct": "d",
    "explanation": "fetch rejects only when the request cannot complete (network failure, CORS block, abort). HTTP error statuses resolve normally, so you must check `response.ok`.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-forgot-await",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "What does `const user = getUser(1); console.log(user.name);` print if `getUser` is async and the await was forgotten?",
    "options": [
     "The name of the user",
     "null",
     "undefined, because user is a pending promise",
     "A SyntaxError"
    ],
    "correct": "c",
    "explanation": "Without await, `user` holds a promise object, which has no `name` property. Use `await getUser(1)` inside an async function.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-status-family",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "Which statement about HTTP status codes is correct?",
    "options": [
     "4xx means the server has a bug and the request may succeed if retried immediately",
     "4xx codes generally signal a problem with the request, while 5xx signal a problem on the server",
     "5xx means the request was malformed by the client",
     "2xx means the request was redirected"
    ],
    "correct": "b",
    "explanation": "4xx codes blame the request (bad input, not allowed, not found), 5xx blame the server, and 2xx means success. 3xx are redirects.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-retry-which",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "Which response is the most sensible candidate for an automatic retry with backoff?",
    "options": [
     "503 Service Unavailable",
     "401 Unauthorized",
     "400 Bad Request",
     "404 Not Found"
    ],
    "correct": "a",
    "explanation": "503 is usually temporary. Retrying a 404, 401 or 400 sends the same wrong request again and gets the same answer.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-cors-meaning",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "What is a CORS error in the browser console telling you?",
    "options": [
     "The response was not valid JSON",
     "Your code forgot to call response.json()",
     "The request URL is too long",
     "The server did not allow your page's origin to read its response"
    ],
    "correct": "d",
    "explanation": "CORS is enforced by the browser: unless the server sends matching Access-Control headers, your script cannot read a cross-origin response.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-cors-fix",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "Where must a genuine CORS problem be fixed?",
    "options": [
     "By adding mode: \"no-cors\" to every fetch to read the data",
     "By wrapping fetch in try/catch",
     "On the server (or through a same-origin proxy), by sending the correct headers",
     "By lowercasing the URL"
    ],
    "correct": "c",
    "explanation": "The permission has to come from the server. Client code cannot grant itself access; no-cors only gives an opaque response you cannot read.",
    "difficulty": "advanced"
   },
   {
    "id": "webi-q-all-vs-settled",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "You request forecasts for five cities and want to show the ones that succeeded even if some fail. Which is the best choice?",
    "options": [
     "Promise.all, because it runs in parallel",
     "Promise.allSettled, because it reports every outcome",
     "Promise.race, because it is fastest",
     "await each call in sequence without try/catch"
    ],
    "correct": "b",
    "explanation": "Promise.all rejects as soon as one promise rejects and you lose the others. allSettled waits for all and tells you which succeeded.",
    "difficulty": "advanced"
   },
   {
    "id": "webi-q-single-status",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "Why prefer one `status` field (`\"idle\" | \"loading\" | \"success\" | \"empty\" | \"error\"`) over several booleans?",
    "options": [
     "Impossible combinations such as loading and error at the same time cannot exist",
     "It uses less memory",
     "Booleans cannot be stored in objects",
     "It makes fetch faster"
    ],
    "correct": "a",
    "explanation": "With separate booleans, bugs can leave `isLoading` and `hasError` both true. One status value can only be one thing at a time.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-debounce-purpose",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "What problem does debouncing a search input solve?",
    "options": [
     "It blocks cross-origin requests",
     "It sends a request for every keystroke faster",
     "It caches every response forever",
     "It waits until the user pauses typing, so fewer requests are sent"
    ],
    "correct": "d",
    "explanation": "A debounced function delays running until calls stop for a set time, so typing \"oslo\" sends one request rather than four.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-abort-error",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "Your code catches an error with `error.name === \"AbortError\"` after `controller.abort()`. How should you treat it?",
    "options": [
     "As a server failure, and show an error message",
     "As a CORS problem",
     "As an expected cancellation, and usually ignore it",
     "As proof that JSON parsing failed"
    ],
    "correct": "c",
    "explanation": "An abort is deliberate, for example because a newer request replaced the old one. Showing an error for it would confuse the user.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-encode-uri",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "Which is the safest way to put a user-typed city into a query string?",
    "options": [
     "`?city=${city}`",
     "`?city=${encodeURIComponent(city)}`",
     "`?city=${city.trim()}`",
     "`?city=${JSON.stringify(city)}`"
    ],
    "correct": "b",
    "explanation": "encodeURIComponent escapes characters like spaces, ampersands and question marks so they cannot change the meaning of the URL.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-stale-response",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "A user searches \"Os\", then \"Oslo\". The \"Os\" response arrives last and overwrites the screen. What protects against this?",
    "options": [
     "Ignoring stale responses (for example aborting the old request or checking it is the latest)",
     "Calling render() twice",
     "Using var instead of let",
     "Setting response.ok to true"
    ],
    "correct": "a",
    "explanation": "Network replies can arrive out of order. Abort the older request or ignore any reply that is not for the latest request.",
    "difficulty": "advanced"
   },
   {
    "id": "webi-q-json-stringify",
    "chapterId": "webi-async-apis",
    "kind": "multiple_choice",
    "prompt": "What is `JSON.stringify({ a: 1, b: undefined, c: [2] })`?",
    "options": [
     "'{\"a\":1,\"b\":null,\"c\":[2]}'",
     "It throws because of undefined",
     "'{a:1,c:[2]}'",
     "'{\"a\":1,\"c\":[2]}'"
    ],
    "correct": "d",
    "explanation": "JSON has no undefined, so properties with undefined values are omitted from objects. In arrays they would become null.",
    "difficulty": "advanced"
   },
   {
    "id": "webi-q-storage-strings",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "What does `localStorage.setItem(\"user\", { name: \"Ada\" })` actually store?",
    "options": [
     "The object, ready to read back as an object",
     "The text \"[object Object]\"",
     "A JSON string automatically",
     "Nothing, it throws a TypeError"
    ],
    "correct": "b",
    "explanation": "Web Storage converts values to strings. Objects become \"[object Object]\", so use JSON.stringify when saving and JSON.parse when reading.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-session-vs-local",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "Which statement correctly contrasts sessionStorage and localStorage?",
    "options": [
     "sessionStorage is cleared when the tab is closed, localStorage persists",
     "sessionStorage is sent to the server on every request",
     "sessionStorage is larger than localStorage",
     "localStorage is only readable by the same tab"
    ],
    "correct": "a",
    "explanation": "Both share the same API and string-only values, but session data lasts for the tab session while local data remains after the browser closes.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-no-secrets",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "Why should you not keep a password in localStorage?",
    "options": [
     "It is too small to hold a password",
     "localStorage deletes values after one hour",
     "Passwords must be numbers",
     "Any script running on the page can read it, and users can see it in DevTools"
    ],
    "correct": "d",
    "explanation": "Storage is readable by every script on your origin, so an XSS bug would expose it. Secrets belong on the server, not in client storage.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-why-inject",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "Why pass `storage` into `createTracker(storage)` instead of calling `localStorage` inside it?",
    "options": [
     "localStorage is not allowed in functions",
     "It makes saving asynchronous",
     "The function can be tested with a fake storage and works where localStorage is missing",
     "It stops other tabs from reading the data"
    ],
    "correct": "c",
    "explanation": "Dependency injection decouples the logic from the browser global, so tests pass a memory object and the page passes localStorage.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-parse-fallback",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "What is the most robust way to read saved JSON from storage?",
    "options": [
     "JSON.parse(storage.getItem(key))",
     "Wrap getItem and JSON.parse in try/catch and return a fallback on failure",
     "Check only that getItem is not undefined",
     "Use eval on the stored string"
    ],
    "correct": "b",
    "explanation": "Storage can be missing, blocked, empty or hold corrupted text. A try/catch with a fallback keeps the app running in every case.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-urlsearch-get",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "What does `new URLSearchParams(\"?status=done\").get(\"page\")` return?",
    "options": [
     "null",
     "0",
     "An empty string",
     "undefined"
    ],
    "correct": "a",
    "explanation": "`get` returns null when the parameter is absent, so apply your own default and validate values that do exist.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-replace-vs-push",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "When would `history.replaceState` be the better choice than `pushState`?",
    "options": [
     "When the user moves to a new page they may want to go back to",
     "When the URL must be sent to the server",
     "When you want the browser to reload the page",
     "When updating the URL for small changes, such as each keystroke in a filter box, without adding history entries"
    ],
    "correct": "d",
    "explanation": "replaceState changes the address bar without adding an entry, so the Back button is not flooded with tiny steps.",
    "difficulty": "advanced"
   },
   {
    "id": "webi-q-git-branch",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "What is the purpose of `git switch -c feature/filters`?",
    "options": [
     "It deletes the filters feature",
     "It merges the branch into main",
     "It creates a new branch and moves onto it",
     "It uploads your code to GitHub"
    ],
    "correct": "c",
    "explanation": "The -c flag creates the branch, and switch moves to it, so new commits go there and main stays untouched.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-gitignore-node",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "Which entries belong in a typical .gitignore for a Vite project?",
    "options": [
     "package.json and index.html",
     "node_modules/ and dist/",
     "src/ and README.md",
     "package-lock.json and .git/"
    ],
    "correct": "b",
    "explanation": "node_modules is regenerated by npm install and dist is regenerated by the build. package.json and the lock file should be committed.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-dev-dependency",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "What does `npm install -D vite` do?",
    "options": [
     "Adds Vite to devDependencies, for tools used while developing and building",
     "Installs Vite globally for every project",
     "Deletes Vite from package.json",
     "Installs Vite without writing anything to disk"
    ],
    "correct": "a",
    "explanation": "-D (or --save-dev) records the package under devDependencies, meaning it is a build-time tool rather than code that ships in your app.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-vite-commands",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "Which command creates the optimised production files in the dist folder?",
    "options": [
     "npm run dev",
     "npm run preview",
     "npm install",
     "npm run build"
    ],
    "correct": "d",
    "explanation": "`npm run build` (vite build) outputs the optimised files. `dev` starts the dev server and `preview` serves the finished build locally.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-breakpoint",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "What happens when execution reaches a breakpoint you set in the DevTools Sources panel?",
    "options": [
     "The page reloads",
     "The file is saved",
     "The code pauses so you can inspect variables and step line by line",
     "The Network panel clears"
    ],
    "correct": "c",
    "explanation": "A breakpoint pauses execution at that line, letting you check values and step through the code to find where reality differs from your expectation.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-test-fresh",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "Why should each unit test create its own tracker and memory storage?",
    "options": [
     "Because memory storage is slow",
     "So one test cannot change the state another test depends on",
     "Because test functions cannot share variables",
     "To avoid using assertEqual"
    ],
    "correct": "b",
    "explanation": "Shared state makes tests depend on run order, causing confusing failures. Fresh state per test keeps them independent.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-next-id",
    "chapterId": "webi-state-tooling",
    "kind": "multiple_choice",
    "prompt": "Why does the tracker persist `nextId` rather than computing `tasks.length + 1`?",
    "options": [
     "After removing a task, length + 1 could reuse an id that is already in use",
     "JSON cannot store arrays",
     "length is slow to compute",
     "nextId makes localStorage faster"
    ],
    "correct": "a",
    "explanation": "With tasks 1, 2, 3, removing task 2 leaves length 2, so length + 1 would give 3 again, duplicating an existing id. A stored counter only grows.",
    "difficulty": "advanced"
   },
   {
    "id": "webi-q-f-spread-update",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "Which line updates one field of a task immutably?",
    "options": [
     "task.done = true",
     "Object.assign(task, { done: true })",
     "const next = { ...task, done: true }",
     "task[\"done\"]++"
    ],
    "correct": "c",
    "explanation": "Spread creates a new object with the changed field, leaving the original untouched. The other options mutate the existing object.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-f-nullish-zero",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "A saved quantity can legitimately be 0. Which expression keeps 0 but supplies 1 when the value is missing?",
    "options": [
     "qty || 1",
     "qty ?? 1",
     "qty && 1",
     "!qty ? 1 : qty"
    ],
    "correct": "b",
    "explanation": "`??` falls back only for null and undefined. `||` and the truthiness tests would replace 0 with 1.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-f-group-reduce",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "What does `items.reduce((g, i) => { (g[i.type] ??= []).push(i); return g; }, {})` build?",
    "options": [
     "An object that maps each type to an array of its items",
     "A sorted copy of items",
     "A count of items",
     "An array of unique types"
    ],
    "correct": "a",
    "explanation": "It groups: the first time a type appears it creates an array, and each item is pushed onto the array for its type.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-f-innerhtml-risk",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "A comment field value is placed in the page with `el.innerHTML = comment`. What is the main risk?",
    "options": [
     "The page becomes slower",
     "The element loses its class names",
     "The comment is converted to uppercase",
     "Markup in the comment, such as an image with an onerror handler, can run script on your page"
    ],
    "correct": "d",
    "explanation": "innerHTML parses its input as HTML, so untrusted input can inject scripts (XSS). textContent avoids this.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-f-delegation-target",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "In a delegated click handler on `#tasks`, which code finds the delete button even when the click lands on an icon inside it?",
    "options": [
     "e.target.id === \"delete\"",
     "e.currentTarget.dataset.action",
     "e.target.closest(\"[data-action=delete]\")",
     "e.target.parent"
    ],
    "correct": "c",
    "explanation": "closest walks up from the clicked node to the nearest matching ancestor, or returns null. It handles clicks on child elements of the button.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-f-render-rule",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "Which is the best description of a render function in the state-to-render pattern?",
    "options": [
     "It fetches data and then edits the DOM wherever needed",
     "It reads the state and makes the DOM match it, without changing the state",
     "It stores the DOM nodes in localStorage",
     "It replaces event listeners each time"
    ],
    "correct": "b",
    "explanation": "render is a function of state: the same state always produces the same page. Fetching and state changes happen elsewhere.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-f-focus-delete",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "A keyboard user deletes the focused item and the element disappears. What should the code do?",
    "options": [
     "Move focus deliberately, for example to the next item or the list heading",
     "Nothing, browsers always move focus to the next item",
     "Remove all focus outlines",
     "Reload the page"
    ],
    "correct": "a",
    "explanation": "When the focused element is removed, focus falls back to the body and the user loses their place. Moving focus on purpose keeps them oriented.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-f-event-order",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "What is logged by `console.log(\"a\"); setTimeout(() => console.log(\"b\")); (async () => { await null; console.log(\"c\"); })(); console.log(\"d\");`?",
    "options": [
     "a, d, b, c",
     "a, b, c, d",
     "a, c, d, b",
     "a, d, c, b"
    ],
    "correct": "d",
    "explanation": "a and d are synchronous. The code after `await` continues as a microtask (c) before the timer task (b).",
    "difficulty": "advanced"
   },
   {
    "id": "webi-q-f-fetch-ok",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "Why must you check `response.ok` after `await fetch(url)`?",
    "options": [
     "fetch never returns a response object",
     "ok is needed to read headers",
     "A 404 or 500 response still resolves the promise, so errors would otherwise be treated as data",
     "It makes the request cacheable"
    ],
    "correct": "c",
    "explanation": "fetch rejects only for network-level failures. HTTP error statuses resolve, so you must inspect `ok` or `status` yourself.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-f-5xx-retry",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "A request returns 503 and then 404. Which reaction is correct?",
    "options": [
     "Retry both with exponential backoff",
     "Retry the 503 with backoff; do not retry the 404",
     "Retry neither",
     "Retry only the 404"
    ],
    "correct": "b",
    "explanation": "503 is a temporary server condition that may succeed later. A 404 means the resource does not exist, so retrying sends the same doomed request.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-f-backoff",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "With base 500 ms and factor 2, what are the waits before retries 1, 2 and 3?",
    "options": [
     "500, 1000, 2000",
     "500, 500, 500",
     "500, 1500, 3000",
     "1000, 2000, 4000"
    ],
    "correct": "a",
    "explanation": "Each wait is base times factor to the power of (attempt - 1): 500, 1000, 2000. A maximum cap is usually added.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-f-injected-scheduler",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "Why does the debounce in this course take an injected scheduler object?",
    "options": [
     "To avoid closures",
     "To make the function asynchronous",
     "Because setTimeout cannot be called from a function",
     "So tests can trigger the scheduled callback immediately instead of waiting for real timers"
    ],
    "correct": "d",
    "explanation": "A fake scheduler records the callback so a test can run it on demand. This keeps the test fast and deterministic.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-f-loading-status",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "Which design best represents the lifecycle of a request in UI state?",
    "options": [
     "isLoading, hasError and isEmpty as separate booleans",
     "A global variable named state2",
     "A single status value such as idle, loading, success, empty or error",
     "Only the final data"
    ],
    "correct": "c",
    "explanation": "One status value cannot contradict itself, whereas three booleans can be true together and create impossible screens.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-f-cors",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "Your page on one origin calls an API on another origin and the browser blocks the response. What is the correct fix?",
    "options": [
     "Catch the error and ignore it",
     "The API server must send the appropriate CORS headers, or a same-origin proxy must be used",
     "Change fetch to XMLHttpRequest",
     "Add a longer timeout"
    ],
    "correct": "b",
    "explanation": "CORS is a server-granted permission enforced by the browser. Client code cannot bypass it.",
    "difficulty": "advanced"
   },
   {
    "id": "webi-q-f-storage-try",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "Why is `JSON.parse(localStorage.getItem(key))` alone risky?",
    "options": [
     "The stored text may be missing, corrupted or storage may be blocked, so it can throw",
     "getItem returns a promise",
     "parse only works on numbers",
     "It clears the storage"
    ],
    "correct": "a",
    "explanation": "Corrupted text makes JSON.parse throw, and blocked storage makes access throw. Use try/catch with a fallback and validate the shape.",
    "difficulty": "intermediate"
   },
   {
    "id": "webi-q-f-url-state",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "Which piece of state is best kept in the URL query string?",
    "options": [
     "A password",
     "An authentication token",
     "A large cached API response",
     "The selected filter and search term, so a view can be bookmarked and shared"
    ],
    "correct": "d",
    "explanation": "The URL is visible and shareable, which is great for filters and pages but wrong for secrets or bulky data.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-f-git-flow",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "What is the usual purpose of opening a pull request?",
    "options": [
     "To delete a branch",
     "To install npm packages",
     "To propose merging a branch and get it reviewed before it lands on main",
     "To run the Vite build"
    ],
    "correct": "c",
    "explanation": "A pull request presents your branch's changes for review and discussion, then merges them into the main branch once approved.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-f-vite-build",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "After `npm run build` in a Vite project, what do you upload to a static host?",
    "options": [
     "The node_modules folder",
     "The contents of the dist folder",
     "Only package.json",
     "The src folder"
    ],
    "correct": "b",
    "explanation": "The build writes the optimised static files to dist. node_modules and src are development material.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-f-test-pure",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "Why are pure functions such as `loadTasks(storage)` easy to unit test?",
    "options": [
     "Their result depends only on their inputs, so a test can pass a fake input and check the output",
     "They run faster than other functions",
     "They never throw errors",
     "They do not need names"
    ],
    "correct": "a",
    "explanation": "With no hidden dependencies on the DOM, network or globals, a test only needs to supply arguments and compare the result.",
    "difficulty": "beginner"
   },
   {
    "id": "webi-q-f-next-id",
    "chapterId": "webi-major-project",
    "kind": "multiple_choice",
    "prompt": "The dashboard computes a new task id as `Math.max(0, ...tasks.map(t => t.id)) + 1`. Why is `0` included?",
    "options": [
     "To make ids start at zero",
     "To sort the ids",
     "To convert ids to strings",
     "So the expression works for an empty list, where Math.max() alone would be -Infinity"
    ],
    "correct": "d",
    "explanation": "`Math.max()` with no arguments is -Infinity. Including 0 makes the first id 1.",
    "difficulty": "advanced"
   }
  ]
 },
 {
  "course": {
   "id": "web-advanced",
   "techId": "javascript",
   "title": "Full-Stack Web Development: React, Node and Production",
   "description": "Build and ship a full-stack web application. By the end you will be able to structure a React front end with state, effects, context and reducers; design a REST API with Node and Express; model data in SQL and protect it with authentication, authorisation and security basics; test, audit and deploy the result; and present a complete Team Task Manager project. Before starting you should be comfortable with modern JavaScript, the DOM, fetch and async code, Git and npm (course: Interactive Web Apps). Real tools such as React, Node, Express and databases run on your own computer; the in-browser exercises test the pure logic at their core.",
   "category": "web",
   "difficulty": "advanced",
   "objectives": [
    "Build React interfaces with components, props, state, effects, context, reducers and custom hooks",
    "Design a REST API in Node and Express with routing, middleware, validation and error handling",
    "Model relational data, write safe parameterised SQL and understand migrations and ORMs",
    "Implement authentication, authorisation and defences against XSS, CSRF and abuse",
    "Test, measure, audit for accessibility and deploy a web application with CI and monitoring",
    "Plan, build and present a full-stack Team Task Manager as a portfolio project"
   ],
   "minutes": 420,
   "order": 22,
   "status": "draft"
  },
  "chapters": [
   {
    "title": "Modern Frontend with React",
    "description": "Learn how React thinks: components, props, state, effects, context, reducers and custom hooks. The graded exercises test the pure logic at the heart of a React app, and you run the real thing locally with Vite.",
    "objectives": [
     "Describe UI as components that turn props and state into JSX",
     "Manage state with useState and useReducer and keep it minimal and immutable",
     "Use useEffect correctly, including cleanup and dependency arrays",
     "Share data with lifting state, context and custom hooks",
     "Write reducers and selectors as pure functions and test them"
    ],
    "id": "webf-react",
    "order": 1,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "title": "Backend with Node.js and Express",
    "description": "Understand HTTP, build a REST API with Express, and structure it with routes, middleware, validation and error handling. You will practise the logic as pure functions with mock request and response objects.",
    "objectives": [
     "Explain the HTTP request/response cycle, methods and status codes",
     "Define routes, route parameters and middleware chains in Express",
     "Design REST resources with consistent URLs, status codes and error bodies",
     "Validate input and centralise error handling",
     "Organise code into routes, controllers and services and configure it with environment variables"
    ],
    "id": "webf-node-express",
    "order": 2,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "title": "Databases, Authentication and Security",
    "description": "Model relational data, write safe SQL, and protect an application with password hashing, sessions or tokens, authorisation and defences against XSS, CSRF and abuse. Exercises build a safe query builder, an HTML escaper, a token verifier, a permission checker and a rate limiter.",
    "objectives": [
     "Design tables, keys and relationships and write SELECT, INSERT and JOIN queries",
     "Prevent SQL injection with parameterised queries and understand migrations and ORMs",
     "Store passwords safely and compare sessions with signed tokens and cookies",
     "Enforce authorisation with roles and ownership checks",
     "Defend against XSS, CSRF and abuse with escaping, cookie flags, CORS policy and rate limits"
    ],
    "id": "webf-db-auth-security",
    "order": 3,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "title": "Testing, Performance, Accessibility and Deployment",
    "description": "Prove your code works with tests and CI, make it fast and accessible, and get it running in production with containers, platforms, logging and monitoring. Exercises build a mini test runner, a TTL/LRU cache, an accessibility checker and a performance budget checker.",
    "objectives": [
     "Choose between unit, integration and end-to-end tests and design good test cases",
     "Describe a CI pipeline in GitHub Actions and the basics of Docker",
     "Explain caching headers, Core Web Vitals, bundle size and lazy loading",
     "Audit a page for common accessibility problems",
     "Deploy with environment configuration, logging and monitoring"
    ],
    "id": "webf-test-perf-deploy",
    "order": 4,
    "hasAssessment": true,
    "questionCount": 5,
    "passMark": 80
   },
   {
    "title": "Major Project and Final Assessment",
    "description": "Plan, build and present the Team Task Manager, a full-stack application. The graded exercise tests its runnable domain core, and the final assessment covers the whole course: passing it means you are ready for the next level (TypeScript, Next.js, cloud deployment and system design).",
    "objectives": [
     "Turn requirements into an architecture, API contract and database schema",
     "Build a full-stack app checkpoint by checkpoint on your own computer",
     "Implement task transitions, validation, permissions, filtering, sorting and pagination as pure functions",
     "Present a project with a README, screenshots and a live link",
     "Choose what to learn next: TypeScript, Next.js, cloud and system design"
    ],
    "id": "webf-major-project",
    "order": 5,
    "hasAssessment": true,
    "questionCount": 12,
    "passMark": 80
   }
  ],
  "lessons": [
   {
    "id": "webf-react-components-state",
    "chapterId": "webf-react",
    "title": "Components, Props and State",
    "order": 1,
    "summary": "React describes the UI as a function of props and state, and you update state immutably so React can re-render.",
    "body": "## Why React exists\n\nA settings page with a live preview, a badge count in the header, a list that filters as you type: in plain DOM code you must remember every place that depends on a piece of data and update each one by hand. Miss one and the screen lies. React flips the model: you describe **what the screen looks like for the current data**, and React works out the minimal DOM changes. That idea, UI as a function of state, is the whole library in one sentence.\n\n> Important: React, Vite and Node cannot run inside this lab. This chapter teaches the real tools in fenced code, shows how to run them in the section \"On your own computer\", and then the exercises test the plain JavaScript core (reducers, selectors, validation, immutable updates) that every React app is built on.\n\n## Components and JSX\n\nA component is a function that returns a description of UI. Names start with a capital letter so React can tell them from HTML tags.\n\n```jsx\nfunction Greeting({ name, excited = false }) {\n  return <p className=\"greeting\">Hello, {name}{excited ? '!' : '.'}</p>;\n}\n\nexport default function App() {\n  return (\n    <main>\n      <h1>Team board</h1>\n      <Greeting name=\"Ada\" excited />\n      <Greeting name=\"Grace\" />\n    </main>\n  );\n}\n```\n\n```text\nTeam board\nHello, Ada!\nHello, Grace.\n```\n\nJSX looks like HTML but it is JavaScript: a build tool turns each tag into a function call. The differences you will meet first:\n\n- Use `className` and `htmlFor` instead of `class` and `for`.\n- Anything in `{ }` is a JavaScript expression: variables, ternaries, function calls. Statements such as `if` are not allowed inside braces.\n- JSX **escapes** text by default, so `{userInput}` is safe against HTML injection. The escape hatch is named `dangerouslySetInnerHTML` for a reason.\n\n## Props flow down\n\n**Props** are the inputs to a component. They are read-only: a component never modifies its props. Data flows one way, from parent to child, and children talk back by calling functions passed as props.\n\n```jsx\nfunction Badge({ label, count }) {\n  return <span className=\"badge\">{label}: {count}</span>;\n}\n```\n\n## State: memory that triggers a re-render\n\n`useState` gives a component a value that survives re-renders plus a setter. Calling the setter schedules a new render with the new value.\n\n```jsx\nimport { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Clicked {count} times\n    </button>\n  );\n}\n```\n\nTwo rules trip everyone up. First, state is a **snapshot**: inside one render, `count` never changes, even after you call `setCount`. Second, when the new value depends on the old one, pass an updater function so it is always based on the latest value:\n\n```jsx\nsetCount(c => c + 1);\nsetCount(c => c + 1);   // together: +2, not +1\n```\n\n## Never mutate state\n\nReact decides whether to re-render by comparing references. If you mutate an array in place and pass the same array back, React sees \"no change\".\n\n```jsx\n// Wrong: same array reference, no re-render (and it breaks history/undo)\ntodos.push({ id: 4, text: 'Write tests' });\nsetTodos(todos);\n\n// Right: build new values\nsetTodos([...todos, { id: 4, text: 'Write tests' }]);                  // add\nsetTodos(todos.map(t => t.id === 4 ? { ...t, done: true } : t));       // update one\nsetTodos(todos.filter(t => t.id !== 4));                               // remove\n```\n\nThe same applies to objects: copy with spread (`{ ...user, name: 'Ada' }`), never assign to a field of the object held in state.\n\n## Lists and keys\n\nRender arrays with `map`, and give each item a **key** that is stable and unique among its siblings, usually a database id.\n\n```jsx\n<ul>\n  {todos.map(t => <li key={t.id}>{t.text}</li>)}\n</ul>\n```\n\n> Mistake: Using the array index as the key for a list that can be reordered, filtered or have items removed. React matches keys to component instances, so state such as a typed input value or a checkbox can jump to the wrong row. Use an id that belongs to the data.\n\n## Controlled forms\n\nA **controlled** input takes its value from state and reports changes through `onChange`, so React is the single source of truth.\n\n```jsx\nfunction SignupForm() {\n  const [email, setEmail] = useState('');\n  const valid = /^\\S+@\\S+\\.\\S+$/.test(email);      // derived, not stored\n  return (\n    <form onSubmit={e => { e.preventDefault(); if (valid) save(email); }}>\n      <label htmlFor=\"email\">Email</label>\n      <input id=\"email\" type=\"email\" value={email}\n             onChange={e => setEmail(e.target.value)} />\n      {!valid && email !== '' && <p role=\"alert\">Enter a valid email</p>}\n      <button disabled={!valid}>Join</button>\n    </form>\n  );\n}\n```\n\nNotice `valid` is computed during render, not stored in a second `useState`: two copies of the same fact eventually disagree.\n\n## On your own computer\n\n```bash\nnpm create vite@latest team-board -- --template react\ncd team-board\nnpm install\nnpm run dev\n```\n\nOpen the address Vite prints (usually `http://localhost:5173`) and edit `src/App.jsx`.\n\n## Recap\n\n- A component is a function from props and state to JSX; the screen is derived from data.\n- Props come in, are read-only and flow down; state is owned by one component and changes through its setter.\n- Update state immutably and use an updater function when the new value depends on the old.\n- Keys must be stable ids; controlled inputs keep state as the single source of truth.\n- Do not store what you can compute.\n"
   },
   {
    "id": "webf-react-effects-context-hooks",
    "chapterId": "webf-react",
    "title": "Effects, Context, Reducers and Custom Hooks",
    "order": 2,
    "summary": "Use effects only to synchronise with the outside world, and use lifting state, context, reducers and custom hooks to organise shared logic.",
    "body": "## When a component needs the outside world\n\nRendering must be a pure calculation. But real components also need to fetch data, set a document title, start a timer or subscribe to a WebSocket. These are **side effects**, and React gives them a home: `useEffect`, which runs after the screen has been painted.\n\n```jsx\nimport { useEffect, useState } from 'react';\n\nfunction UserCard({ userId }) {\n  const [user, setUser] = useState(null);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    const controller = new AbortController();\n    setUser(null);\n    setError(null);\n    fetch(`/api/users/${userId}`, { signal: controller.signal })\n      .then(res => (res.ok ? res.json() : Promise.reject(new Error(res.status))))\n      .then(setUser)\n      .catch(err => { if (err.name !== 'AbortError') setError(err); });\n    return () => controller.abort();        // cleanup\n  }, [userId]);                             // dependency array\n\n  if (error) return <p role=\"alert\">Could not load user.</p>;\n  if (!user) return <p>Loading...</p>;\n  return <h2>{user.name}</h2>;\n}\n```\n\nRead it slowly, because every part matters:\n\n- The effect runs after the first render and again whenever a value in the **dependency array** changes (here `userId`).\n- The function it returns is **cleanup**. React runs it before the next effect and when the component unmounts. Here it cancels a request that is no longer wanted, which prevents an old response from overwriting a newer one.\n- `[]` means \"run once on mount\". Omitting the array means \"run after every render\".\n\n## The pitfalls\n\n> Mistake: Forgetting a dependency, or lying about it. If the effect reads `userId` but the array is `[]`, it keeps using the first value forever (a stale closure). Let the linter rule `react-hooks/exhaustive-deps` guide you, and fix the code rather than silencing the rule.\n\n- **Infinite loops.** An effect that sets state which is in its own dependency array re-triggers itself. Objects and arrays created during render are new on every render, so `[options]` where `options = {}` inline will re-run every time.\n- **Effects for derived data.** If you write an effect whose only job is \"when `todos` changes, `setVisibleTodos(todos.filter(...))`\", delete it and compute `visibleTodos` during render. Effects are for synchronising with things outside React, not for shuffling your own state.\n- **Missing cleanup.** Every subscription, timer and listener you start needs a matching stop in the cleanup function, or you leak and double-fire.\n- In development, React Strict Mode deliberately runs effects twice on mount to expose missing cleanup. That is a feature.\n\n## Lifting state up\n\nWhen two siblings need the same data, move the state to their closest common parent and pass it down, along with setter callbacks.\n\n```jsx\nfunction Board() {\n  const [filter, setFilter] = useState('all');\n  return (\n    <>\n      <FilterBar value={filter} onChange={setFilter} />\n      <TaskList filter={filter} />\n    </>\n  );\n}\n```\n\n## Context for data many levels deep\n\nPassing a prop through five layers that do not use it is **prop drilling**. Context lets a provider make a value available to any descendant.\n\n```jsx\nimport { createContext, useContext, useState } from 'react';\n\nconst ThemeContext = createContext('light');\n\nfunction ThemeProvider({ children }) {\n  const [theme, setTheme] = useState('light');\n  return (\n    <ThemeContext.Provider value={{ theme, setTheme }}>\n      {children}\n    </ThemeContext.Provider>\n  );\n}\n\nfunction ThemeToggle() {\n  const { theme, setTheme } = useContext(ThemeContext);\n  return <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme}</button>;\n}\n```\n\nContext suits slow-changing, app-wide values: the signed-in user, theme, locale. It is not a replacement for all state management, because every consumer re-renders when the value changes.\n\n## useReducer: many transitions, one place\n\nWhen state has several fields or many kinds of update, `useReducer` centralises the rules in a **reducer**: a pure function `(state, action) => newState`.\n\n```jsx\nfunction counterReducer(state, action) {\n  switch (action.type) {\n    case 'increment': return { ...state, count: state.count + 1 };\n    case 'reset':     return { ...state, count: 0 };\n    default:          return state;\n  }\n}\n\nfunction Counter() {\n  const [state, dispatch] = useReducer(counterReducer, { count: 0 });\n  return <button onClick={() => dispatch({ type: 'increment' })}>{state.count}</button>;\n}\n```\n\nThe big win is that the reducer is plain JavaScript with no React in it, so you can test every transition with ordinary function calls. That is exactly how this chapter's exercises work.\n\n## Custom hooks and composition\n\nA **custom hook** is a function whose name starts with `use` that calls other hooks, letting you reuse stateful logic without reusing UI.\n\n```jsx\nfunction useLocalStorage(key, initial) {\n  const [value, setValue] = useState(() => {\n    const raw = localStorage.getItem(key);\n    return raw === null ? initial : JSON.parse(raw);\n  });\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n  return [value, setValue];\n}\n```\n\nFor UI reuse, prefer **composition**: components that accept `children` or other components as props, such as `<Card><TaskList /></Card>`, beat deep inheritance or huge configuration objects.\n\n## When not to use state\n\nAsk before adding state: can I compute it from props or other state? Does it change over time? Does a change need to update the screen? A value that never changes is a constant; a value you can derive is a variable inside the render; a value that changes but never affects what is drawn (a timer id) belongs in a `useRef`.\n\n## Recap\n\n- Effects synchronise with the outside world; list every value they use in the dependency array and clean up what you start.\n- Compute derived data in render, not in effects.\n- Lift state to the nearest common parent; use context for app-wide, rarely changing values.\n- Reducers make complex state transitions pure and testable; custom hooks share stateful logic.\n"
   },
   {
    "id": "webf-react-mini-cart",
    "chapterId": "webf-react",
    "title": "Mini-project: A Shopping Cart Core",
    "order": 3,
    "summary": "Build the cart as a reducer plus selectors, then wire it to a small React UI.",
    "body": "## Start with the logic, not the buttons\n\nA cart looks like a UI problem, but the risky parts are arithmetic and rules: adding the same product twice, removing an item at quantity zero, applying a discount without going negative. If those live in a pure reducer and pure selectors, you can verify them in seconds without rendering anything. The React layer then becomes a thin, boring shell. That is the order we will build in.\n\n## Step 1: design the state\n\nStore prices as **integer cents**. Floating point makes `0.1 + 0.2` equal `0.30000000000000004`, and money must never drift.\n\n```js\nconst initialCart = {\n  items: [\n    // { id: 'tee', name: 'T-shirt', price: 1500, qty: 2 }\n  ],\n};\n```\n\nStore only the facts (what was added and how many). Do **not** store the total; it is derived.\n\n## Step 2: the reducer\n\n```js\nfunction cartReducer(state, action) {\n  switch (action.type) {\n    case 'add': {\n      const found = state.items.find(i => i.id === action.item.id);\n      if (found) {\n        return {\n          ...state,\n          items: state.items.map(i =>\n            i.id === found.id ? { ...i, qty: i.qty + 1 } : i\n          ),\n        };\n      }\n      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] };\n    }\n    case 'setQty':\n      if (action.qty <= 0) {\n        return { ...state, items: state.items.filter(i => i.id !== action.id) };\n      }\n      return {\n        ...state,\n        items: state.items.map(i => (i.id === action.id ? { ...i, qty: action.qty } : i)),\n      };\n    case 'remove':\n      return { ...state, items: state.items.filter(i => i.id !== action.id) };\n    case 'clear':\n      return { ...state, items: [] };\n    default:\n      return state;\n  }\n}\n```\n\nEvery branch builds new objects and arrays. Nothing is mutated, so React (and your tests) can compare old and new state by reference.\n\nTry it by hand:\n\n```js\nlet s = { items: [] };\ns = cartReducer(s, { type: 'add', item: { id: 'tee', name: 'T-shirt', price: 1500 } });\ns = cartReducer(s, { type: 'add', item: { id: 'tee', name: 'T-shirt', price: 1500 } });\ns = cartReducer(s, { type: 'add', item: { id: 'mug', name: 'Mug', price: 900 } });\nconsole.log(s.items.map(i => i.id + 'x' + i.qty));\n```\n\n```text\n[ 'teex2', 'mugx1' ]\n```\n\n## Step 3: selectors\n\nA **selector** is a pure function that reads state and returns a derived value. Keeping them separate from the reducer means the reducer stays small and every screen can reuse them.\n\n```js\nconst selectSubtotal = state =>\n  state.items.reduce((sum, i) => sum + i.price * i.qty, 0);\n\nconst selectItemCount = state =>\n  state.items.reduce((n, i) => n + i.qty, 0);\n\nfunction selectDiscount(state, code) {\n  const subtotal = selectSubtotal(state);\n  if (code === 'SAVE10') return Math.floor(subtotal * 0.1);\n  if (code === 'FIVEOFF') return subtotal >= 3000 ? 500 : 0;\n  return 0;\n}\n\nconst selectTotal = (state, code) => selectSubtotal(state) - selectDiscount(state, code);\n\nconst formatPrice = cents => '$' + (cents / 100).toFixed(2);\n```\n\nWith the cart above (2 tees at 1500 and one mug at 900) the subtotal is 3900, `SAVE10` gives 390 off, and the total is 3510.\n\n```js\nconsole.log(formatPrice(selectTotal(s, 'SAVE10')));\n```\n\n```text\n$35.10\n```\n\n## Step 4: wire it to React\n\n```jsx\nimport { useReducer, useState } from 'react';\n\nconst PRODUCTS = [\n  { id: 'tee', name: 'T-shirt', price: 1500 },\n  { id: 'mug', name: 'Mug', price: 900 },\n];\n\nexport default function Shop() {\n  const [cart, dispatch] = useReducer(cartReducer, { items: [] });\n  const [code, setCode] = useState('');\n\n  return (\n    <main>\n      <h1>Shop</h1>\n      {PRODUCTS.map(p => (\n        <button key={p.id} onClick={() => dispatch({ type: 'add', item: p })}>\n          Add {p.name} ({formatPrice(p.price)})\n        </button>\n      ))}\n\n      <h2>Cart ({selectItemCount(cart)})</h2>\n      <ul>\n        {cart.items.map(i => (\n          <li key={i.id}>\n            {i.name} x {i.qty}\n            <button onClick={() => dispatch({ type: 'setQty', id: i.id, qty: i.qty - 1 })}>-1</button>\n          </li>\n        ))}\n      </ul>\n\n      <label htmlFor=\"code\">Discount code</label>\n      <input id=\"code\" value={code} onChange={e => setCode(e.target.value.toUpperCase())} />\n      <p>Total: {formatPrice(selectTotal(cart, code))}</p>\n    </main>\n  );\n}\n```\n\nThere is no \"total\" state and no effect to keep it current. The total is recalculated each render from the facts. That is cheap for a cart and impossible to get out of sync.\n\n> Mistake: Mutating `item.qty += 1` inside the reducer because it \"works\". It may appear to work, then React skips a re-render, or Strict Mode (which calls reducers twice in development) double-counts. Keep reducers pure.\n\n## On your own computer\n\nCreate a Vite React project (`npm create vite@latest cart -- --template react`), put the reducer and selectors in `src/cart.js`, and the component in `src/App.jsx`. Add a second file `src/cart.test.js` and try Vitest later in chapter 4: the tests you write there look just like the ones graded in this lab.\n\n## Your turn\n\nThe challenge exercise asks you to write this cart core yourself, including the discount rules and the price formatter. Finish it, then extend the UI on your own computer with a \"remove\" button and a \"clear cart\" link.\n\n## Recap\n\n- Put rules in pure reducers and selectors; keep React as a thin view.\n- Store money in integer cents and format only at the edge.\n- Store facts, derive totals; never keep a computed value in state.\n- Immutable updates make changes cheap to detect and simple to test.\n"
   },
   {
    "id": "webf-http-express-basics",
    "chapterId": "webf-node-express",
    "title": "HTTP, Routing and Middleware with Express",
    "order": 1,
    "summary": "An Express app is a chain of functions that turn an HTTP request into a response, matched by method and path.",
    "body": "## The conversation behind every page\n\nWhen your React app calls `fetch('/api/notes')`, a **request** travels to a server and a **response** comes back. Everything a backend does, whether it is a blog, a bank or a chat service, is a variation on that one exchange. If you understand it well, frameworks stop being magic.\n\nA request has a **method** (what to do), a **path** (which resource), **headers** (metadata such as `Content-Type` and `Authorization`) and sometimes a **body**. A response has a **status code**, headers and usually a body.\n\n```text\nPOST /api/notes HTTP/1.1\nContent-Type: application/json\n\n{\"title\":\"Buy milk\"}\n\nHTTP/1.1 201 Created\nContent-Type: application/json\n\n{\"id\":7,\"title\":\"Buy milk\"}\n```\n\n- `GET` reads, `POST` creates, `PUT` replaces, `PATCH` changes part, `DELETE` removes.\n- `GET` must be **safe** (no side effects). `PUT` and `DELETE` are **idempotent**: repeating them leaves the same result. `POST` is not.\n- Status families: `2xx` success, `3xx` redirect, `4xx` the client made a mistake, `5xx` the server failed.\n\n## A first Express server\n\nNode runs JavaScript outside the browser, and Express is a small framework on top of Node's HTTP module.\n\n```js\nimport express from 'express';\n\nconst app = express();\napp.use(express.json());              // parse JSON request bodies\n\napp.get('/health', (req, res) => {\n  res.json({ status: 'ok' });\n});\n\napp.get('/api/notes/:id', (req, res) => {\n  res.json({ id: Number(req.params.id) });\n});\n\napp.listen(3000, () => console.log('listening on http://localhost:3000'));\n```\n\nRequesting `GET /api/notes/42` returns `{\"id\":42}`. The handler receives `req` (method, path, `req.params`, `req.query`, `req.body`, `req.headers`) and `res` (`res.status(404)`, `res.json(obj)`, `res.set(name, value)`, `res.end()`). Methods like `status` return `res`, so they chain: `res.status(201).json(note)`.\n\nThree places carry input, and it is worth being exact about which is which:\n\n- **Route params** identify the resource: `/notes/:id` gives `req.params.id` (always a string).\n- **Query string** filters or pages: `/notes?q=milk&page=2` gives `req.query.q`.\n- **Body** carries the data for create and update requests.\n\n## Middleware: the chain\n\nMiddleware are functions `(req, res, next)`. Express runs them in the order you register them. Each one can read or change `req`/`res`, end the response, or call `next()` to pass control on.\n\n```js\nfunction logger(req, res, next) {\n  console.log(req.method, req.path);\n  next();\n}\n\nfunction requireApiKey(req, res, next) {\n  if (req.headers['x-api-key'] !== process.env.API_KEY) {\n    return res.status(401).json({ error: 'Invalid API key' });\n  }\n  next();\n}\n\napp.use(logger);\napp.use('/api', requireApiKey);\n```\n\n```text\nGET /health\nGET /api/notes/42\n```\n\nOrder matters. `express.json()` must come before the routes that read `req.body`; a logger placed after a route that already responded never runs for it. A middleware that neither responds nor calls `next()` leaves the request hanging until the client times out.\n\n> Mistake: Calling `res.json()` and then also `next()` (or sending two responses). The second send throws \"Cannot set headers after they are sent\". Use `return res.json(...)` so the function stops.\n\n## Routing in detail\n\nA route is a method plus a path pattern plus one or more handlers. Segments starting with `:` are parameters. Group related routes in a router and mount it under a prefix:\n\n```js\nimport { Router } from 'express';\n\nconst notes = Router();\nnotes.get('/', listNotes);\nnotes.post('/', createNote);\nnotes.get('/:id', getNote);\n\napp.use('/api/notes', notes);\n```\n\nInside the router the path is relative, so `notes.get('/:id')` answers `GET /api/notes/:id`. Express checks routes top to bottom and uses the first match, so put specific paths (`/notes/stats`) before parameterised ones (`/notes/:id`), or `stats` is read as an id.\n\n## Why handlers as plain functions matter\n\nA handler only uses `req` and `res`. If you keep handlers free of global state and pass their dependencies in, you can call them in a test with a fake `req` and a fake `res` that records what was sent. No server, no port, no network. The exercises in this chapter do exactly that, including writing a small router and a middleware runner to see how the chain really works.\n\n## On your own computer\n\nYou need Node.js (an LTS version) installed.\n\n```bash\nmkdir notes-api && cd notes-api\nnpm init -y\nnpm pkg set type=module\nnpm install express\nnode server.js\n```\n\nThen in another terminal:\n\n```bash\ncurl -i http://localhost:3000/health\n```\n\nUse `node --watch server.js` to restart automatically when files change.\n\n## Recap\n\n- HTTP is method + path + headers + body in, status + headers + body out.\n- Express matches a route by method and path, and middleware runs in registration order.\n- Params identify, query filters, body carries data.\n- Always end the request exactly once: respond or call `next()`.\n"
   },
   {
    "id": "webf-rest-validation-errors",
    "chapterId": "webf-node-express",
    "title": "REST Design, Validation and Error Handling",
    "order": 2,
    "summary": "Design predictable resource URLs and status codes, validate every input, and funnel errors through one handler.",
    "body": "## Why conventions beat creativity\n\nA mobile team, a partner and your own React app will all call your API. If `/getAllNotes`, `/notes/create` and `/deleteNote?id=3` each follow a different pattern, every client has to learn every quirk. **REST** is a set of conventions that make an API guessable: resources are nouns, HTTP methods are the verbs, and status codes carry the outcome.\n\n## Resource design\n\nModel the nouns of your domain and let the method say what to do.\n\n```text\nGET    /api/notes            list (supports ?q=&page=&limit=)\nPOST   /api/notes            create\nGET    /api/notes/42         read one\nPUT    /api/notes/42         replace\nPATCH  /api/notes/42         partial update\nDELETE /api/notes/42         remove\nGET    /api/projects/7/tasks tasks that belong to project 7\n```\n\n- Use plural nouns and lowercase. Nest only one level (`/projects/7/tasks`); deeper nesting is painful.\n- Return the created or updated resource in the body so the client does not need a second call.\n- Version when you must break clients: `/api/v1/...`.\n- Never put secrets in URLs; they end up in logs.\n\n## Choosing status codes\n\n- `200 OK` for a successful read or update, `201 Created` after a POST that made something (optionally with a `Location` header), `204 No Content` for success with no body, such as DELETE.\n- `400 Bad Request` for malformed or invalid input, `401 Unauthorized` when the client is not authenticated, `403 Forbidden` when they are authenticated but not allowed, `404 Not Found`, `409 Conflict` for duplicates or version clashes, `422 Unprocessable Content` if you prefer it for semantic validation errors. Pick one convention and keep it.\n- `429 Too Many Requests` for rate limiting, `500 Internal Server Error` when it is your bug.\n\n> Mistake: Returning `200` with `{ \"error\": \"not found\" }`. Clients, proxies and monitoring tools read the status code first. A wrong status hides failures.\n\n## Validate at the boundary\n\nAnything from `req.body`, `req.query`, `req.params` or headers is **untrusted**. Validate it before it reaches your logic, and respond with a body the client can act on.\n\n```js\nfunction validateNote(body) {\n  const errors = {};\n  if (typeof body?.title !== 'string' || body.title.trim() === '') {\n    errors.title = 'Title is required';\n  } else if (body.title.trim().length > 100) {\n    errors.title = 'Title must be 100 characters or fewer';\n  }\n  if (body?.body !== undefined && typeof body.body !== 'string') {\n    errors.body = 'Body must be text';\n  }\n  return errors;\n}\n\nfunction createNote(req, res) {\n  const errors = validateNote(req.body);\n  if (Object.keys(errors).length > 0) {\n    return res.status(400).json({ errors });\n  }\n  // ...save, then\n  res.status(201).json(note);\n}\n```\n\n```text\nPOST {\"title\": \"   \"}  ->  400 {\"errors\":{\"title\":\"Title is required\"}}\n```\n\nCheck types, not just presence (a number where you expect a string can crash later code), trim strings, enforce maximum lengths, and whitelist the fields you accept instead of saving `req.body` wholesale. Libraries such as Zod or Joi express the same rules declaratively, but the thinking is identical.\n\nAlso validate the route parameter: `Number(req.params.id)` of `\"abc\"` is `NaN`, and should produce a `400`, not a database error.\n\n## Centralised error handling\n\nExpress recognises an **error-handling middleware** by its four parameters. Errors thrown in synchronous handlers, or passed to `next(err)`, skip ahead to it.\n\n```js\nclass HttpError extends Error {\n  constructor(status, message) {\n    super(message);\n    this.status = status;\n  }\n}\n\napp.get('/api/notes/:id', async (req, res, next) => {\n  try {\n    const note = await notesService.find(Number(req.params.id));\n    if (!note) throw new HttpError(404, 'Note not found');\n    res.json(note);\n  } catch (err) {\n    next(err);\n  }\n});\n\n// must be registered last\napp.use((err, req, res, next) => {\n  const status = err.status ?? 500;\n  if (status >= 500) console.error(err);          // log the detail\n  res.status(status).json({\n    error: status >= 500 ? 'Internal Server Error' : err.message,\n  });\n});\n```\n\nTwo important habits: never leak stack traces or database messages to clients, and always log the real error on the server. Also add a catch-all 404 handler before the error handler so unknown paths return JSON.\n\nIn Express 5 a rejected promise from an async handler is forwarded to the error handler automatically; in Express 4 you must catch and call `next(err)` yourself.\n\n## Structure that scales\n\nSeparate three layers so each can change independently and be tested alone:\n\n- **Routes** map method and path to a controller.\n- **Controllers** speak HTTP: read `req`, validate, call a service, choose the status code.\n- **Services** hold business rules and talk to storage; they know nothing about `req` or `res`.\n\n```text\nsrc/\n  app.js              builds the express app\n  server.js           starts listening\n  config.js           reads environment variables\n  routes/notes.js\n  controllers/notesController.js\n  services/notesService.js\n  middleware/errorHandler.js\n```\n\nSplitting `app.js` from `server.js` lets tests import the app without opening a port.\n\n## Configuration and environment variables\n\nThings that change between machines (port, database URL, secrets) come from the environment, never from committed code.\n\n```js\nexport const config = {\n  port: Number(process.env.PORT ?? 3000),\n  databaseUrl: process.env.DATABASE_URL,\n  nodeEnv: process.env.NODE_ENV ?? 'development',\n};\nif (!config.databaseUrl && config.nodeEnv === 'production') {\n  throw new Error('DATABASE_URL is required');\n}\n```\n\nLocally use a `.env` file (listed in `.gitignore`) with `node --env-file=.env server.js`; in production the platform injects the variables. Fail fast at start-up if a required one is missing.\n\n## Recap\n\n- Nouns in URLs, verbs as methods, honest status codes.\n- Validate and whitelist everything that arrives; answer with structured 400 bodies.\n- One error handler, four parameters, registered last.\n- Routes, controllers, services; config from the environment.\n"
   },
   {
    "id": "webf-notes-api-mini",
    "chapterId": "webf-node-express",
    "title": "Mini-project: A Notes API",
    "order": 3,
    "summary": "Build a notes API as testable handler functions with a store and validation, then mount it in Express.",
    "body": "## The plan\n\nYou will build a notes API with five endpoints, in the order that keeps risk low: the store first (plain data), then validation, then the handlers, and only then the Express wiring. The first three parts are ordinary functions, so you can test them without starting a server.\n\n```text\nGET    /api/notes?q=milk   list, optionally filtered by title\nPOST   /api/notes          create\nGET    /api/notes/:id      read one\nPUT    /api/notes/:id      replace\nDELETE /api/notes/:id      remove\n```\n\n## Step 1: the store\n\nAn in-memory store with the same interface a database layer would have. Later you swap the implementation and nothing above it changes.\n\n```js\nfunction createStore() {\n  let notes = [];\n  let nextId = 1;\n  return {\n    all: () => notes,\n    find: id => notes.find(n => n.id === id),\n    insert(data) {\n      const note = { id: nextId++, title: data.title, body: data.body ?? '' };\n      notes = [...notes, note];\n      return note;\n    },\n    replace(id, data) {\n      const old = notes.find(n => n.id === id);\n      if (!old) return undefined;\n      const note = { id, title: data.title, body: data.body ?? '' };\n      notes = notes.map(n => (n.id === id ? note : n));\n      return note;\n    },\n    remove(id) {\n      const before = notes.length;\n      notes = notes.filter(n => n.id !== id);\n      return notes.length < before;\n    },\n  };\n}\n```\n\nThe counter lives in a closure, so each store starts fresh. That makes tests independent.\n\n## Step 2: validation\n\nReuse `validateNote` from the previous lesson, and add an id parser so `\"abc\"` or `\"1.5\"` is rejected instead of becoming `NaN`.\n\n```js\nfunction parseId(raw) {\n  const n = Number(raw);\n  return Number.isInteger(n) && n > 0 ? n : null;\n}\n```\n\n## Step 3: handlers as pure-ish functions\n\nEach handler takes its dependencies, then returns `(req, res)`. It never touches globals.\n\n```js\nfunction createHandlers(store) {\n  return {\n    list(req, res) {\n      const q = String(req.query?.q ?? '').toLowerCase();\n      const found = store.all().filter(n => n.title.toLowerCase().includes(q));\n      res.status(200).json(found);\n    },\n    create(req, res) {\n      const errors = validateNote(req.body);\n      if (Object.keys(errors).length) return res.status(400).json({ errors });\n      res.status(201).json(store.insert({ ...req.body, title: req.body.title.trim() }));\n    },\n    get(req, res) {\n      const id = parseId(req.params.id);\n      if (id === null) return res.status(400).json({ error: 'Invalid id' });\n      const note = store.find(id);\n      if (!note) return res.status(404).json({ error: 'Note not found' });\n      res.status(200).json(note);\n    },\n    // update and remove follow the same pattern\n  };\n}\n```\n\nTo test a handler you need a fake `res`. Because `status` returns `res`, the chain `res.status(201).json(x)` works on a tiny recording object:\n\n```js\nfunction mockRes() {\n  const res = {\n    statusCode: 200,\n    body: undefined,\n    ended: false,\n    status(code) { res.statusCode = code; return res; },\n    json(obj) { res.body = obj; return res; },\n    end() { res.ended = true; return res; },\n  };\n  return res;\n}\n\nconst store = createStore();\nconst h = createHandlers(store);\nconst res = mockRes();\nh.create({ body: { title: ' Milk ' } }, res);\nconsole.log(res.statusCode, res.body);\n```\n\n```text\n201 { id: 1, title: 'Milk', body: '' }\n```\n\nEach test builds its own store and response, so tests cannot affect each other.\n\n## Step 4: wire to Express\n\n```js\nimport express from 'express';\n\nexport function buildApp() {\n  const app = express();\n  const h = createHandlers(createStore());\n  app.use(express.json());\n  app.get('/api/notes', h.list);\n  app.post('/api/notes', h.create);\n  app.get('/api/notes/:id', h.get);\n  app.put('/api/notes/:id', h.update);\n  app.delete('/api/notes/:id', h.remove);\n  app.use((req, res) => res.status(404).json({ error: 'Not found' }));\n  return app;\n}\n```\n\nTry it with curl:\n\n```bash\ncurl -i -X POST localhost:3000/api/notes \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"title\":\"Buy milk\"}'\ncurl -i 'localhost:3000/api/notes?q=milk'\n```\n\nThe first request returns `201 Created` with the new note; the second returns a one-element array.\n\n> Mistake: Saving `req.body` directly. A client could add `id`, `isAdmin` or other fields you never intended. Copy only the fields you whitelisted.\n\n## On your own computer\n\nPut the code in `src/`, start it with `node --watch src/server.js`, and explore it with curl or a REST client extension. When you reach chapter 4 you will test the app with Vitest and a library that makes requests to it in memory.\n\n## Your turn\n\nThe challenge exercise asks for `createNotesApi()` returning the store and the five handlers, using a `res` with `status`, `json` and `end` like the one above. Mind the edge cases: invalid ids, missing notes, and a `204` on delete.\n\n## Recap\n\n- Build from the inside out: data, rules, handlers, then the framework.\n- Handlers that receive `req` and `res` and nothing else are trivial to test.\n- A fresh store per test keeps tests independent.\n- Whitelist fields and validate ids as well as bodies.\n"
   },
   {
    "id": "webf-sql-data-modelling",
    "chapterId": "webf-db-auth-security",
    "title": "Relational Data, SQL and Injection-Proof Queries",
    "order": 1,
    "summary": "Model data in related tables, query it with SQL, and always pass user input as parameters, never as pieces of the query text.",
    "body": "## Why a database, and why relational\n\nFiles and in-memory arrays vanish on restart and break when two requests write at once. A database gives you durability, concurrent access and queries. A **relational** database (PostgreSQL, MySQL, SQLite) stores data in tables with rows and columns, and links tables using keys so that each fact lives in exactly one place.\n\nA task app has users, projects and tasks. A task belongs to one project and may be assigned to one user:\n\n```sql\nCREATE TABLE users (\n  id            SERIAL PRIMARY KEY,\n  email         TEXT NOT NULL UNIQUE,\n  password_hash TEXT NOT NULL,\n  role          TEXT NOT NULL DEFAULT 'member'\n);\n\nCREATE TABLE projects (\n  id       SERIAL PRIMARY KEY,\n  name     TEXT NOT NULL,\n  owner_id INTEGER NOT NULL REFERENCES users(id)\n);\n\nCREATE TABLE tasks (\n  id          SERIAL PRIMARY KEY,\n  project_id  INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,\n  assignee_id INTEGER REFERENCES users(id),\n  title       TEXT NOT NULL,\n  status      TEXT NOT NULL DEFAULT 'todo',\n  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n```\n\n- A **primary key** uniquely identifies a row. A **foreign key** (`REFERENCES`) points at another table's key and the database refuses values that do not exist.\n- `one-to-many` (project has many tasks) is a foreign key on the \"many\" side. `many-to-many` (tasks with many tags) needs a join table holding two foreign keys.\n- `NOT NULL`, `UNIQUE` and `CHECK` push your rules into the database, which is the last line of defence when application code has a bug.\n\n## The four queries you use daily\n\n```sql\nINSERT INTO tasks (project_id, title) VALUES (1, 'Write README');\n\nSELECT id, title, status\nFROM tasks\nWHERE project_id = 1 AND status <> 'done'\nORDER BY created_at DESC\nLIMIT 20;\n\nUPDATE tasks SET status = 'done' WHERE id = 5;\n\nDELETE FROM tasks WHERE id = 5;\n```\n\n> Mistake: Running `UPDATE` or `DELETE` without a `WHERE`. It changes every row. In a console, start a transaction first, and always check the row count.\n\n## Joins\n\nA `JOIN` combines rows from related tables.\n\n```sql\nSELECT t.title, p.name AS project, u.email AS assignee\nFROM tasks t\nJOIN projects p ON p.id = t.project_id\nLEFT JOIN users u ON u.id = t.assignee_id\nWHERE p.owner_id = 3;\n```\n\n`JOIN` keeps only rows with a match on both sides. `LEFT JOIN` keeps every task even when it has no assignee, filling the user columns with `NULL`. Aggregates summarise groups:\n\n```sql\nSELECT status, COUNT(*) AS n FROM tasks WHERE project_id = 1 GROUP BY status;\n```\n\n```text\n status | n\n--------+---\n todo   | 4\n done   | 9\n```\n\n## Indexes\n\nWithout an index the database scans every row to answer `WHERE project_id = 1`. An index is a sorted lookup structure that makes that search fast, at the cost of slower writes and more storage.\n\n```sql\nCREATE INDEX idx_tasks_project_status ON tasks (project_id, status);\n```\n\nIndex columns you filter, join and sort on. Do not index everything. Use `EXPLAIN` to see whether a query uses an index.\n\n## SQL injection and parameterised queries\n\nHere is the classic vulnerability:\n\n```js\n// DANGEROUS: user input becomes part of the SQL text\nconst sql = `SELECT * FROM users WHERE email = '${req.body.email}'`;\n```\n\nIf the email is `' OR '1'='1`, the query becomes `... WHERE email = '' OR '1'='1'` and returns every user. With stacked statements an attacker could drop tables. The bug is mixing **code** and **data** in one string.\n\nThe fix is a **parameterised query**: the SQL text has placeholders and the values travel separately, so the database never parses them as SQL.\n\n```js\n// node-postgres\nconst result = await pool.query(\n  'SELECT id, email FROM users WHERE email = $1',\n  [req.body.email]\n);\n```\n\nPlaceholders work for **values** only. Table names, column names and sort directions cannot be parameters, so if they vary, check them against a fixed whitelist in your code. The exercise for this chapter builds exactly this: a function that returns `{ text, values }` and refuses unsafe identifiers.\n\n## Migrations\n\nYou will change the schema many times. A **migration** is a versioned script (`001_create_users.sql`, `002_add_task_status.sql`) that moves the schema forward and is committed to Git, so every developer and every environment runs the same steps in order. Tools such as Prisma Migrate, Knex or node-pg-migrate track which have run. Never edit a migration that has already been applied elsewhere; add a new one.\n\n## ORMs in concept\n\nAn **ORM** (object-relational mapper) such as Prisma, Drizzle or Sequelize lets you work with typed objects instead of hand-written SQL. A Prisma-style schema describes models, and the tool generates both migrations and a client:\n\n```text\nmodel Task {\n  id        Int      @id @default(autoincrement())\n  title     String\n  status    String   @default(\"todo\")\n  project   Project  @relation(fields: [projectId], references: [id])\n  projectId Int\n}\n```\n\n```js\nconst open = await prisma.task.findMany({\n  where: { projectId: 1, status: { not: 'done' } },\n  orderBy: { createdAt: 'desc' },\n  take: 20,\n});\n```\n\nORMs parameterise for you and catch typos early, but you still need to understand the SQL they emit, because slow or N+1 queries (one query per row in a loop) are your responsibility.\n\n## On your own computer\n\nInstall PostgreSQL (or use SQLite to start), open `psql`, create the tables above and try the queries. Then `npm install pg` and run one parameterised query from Node.\n\n## Recap\n\n- Tables, primary keys and foreign keys keep each fact in one place; constraints enforce rules.\n- JOIN combines related rows, LEFT JOIN keeps unmatched ones, indexes speed up lookups.\n- Never concatenate input into SQL; use placeholders and whitelist identifiers.\n- Migrations version your schema; ORMs generate SQL but do not remove the need to understand it.\n"
   },
   {
    "id": "webf-auth-security",
    "chapterId": "webf-db-auth-security",
    "title": "Authentication, Authorisation and Web Security",
    "order": 2,
    "summary": "Hash passwords, choose between sessions and tokens, check permissions on the server, and defend against XSS, CSRF and abuse.",
    "body": "## Three different questions\n\n- **Authentication**: who are you?\n- **Authorisation**: what are you allowed to do?\n- **Security hygiene**: what if someone sends hostile input or steals something?\n\nMost breaches come from confusing the first two: a request is logged in, so the code assumes it may do anything.\n\n## Passwords: hash, never store\n\nStore only a **slow, salted hash** made with bcrypt or argon2. A fast hash such as SHA-256 lets attackers try billions of guesses a second; these algorithms are deliberately expensive and add a random **salt** so identical passwords produce different hashes.\n\n```js\nimport bcrypt from 'bcrypt';\n\nconst hash = await bcrypt.hash(password, 12);        // cost factor 12\nconst ok   = await bcrypt.compare(attempt, user.password_hash);\n```\n\nRespond to a failed login with the same message whether the email or the password was wrong (\"Invalid email or password\") so the response does not reveal which accounts exist.\n\n## Sessions versus tokens\n\nAfter login the server must recognise the browser on later requests.\n\n- **Server-side session**: the server stores session data and sends the browser a random **session id** in a cookie. Easy to revoke (delete the row), but needs shared storage when you run several servers.\n- **Signed token (JWT)**: the server sends a token containing claims such as `{ \"sub\": 7, \"role\": \"member\", \"exp\": 1767225600 }` plus a **signature**. Any server with the secret can verify it without a lookup. A JWT is **signed, not encrypted**: anyone can read the payload, so never put secrets in it. It is hard to revoke before `exp`, so keep lifetimes short.\n\nA token has the shape `header.payload.signature`, each part base64url-encoded. Verification recomputes the signature over header and payload with the secret and compares; if anything was altered, the signatures differ. Always check `exp`, and use a well-reviewed library in production.\n\n## Cookies and their flags\n\nWhere you keep the session id or token matters. A cookie set with these attributes is hard to misuse:\n\n```text\nSet-Cookie: sid=9f8c...; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600\n```\n\n- `HttpOnly`: JavaScript cannot read it, so an XSS bug cannot steal it directly.\n- `Secure`: only sent over HTTPS.\n- `SameSite=Lax` (or `Strict`): not sent on most cross-site requests, which blunts CSRF.\n\nStoring tokens in `localStorage` is convenient but readable by any script on the page.\n\n## Authorisation: check on the server, every time\n\nHiding a button in React is not security; anyone can call your API with curl. Every endpoint must check permissions itself. Two common models:\n\n- **Role-based**: `admin`, `member`, `viewer` each allow a set of actions.\n- **Ownership**: a member may edit only tasks they created or are assigned to.\n\n```js\nfunction canDeleteTask(user, task) {\n  if (user.teamId !== task.teamId) return false;   // never cross teams\n  return user.role === 'admin' || task.ownerId === user.id;\n}\n```\n\n> Mistake: Trusting an id from the client, for example `DELETE /tasks/9` without checking that task 9 belongs to the caller's team. This bug (insecure direct object reference) is among the most common real-world holes. Load the resource, then check the relationship.\n\nDefault to **deny**: unknown role or action returns false.\n\n## XSS: cross-site scripting\n\nIf you insert user-supplied text into a page as HTML, an attacker can include `<script>` or `<img onerror=...>` that runs in other users' browsers with their cookies and privileges. Defences:\n\n- Output-encode: turn `&`, `<`, `>`, `\"` and `'` into entities when placing text into HTML. React and most template engines do this automatically; `innerHTML` and `dangerouslySetInnerHTML` do not.\n- Use `textContent` for text in DOM code.\n- Validate URLs: allow `https:` and `http:` only, so `javascript:` links cannot be stored.\n- Send a **Content-Security-Policy** header to limit where scripts may load from, as a second layer.\n\n## CSRF: cross-site request forgery\n\nBrowsers attach cookies automatically. A malicious page can make the victim's browser submit `POST https://bank.example/transfer`, and the cookie goes along. Defences: `SameSite` cookies, a CSRF token that must be echoed in a header or form field, checking `Origin` on state-changing requests, and never changing state on `GET`.\n\n## CORS\n\nThe browser's **same-origin policy** stops a page on `app.example` from reading responses from `api.example`. **CORS** is how the API opts in, by sending headers such as `Access-Control-Allow-Origin: https://app.example`. It is enforced by browsers, not by the server, so it does not protect your API from curl. Allow specific origins, not `*`, when credentials are involved.\n\n## Rate limiting and secrets\n\n- Limit requests per key (IP or user) per time window to slow brute-force logins and scraping; respond `429` with a `Retry-After` header.\n- Secrets (database URLs, signing keys, API tokens) live in environment variables or a secrets manager, never in Git. If one leaks, rotate it; deleting the commit is not enough.\n- Keep dependencies updated (`npm audit`) and log security events without logging passwords or tokens.\n\n## Recap\n\n- Hash passwords slowly; sessions are easy to revoke, JWTs are stateless but signed, not secret.\n- Use HttpOnly, Secure and SameSite cookies.\n- Authorise on the server with roles plus ownership, default deny.\n- Encode output against XSS, use tokens or SameSite against CSRF, configure CORS narrowly, rate-limit, and protect secrets.\n"
   },
   {
    "id": "webf-auth-layer-mini",
    "chapterId": "webf-db-auth-security",
    "title": "Mini-project: Auth and Permissions for a Team Task App",
    "order": 3,
    "summary": "Build the signed-token, permission and rate-limit pieces of a team task app as small pure functions, then plug them into Express middleware.",
    "body": "## What you are building\n\nThe Team Task Manager (the major project in chapter 5) needs three guards around its API: prove who the caller is, decide what they may do, and stop abuse. You will write each as a small function that receives its dependencies (secret, clock, signing function) as parameters. That makes them deterministic and testable, exactly like the injected clock in the rate limiter.\n\n## Step 1: tokens with an injected signer\n\nReal code uses HMAC-SHA-256 from Node's `crypto` module. To keep the logic testable anywhere, the functions take a `sign(data, secret)` function.\n\n```js\nconst b64 = s => btoa(s);\nconst unb64 = s => atob(s);\n\nfunction signToken(payload, secret, sign) {\n  const body = b64(JSON.stringify(payload));\n  return body + '.' + sign(body, secret);\n}\n```\n\nOn your own computer, the production `sign` would be:\n\n```js\nimport { createHmac } from 'node:crypto';\nconst sign = (data, secret) =>\n  createHmac('sha256', secret).update(data).digest('base64url');\n```\n\n## Step 2: verify everything, in a safe order\n\n```js\nfunction verifyToken(token, secret, sign, nowMs) {\n  const parts = typeof token === 'string' ? token.split('.') : [];\n  if (parts.length !== 2) return { ok: false, reason: 'malformed' };\n  const [body, signature] = parts;\n  if (sign(body, secret) !== signature) return { ok: false, reason: 'bad-signature' };\n  let payload;\n  try { payload = JSON.parse(unb64(body)); }\n  catch { return { ok: false, reason: 'malformed' }; }\n  if (payload.exp * 1000 <= nowMs) return { ok: false, reason: 'expired' };\n  return { ok: true, payload };\n}\n```\n\nThe order is deliberate. Check the structure first, then the signature, and only then trust and read the payload. An unsigned or altered token is rejected before any of its contents are used. (Production code compares signatures with a constant-time function such as `crypto.timingSafeEqual` to avoid leaking information through timing.)\n\nWith a fake signer (a stand-in that just mixes the secret and the text length) you can see the behaviour:\n\n```js\nconst fake = (data, secret) => secret + ':' + data.length;\nconst t = signToken({ sub: 7, exp: 2000 }, 's3cret', fake);\nconsole.log(verifyToken(t, 's3cret', fake, 1000 * 1000).ok);\nconsole.log(verifyToken(t, 'other', fake, 1000 * 1000).reason);\nconsole.log(verifyToken(t, 's3cret', fake, 3000 * 1000).reason);\n```\n\n```text\ntrue\nbad-signature\nexpired\n```\n\n## Step 3: a permission function\n\nOne function answers every \"may this user do this?\" question, so rules live in one place.\n\n```js\nfunction can(user, action, resource) {\n  if (!user || !resource) return false;\n  if (user.teamId !== resource.teamId) return false;\n  switch (user.role) {\n    case 'admin':  return true;\n    case 'member': return memberCan(user, action, resource);\n    case 'viewer': return action === 'task:read';\n    default:       return false;\n  }\n}\n```\n\nNote the first checks: no user means deny, and a different team means deny even for admins. Default deny at the end covers unknown roles.\n\n## Step 4: a rate limiter with a clock\n\n```js\nfunction createRateLimiter({ limit, windowMs, now }) {\n  const hits = new Map();\n  return function allow(key) {\n    const t = now();\n    const entry = hits.get(key);\n    if (!entry || t - entry.start >= windowMs) {\n      hits.set(key, { start: t, count: 1 });\n      return true;\n    }\n    entry.count += 1;\n    return entry.count <= limit;\n  };\n}\n```\n\nBecause `now` is a parameter, a test can advance a fake clock instead of waiting a minute. In production you pass `Date.now`.\n\n## Step 5: plug into Express\n\n```js\nfunction authenticate(req, res, next) {\n  const token = (req.headers.authorization ?? '').replace('Bearer ', '');\n  const result = verifyToken(token, config.jwtSecret, sign, Date.now());\n  if (!result.ok) return res.status(401).json({ error: 'Unauthorised' });\n  req.user = result.payload;\n  next();\n}\n\nconst requireCan = (action, load) => async (req, res, next) => {\n  const resource = await load(req);\n  if (!resource) return res.status(404).json({ error: 'Not found' });\n  if (!can(req.user, action, resource)) return res.status(403).json({ error: 'Forbidden' });\n  req.resource = resource;\n  next();\n};\n\napp.delete('/api/tasks/:id', authenticate,\n  requireCan('task:delete', req => tasksService.find(Number(req.params.id))),\n  deleteTask);\n```\n\n> Important: Whether to return `404` or `403` for a resource in someone else's team is a design choice. `404` leaks less. Pick one rule and apply it everywhere.\n\n## Your turn\n\nThe challenge exercise asks you to write `signToken`, `verifyToken` and `can` against a test suite that uses a fake signer and fake times. When they pass, wire them into Express on your own machine and try the endpoint with curl, with no token, a tampered token and a viewer's token.\n\n## Recap\n\n- Inject secrets, signers and clocks so security code is deterministic to test.\n- Verify shape, then signature, then expiry, and only then use the payload.\n- Centralise permissions in one default-deny function; check team and ownership.\n- Rate limiting needs only a counter per key and a clock.\n"
   },
   {
    "id": "webf-testing-ci",
    "chapterId": "webf-test-perf-deploy",
    "title": "Testing Strategy and Continuous Integration",
    "order": 1,
    "summary": "Write fast unit tests, a few integration tests and very few end-to-end tests, and run them automatically on every push.",
    "body": "## Tests are how you change code without fear\n\nEvery change can break something far away. Without tests you find out from users; with tests you find out in seconds. A good suite is also documentation: each test states a rule the system must keep. The aim is confidence per minute of run time, not a percentage on a badge.\n\n## The test pyramid\n\n- **Unit tests** check one function or component in isolation: a reducer, a validator, a permission check. They are fast (milliseconds), so you can have hundreds.\n- **Integration tests** check several pieces together: an Express app with its routes, validation and an in-memory or test database, called with real HTTP-like requests. Fewer, slower, and they catch wiring mistakes that unit tests cannot.\n- **End-to-end (E2E) tests** drive a real browser through a real deployment: sign in, create a task, see it on the board. Tools such as Playwright do this. They are the most realistic and the slowest and flakiest, so keep a small set for critical journeys.\n\nMost of your tests should be at the bottom. That is why this course keeps writing logic as pure functions: they are the cheapest things to test.\n\n## A unit test with Vitest\n\nVitest (and Jest, which looks almost identical) gives you `describe`, `it` and `expect`.\n\n```js\n// src/cart.test.js\nimport { describe, it, expect } from 'vitest';\nimport { cartReducer, selectTotal } from './cart.js';\n\ndescribe('cartReducer', () => {\n  it('increments quantity when the same item is added twice', () => {\n    const item = { id: 'tee', name: 'T-shirt', price: 1500 };\n    let state = { items: [] };\n    state = cartReducer(state, { type: 'add', item });\n    state = cartReducer(state, { type: 'add', item });\n    expect(state.items).toHaveLength(1);\n    expect(state.items[0].qty).toBe(2);\n  });\n\n  it('does not mutate the previous state', () => {\n    const before = { items: [] };\n    cartReducer(before, { type: 'add', item: { id: 'a', name: 'A', price: 1 } });\n    expect(before.items).toHaveLength(0);\n  });\n});\n```\n\nRun with `npx vitest` (watch mode) or `npx vitest run` (once, for CI).\n\n## Designing good tests\n\n- **Arrange, act, assert**: set up data, call the code, check the outcome. One behaviour per test, with a name that reads like a sentence.\n- Test **behaviour, not implementation**. Assert what a function returns or what a user sees, not which private helper it called. Then refactoring does not break tests.\n- Cover **edges**: empty input, zero, the boundary value (999 vs 1000), invalid types, and the error paths, not only the happy path.\n- Make tests **deterministic**. Inject the clock, random source and network instead of using the real ones, just as the rate limiter accepted `now`. A test that fails one run in twenty is worse than none.\n- Keep tests **independent**: no shared mutable state, any order.\n- Use **test doubles** sparingly: a fake that records calls is fine for email or payment gateways; do not mock the code you are trying to test.\n\n> Mistake: Writing a test that cannot fail, for example one that asserts a mock returns what you told it to return. After writing a test, break the code on purpose and check the test goes red.\n\n## An integration test for the API\n\n```js\nimport request from 'supertest';\nimport { buildApp } from './app.js';\n\nit('creates and lists a note', async () => {\n  const app = buildApp();\n  const created = await request(app).post('/api/notes').send({ title: 'Milk' });\n  expect(created.status).toBe(201);\n\n  const list = await request(app).get('/api/notes');\n  expect(list.body).toEqual([expect.objectContaining({ title: 'Milk' })]);\n});\n```\n\nSupertest calls the app in memory, with no port. It is why we separated `buildApp()` from `server.js`.\n\n## An end-to-end test with Playwright\n\n```js\nimport { test, expect } from '@playwright/test';\n\ntest('a member can add a task', async ({ page }) => {\n  await page.goto('http://localhost:5173');\n  await page.getByLabel('Title').fill('Write docs');\n  await page.getByRole('button', { name: 'Add task' }).click();\n  await expect(page.getByRole('listitem')).toContainText('Write docs');\n});\n```\n\nSelecting by role and label, as here, both mirrors how users find things and nudges you to build accessible pages.\n\n## Continuous integration\n\n**CI** runs your checks on every push and pull request on a clean machine, so \"works on my computer\" stops being an excuse. With GitHub Actions the pipeline is a file in your repository:\n\n```text\n# .github/workflows/ci.yml\nname: CI\non:\n  push:\n    branches: [main]\n  pull_request:\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n          cache: npm\n      - run: npm ci\n      - run: npm run lint\n      - run: npm test -- --run\n      - run: npm run build\n```\n\n`npm ci` installs exactly what `package-lock.json` says, which makes builds reproducible. Protect the `main` branch so pull requests cannot merge until the workflow is green. Secrets needed in CI (deploy tokens) are stored in the repository settings and read as `${{ secrets.NAME }}`, never written in the file.\n\n## On your own computer\n\n```bash\nnpm install -D vitest\nnpm pkg set scripts.test=\"vitest\"\nnpx vitest run\n```\n\nCommit a workflow file, push a branch, and open the Actions tab on GitHub to watch it run.\n\n## Recap\n\n- Many fast unit tests, some integration tests, few E2E tests.\n- Good tests are deterministic, independent, behaviour-focused and cover edges.\n- Separate app construction from listening so tests can call it in memory.\n- CI runs lint, tests and build on every change; make it a merge requirement.\n"
   },
   {
    "id": "webf-performance-a11y-deploy",
    "chapterId": "webf-test-perf-deploy",
    "title": "Performance, Accessibility and Deployment",
    "order": 2,
    "summary": "Measure Core Web Vitals, ship less JavaScript, cache correctly, build accessible pages and deploy with logging and monitoring.",
    "body": "## Fast, usable, running\n\nA page that takes six seconds to show content loses visitors; a form a screen reader cannot use excludes people; a deployment nobody is watching fails silently at 3 a.m. This lesson covers the three habits that turn a working app into a professional one.\n\n## Performance: measure first\n\nGoogle's **Core Web Vitals** describe what users feel:\n\n- **LCP** (Largest Contentful Paint): how long until the main content appears. Good is 2.5 seconds or less.\n- **INP** (Interaction to Next Paint): how quickly the page reacts to clicks and keys. Good is 200 ms or less.\n- **CLS** (Cumulative Layout Shift): how much content jumps around while loading. Good is 0.1 or less.\n\nMeasure with Lighthouse (in Chrome DevTools) for lab data and with real-user monitoring for field data. Do not optimise by guessing.\n\nCommon fixes, in rough order of payoff:\n\n- Send **less JavaScript**. Analyse the bundle (`npx vite-bundle-visualizer`), remove heavy libraries you barely use, and prefer small ones.\n- **Code-split and lazy-load** routes and rarely used components:\n\n```jsx\nimport { lazy, Suspense } from 'react';\nconst Reports = lazy(() => import('./Reports.jsx'));\n\nfunction App() {\n  return (\n    <Suspense fallback={<p>Loading...</p>}>\n      <Reports />\n    </Suspense>\n  );\n}\n```\n\n- **Images**: correct size, modern formats (WebP or AVIF), `width` and `height` attributes (prevents layout shift), and `loading=\"lazy\"` for images below the fold.\n- Avoid long tasks on the main thread; move heavy work to a Web Worker.\n\n## Caching headers\n\nCaching lets browsers and CDNs skip work. You control it with headers:\n\n```text\n# Built assets have a hash in the name (app.3f9c1a.js), so they never change\nCache-Control: public, max-age=31536000, immutable\n\n# The HTML page must be revalidated so users get new asset names\nCache-Control: no-cache\n```\n\n`no-cache` means \"check with the server before reusing\". An `ETag` lets the server answer `304 Not Modified` cheaply. Use `private` for responses that contain user data so shared caches do not store them, and `no-store` for truly sensitive responses.\n\n> Mistake: Long-lived caching on a file whose name does not change (for example `main.js`). Users keep the old version for a year. Cache forever only what is content-hashed.\n\n## Accessibility audits\n\nAccessibility (a11y) means people using screen readers, keyboards, zoom or voice control can use your app. It is also legal in many countries and improves SEO. Start with the mechanical failures that tools catch:\n\n- Every `<img>` has an `alt` attribute (empty `alt=\"\"` for purely decorative images).\n- Every form control has a label (`<label for>`, wrapping `<label>`, or `aria-label`).\n- The page has `<html lang=\"en\">`, one `<h1>`, and headings that do not skip levels.\n- Text has enough colour contrast (4.5:1 for body text) and interactive elements show focus.\n- Everything works with the keyboard alone; use real `<button>` and `<a>` elements rather than clickable `<div>`s.\n\nAutomated tools (Lighthouse, axe DevTools) find roughly a third of problems. Then test by hand: tab through the page, zoom to 200 percent, and try a screen reader such as NVDA or VoiceOver. The mini-project builds a tiny checker so you see how these rules are actually detected.\n\n## Containers and environments\n\n**Docker** packages your app with its runtime so it runs the same everywhere.\n\n```text\nFROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nEXPOSE 3000\nCMD [\"node\", \"src/server.js\"]\n```\n\n```bash\ndocker build -t notes-api .\ndocker run -p 3000:3000 -e DATABASE_URL=postgres://... notes-api\n```\n\nCopying `package*.json` first lets Docker reuse the cached install layer when only your source changed. Add a `.dockerignore` with `node_modules` and `.env`. Keep separate configuration per environment (development, test, production) through environment variables, not code branches.\n\n## Deploying\n\nPlatforms such as Vercel and Netlify host front ends, and Render, Railway or Fly.io run back ends and databases. The typical flow: connect the GitHub repository, set the build command (`npm run build`) and start command, add environment variables in the dashboard, and every push to `main` deploys. Pull requests can get preview URLs. Run database migrations as a deploy step, and keep a way to roll back to the previous release.\n\n## Logging and monitoring\n\n- Log **structured** events as JSON (`{\"level\":\"error\",\"route\":\"/api/tasks\",\"status\":500}`), with a request id, to standard output; the platform collects them. Never log passwords, tokens or full card numbers.\n- Expose `GET /health` so the platform can restart an unhealthy instance.\n- Use an error tracker (such as Sentry) and uptime checks, and alert on error rate and latency rather than on every single error.\n\n## Recap\n\n- Measure LCP, INP and CLS; ship less JavaScript; lazy-load and size images.\n- Cache hashed assets forever and revalidate HTML.\n- Audit accessibility with tools and by hand.\n- Containers and platforms make deployment repeatable; logs, health checks and alerts make it observable.\n"
   },
   {
    "id": "webf-audit-tool-mini",
    "chapterId": "webf-test-perf-deploy",
    "title": "Mini-project: A Page Audit Tool",
    "order": 3,
    "summary": "Write a checker that scans a DOM for accessibility problems and compares page metrics with a performance budget.",
    "body": "## Why build the checker yourself\n\nAudit tools look like magic until you write one. Each rule is a small question asked of the DOM: \"does this image have an alt attribute?\". Building a few teaches you exactly what the rules mean and how to run such checks in CI. You will finish with two functions: `auditPage(doc)` for accessibility and `checkBudget(metrics, budget)` for performance.\n\n## Step 1: define what an issue is\n\nEvery finding is a plain object, so it is easy to print, count and test.\n\n```js\n// { rule: 'img-alt', message: 'Image is missing an alt attribute', selector: 'img.hero' }\n```\n\nThe function returns an array; an empty array means \"no problems found by these rules\".\n\n## Step 2: images without alt\n\n`alt=\"\"` is **valid** and means \"decorative, skip me\". A missing attribute is the failure, so test for the attribute, not for truthiness.\n\n```js\nfunction imageIssues(doc) {\n  return [...doc.querySelectorAll('img')]\n    .filter(img => !img.hasAttribute('alt'))\n    .map(img => ({ rule: 'img-alt', message: 'Image is missing an alt attribute' }));\n}\n```\n\n## Step 3: inputs without labels\n\nA control is labelled if any of these is true: a `<label for=\"its-id\">` exists, it sits inside a `<label>`, or it has `aria-label` or `aria-labelledby`. Buttons and hidden inputs do not need a label.\n\n```js\nfunction isLabelled(doc, el) {\n  if (el.closest('label')) return true;\n  if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')) return true;\n  return !!el.id && !!doc.querySelector('label[for=\"' + el.id + '\"]');\n}\n\nfunction labelIssues(doc) {\n  const controls = doc.querySelectorAll(\n    'input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea'\n  );\n  return [...controls]\n    .filter(el => !isLabelled(doc, el))\n    .map(() => ({ rule: 'input-label', message: 'Form control has no label' }));\n}\n```\n\nA placeholder is **not** a label: it disappears as you type and is not reliably announced.\n\n## Step 4: heading order\n\nScreen reader users navigate by headings, so the outline should not jump from `h1` to `h3`. Going back up (h3 to h2) is fine; going down by more than one level is the problem.\n\n```js\nfunction headingIssues(doc) {\n  const issues = [];\n  let prev = 0;\n  for (const h of doc.querySelectorAll('h1, h2, h3, h4, h5, h6')) {\n    const level = Number(h.tagName[1]);\n    if (prev && level > prev + 1) {\n      issues.push({ rule: 'heading-order', message: `Heading jumps from h${prev} to h${level}` });\n    }\n    prev = level;\n  }\n  return issues;\n}\n```\n\nFor `<h1>`, `<h3>`, `<h2>` this reports one issue (h1 to h3) and none for the drop back to h2.\n\n## Step 5: assemble, and test in a scratch document\n\n```js\nfunction auditPage(doc) {\n  const issues = [];\n  if (!doc.documentElement.getAttribute('lang')) {\n    issues.push({ rule: 'html-lang', message: 'The html element needs a lang attribute' });\n  }\n  return [...issues, ...imageIssues(doc), ...labelIssues(doc), ...headingIssues(doc)];\n}\n```\n\nTo test it without a real page, build a throwaway document:\n\n```js\nconst doc = document.implementation.createHTMLDocument('fixture');\ndoc.documentElement.lang = 'en';\ndoc.body.innerHTML = '<h1>Hi</h1><h3>Oops</h3><img src=\"a.png\">';\nconsole.log(auditPage(doc).map(i => i.rule));\n```\n\n```text\n[ 'img-alt', 'heading-order' ]\n```\n\n(The order follows the order of the checks: images, then labels, then headings.)\n\n## Step 6: a performance budget\n\nA **budget** is a limit you agree on in advance, for example \"JavaScript under 170 KB, LCP under 2500 ms\". CI fails when a change breaks it, which stops slow creep.\n\n```js\nfunction checkBudget(metrics, budget) {\n  return Object.keys(budget)\n    .filter(key => typeof metrics[key] === 'number' && metrics[key] > budget[key])\n    .map(key => ({ metric: key, actual: metrics[key], limit: budget[key] }));\n}\n\nconsole.log(checkBudget({ jsKb: 210, lcpMs: 2100 }, { jsKb: 170, lcpMs: 2500 }));\n```\n\n```text\n[ { metric: 'jsKb', actual: 210, limit: 170 } ]\n```\n\n> Mistake: Using `>=` so a value exactly on the limit fails. A budget is a maximum; meeting it exactly is a pass.\n\n## On your own computer\n\nRun Lighthouse from Chrome DevTools or `npx lighthouse http://localhost:5173 --view`, and install the axe DevTools extension to compare its findings with your checker. Lighthouse CI can apply budgets in a pipeline automatically.\n\n## Your turn\n\nThe challenge exercise is a web page. Implement `auditPage`, `checkBudget` and a `renderReport` function that lists the issues in the page. The tests build their own fixtures, so the page itself can stay simple.\n\n## Recap\n\n- Each audit rule is a small, testable question about the DOM.\n- `alt=\"\"` is legal; a missing alt is not. Placeholders are not labels.\n- Budgets turn performance goals into automatic pass or fail checks.\n"
   },
   {
    "id": "webf-plan-team-task-manager",
    "chapterId": "webf-major-project",
    "title": "Plan the Team Task Manager",
    "order": 1,
    "summary": "Turn requirements into an architecture, an API contract, a database schema, a folder structure and a component tree before writing code.",
    "body": "## Why plan before typing\n\nProjects stall when you start with a login page and discover three weeks later that tasks and teams do not fit together. An hour of design lets you build in a sensible order, spot the risky parts early and know when you are done. This lesson produces the design; the next one is the build plan.\n\n> Important: The guided build in this chapter runs on your own computer with Node, a database and a browser. It is **not auto-graded**. What is graded in this lab is the project's runnable domain core (the last exercise), which you will also reuse in your real build.\n\n## Requirements\n\n**Team Task Manager**: small teams track work on a shared board.\n\n- Users register and sign in with email and password.\n- A user belongs to one team and has a role: `admin`, `member` or `viewer`.\n- Tasks have a title, status (`todo`, `in_progress`, `done`), priority (`low`, `medium`, `high`), an optional assignee and an optional due date.\n- Members create tasks, update tasks they own or are assigned to, and delete tasks they own. Admins can do everything in their team. Viewers can only read.\n- The board can be filtered by status, assignee and text, sorted, and paginated.\n\nExplicitly **out of scope** for version 1: real-time updates, file uploads, email notifications. Writing down what you will not build protects the deadline.\n\n## Architecture\n\n```text\nBrowser (React, Vite)  --JSON over HTTPS-->  API (Node, Express)  -->  PostgreSQL\n   components, hooks        routes -> controllers -> services          tables + migrations\n   fetch + state            auth, validation, permissions              parameterised SQL\n```\n\nDesign decisions and their reasons:\n\n- **Domain core as pure functions** (transitions, validation, permissions, queries). No framework inside, so it is unit-tested quickly and can even be shared with the front end.\n- **Token in an HttpOnly cookie** with `SameSite=Lax`, so scripts cannot read it. The API also checks permission on every request.\n- **Layers** in the API: routes map URLs, controllers speak HTTP, services apply rules and call the repository that runs SQL.\n- **Plain SQL with a small query helper** (or Prisma if you prefer); either way, only parameterised queries.\n\n## Database schema\n\n```sql\nCREATE TABLE teams (\n  id   SERIAL PRIMARY KEY,\n  name TEXT NOT NULL\n);\n\nCREATE TABLE users (\n  id            SERIAL PRIMARY KEY,\n  team_id       INTEGER NOT NULL REFERENCES teams(id),\n  email         TEXT NOT NULL UNIQUE,\n  password_hash TEXT NOT NULL,\n  role          TEXT NOT NULL CHECK (role IN ('admin', 'member', 'viewer'))\n);\n\nCREATE TABLE tasks (\n  id          SERIAL PRIMARY KEY,\n  team_id     INTEGER NOT NULL REFERENCES teams(id),\n  owner_id    INTEGER NOT NULL REFERENCES users(id),\n  assignee_id INTEGER REFERENCES users(id),\n  title       TEXT NOT NULL CHECK (char_length(title) <= 100),\n  status      TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),\n  priority    TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),\n  due_date    DATE,\n  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\nCREATE INDEX idx_tasks_team_status ON tasks (team_id, status);\n```\n\nEvery task row carries `team_id` so that every query can filter by the caller's team, which is the basis of the permission checks. The `CHECK` constraints repeat the application rules as a safety net.\n\n## API contract\n\nAgree the contract first; the front end and back end can then be built independently.\n\n```text\nPOST   /api/auth/register      {email, password, teamName}      201 {id, email, role}\nPOST   /api/auth/login         {email, password}                200 {id, email, role} + cookie\nPOST   /api/auth/logout                                         204\nGET    /api/tasks?status=&assignee=&q=&sort=&page=&pageSize=   200 {items, total, page, pageSize, totalPages}\nPOST   /api/tasks              {title, priority?, dueDate?, assigneeId?}   201 task\nPATCH  /api/tasks/:id          partial fields                   200 task\nPOST   /api/tasks/:id/transition {to}                           200 task\nDELETE /api/tasks/:id                                           204\nErrors: 400 {errors:{field:message}} | 401 | 403 | 404 {error} | 429\n```\n\n## Folder structure\n\n```text\nteam-task-manager/\n  server/\n    src/\n      app.js  server.js  config.js\n      domain/        tasks.js  permissions.js  (pure, unit-tested)\n      routes/        auth.js  tasks.js\n      controllers/\n      services/\n      db/            pool.js  migrations/001_init.sql\n      middleware/    authenticate.js  errorHandler.js  rateLimit.js\n    test/\n  client/\n    src/\n      main.jsx  App.jsx\n      api.js\n      components/    TaskBoard.jsx  TaskList.jsx  TaskItem.jsx  TaskForm.jsx  FilterBar.jsx\n      hooks/         useTasks.js  useAuth.js\n      context/       AuthContext.jsx\n  .github/workflows/ci.yml\n  README.md\n```\n\n## React component tree\n\n```text\nApp\n  AuthProvider (context: user, login, logout)\n    LoginPage\n    BoardPage\n      FilterBar (status, assignee, search)\n      TaskForm (controlled, validates before submit)\n      TaskList\n        TaskItem (status button, delete button, shown only if permitted)\n      Pagination\n```\n\nState ownership: `BoardPage` owns `filters` and `page` (lifted, shared by FilterBar, list and pagination); `useTasks(filters, page)` is a custom hook that fetches with an effect and cleanup; the logged-in user lives in context because many components read it.\n\n## Recap\n\n- Write requirements and a \"not now\" list before designing.\n- Put rules in a pure domain core; keep HTTP, SQL and React as thin layers around it.\n- Schema, API contract, folder structure and component tree give you a map to build from.\n"
   },
   {
    "id": "webf-build-checkpoints",
    "chapterId": "webf-major-project",
    "title": "Build It: Checkpoint by Checkpoint",
    "order": 2,
    "summary": "Follow eight checkpoints on your own computer to build the app, verifying each one before starting the next.",
    "body": "## How to work\n\nBuild in small, verifiable steps and commit at every checkpoint. If a checkpoint does not work, fix it before moving on, because later steps assume it. This is a guided build **on your own computer**; the lab cannot run Node, a database or React, so none of this lesson is auto-graded. The graded exercise covers the domain core you build in checkpoint 2.\n\n## Checkpoint 1: repository and tooling\n\n```bash\nmkdir team-task-manager && cd team-task-manager\ngit init\nmkdir server && cd server && npm init -y && npm pkg set type=module\nnpm install express pg bcrypt cookie-parser\nnpm install -D vitest supertest\ncd .. && npm create vite@latest client -- --template react\n```\n\nAdd a `.gitignore` containing `node_modules`, `.env` and `dist`. **Verify**: `node --version` works, `npm run dev` starts the Vite page.\n\n## Checkpoint 2: the domain core (tested)\n\nIn `server/src/domain/tasks.js` write the pure functions: `validateTask`, `canTransition` / `transitionTask`, `can` (permissions) and `queryTasks` (filter, sort, paginate). Write Vitest tests next to them first, including the edge cases from this course. **Verify**: `npx vitest run` is green. The graded exercise asks for this same core.\n\n## Checkpoint 3: database and migrations\n\nCreate a local PostgreSQL database, put the schema from the previous lesson in `db/migrations/001_init.sql`, and write a tiny script that runs migration files in order and records which ones have run. Add `DATABASE_URL` to `.env` and read it in `config.js`. **Verify**: `psql` shows the three tables and the index.\n\n## Checkpoint 4: the API without auth\n\nImplement the task routes with controllers and services, using parameterised queries in a repository module. Use the error-handling middleware and return the error shapes from the contract. **Verify** with supertest integration tests and with curl:\n\n```bash\ncurl -i -X POST localhost:3000/api/tasks \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"title\":\"Write README\"}'\n```\n\nExpected: `201` and the task JSON. An empty title must give `400` with `errors.title`.\n\n## Checkpoint 5: authentication and authorisation\n\nAdd register and login with bcrypt, issue a signed token in an `HttpOnly; SameSite=Lax` cookie (add `Secure` in production), and an `authenticate` middleware that sets `req.user`. Call `can()` in every task route after loading the task, and always filter queries by `req.user.teamId`. Add a rate limiter to login. **Verify** with tests for these cases: no cookie gives 401, a viewer deleting gives 403, a member of another team gets 404 or 403 consistently.\n\n## Checkpoint 6: the React client\n\nBuild the tree from the plan, bottom up: `TaskItem`, `TaskList`, `TaskForm`, `FilterBar`, then `BoardPage` with state and `useTasks`. Use a Vite proxy so `/api` reaches the server during development:\n\n```js\n// client/vite.config.js\nexport default {\n  server: { proxy: { '/api': 'http://localhost:3000' } },\n};\n```\n\nRules to keep: controlled form inputs, labels on every field, `key={task.id}`, loading and error states in the hook, and buttons shown only when `can()` allows (the server still enforces it). **Verify** by creating, transitioning and deleting a task in the browser.\n\n## Checkpoint 7: quality gates\n\nAdd a Playwright test for the main journey, run Lighthouse and fix what it reports (labels, contrast, image sizes), and add the GitHub Actions workflow from chapter 4 so lint, tests and build run on every pull request. **Verify**: the Actions tab shows a green run.\n\n## Checkpoint 8: deploy\n\nDeploy the database and API to a platform such as Render (set `DATABASE_URL`, the token secret and `NODE_ENV=production` as environment variables, and run migrations in the release step), and the client to a static host such as Vercel. Point the client at the API URL, restrict CORS to the client origin, and check `GET /health`. **Verify** by registering a new user on the live site.\n\n> Mistake: Leaving deployment to the last evening. Deploy a hello-world version at checkpoint 3 or 4 so environment and networking problems appear early, then redeploy as you go.\n\n## When you are stuck\n\n- Reproduce with the smallest request (curl) before blaming the UI.\n- Read the server logs; the real error is almost always there.\n- Check the browser Network tab: status, request body and response body.\n- Commit often so you can return to a working checkpoint.\n\n## Recap\n\n- Eight checkpoints: tooling, domain core, database, API, auth, client, quality gates, deploy.\n- Each has a \"verify\" step; do not skip it.\n- The guided build is done on your own computer and is not auto-graded, while the domain core is graded next.\n"
   },
   {
    "id": "webf-review-ship-next",
    "chapterId": "webf-major-project",
    "title": "Review, Ship and What Comes Next",
    "order": 3,
    "summary": "Review the project against a checklist, present it as a portfolio piece, and choose your next learning steps.",
    "body": "## What you can now do\n\nIf you have worked through this course you can:\n\n- Structure a React interface with components, state, effects, context, reducers and custom hooks.\n- Design and build a REST API in Express with validation, middleware, error handling and layered code.\n- Model relational data, write parameterised SQL and reason about migrations and ORMs.\n- Implement password hashing, signed tokens, role and ownership permissions, and protect against XSS, CSRF, CORS mistakes and abuse.\n- Write unit, integration and end-to-end tests, set up CI, audit performance and accessibility, and deploy with logging and monitoring.\n- Explain these choices in an interview, with a working project to point at.\n\nThe final assessment in this chapter covers the whole course. A pass means you are ready for the next level: typed, framework-based and cloud-scale development.\n\n## A pre-ship review checklist\n\n- **Correctness**: every rule in the domain core has a test, including edges and error paths.\n- **Security**: no secrets in Git, permissions checked on the server, parameterised queries, escaped output, cookie flags set, login rate-limited.\n- **Accessibility**: all controls labelled, keyboard operable, headings in order, alt text present, contrast checked.\n- **Performance**: bundle analysed, routes lazy-loaded where it helps, images sized.\n- **Operations**: `/health` endpoint, structured logs, environment variables documented, migrations run on deploy.\n\n## Showing the work\n\nA hiring manager gives a repository about two minutes. Make those minutes count.\n\n- **README**: one-sentence summary, a screenshot or short GIF at the top, the live link, the tech stack, features, how to run it locally (copy-pasteable commands, including how to set up `.env` from a committed `.env.example`), and how to run the tests.\n- **Decisions section**: three or four sentences on why (for example, \"token in an HttpOnly cookie rather than localStorage, to limit XSS impact\"). Explaining trade-offs shows judgment.\n- **Screenshots**: the board, a validation error, and a mobile width. Describe them with alt text in the README.\n- **Live deployment**: a working link, with a demo account so visitors need not register. Keep it running; a dead link looks worse than none.\n- **Clean history**: meaningful commit messages, a green CI badge, no committed secrets.\n- **Known limitations and next steps**: an honest list shows maturity.\n\n```text\n# Team Task Manager\n\nShared task board for small teams. React, Express, PostgreSQL.\nLive demo: https://your-app.example  (demo login in the repo wiki)\n\n## Features\n- Roles (admin, member, viewer) with ownership rules\n- Filter, sort and paginate tasks\n## Run locally\ncp .env.example .env\nnpm install && npm run migrate && npm run dev\n## Tests\nnpm test\n```\n\n## What to learn next\n\n- **TypeScript**: adds types to JavaScript so whole classes of bugs show up in your editor. Convert the domain core first; the pure functions and their tests make a safe starting point.\n- **Next.js** (or a similar full-stack React framework): server rendering, file-based routing and API routes in one project. You will recognise every concept here; the framework changes where the code runs.\n- **Cloud and infrastructure**: containers in production, managed databases, object storage, queues, infrastructure as code, and cost awareness on a provider such as AWS, Google Cloud or Azure.\n- **System design**: scaling reads with caching and replicas, background jobs, idempotency, observability, and trade-offs between consistency and availability. Practise by sketching how your task manager would handle a million users.\n\nPick one and build a second project with it rather than reading about all four. Each new tool sticks when you apply it to something you already understand.\n\n## Final recap\n\n- Review against a checklist before you call a project done.\n- A good README with a screenshot, live link, run instructions and reasoning is a portfolio asset.\n- Next: TypeScript, Next.js, cloud, system design, learned by building.\n"
   }
  ],
  "exercises": [
   {
    "id": "webf-ex-todos-reducer",
    "chapterId": "webf-react",
    "title": "Todo reducer, selectors and a render function",
    "instructions": "## Task\n\nYou are building the pure core of a React todo list. A todo looks like `{ id, text, done }`. The state is an array of todos.\n\nWrite these functions:\n\n- `todosReducer(state, action)` handling:\n  - `{ type: 'add', id, text }` appends `{ id, text: trimmedText, done: false }`. If the trimmed text is empty, return the **same** state object unchanged.\n  - `{ type: 'toggle', id }` flips `done` on the matching todo only.\n  - `{ type: 'remove', id }` removes that todo.\n  - `{ type: 'clearDone' }` removes every todo whose `done` is true.\n  - Any other action returns the state unchanged.\n- `selectVisible(todos, filter)` returns todos for `'all'`, `'active'` (not done) or `'done'`. Unknown filters behave like `'all'`.\n- `selectStats(todos)` returns `{ total, done, remaining }`.\n- `renderTodoItem(todo)` returns an HTML string, escaping `&`, `<`, `>` and `\"` in the text. Exact format:\n  - done: `<li class=\"todo done\"><label><input type=\"checkbox\" checked> TEXT</label></li>`\n  - not done: `<li class=\"todo\"><label><input type=\"checkbox\"> TEXT</label></li>`\n\nThe reducer must be **pure**: never modify the state or todo objects you receive.",
    "language": "javascript",
    "starter": "function todosReducer(state, action) {\n  // TODO: switch on action.type and return NEW arrays/objects (no mutation)\n  return state;\n}\n\nfunction selectVisible(todos, filter) {\n  // TODO\n  return [];\n}\n\nfunction selectStats(todos) {\n  // TODO: { total, done, remaining }\n  return {};\n}\n\nfunction escapeHtml(s) {\n  // TODO: replace & < > \" with entities (do & first)\n  return s;\n}\n\nfunction renderTodoItem(todo) {\n  // TODO: build the <li> string described in the task\n  return '';\n}\n",
    "solution": "function todosReducer(state, action) {\n  switch (action.type) {\n    case 'add': {\n      const text = String(action.text).trim();\n      if (!text) return state;\n      return [...state, { id: action.id, text, done: false }];\n    }\n    case 'toggle':\n      return state.map(t => (t.id === action.id ? { ...t, done: !t.done } : t));\n    case 'remove':\n      return state.filter(t => t.id !== action.id);\n    case 'clearDone':\n      return state.filter(t => !t.done);\n    default:\n      return state;\n  }\n}\n\nfunction selectVisible(todos, filter) {\n  if (filter === 'active') return todos.filter(t => !t.done);\n  if (filter === 'done') return todos.filter(t => t.done);\n  return todos;\n}\n\nfunction selectStats(todos) {\n  const done = todos.filter(t => t.done).length;\n  return { total: todos.length, done, remaining: todos.length - done };\n}\n\nfunction escapeHtml(s) {\n  return String(s)\n    .replace(/&/g, '&amp;')\n    .replace(/</g, '&lt;')\n    .replace(/>/g, '&gt;')\n    .replace(/\"/g, '&quot;');\n}\n\nfunction renderTodoItem(todo) {\n  const cls = todo.done ? 'todo done' : 'todo';\n  const checked = todo.done ? ' checked' : '';\n  return '<li class=\"' + cls + '\"><label><input type=\"checkbox\"' + checked + '> ' + escapeHtml(todo.text) + '</label></li>';\n}\n",
    "hints": [
     "A reducer is a switch on action.type that returns a brand new array (map, filter, spread) and a default branch that returns state.",
     "To toggle one item use state.map(t => t.id === action.id ? { ...t, done: !t.done } : t).",
     "selectStats: count the done ones with filter, then remaining = total - done.",
     "In escapeHtml replace & first, otherwise you would double-escape the & in &lt;."
    ],
    "tests": [
     {
      "name": "add appends a trimmed todo without mutating",
      "check": "const s = [{ id: 1, text: 'a', done: false }];\nconst before = JSON.stringify(s);\nconst next = todosReducer(s, { type: 'add', id: 2, text: '  write tests  ' });\nassert(JSON.stringify(s) === before, 'the original state array must not be modified');\nassert(next !== s, 'add must return a new array');\nassert(next.length === 2 && next[1].text === 'write tests' && next[1].done === false && next[1].id === 2, 'new todo should be {id:2, text:\"write tests\", done:false}, got ' + JSON.stringify(next[1]));"
     },
     {
      "name": "add ignores empty text",
      "check": "const s = [{ id: 1, text: 'a', done: false }];\nconst next = todosReducer(s, { type: 'add', id: 2, text: '   ' });\nassert(next === s, 'blank text should return the same state object');"
     },
     {
      "name": "toggle flips only the matching todo",
      "check": "const s = [{ id: 1, text: 'a', done: false }, { id: 2, text: 'b', done: true }];\nconst before = JSON.stringify(s);\nconst next = todosReducer(s, { type: 'toggle', id: 1 });\nassert(JSON.stringify(s) === before, 'do not mutate the existing todo objects');\nassert(next[0].done === true && next[1].done === true, 'todo 1 should now be done');\nassert(next[1] === s[1], 'untouched todos should keep the same object reference');\nassert(todosReducer(next, { type: 'toggle', id: 1 })[0].done === false, 'toggling twice returns to not done');"
     },
     {
      "name": "remove and clearDone",
      "check": "const s = [{ id: 1, text: 'a', done: true }, { id: 2, text: 'b', done: false }, { id: 3, text: 'c', done: true }];\nconst r = todosReducer(s, { type: 'remove', id: 2 });\nassert(r.length === 2 && r.every(t => t.id !== 2), 'remove should drop todo 2');\nconst c = todosReducer(s, { type: 'clearDone' });\nassert(c.length === 1 && c[0].id === 2, 'clearDone should keep only unfinished todos, got ' + JSON.stringify(c));\nassert(s.length === 3, 'original state must be untouched');"
     },
     {
      "name": "unknown action returns the same state",
      "check": "const s = [{ id: 1, text: 'a', done: false }];\nassert(todosReducer(s, { type: 'nope' }) === s, 'unknown actions must return the state object unchanged');"
     },
     {
      "name": "selectVisible filters",
      "check": "const t = [{ id: 1, text: 'a', done: true }, { id: 2, text: 'b', done: false }];\nassert(selectVisible(t, 'all').length === 2, 'all should return every todo');\nassert(selectVisible(t, 'active').map(x => x.id).join() === '2', 'active should return todos that are not done');\nassert(selectVisible(t, 'done').map(x => x.id).join() === '1', 'done should return finished todos');\nassert(selectVisible(t, 'weird').length === 2, 'unknown filter behaves like all');"
     },
     {
      "name": "selectStats derives counts",
      "check": "const t = [{ id: 1, done: true }, { id: 2, done: false }, { id: 3, done: false }];\nconst s = selectStats(t);\nassert(s.total === 3 && s.done === 1 && s.remaining === 2, 'expected {total:3, done:1, remaining:2}, got ' + JSON.stringify(s));\nconst e = selectStats([]);\nassert(e.total === 0 && e.remaining === 0, 'empty list should give zeros');"
     },
     {
      "name": "renderTodoItem builds escaped HTML",
      "check": "const a = renderTodoItem({ id: 1, text: 'Buy milk', done: true });\nassert(a === '<li class=\"todo done\"><label><input type=\"checkbox\" checked> Buy milk</label></li>', 'done item markup is wrong: ' + a);\nconst b = renderTodoItem({ id: 2, text: 'Tea & <b>cake</b>', done: false });\nassert(b === '<li class=\"todo\"><label><input type=\"checkbox\"> Tea &amp; &lt;b&gt;cake&lt;/b&gt;</label></li>', 'text must be escaped, got: ' + b);\nassert(renderTodoItem({ text: 'say \"hi\"', done: false }).includes('say &quot;hi&quot;'), 'double quotes must become &quot;');"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webf-ex-cart-core",
    "chapterId": "webf-react",
    "title": "Challenge: the shopping cart core",
    "instructions": "## Task\n\nBuild the pure core of the shopping cart from the mini-project. The state is `{ items: [{ id, name, price, qty }] }` with `price` in integer cents.\n\n`cartReducer(state, action)`:\n\n- `{ type: 'add', item }` where `item` is `{ id, name, price }`: if an item with that id exists, increase its `qty` by 1; otherwise append it with `qty: 1`.\n- `{ type: 'setQty', id, qty }`: set the quantity; if `qty <= 0` remove the item.\n- `{ type: 'remove', id }` removes the item.\n- `{ type: 'clear' }` empties the cart.\n- Unknown actions return the same state.\n\nSelectors:\n\n- `selectItemCount(state)`: total quantity across all lines.\n- `selectSubtotal(state)`: sum of `price * qty` in cents.\n- `selectDiscount(state, code)`: `'SAVE10'` gives 10% of the subtotal rounded **down** to a whole cent; `'FIVEOFF'` gives 500 cents off only when the subtotal is at least 3000; anything else gives 0. Codes are case-insensitive. A discount never exceeds the subtotal.\n- `selectTotal(state, code)`: subtotal minus discount.\n- `formatPrice(cents)`: e.g. `1250` becomes `\"$12.50\"`.\n\nNever mutate the incoming state.",
    "language": "javascript",
    "starter": "const emptyCart = { items: [] };\n\nfunction cartReducer(state, action) {\n  // TODO: add / setQty / remove / clear, all immutable\n  return state;\n}\n\nfunction selectItemCount(state) {\n  // TODO\n  return 0;\n}\n\nfunction selectSubtotal(state) {\n  // TODO\n  return 0;\n}\n\nfunction selectDiscount(state, code) {\n  // TODO: SAVE10 = 10% floored, FIVEOFF = 500 when subtotal >= 3000\n  return 0;\n}\n\nfunction selectTotal(state, code) {\n  // TODO\n  return 0;\n}\n\nfunction formatPrice(cents) {\n  // TODO\n  return '';\n}\n",
    "solution": "const emptyCart = { items: [] };\n\nfunction cartReducer(state, action) {\n  switch (action.type) {\n    case 'add': {\n      const found = state.items.some(i => i.id === action.item.id);\n      if (found) {\n        return { ...state, items: state.items.map(i => (i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i)) };\n      }\n      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] };\n    }\n    case 'setQty':\n      if (action.qty <= 0) return { ...state, items: state.items.filter(i => i.id !== action.id) };\n      return { ...state, items: state.items.map(i => (i.id === action.id ? { ...i, qty: action.qty } : i)) };\n    case 'remove':\n      return { ...state, items: state.items.filter(i => i.id !== action.id) };\n    case 'clear':\n      return { ...state, items: [] };\n    default:\n      return state;\n  }\n}\n\nfunction selectItemCount(state) {\n  return state.items.reduce((n, i) => n + i.qty, 0);\n}\n\nfunction selectSubtotal(state) {\n  return state.items.reduce((sum, i) => sum + i.price * i.qty, 0);\n}\n\nfunction selectDiscount(state, code) {\n  const subtotal = selectSubtotal(state);\n  const c = String(code || '').toUpperCase();\n  let d = 0;\n  if (c === 'SAVE10') d = Math.floor(subtotal * 0.1);\n  else if (c === 'FIVEOFF') d = subtotal >= 3000 ? 500 : 0;\n  return Math.min(d, subtotal);\n}\n\nfunction selectTotal(state, code) {\n  return selectSubtotal(state) - selectDiscount(state, code);\n}\n\nfunction formatPrice(cents) {\n  return '$' + (cents / 100).toFixed(2);\n}\n",
    "hints": [
     "Adding an existing id should map over items and bump qty; otherwise spread the new item with qty: 1.",
     "setQty with qty <= 0 is the same as remove, so reuse the filter.",
     "Math.floor(subtotal * 0.1) rounds down; finish with Math.min(discount, subtotal).",
     "formatPrice: (cents / 100).toFixed(2) with a $ in front."
    ],
    "tests": [
     {
      "name": "add creates then increments a line",
      "check": "const tee = { id: 'tee', name: 'T-shirt', price: 1500 };\nconst s1 = cartReducer(emptyCart, { type: 'add', item: tee });\nassert(s1.items.length === 1 && s1.items[0].qty === 1, 'first add should create a line with qty 1');\nconst s2 = cartReducer(s1, { type: 'add', item: tee });\nassert(s2.items.length === 1 && s2.items[0].qty === 2, 'adding the same id again should increase qty, got ' + JSON.stringify(s2.items));\nassert(emptyCart.items.length === 0 && s1.items[0].qty === 1, 'earlier states must not change');"
     },
     {
      "name": "setQty updates and removes at zero",
      "check": "const s = { items: [{ id: 'a', name: 'A', price: 100, qty: 1 }, { id: 'b', name: 'B', price: 200, qty: 2 }] };\nconst u = cartReducer(s, { type: 'setQty', id: 'b', qty: 5 });\nassert(u.items[1].qty === 5 && u.items[0] === s.items[0], 'only line b should change');\nconst z = cartReducer(s, { type: 'setQty', id: 'a', qty: 0 });\nassert(z.items.length === 1 && z.items[0].id === 'b', 'qty 0 should remove the line');\nassert(s.items[1].qty === 2, 'input state must not be mutated');"
     },
     {
      "name": "remove, clear and unknown actions",
      "check": "const s = { items: [{ id: 'a', name: 'A', price: 100, qty: 1 }, { id: 'b', name: 'B', price: 200, qty: 2 }] };\nassert(cartReducer(s, { type: 'remove', id: 'a' }).items.map(i => i.id).join() === 'b', 'remove should drop a');\nassert(cartReducer(s, { type: 'clear' }).items.length === 0, 'clear should empty the cart');\nassert(cartReducer(s, { type: 'bogus' }) === s, 'unknown action returns the same state');"
     },
     {
      "name": "subtotal and item count",
      "check": "const s = { items: [{ id: 'a', name: 'A', price: 1500, qty: 2 }, { id: 'b', name: 'B', price: 900, qty: 1 }] };\nassert(selectSubtotal(s) === 3900, 'subtotal should be 3900, got ' + selectSubtotal(s));\nassert(selectItemCount(s) === 3, 'item count should add quantities, got ' + selectItemCount(s));\nassert(selectSubtotal({ items: [] }) === 0 && selectItemCount({ items: [] }) === 0, 'empty cart is zero');"
     },
     {
      "name": "SAVE10 rounds down",
      "check": "const s = { items: [{ id: 'a', name: 'A', price: 1999, qty: 1 }] };\nassert(selectDiscount(s, 'SAVE10') === 199, 'floor(1999 * 0.1) is 199, got ' + selectDiscount(s, 'SAVE10'));\nassert(selectDiscount(s, 'save10') === 199, 'codes are case-insensitive');\nassert(selectTotal(s, 'SAVE10') === 1800, 'total should be 1800');"
     },
     {
      "name": "FIVEOFF needs a 3000 subtotal",
      "check": "const small = { items: [{ id: 'a', name: 'A', price: 2999, qty: 1 }] };\nconst big = { items: [{ id: 'a', name: 'A', price: 3000, qty: 1 }] };\nassert(selectDiscount(small, 'FIVEOFF') === 0, 'subtotal 2999 does not qualify');\nassert(selectDiscount(big, 'FIVEOFF') === 500, 'subtotal 3000 qualifies for 500 off');\nassert(selectTotal(big, 'FIVEOFF') === 2500, 'total should be 2500');"
     },
     {
      "name": "unknown code and discount cap",
      "check": "const s = { items: [{ id: 'a', name: 'A', price: 1000, qty: 1 }] };\nassert(selectDiscount(s, 'NOPE') === 0 && selectDiscount(s, undefined) === 0, 'unknown or missing code gives 0');\nassert(selectTotal(s) === 1000, 'no code means no discount');\nassert(selectTotal(s, 'SAVE10') >= 0, 'total must never be negative');"
     },
     {
      "name": "formatPrice",
      "check": "assert(formatPrice(1250) === '$12.50', 'expected $12.50, got ' + formatPrice(1250));\nassert(formatPrice(5) === '$0.05', 'expected $0.05, got ' + formatPrice(5));\nassert(formatPrice(0) === '$0.00', 'expected $0.00');"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webf-ex-router-middleware",
    "chapterId": "webf-node-express",
    "title": "Path matcher and middleware runner",
    "instructions": "## Task\n\nWrite two small pieces that mirror what Express does internally.\n\n**`matchPath(pattern, path)`** compares a route pattern such as `/notes/:id/comments/:cid` with a real path.\n\n- Return an object of params when it matches, for example `{ id: '42', cid: '7' }`. A pattern with no params that matches returns `{}`.\n- Return `null` when it does not match. The number of segments must be equal, and literal segments must match exactly.\n- Ignore a trailing slash (`/notes/` matches `/notes`). Decode param values with `decodeURIComponent`.\n\n**`runMiddleware(stack, req, res)`** runs an array of functions in order.\n\n- A normal middleware is `(req, res, next)`. Calling `next()` runs the following one. If it does not call `next`, the chain stops.\n- An **error middleware** has four parameters `(err, req, res, next)` (check `fn.length === 4`). Normal middleware are skipped while an error is pending.\n- If a middleware throws, or calls `next(err)` with an argument, the runner looks for the next error middleware after it and calls it with the error. An error middleware that calls `next()` with no argument clears the error and continues normally.\n- If the chain finishes with an unhandled error, call `res.status(500).json({ error: 'Internal Server Error' })`.\n\nAll middleware in the tests are synchronous.",
    "language": "javascript",
    "starter": "function matchPath(pattern, path) {\n  // TODO: split both on \"/\", compare segment by segment, collect :params\n  return null;\n}\n\nfunction runMiddleware(stack, req, res) {\n  let index = 0;\n  function next(err) {\n    // TODO: pick the next function in the stack.\n    // - no more functions: if err is set, send the 500 JSON, else stop\n    // - error pending: only run functions with fn.length === 4\n    // - no error: only run functions with fn.length !== 4\n    // Wrap the call in try/catch so a throw becomes next(thrownError).\n  }\n  next();\n}\n",
    "solution": "function matchPath(pattern, path) {\n  const clean = s => s.split('/').filter(Boolean);\n  const p = clean(pattern);\n  const a = clean(path);\n  if (p.length !== a.length) return null;\n  const params = {};\n  for (let i = 0; i < p.length; i++) {\n    if (p[i].startsWith(':')) {\n      params[p[i].slice(1)] = decodeURIComponent(a[i]);\n    } else if (p[i] !== a[i]) {\n      return null;\n    }\n  }\n  return params;\n}\n\nfunction runMiddleware(stack, req, res) {\n  let index = 0;\n  function next(err) {\n    if (index >= stack.length) {\n      if (err) res.status(500).json({ error: 'Internal Server Error' });\n      return;\n    }\n    const fn = stack[index++];\n    const isErrorHandler = fn.length === 4;\n    if (err && !isErrorHandler) return next(err);\n    if (!err && isErrorHandler) return next();\n    try {\n      if (err) fn(err, req, res, next);\n      else fn(req, res, next);\n    } catch (e) {\n      next(e);\n    }\n  }\n  next();\n}\n",
    "hints": [
     "Split both strings on \"/\" and drop empty pieces with .filter(Boolean); compare lengths first.",
     "A segment starting with \":\" stores params[name] = decodeURIComponent(actual).",
     "Keep a shared index in runMiddleware; next(err) advances and skips functions of the wrong kind.",
     "Wrap the call to fn in try/catch and call next(e) from the catch."
    ],
    "tests": [
     {
      "name": "matches literal paths and returns empty params",
      "check": "const a = matchPath('/notes', '/notes');\nassert(a && typeof a === 'object' && Object.keys(a).length === 0, 'a matching pattern without params should return {}, got ' + JSON.stringify(a));\nassert(matchPath('/notes', '/tasks') === null, 'different literal segments must not match');"
     },
     {
      "name": "extracts params",
      "check": "const m = matchPath('/notes/:id/comments/:cid', '/notes/42/comments/7');\nassert(m && m.id === '42' && m.cid === '7', 'expected {id:\"42\", cid:\"7\"}, got ' + JSON.stringify(m));"
     },
     {
      "name": "segment counts must match",
      "check": "assert(matchPath('/notes/:id', '/notes') === null, 'a missing segment should not match');\nassert(matchPath('/notes/:id', '/notes/1/extra') === null, 'an extra segment should not match');"
     },
     {
      "name": "ignores trailing slash and decodes",
      "check": "assert(matchPath('/notes', '/notes/') !== null, 'trailing slash should be ignored');\nconst m = matchPath('/search/:term', '/search/hello%20world');\nassert(m && m.term === 'hello world', 'params should be decoded, got ' + JSON.stringify(m));"
     },
     {
      "name": "runs middleware in order and stops without next",
      "check": "const log = [];\nconst res = { status() { return res; }, json() { return res; } };\nrunMiddleware([\n  (q, s, next) => { log.push('a'); next(); },\n  (q, s, next) => { log.push('b'); },\n  (q, s, next) => { log.push('c'); next(); },\n], {}, res);\nassert(log.join('') === 'ab', 'expected a then b, then stop because b never calls next; got ' + log.join(''));"
     },
     {
      "name": "middleware can change req",
      "check": "const req = {};\nlet seen;\nconst res = {};\nrunMiddleware([\n  (q, s, next) => { q.user = 'ada'; next(); },\n  (q, s, next) => { seen = q.user; next(); },\n], req, res);\nassert(seen === 'ada', 'later middleware should see changes to req');"
     },
     {
      "name": "thrown errors reach the error middleware",
      "check": "const log = [];\nconst res = { status() { return res; }, json() { return res; } };\nrunMiddleware([\n  (q, s, next) => { throw new Error('boom'); },\n  (q, s, next) => { log.push('skipped'); next(); },\n  (err, q, s, next) => { log.push('handled:' + err.message); },\n], {}, res);\nassert(log.join() === 'handled:boom', 'normal middleware must be skipped while an error is pending; got ' + log.join());"
     },
     {
      "name": "next(err) and unhandled errors",
      "check": "const sent = [];\nconst res = { status(c) { sent.push(c); return res; }, json(b) { sent.push(b); return res; } };\nrunMiddleware([(q, s, next) => next(new Error('x'))], {}, res);\nassert(sent[0] === 500 && sent[1] && sent[1].error === 'Internal Server Error', 'an unhandled error should send 500 JSON, got ' + JSON.stringify(sent));\nconst log = [];\nrunMiddleware([\n  (q, s, next) => next(new Error('x')),\n  (err, q, s, next) => { log.push('e'); next(); },\n  (q, s, next) => { log.push('after'); next(); },\n], {}, { status() { return res; }, json() { return res; } });\nassert(log.join() === 'e,after', 'an error middleware calling next() should clear the error; got ' + log.join());"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webf-ex-notes-api",
    "chapterId": "webf-node-express",
    "title": "Challenge: the notes API handlers",
    "instructions": "## Task\n\nImplement `createNotesApi()` which returns `{ store, handlers }`. Handlers are functions `(req, res)`. The response object `res` supports `res.status(code)` (chainable), `res.json(obj)` and `res.end()`; the starter includes a `mockRes()` you can use to try things out.\n\n**Store** (`store.all()`) is an array of notes `{ id, title, body }`. Ids start at 1 and increase by 1 per created note (never reused).\n\n**Validation** `validateNote(body)` returns an object of field errors (empty when valid):\n- `title` must be a string that is not blank after trimming and at most 100 characters after trimming. Messages: `'Title is required'` and `'Title must be 100 characters or fewer'`.\n- `body`, if present, must be a string: `'Body must be text'`. Missing `req.body` must not crash.\n\n**Handlers**\n- `list`: `200` with the notes whose title contains `req.query.q` (case-insensitive); no `q` returns all.\n- `create`: invalid gives `400` with `{ errors }`; valid gives `201` with the new note (title trimmed, body defaulting to `''`). Ignore any other fields in the body.\n- `get`: id from `req.params.id` must be a positive integer, otherwise `400` with `{ error: 'Invalid id' }`; unknown id gives `404` with `{ error: 'Note not found' }`; else `200` with the note.\n- `update` (replaces title and body): same id checks, then same validation as create (`400` with `{ errors }`), then `200` with the updated note.\n- `remove`: same id checks; success is `204` with `res.end()` and no body.",
    "language": "javascript",
    "starter": "function mockRes() {\n  const res = {\n    statusCode: 200, body: undefined, ended: false,\n    status(code) { res.statusCode = code; return res; },\n    json(obj) { res.body = obj; return res; },\n    end() { res.ended = true; return res; },\n  };\n  return res;\n}\n\nfunction validateNote(body) {\n  const errors = {};\n  // TODO: title rules and body rule\n  return errors;\n}\n\nfunction parseId(raw) {\n  // TODO: positive integer or null\n  return null;\n}\n\nfunction createNotesApi() {\n  let notes = [];\n  let nextId = 1;\n  const store = { all: () => notes };\n  const handlers = {\n    list(req, res) { /* TODO */ },\n    create(req, res) { /* TODO */ },\n    get(req, res) { /* TODO */ },\n    update(req, res) { /* TODO */ },\n    remove(req, res) { /* TODO */ },\n  };\n  return { store, handlers };\n}\n",
    "solution": "function mockRes() {\n  const res = {\n    statusCode: 200, body: undefined, ended: false,\n    status(code) { res.statusCode = code; return res; },\n    json(obj) { res.body = obj; return res; },\n    end() { res.ended = true; return res; },\n  };\n  return res;\n}\n\nfunction validateNote(body) {\n  const errors = {};\n  const title = body && body.title;\n  if (typeof title !== 'string' || title.trim() === '') errors.title = 'Title is required';\n  else if (title.trim().length > 100) errors.title = 'Title must be 100 characters or fewer';\n  if (body && body.body !== undefined && typeof body.body !== 'string') errors.body = 'Body must be text';\n  return errors;\n}\n\nfunction parseId(raw) {\n  const n = Number(raw);\n  return Number.isInteger(n) && n > 0 ? n : null;\n}\n\nfunction createNotesApi() {\n  let notes = [];\n  let nextId = 1;\n  const store = { all: () => notes };\n  const lookup = (req, res) => {\n    const id = parseId(req.params && req.params.id);\n    if (id === null) { res.status(400).json({ error: 'Invalid id' }); return null; }\n    const note = notes.find(n => n.id === id);\n    if (!note) { res.status(404).json({ error: 'Note not found' }); return null; }\n    return note;\n  };\n  const handlers = {\n    list(req, res) {\n      const q = String((req.query && req.query.q) || '').toLowerCase();\n      res.status(200).json(notes.filter(n => n.title.toLowerCase().includes(q)));\n    },\n    create(req, res) {\n      const errors = validateNote(req.body);\n      if (Object.keys(errors).length) return res.status(400).json({ errors });\n      const note = { id: nextId++, title: req.body.title.trim(), body: req.body.body ?? '' };\n      notes = [...notes, note];\n      res.status(201).json(note);\n    },\n    get(req, res) {\n      const note = lookup(req, res);\n      if (note) res.status(200).json(note);\n    },\n    update(req, res) {\n      const old = lookup(req, res);\n      if (!old) return;\n      const errors = validateNote(req.body);\n      if (Object.keys(errors).length) return res.status(400).json({ errors });\n      const note = { id: old.id, title: req.body.title.trim(), body: req.body.body ?? '' };\n      notes = notes.map(n => (n.id === old.id ? note : n));\n      res.status(200).json(note);\n    },\n    remove(req, res) {\n      const note = lookup(req, res);\n      if (!note) return;\n      notes = notes.filter(n => n.id !== note.id);\n      res.status(204).end();\n    },\n  };\n  return { store, handlers };\n}\n",
    "hints": [
     "Write a small helper that parses the id, looks the note up and sends 400/404 itself, then reuse it in get, update and remove.",
     "Always `return` after sending an error so the handler does not continue.",
     "Build new arrays with map/filter/spread instead of mutating notes.",
     "Copy only title and body from req.body when creating the note object."
    ],
    "tests": [
     {
      "name": "validateNote rules",
      "check": "assert(validateNote({ title: 'ok' }) && Object.keys(validateNote({ title: 'ok' })).length === 0, 'a valid note has no errors');\nassert(validateNote({ title: '   ' }).title === 'Title is required', 'blank title message');\nassert(validateNote({}).title === 'Title is required' && validateNote(undefined).title === 'Title is required', 'missing body must not crash');\nassert(validateNote({ title: 'x'.repeat(101) }).title === 'Title must be 100 characters or fewer', 'long title message');\nassert(validateNote({ title: 'a', body: 5 }).body === 'Body must be text', 'non-string body message');"
     },
     {
      "name": "create returns 201 and trims",
      "check": "const { handlers } = createNotesApi();\nconst res = mockRes();\nhandlers.create({ body: { title: '  Milk ', admin: true } }, res);\nassert(res.statusCode === 201, 'create should answer 201, got ' + res.statusCode);\nassert(res.body.id === 1 && res.body.title === 'Milk' && res.body.body === '', 'unexpected note ' + JSON.stringify(res.body));\nassert(!('admin' in res.body), 'only whitelisted fields may be saved');"
     },
     {
      "name": "create rejects invalid input with 400",
      "check": "const { handlers, store } = createNotesApi();\nconst res = mockRes();\nhandlers.create({ body: { title: '' } }, res);\nassert(res.statusCode === 400 && res.body.errors && res.body.errors.title, 'expected 400 with errors.title, got ' + res.statusCode + ' ' + JSON.stringify(res.body));\nassert(store.all().length === 0, 'an invalid note must not be stored');"
     },
     {
      "name": "ids increase and are not reused",
      "check": "const { handlers } = createNotesApi();\nconst mk = t => { const r = mockRes(); handlers.create({ body: { title: t } }, r); return r.body; };\nconst a = mk('a'), b = mk('b');\nconst d = mockRes(); handlers.remove({ params: { id: '2' } }, d);\nconst c = mk('c');\nassert(a.id === 1 && b.id === 2 && c.id === 3, 'ids should be 1,2,3 and never reused, got ' + [a.id, b.id, c.id]);"
     },
     {
      "name": "list filters by q case-insensitively",
      "check": "const { handlers } = createNotesApi();\n['Buy Milk', 'Read book', 'milk tea'].forEach(t => handlers.create({ body: { title: t } }, mockRes()));\nconst all = mockRes(); handlers.list({ query: {} }, all);\nassert(all.statusCode === 200 && all.body.length === 3, 'no q returns everything');\nconst f = mockRes(); handlers.list({ query: { q: 'MILK' } }, f);\nassert(f.body.length === 2, 'q=MILK should match 2 titles, got ' + f.body.length);"
     },
     {
      "name": "get handles invalid, missing and found",
      "check": "const { handlers } = createNotesApi();\nhandlers.create({ body: { title: 'a', body: 'text' } }, mockRes());\nconst bad = mockRes(); handlers.get({ params: { id: 'abc' } }, bad);\nassert(bad.statusCode === 400 && bad.body.error === 'Invalid id', 'non-numeric id should be 400');\nconst bad2 = mockRes(); handlers.get({ params: { id: '1.5' } }, bad2);\nassert(bad2.statusCode === 400, 'non-integer id should be 400');\nconst miss = mockRes(); handlers.get({ params: { id: '9' } }, miss);\nassert(miss.statusCode === 404 && miss.body.error === 'Note not found', 'unknown id should be 404');\nconst ok = mockRes(); handlers.get({ params: { id: '1' } }, ok);\nassert(ok.statusCode === 200 && ok.body.body === 'text', 'existing note should be 200');"
     },
     {
      "name": "update replaces and validates",
      "check": "const { handlers, store } = createNotesApi();\nhandlers.create({ body: { title: 'a', body: 'old' } }, mockRes());\nconst r = mockRes(); handlers.update({ params: { id: '1' }, body: { title: ' New ' } }, r);\nassert(r.statusCode === 200 && r.body.title === 'New' && r.body.body === '', 'update replaces title and body, got ' + JSON.stringify(r.body));\nassert(store.all()[0].title === 'New', 'the store should hold the updated note');\nconst v = mockRes(); handlers.update({ params: { id: '1' }, body: { title: '' } }, v);\nassert(v.statusCode === 400 && v.body.errors, 'invalid update is 400');\nconst m = mockRes(); handlers.update({ params: { id: '5' }, body: { title: 'x' } }, m);\nassert(m.statusCode === 404, 'unknown id on update is 404');"
     },
     {
      "name": "remove returns 204 with no body",
      "check": "const { handlers, store } = createNotesApi();\nhandlers.create({ body: { title: 'a' } }, mockRes());\nconst r = mockRes(); handlers.remove({ params: { id: '1' } }, r);\nassert(r.statusCode === 204 && r.ended === true && r.body === undefined, 'delete should answer 204 via res.end() with no JSON body');\nassert(store.all().length === 0, 'note should be removed');\nconst again = mockRes(); handlers.remove({ params: { id: '1' } }, again);\nassert(again.statusCode === 404, 'deleting twice gives 404 the second time');"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webf-ex-safe-query-escape-limiter",
    "chapterId": "webf-db-auth-security",
    "title": "Safe query builder, HTML escaper and rate limiter",
    "instructions": "## Task\n\nThree small defences, all pure functions.\n\n**`buildSelect(table, columns, filters, options)`** returns `{ text, values }` for a parameterised PostgreSQL query.\n\n- Identifiers (table, each column, filter keys, `options.orderBy`) must match `/^[A-Za-z_][A-Za-z0-9_]*$/`; otherwise `throw new Error('Invalid identifier')`.\n- Format: `SELECT a, b FROM table` then, if there are filters, ` WHERE k1 = $1 AND k2 = $2` (in the filters' key order), then optional ` ORDER BY col` (add ` DESC` if `options.desc` is true), then optional ` LIMIT $n` using the next placeholder number. `values` holds the filter values then the limit.\n- Example: `buildSelect('tasks', ['id','title'], { status: 'open' }, { orderBy: 'id', limit: 10 })` gives text `SELECT id, title FROM tasks WHERE status = $1 ORDER BY id LIMIT $2` and values `['open', 10]`.\n- Values are never placed inside `text`.\n\n**`escapeHtml(value)`** converts `&`, `<`, `>`, `\"` and `'` to `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;` and returns a string (so `null` becomes an empty string, numbers are stringified).\n\n**`createRateLimiter({ limit, windowMs, now })`** returns `allow(key)`. The first call for a key starts a fixed window at `now()`. Up to `limit` calls are allowed in that window; further calls return `false`. When `now() - windowStart >= windowMs`, a new window starts and the call counts as the first. Keys are independent.",
    "language": "javascript",
    "starter": "const IDENT = /^[A-Za-z_][A-Za-z0-9_]*$/;\n\nfunction buildSelect(table, columns, filters = {}, options = {}) {\n  // TODO: validate identifiers, build text with $1, $2 ... and the values array\n  return { text: '', values: [] };\n}\n\nfunction escapeHtml(value) {\n  // TODO\n  return '';\n}\n\nfunction createRateLimiter({ limit, windowMs, now }) {\n  // TODO: remember per key the window start and the count\n  return function allow(key) {\n    return true;\n  };\n}\n",
    "solution": "const IDENT = /^[A-Za-z_][A-Za-z0-9_]*$/;\n\nfunction buildSelect(table, columns, filters = {}, options = {}) {\n  const ident = s => {\n    if (typeof s !== 'string' || !IDENT.test(s)) throw new Error('Invalid identifier');\n    return s;\n  };\n  const values = [];\n  let text = 'SELECT ' + columns.map(ident).join(', ') + ' FROM ' + ident(table);\n  const keys = Object.keys(filters);\n  if (keys.length) {\n    text += ' WHERE ' + keys.map(k => {\n      values.push(filters[k]);\n      return ident(k) + ' = $' + values.length;\n    }).join(' AND ');\n  }\n  if (options.orderBy) {\n    text += ' ORDER BY ' + ident(options.orderBy) + (options.desc ? ' DESC' : '');\n  }\n  if (options.limit !== undefined) {\n    values.push(options.limit);\n    text += ' LIMIT $' + values.length;\n  }\n  return { text, values };\n}\n\nfunction escapeHtml(value) {\n  if (value === null || value === undefined) return '';\n  return String(value)\n    .replace(/&/g, '&amp;')\n    .replace(/</g, '&lt;')\n    .replace(/>/g, '&gt;')\n    .replace(/\"/g, '&quot;')\n    .replace(/'/g, '&#39;');\n}\n\nfunction createRateLimiter({ limit, windowMs, now }) {\n  const hits = new Map();\n  return function allow(key) {\n    const t = now();\n    const entry = hits.get(key);\n    if (!entry || t - entry.start >= windowMs) {\n      hits.set(key, { start: t, count: 1 });\n      return limit >= 1;\n    }\n    entry.count += 1;\n    return entry.count <= limit;\n  };\n}\n",
    "hints": [
     "Validate every identifier with IDENT.test(...) before you put it in the text.",
     "Push each value into `values` and use values.length as the placeholder number.",
     "escapeHtml: replace & first, then <, >, \" and the apostrophe.",
     "Store { start, count } per key in a Map; reset it when now() - start >= windowMs."
    ],
    "tests": [
     {
      "name": "buildSelect without filters",
      "check": "const q = buildSelect('tasks', ['id', 'title'], {}, {});\nassert(q.text === 'SELECT id, title FROM tasks', 'unexpected text: ' + q.text);\nassert(Array.isArray(q.values) && q.values.length === 0, 'values should be empty');"
     },
     {
      "name": "buildSelect with filters, order and limit",
      "check": "const q = buildSelect('tasks', ['id', 'title'], { status: 'open', project_id: 3 }, { orderBy: 'id', desc: true, limit: 10 });\nassert(q.text === 'SELECT id, title FROM tasks WHERE status = $1 AND project_id = $2 ORDER BY id DESC LIMIT $3', 'unexpected text: ' + q.text);\nassert(JSON.stringify(q.values) === JSON.stringify(['open', 3, 10]), 'unexpected values: ' + JSON.stringify(q.values));"
     },
     {
      "name": "values never appear in the SQL text",
      "check": "const evil = \"x' OR '1'='1\";\nconst q = buildSelect('users', ['id'], { email: evil });\nassert(!q.text.includes('OR'), 'user input must not be placed in the SQL text: ' + q.text);\nassert(q.text === 'SELECT id FROM users WHERE email = $1' && q.values[0] === evil, 'the value belongs in the values array');"
     },
     {
      "name": "unsafe identifiers are rejected",
      "check": "const bad = [\n  () => buildSelect('users; DROP TABLE users', ['id']),\n  () => buildSelect('users', ['id, password']),\n  () => buildSelect('users', ['id'], { 'a = 1 OR x': 1 }),\n  () => buildSelect('users', ['id'], {}, { orderBy: 'id; --' }),\n];\nbad.forEach((f, i) => {\n  let threw = false;\n  try { f(); } catch (e) { threw = e.message === 'Invalid identifier'; }\n  assert(threw, 'case ' + i + ' should throw Error(\"Invalid identifier\")');\n});"
     },
     {
      "name": "escapeHtml",
      "check": "assert(escapeHtml('<script>alert(\"x\")</script>') === '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;', 'tags and quotes must be escaped');\nassert(escapeHtml(\"Tom & Jerry's\") === 'Tom &amp; Jerry&#39;s', 'ampersand and apostrophe, got ' + escapeHtml(\"Tom & Jerry's\"));\nassert(escapeHtml('&lt;') === '&amp;lt;', 'existing entities are escaped again (& first)');\nassert(escapeHtml(null) === '' && escapeHtml(42) === '42', 'null gives empty string, numbers become strings');"
     },
     {
      "name": "rate limiter allows up to the limit",
      "check": "let t = 0;\nconst allow = createRateLimiter({ limit: 3, windowMs: 1000, now: () => t });\nconst r = [allow('a'), allow('a'), allow('a'), allow('a')];\nassert(JSON.stringify(r) === '[true,true,true,false]', 'expected 3 allowed then blocked, got ' + JSON.stringify(r));"
     },
     {
      "name": "rate limiter resets after the window and isolates keys",
      "check": "let t = 0;\nconst allow = createRateLimiter({ limit: 1, windowMs: 1000, now: () => t });\nassert(allow('a') === true && allow('a') === false, 'second call in the window is blocked');\nassert(allow('b') === true, 'another key has its own budget');\nt = 999;\nassert(allow('a') === false, 'still inside the window at 999ms');\nt = 1000;\nassert(allow('a') === true, 'a new window starts at exactly windowMs');\nassert(allow('a') === false, 'and the new window has its own limit');"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webf-ex-token-permissions",
    "chapterId": "webf-db-auth-security",
    "title": "Challenge: signed tokens and the permission checker",
    "instructions": "## Task\n\nWrite the security core of the team task app. Signing is injected as `sign(data, secret)` (it returns a string) so tests can use a fake one.\n\n**`signToken(payload, secret, sign)`** returns `body + '.' + sign(body, secret)` where `body = btoa(JSON.stringify(payload))`.\n\n**`verifyToken(token, secret, sign, nowMs)`** returns an object:\n- `{ ok: false, reason: 'malformed' }` if the token is not a string with exactly two dot-separated parts, or if the body cannot be decoded and parsed as JSON.\n- `{ ok: false, reason: 'bad-signature' }` if `sign(body, secret)` differs from the signature. Check the signature **before** parsing the body.\n- `{ ok: false, reason: 'expired' }` if `payload.exp * 1000 <= nowMs` (a payload without a numeric `exp` is also `'expired'`).\n- `{ ok: true, payload }` otherwise.\n\n**`can(user, action, resource)`** decides permissions. Default is deny.\n- No user or no resource: `false`. `user.teamId` must equal `resource.teamId`, otherwise `false` (even for admins).\n- `admin`: every action. `viewer`: only `'task:read'`.\n- `member`: `'task:read'` and `'task:create'` always; `'task:update'` if `resource.ownerId` or `resource.assigneeId` equals `user.id`; `'task:delete'` only if `resource.ownerId === user.id`.\n- Unknown roles or actions: `false`.",
    "language": "javascript",
    "starter": "function signToken(payload, secret, sign) {\n  // TODO\n  return '';\n}\n\nfunction verifyToken(token, secret, sign, nowMs) {\n  // TODO: malformed -> bad-signature -> parse -> expired -> ok\n  return { ok: false, reason: 'malformed' };\n}\n\nfunction can(user, action, resource) {\n  // TODO: deny by default\n  return false;\n}\n",
    "solution": "function signToken(payload, secret, sign) {\n  const body = btoa(JSON.stringify(payload));\n  return body + '.' + sign(body, secret);\n}\n\nfunction verifyToken(token, secret, sign, nowMs) {\n  const parts = typeof token === 'string' ? token.split('.') : [];\n  if (parts.length !== 2) return { ok: false, reason: 'malformed' };\n  const [body, signature] = parts;\n  if (sign(body, secret) !== signature) return { ok: false, reason: 'bad-signature' };\n  let payload;\n  try {\n    payload = JSON.parse(atob(body));\n  } catch (e) {\n    return { ok: false, reason: 'malformed' };\n  }\n  if (!payload || typeof payload.exp !== 'number' || payload.exp * 1000 <= nowMs) {\n    return { ok: false, reason: 'expired' };\n  }\n  return { ok: true, payload };\n}\n\nfunction can(user, action, resource) {\n  if (!user || !resource) return false;\n  if (user.teamId !== resource.teamId) return false;\n  if (user.role === 'admin') return true;\n  if (user.role === 'viewer') return action === 'task:read';\n  if (user.role === 'member') {\n    if (action === 'task:read' || action === 'task:create') return true;\n    if (action === 'task:update') return resource.ownerId === user.id || resource.assigneeId === user.id;\n    if (action === 'task:delete') return resource.ownerId === user.id;\n  }\n  return false;\n}\n",
    "hints": [
     "btoa turns a string into base64; JSON.stringify the payload first.",
     "Split on \".\", require exactly 2 parts, compare sign(body, secret) to the signature before calling atob/JSON.parse.",
     "Wrap atob + JSON.parse in try/catch and return malformed when it throws.",
     "In can(), return false early for missing user/resource and team mismatch, then branch on role."
    ],
    "tests": [
     {
      "name": "signToken has body.signature shape",
      "check": "const sign = (d, s) => s + d.length;\nconst t = signToken({ sub: 1, exp: 10 }, 'k', sign);\nconst parts = t.split('.');\nassert(parts.length === 2, 'token should have exactly two parts, got ' + parts.length);\nassert(JSON.parse(atob(parts[0])).sub === 1, 'first part should be base64 of the JSON payload');\nassert(parts[1] === sign(parts[0], 'k'), 'second part should be sign(body, secret)');"
     },
     {
      "name": "verifyToken accepts a valid token",
      "check": "const sign = (d, s) => s + ':' + d.length + ':' + d.charCodeAt(0);\nconst t = signToken({ sub: 7, role: 'member', exp: 100 }, 'k', sign);\nconst r = verifyToken(t, 'k', sign, 99000);\nassert(r.ok === true && r.payload.sub === 7 && r.payload.role === 'member', 'valid token should give ok:true and the payload, got ' + JSON.stringify(r));"
     },
     {
      "name": "expired tokens are rejected",
      "check": "const sign = (d, s) => s + d.length;\nconst t = signToken({ sub: 7, exp: 100 }, 'k', sign);\nassert(verifyToken(t, 'k', sign, 100000).reason === 'expired', 'exp * 1000 <= now means expired');\nassert(verifyToken(t, 'k', sign, 99999).ok === true, 'one ms before expiry is still valid');\nconst noExp = signToken({ sub: 1 }, 'k', sign);\nassert(verifyToken(noExp, 'k', sign, 0).reason === 'expired', 'a missing exp must not be valid forever');"
     },
     {
      "name": "tampered tokens and wrong secrets fail the signature",
      "check": "const sign = (d, s) => s + ':' + d;\nconst t = signToken({ sub: 1, role: 'member', exp: 100 }, 'k', sign);\nconst evilBody = btoa(JSON.stringify({ sub: 1, role: 'admin', exp: 100 }));\nconst forged = evilBody + '.' + t.split('.')[1];\nassert(verifyToken(forged, 'k', sign, 0).reason === 'bad-signature', 'a changed body must fail the signature check');\nassert(verifyToken(t, 'other', sign, 0).reason === 'bad-signature', 'a different secret must fail');"
     },
     {
      "name": "malformed tokens",
      "check": "const sign = (d, s) => s + d;\n[undefined, null, 42, '', 'abc', 'a.b.c'].forEach(x => {\n  const r = verifyToken(x, 'k', sign, 0);\n  assert(r.ok === false && r.reason === 'malformed', 'input ' + JSON.stringify(x) + ' should be malformed, got ' + JSON.stringify(r));\n});\nconst body = btoa('not json');\nconst r = verifyToken(body + '.' + sign(body, 'k'), 'k', sign, 0);\nassert(r.reason === 'malformed', 'a correctly signed but non-JSON body is malformed');"
     },
     {
      "name": "signature is checked before the body is parsed",
      "check": "let parsed = false;\nconst sign = (d, s) => 'sig';\nconst orig = JSON.parse;\nJSON.parse = function () { parsed = true; return orig.apply(JSON, arguments); };\ntry {\n  verifyToken('Zm9v.wrong', 'k', sign, 0);\n} finally { JSON.parse = orig; }\nassert(parsed === false, 'do not parse the payload of a token whose signature is wrong');"
     },
     {
      "name": "can: team boundary and anonymous users",
      "check": "const task = { teamId: 1, ownerId: 5, assigneeId: 6 };\nassert(can(null, 'task:read', task) === false, 'no user, no access');\nassert(can({ id: 1, role: 'admin', teamId: 2 }, 'task:read', task) === false, 'admins of another team are denied');\nassert(can({ id: 1, role: 'admin', teamId: 1 }, 'task:delete', task) === true, 'admin of the same team can delete');"
     },
     {
      "name": "can: member rules",
      "check": "const task = { teamId: 1, ownerId: 5, assigneeId: 6 };\nconst m = id => ({ id, role: 'member', teamId: 1 });\nassert(can(m(9), 'task:read', task) && can(m(9), 'task:create', { teamId: 1 }), 'members can read and create');\nassert(can(m(6), 'task:update', task) && can(m(5), 'task:update', task), 'owner and assignee can update');\nassert(!can(m(9), 'task:update', task), 'other members cannot update');\nassert(can(m(5), 'task:delete', task) && !can(m(6), 'task:delete', task), 'only the owner can delete');"
     },
     {
      "name": "can: viewers and unknown values",
      "check": "const task = { teamId: 1, ownerId: 5 };\nconst v = { id: 5, role: 'viewer', teamId: 1 };\nassert(can(v, 'task:read', task) === true, 'viewers can read');\nassert(can(v, 'task:update', task) === false && can(v, 'task:delete', task) === false, 'viewers cannot change things, even their own');\nassert(can({ id: 5, role: 'intern', teamId: 1 }, 'task:read', task) === false, 'unknown role is denied');\nassert(can({ id: 5, role: 'member', teamId: 1 }, 'task:fly', task) === false, 'unknown action is denied');"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webf-ex-runner-cache",
    "chapterId": "webf-test-perf-deploy",
    "title": "A mini test runner and a TTL/LRU cache",
    "instructions": "## Task\n\n**`runTests(tests)`** is a tiny test runner. `tests` is an array of `{ name, fn }`. Run every test in order. A test passes if `fn()` returns without throwing, and fails if it throws (record the error message). One failing test must not stop the others. Return:\n\n```text\n{ passed: <count>, failed: <count>, results: [{ name, ok: true }, { name, ok: false, error: 'message' }] }\n```\n\n**`createCache({ max, ttlMs, now })`** returns an object with `get(key)`, `set(key, value)`, `has(key)` and `size()`.\n\n- An entry expires when `now() - storedAt >= ttlMs`. Expired entries are never returned; `get` returns `undefined` for them and removes them.\n- `set` on an existing key replaces the value and restarts its TTL.\n- At most `max` entries are kept. When adding a new key would exceed `max`, remove the **least recently used** entry. Both `get` (on a hit) and `set` count as use. `has` does **not** count as use.\n- `size()` ignores expired entries (remove them first).\n\nTip: a `Map` remembers insertion order, so the first key is the oldest. Delete and re-insert a key to mark it as most recent.",
    "language": "javascript",
    "starter": "function runTests(tests) {\n  // TODO: run each fn in try/catch and collect results\n  return { passed: 0, failed: 0, results: [] };\n}\n\nfunction createCache({ max, ttlMs, now }) {\n  const map = new Map(); // key -> { value, storedAt }\n  return {\n    get(key) {\n      // TODO\n    },\n    set(key, value) {\n      // TODO\n    },\n    has(key) {\n      // TODO\n      return false;\n    },\n    size() {\n      // TODO\n      return 0;\n    },\n  };\n}\n",
    "solution": "function runTests(tests) {\n  const results = [];\n  let passed = 0;\n  let failed = 0;\n  for (const t of tests) {\n    try {\n      t.fn();\n      results.push({ name: t.name, ok: true });\n      passed++;\n    } catch (e) {\n      results.push({ name: t.name, ok: false, error: String((e && e.message) || e) });\n      failed++;\n    }\n  }\n  return { passed, failed, results };\n}\n\nfunction createCache({ max, ttlMs, now }) {\n  const map = new Map();\n  const fresh = entry => now() - entry.storedAt < ttlMs;\n  return {\n    get(key) {\n      const entry = map.get(key);\n      if (!entry) return undefined;\n      if (!fresh(entry)) {\n        map.delete(key);\n        return undefined;\n      }\n      map.delete(key);\n      map.set(key, entry);\n      return entry.value;\n    },\n    set(key, value) {\n      map.delete(key);\n      map.set(key, { value, storedAt: now() });\n      while (map.size > max) {\n        map.delete(map.keys().next().value);\n      }\n    },\n    has(key) {\n      const entry = map.get(key);\n      if (!entry) return false;\n      if (!fresh(entry)) {\n        map.delete(key);\n        return false;\n      }\n      return true;\n    },\n    size() {\n      for (const [k, entry] of [...map]) {\n        if (!fresh(entry)) map.delete(k);\n      }\n      return map.size;\n    },\n  };\n}\n",
    "hints": [
     "Loop over tests with try/catch; in the catch, record error.message.",
     "Delete-then-set a key in the Map to move it to the most-recent end.",
     "Evict with map.delete(map.keys().next().value) while map.size > max.",
     "Write a small helper isFresh(entry) = now() - entry.storedAt < ttlMs and use it everywhere."
    ],
    "tests": [
     {
      "name": "runTests counts passes and failures",
      "check": "const r = runTests([\n  { name: 'ok', fn: () => {} },\n  { name: 'bad', fn: () => { throw new Error('nope'); } },\n  { name: 'ok2', fn: () => { 1 + 1; } },\n]);\nassert(r.passed === 2 && r.failed === 1, 'expected 2 passed and 1 failed, got ' + r.passed + '/' + r.failed);"
     },
     {
      "name": "runTests records results in order with messages",
      "check": "const r = runTests([\n  { name: 'a', fn: () => {} },\n  { name: 'b', fn: () => { throw new Error('boom'); } },\n  { name: 'c', fn: () => {} },\n]);\nassert(r.results.map(x => x.name).join() === 'a,b,c', 'results must keep order and continue after a failure');\nassert(r.results[0].ok === true && r.results[1].ok === false, 'ok flags are wrong');\nassert(r.results[1].error === 'boom', 'failed result should carry the error message, got ' + r.results[1].error);"
     },
     {
      "name": "cache stores and returns values",
      "check": "let t = 0;\nconst c = createCache({ max: 2, ttlMs: 100, now: () => t });\nc.set('a', 1);\nassert(c.get('a') === 1 && c.has('a') === true, 'stored value should be returned');\nassert(c.get('zzz') === undefined && c.has('zzz') === false, 'missing keys give undefined/false');\nc.set('a', 2);\nassert(c.get('a') === 2 && c.size() === 1, 'set replaces the value');"
     },
     {
      "name": "entries expire after ttl",
      "check": "let t = 0;\nconst c = createCache({ max: 5, ttlMs: 100, now: () => t });\nc.set('a', 1);\nt = 99;\nassert(c.get('a') === 1, 'still fresh at 99ms');\nt = 100;\nassert(c.get('a') === undefined, 'expired at exactly ttlMs');\nassert(c.size() === 0, 'expired entries are not counted');"
     },
     {
      "name": "set restarts the ttl",
      "check": "let t = 0;\nconst c = createCache({ max: 5, ttlMs: 100, now: () => t });\nc.set('a', 1);\nt = 80;\nc.set('a', 2);\nt = 150;\nassert(c.get('a') === 2, 'the entry was refreshed at t=80 so it lives until 180');"
     },
     {
      "name": "least recently used entry is evicted",
      "check": "let t = 0;\nconst c = createCache({ max: 2, ttlMs: 1000, now: () => t });\nc.set('a', 1); c.set('b', 2);\nc.set('c', 3);\nassert(c.has('a') === false && c.has('b') && c.has('c'), 'adding a third key should evict the oldest (a)');\nassert(c.size() === 2, 'size should stay at max');"
     },
     {
      "name": "get refreshes recency but has does not",
      "check": "let t = 0;\nconst c = createCache({ max: 2, ttlMs: 1000, now: () => t });\nc.set('a', 1); c.set('b', 2);\nc.get('a');\nc.set('c', 3);\nassert(c.has('a') === true && c.has('b') === false, 'reading a makes b the least recently used');\nconst d = createCache({ max: 2, ttlMs: 1000, now: () => t });\nd.set('a', 1); d.set('b', 2);\nd.has('a');\nd.set('c', 3);\nassert(d.has('a') === false, 'has() must not count as use, so a is still the oldest');"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webf-ex-audit-tool",
    "chapterId": "webf-test-perf-deploy",
    "title": "Challenge: a page audit tool",
    "instructions": "## Task\n\nComplete the audit tool inside the page's `<script>`. The tests build their own documents, so you do not need to change the visible HTML beyond `renderReport`.\n\n**`auditPage(doc)`** returns an array of issue objects `{ rule, message }` (order: `html-lang`, then images, then labels, then headings):\n\n- `html-lang`: the `<html>` element has no non-empty `lang` attribute.\n- `img-alt`: one issue per `<img>` with no `alt` attribute (`alt=\"\"` is fine).\n- `input-label`: one issue per `input` (except types hidden, submit, button), `select` or `textarea` that is not labelled. Labelled means: inside a `<label>`, or a `label[for]` matches its id, or it has a non-empty `aria-label` or `aria-labelledby`.\n- `heading-order`: one issue each time a heading is more than one level deeper than the previous heading (`h1` then `h3`). Going up is fine, and the first heading can be any level.\n\n**`checkBudget(metrics, budget)`** returns `[{ metric, actual, limit }]` for each key of `budget` whose metric is a number strictly greater than the limit (in the order of the budget's keys). Metrics that are missing are ignored.\n\n**`renderReport(issues)`** fills `#report` with one `<li>` per issue inside a `<ul>` (text: `rule: message`). With no issues it shows a single paragraph reading `No issues found`.",
    "language": "web",
    "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Page audit tool</title>\n</head>\n<body>\n<h1>Audit report</h1>\n<div id=\"report\"></div>\n<script>\nfunction auditPage(doc) {\n  const issues = [];\n  // TODO: html-lang, img-alt, input-label, heading-order\n  return issues;\n}\n\nfunction checkBudget(metrics, budget) {\n  // TODO: return violations only when actual > limit\n  return [];\n}\n\nfunction renderReport(issues) {\n  const box = document.getElementById('report');\n  // TODO: <ul><li>rule: message</li></ul> or <p>No issues found</p>\n  box.textContent = '';\n}\n\nrenderReport(auditPage(document));\n</script>\n</body>\n</html>\n",
    "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Page audit tool</title>\n</head>\n<body>\n<h1>Audit report</h1>\n<div id=\"report\"></div>\n<script>\nfunction isLabelled(doc, el) {\n  if (el.closest('label')) return true;\n  if ((el.getAttribute('aria-label') || '').trim() || (el.getAttribute('aria-labelledby') || '').trim()) return true;\n  if (el.id) {\n    return Array.from(doc.querySelectorAll('label[for]')).some(l => l.getAttribute('for') === el.id);\n  }\n  return false;\n}\n\nfunction auditPage(doc) {\n  const issues = [];\n  if (!(doc.documentElement.getAttribute('lang') || '').trim()) {\n    issues.push({ rule: 'html-lang', message: 'The html element needs a lang attribute' });\n  }\n  doc.querySelectorAll('img').forEach(img => {\n    if (!img.hasAttribute('alt')) issues.push({ rule: 'img-alt', message: 'Image is missing an alt attribute' });\n  });\n  const controls = doc.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea');\n  controls.forEach(el => {\n    if (!isLabelled(doc, el)) issues.push({ rule: 'input-label', message: 'Form control has no label' });\n  });\n  let prev = 0;\n  doc.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(h => {\n    const level = Number(h.tagName.charAt(1));\n    if (prev && level > prev + 1) {\n      issues.push({ rule: 'heading-order', message: 'Heading jumps from h' + prev + ' to h' + level });\n    }\n    prev = level;\n  });\n  return issues;\n}\n\nfunction checkBudget(metrics, budget) {\n  return Object.keys(budget)\n    .filter(k => typeof metrics[k] === 'number' && metrics[k] > budget[k])\n    .map(k => ({ metric: k, actual: metrics[k], limit: budget[k] }));\n}\n\nfunction renderReport(issues) {\n  const box = document.getElementById('report');\n  box.textContent = '';\n  if (!issues.length) {\n    const p = document.createElement('p');\n    p.textContent = 'No issues found';\n    box.appendChild(p);\n    return;\n  }\n  const ul = document.createElement('ul');\n  issues.forEach(i => {\n    const li = document.createElement('li');\n    li.textContent = i.rule + ': ' + i.message;\n    ul.appendChild(li);\n  });\n  box.appendChild(ul);\n}\n\nrenderReport(auditPage(document));\n</script>\n</body>\n</html>\n",
    "hints": [
     "Build test-like fixtures yourself with document.implementation.createHTMLDocument and body.innerHTML.",
     "img.hasAttribute(\"alt\") is the right test; alt=\"\" is allowed.",
     "For headings keep a `prev` level; report when level > prev + 1, then set prev = level.",
     "renderReport: clear the box, then create elements with createElement and textContent."
    ],
    "tests": [
     {
      "name": "html-lang is checked",
      "check": "const d = document.implementation.createHTMLDocument('t');\nd.body.innerHTML = '<h1>x</h1>';\nlet r = auditPage(d).filter(i => i.rule === 'html-lang');\nassert(r.length === 1, 'a document without lang should give one html-lang issue, got ' + r.length);\nd.documentElement.setAttribute('lang', 'en');\nassert(auditPage(d).filter(i => i.rule === 'html-lang').length === 0, 'no html-lang issue once lang is set');"
     },
     {
      "name": "images need an alt attribute",
      "check": "const d = document.implementation.createHTMLDocument('t');\nd.documentElement.setAttribute('lang', 'en');\nd.body.innerHTML = '<h1>x</h1><img src=\"a.png\"><img src=\"b.png\" alt=\"Chart\"><img src=\"c.png\" alt=\"\">';\nconst r = auditPage(d).filter(i => i.rule === 'img-alt');\nassert(r.length === 1, 'only the image with no alt attribute is a problem (alt=\"\" is decorative); found ' + r.length);"
     },
     {
      "name": "inputs need labels",
      "check": "const d = document.implementation.createHTMLDocument('t');\nd.documentElement.setAttribute('lang', 'en');\nd.body.innerHTML = '<h1>x</h1><input id=\"a\"><label for=\"b\">B</label><input id=\"b\"><label>C <input></label><input aria-label=\"D\"><input type=\"hidden\"><input type=\"submit\" value=\"Go\"><select></select><textarea id=\"t\"></textarea>';\nconst r = auditPage(d).filter(i => i.rule === 'input-label');\nassert(r.length === 3, 'unlabelled: #a, the select and #t should be reported (3 issues), got ' + r.length);"
     },
     {
      "name": "a placeholder is not a label",
      "check": "const d = document.implementation.createHTMLDocument('t');\nd.documentElement.setAttribute('lang', 'en');\nd.body.innerHTML = '<h1>x</h1><input placeholder=\"Email\">';\nassert(auditPage(d).filter(i => i.rule === 'input-label').length === 1, 'an input with only a placeholder is still unlabelled');"
     },
     {
      "name": "heading order",
      "check": "const d = document.implementation.createHTMLDocument('t');\nd.documentElement.setAttribute('lang', 'en');\nd.body.innerHTML = '<h1>a</h1><h3>b</h3><h2>c</h2><h4>d</h4>';\nconst r = auditPage(d).filter(i => i.rule === 'heading-order');\nassert(r.length === 2, 'h1->h3 and h2->h4 are jumps (2 issues); h3->h2 is fine. Got ' + r.length);\nd.body.innerHTML = '<h1>a</h1><h2>b</h2><h3>c</h3><h2>d</h2>';\nassert(auditPage(d).filter(i => i.rule === 'heading-order').length === 0, 'a well ordered outline has no issues');"
     },
     {
      "name": "clean pages have no issues and issues have shape",
      "check": "const d = document.implementation.createHTMLDocument('t');\nd.documentElement.setAttribute('lang', 'en');\nd.body.innerHTML = '<h1>a</h1><label for=\"n\">Name</label><input id=\"n\"><img src=\"x.png\" alt=\"x\">';\nassert(auditPage(d).length === 0, 'a clean document should return []');\nd.body.innerHTML = '<h1>a</h1><img src=\"x.png\">';\nconst i = auditPage(d)[0];\nassert(i && typeof i.rule === 'string' && typeof i.message === 'string', 'each issue needs string rule and message');"
     },
     {
      "name": "checkBudget",
      "check": "const v = checkBudget({ jsKb: 210, lcpMs: 2500, imgKb: 90 }, { jsKb: 170, lcpMs: 2500, imgKb: 100, clsX: 1 });\nassert(v.length === 1, 'only jsKb is over its budget (equal is a pass, missing metrics are ignored); got ' + JSON.stringify(v));\nassert(v[0].metric === 'jsKb' && v[0].actual === 210 && v[0].limit === 170, 'violation shape is {metric, actual, limit}');\nassert(checkBudget({}, { a: 1 }).length === 0, 'no metrics, no violations');"
     },
     {
      "name": "renderReport lists issues",
      "check": "renderReport([{ rule: 'img-alt', message: 'Missing alt' }, { rule: 'html-lang', message: 'No lang' }]);\nconst items = document.querySelectorAll('#report ul li');\nassert(items.length === 2, 'expected 2 list items inside #report ul, found ' + items.length);\nassert(text(items[0]) === 'img-alt: Missing alt', 'item text should be \"rule: message\", got ' + text(items[0]));\nrenderReport([]);\nassert(document.querySelectorAll('#report li').length === 0, 'no list when there are no issues');\nassert(text('#report') === 'No issues found', 'empty report should say \"No issues found\"');"
     }
    ],
    "required": false,
    "order": 2
   },
   {
    "id": "webf-ex-major-task-core",
    "chapterId": "webf-major-project",
    "title": "Major project: the Team Task Manager domain core",
    "instructions": "## Task\n\nImplement the pure domain core of the Team Task Manager. A task is `{ id, teamId, ownerId, assigneeId, title, status, priority, dueDate, createdAt }`. Statuses: `todo`, `in_progress`, `done`. Priorities: `low`, `medium`, `high`. `dueDate` is `'YYYY-MM-DD'` or `null`; `createdAt` is a number.\n\n**`validateTask(input)`** returns an errors object (empty when valid):\n- `title`: required string, non-blank after trimming, at most 100 characters: `'Title is required'` / `'Title must be 100 characters or fewer'`.\n- `priority`, if present: must be low, medium or high: `'Invalid priority'`.\n- `dueDate`, if not `undefined` or `null`: must match `YYYY-MM-DD` and be a real calendar date: `'Invalid due date'`.\n\n**`transitionTask(task, to)`** returns a **new** task with `status: to`. Allowed: `todo -> in_progress`, `in_progress -> todo`, `in_progress -> done`, `done -> in_progress`. Anything else throws `Error('Invalid transition: FROM -> TO')` (for example `Invalid transition: todo -> done`).\n\n**`can(user, action, task)`**: default deny. No user or task, or different `teamId`: false. `admin`: all. `viewer`: `'task:read'`. `member`: read and create always; update if owner or assignee; delete only if owner.\n\n**`queryTasks(tasks, options)`** returns `{ items, total, page, pageSize, totalPages }`. Options (all optional): `status`, `assigneeId`, `q` (case-insensitive title substring), `sort` (`'created'` newest first, the default; `'priority'` high first; `'due'` earliest first with no-due-date tasks last), `page` (default 1), `pageSize` (default 10). Ties are broken by `id` ascending. `total` is the count after filtering and before paging; `totalPages` is at least 1. Do not mutate the input array.",
    "language": "javascript",
    "starter": "const STATUSES = ['todo', 'in_progress', 'done'];\nconst PRIORITIES = ['low', 'medium', 'high'];\nconst TRANSITIONS = {\n  todo: ['in_progress'],\n  in_progress: ['todo', 'done'],\n  done: ['in_progress'],\n};\n\nfunction validateTask(input) {\n  const errors = {};\n  // TODO: title, priority, dueDate\n  return errors;\n}\n\nfunction transitionTask(task, to) {\n  // TODO: check TRANSITIONS, throw Error('Invalid transition: a -> b'), return a copy\n  return task;\n}\n\nfunction can(user, action, task) {\n  // TODO\n  return false;\n}\n\nfunction queryTasks(tasks, options = {}) {\n  // TODO: filter, sort a COPY, paginate\n  return { items: [], total: 0, page: 1, pageSize: 10, totalPages: 1 };\n}\n",
    "solution": "const STATUSES = ['todo', 'in_progress', 'done'];\nconst PRIORITIES = ['low', 'medium', 'high'];\nconst TRANSITIONS = {\n  todo: ['in_progress'],\n  in_progress: ['todo', 'done'],\n  done: ['in_progress'],\n};\n\nfunction validDate(s) {\n  if (typeof s !== 'string' || !/^\\d{4}-\\d{2}-\\d{2}$/.test(s)) return false;\n  const [y, m, d] = s.split('-').map(Number);\n  const dt = new Date(Date.UTC(y, m - 1, d));\n  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;\n}\n\nfunction validateTask(input) {\n  const errors = {};\n  const t = input && input.title;\n  if (typeof t !== 'string' || t.trim() === '') errors.title = 'Title is required';\n  else if (t.trim().length > 100) errors.title = 'Title must be 100 characters or fewer';\n  if (input && input.priority !== undefined && !PRIORITIES.includes(input.priority)) errors.priority = 'Invalid priority';\n  if (input && input.dueDate !== undefined && input.dueDate !== null && !validDate(input.dueDate)) errors.dueDate = 'Invalid due date';\n  return errors;\n}\n\nfunction transitionTask(task, to) {\n  if (!(TRANSITIONS[task.status] || []).includes(to)) {\n    throw new Error('Invalid transition: ' + task.status + ' -> ' + to);\n  }\n  return { ...task, status: to };\n}\n\nfunction can(user, action, task) {\n  if (!user || !task || user.teamId !== task.teamId) return false;\n  if (user.role === 'admin') return true;\n  if (user.role === 'viewer') return action === 'task:read';\n  if (user.role === 'member') {\n    if (action === 'task:read' || action === 'task:create') return true;\n    if (action === 'task:update') return task.ownerId === user.id || task.assigneeId === user.id;\n    if (action === 'task:delete') return task.ownerId === user.id;\n  }\n  return false;\n}\n\nfunction queryTasks(tasks, options = {}) {\n  const { status, assigneeId, q, sort = 'created' } = options;\n  const pageSize = options.pageSize || 10;\n  const needle = q ? String(q).toLowerCase() : '';\n  let list = tasks.filter(t =>\n    (status === undefined || t.status === status) &&\n    (assigneeId === undefined || t.assigneeId === assigneeId) &&\n    (!needle || t.title.toLowerCase().includes(needle))\n  );\n  const rank = { high: 0, medium: 1, low: 2 };\n  const by = {\n    created: (a, b) => b.createdAt - a.createdAt,\n    priority: (a, b) => rank[a.priority] - rank[b.priority],\n    due: (a, b) => {\n      if (a.dueDate === b.dueDate) return 0;\n      if (!a.dueDate) return 1;\n      if (!b.dueDate) return -1;\n      return a.dueDate < b.dueDate ? -1 : 1;\n    },\n  }[sort] || ((a, b) => b.createdAt - a.createdAt);\n  list = [...list].sort((a, b) => by(a, b) || a.id - b.id);\n  const total = list.length;\n  const totalPages = Math.max(1, Math.ceil(total / pageSize));\n  const page = Math.max(1, options.page || 1);\n  return { items: list.slice((page - 1) * pageSize, page * pageSize), total, page, pageSize, totalPages };\n}\n",
    "hints": [
     "Use a TRANSITIONS lookup: throw unless TRANSITIONS[task.status] includes the target.",
     "Validate dates by parsing with Date.UTC and checking year, month and day round-trip (so 2025-02-30 fails).",
     "Copy before sorting: [...list].sort(...). Chain comparators with `cmp(a,b) || a.id - b.id`.",
     "Paging: slice((page-1)*pageSize, page*pageSize); totalPages = Math.max(1, Math.ceil(total / pageSize))."
    ],
    "tests": [
     {
      "name": "validateTask title rules",
      "check": "assert(Object.keys(validateTask({ title: 'Ship it' })).length === 0, 'a valid task has no errors');\nassert(validateTask({ title: '   ' }).title === 'Title is required', 'blank title');\nassert(validateTask({}).title === 'Title is required' && validateTask(null).title === 'Title is required', 'missing input must not crash');\nassert(validateTask({ title: 'x'.repeat(101) }).title === 'Title must be 100 characters or fewer', 'too long');\nassert(!validateTask({ title: 'x'.repeat(100) }).title, '100 characters is allowed');"
     },
     {
      "name": "validateTask priority and due date",
      "check": "assert(validateTask({ title: 'a', priority: 'urgent' }).priority === 'Invalid priority', 'unknown priority');\nassert(!validateTask({ title: 'a', priority: 'high' }).priority && !validateTask({ title: 'a' }).priority, 'valid or missing priority is fine');\nassert(validateTask({ title: 'a', dueDate: '2025-02-30' }).dueDate === 'Invalid due date', '2025-02-30 is not a real date');\nassert(validateTask({ title: 'a', dueDate: '12/05/2025' }).dueDate === 'Invalid due date', 'wrong format');\nassert(!validateTask({ title: 'a', dueDate: '2024-02-29' }).dueDate, 'leap day 2024-02-29 is valid');\nassert(!validateTask({ title: 'a', dueDate: null }).dueDate, 'null due date is allowed');"
     },
     {
      "name": "allowed transitions return a new task",
      "check": "const t = { id: 1, status: 'todo', title: 'a' };\nconst n = transitionTask(t, 'in_progress');\nassert(n.status === 'in_progress' && n !== t && t.status === 'todo', 'must return a copy and leave the original alone');\nassert(n.title === 'a' && n.id === 1, 'other fields are kept');\nassert(transitionTask(n, 'done').status === 'done', 'in_progress -> done');\nassert(transitionTask({ status: 'done' }, 'in_progress').status === 'in_progress', 'done can be reopened');\nassert(transitionTask({ status: 'in_progress' }, 'todo').status === 'todo', 'in_progress -> todo');"
     },
     {
      "name": "invalid transitions throw",
      "check": "let msg = '';\ntry { transitionTask({ status: 'todo' }, 'done'); } catch (e) { msg = e.message; }\nassert(msg === 'Invalid transition: todo -> done', 'expected the documented error message, got \"' + msg + '\"');\nlet threw = false;\ntry { transitionTask({ status: 'done' }, 'todo'); } catch (e) { threw = true; }\nassert(threw, 'done -> todo is not allowed');\nthrew = false;\ntry { transitionTask({ status: 'todo' }, 'archived'); } catch (e) { threw = true; }\nassert(threw, 'unknown target status must throw');"
     },
     {
      "name": "can: team boundary and roles",
      "check": "const task = { teamId: 1, ownerId: 5, assigneeId: 6 };\nassert(can(null, 'task:read', task) === false && can({ id: 1, role: 'admin', teamId: 1 }, 'task:read', null) === false, 'missing user or task is denied');\nassert(can({ id: 1, role: 'admin', teamId: 2 }, 'task:read', task) === false, 'other team is denied, even for admins');\nassert(can({ id: 1, role: 'admin', teamId: 1 }, 'task:delete', task) === true, 'admin can do everything in the team');\nconst v = { id: 5, role: 'viewer', teamId: 1 };\nassert(can(v, 'task:read', task) && !can(v, 'task:update', task) && !can(v, 'task:delete', task), 'viewer: read only');"
     },
     {
      "name": "can: member ownership rules",
      "check": "const task = { teamId: 1, ownerId: 5, assigneeId: 6 };\nconst m = id => ({ id, role: 'member', teamId: 1 });\nassert(can(m(9), 'task:read', task) && can(m(9), 'task:create', { teamId: 1 }), 'members read and create');\nassert(can(m(5), 'task:update', task) && can(m(6), 'task:update', task) && !can(m(9), 'task:update', task), 'update: owner or assignee only');\nassert(can(m(5), 'task:delete', task) && !can(m(6), 'task:delete', task), 'delete: owner only');\nassert(!can(m(5), 'task:explode', task) && !can({ id: 5, role: 'guest', teamId: 1 }, 'task:read', task), 'unknown action or role is denied');"
     },
     {
      "name": "queryTasks filters",
      "check": "const tasks = [\n  { id: 1, title: 'Write docs', status: 'todo', assigneeId: 1, priority: 'low', dueDate: null, createdAt: 1 },\n  { id: 2, title: 'Fix login BUG', status: 'done', assigneeId: 2, priority: 'high', dueDate: null, createdAt: 2 },\n  { id: 3, title: 'Fix docs link', status: 'todo', assigneeId: 2, priority: 'medium', dueDate: null, createdAt: 3 },\n];\nconst ids = o => queryTasks(tasks, o).items.map(t => t.id).sort().join();\nassert(ids({ status: 'todo' }) === '1,3', 'status filter, got ' + ids({ status: 'todo' }));\nassert(ids({ assigneeId: 2 }) === '2,3', 'assignee filter');\nassert(ids({ q: 'BUG' }) === '2' && ids({ q: 'docs' }) === '1,3', 'q is a case-insensitive title search');\nassert(ids({ status: 'todo', assigneeId: 2, q: 'fix' }) === '3', 'filters combine with AND');\nassert(queryTasks(tasks, { status: 'todo' }).total === 2, 'total counts filtered tasks');"
     },
     {
      "name": "queryTasks sorting",
      "check": "const tasks = [\n  { id: 1, title: 'a', status: 'todo', priority: 'low', dueDate: '2025-03-01', createdAt: 10 },\n  { id: 2, title: 'b', status: 'todo', priority: 'high', dueDate: null, createdAt: 30 },\n  { id: 3, title: 'c', status: 'todo', priority: 'high', dueDate: '2025-01-15', createdAt: 20 },\n  { id: 4, title: 'd', status: 'todo', priority: 'medium', dueDate: '2025-02-01', createdAt: 20 },\n];\nconst ids = o => queryTasks(tasks, o).items.map(t => t.id).join();\nassert(ids({}) === '2,3,4,1', 'default is newest first with ties by id; got ' + ids({}));\nassert(ids({ sort: 'priority' }) === '2,3,4,1', 'priority: high first, ties by id; got ' + ids({ sort: 'priority' }));\nassert(ids({ sort: 'due' }) === '3,4,1,2', 'due: earliest first, no date last; got ' + ids({ sort: 'due' }));\nassert(tasks[0].id === 1 && tasks[1].id === 2, 'the input array must not be reordered');"
     },
     {
      "name": "queryTasks pagination",
      "check": "const tasks = Array.from({ length: 25 }, (_, i) => ({ id: i + 1, title: 't' + i, status: 'todo', priority: 'low', dueDate: null, createdAt: i + 1 }));\nconst p1 = queryTasks(tasks, { sort: 'created', page: 1, pageSize: 10 });\nassert(p1.items.length === 10 && p1.total === 25 && p1.totalPages === 3, 'page 1 of 3 with 10 items, got ' + JSON.stringify({ n: p1.items.length, t: p1.total, p: p1.totalPages }));\nassert(p1.items[0].id === 25, 'newest first on page 1');\nconst p3 = queryTasks(tasks, { page: 3, pageSize: 10 });\nassert(p3.items.length === 5 && p3.page === 3 && p3.pageSize === 10, 'last page has the remainder');\nconst d = queryTasks(tasks);\nassert(d.page === 1 && d.pageSize === 10 && d.items.length === 10, 'defaults are page 1 and pageSize 10');"
     },
     {
      "name": "queryTasks empty results",
      "check": "const r = queryTasks([], {});\nassert(r.items.length === 0 && r.total === 0 && r.totalPages === 1, 'an empty result still has totalPages 1, got ' + JSON.stringify(r));\nconst none = queryTasks([{ id: 1, title: 'a', status: 'todo', priority: 'low', dueDate: null, createdAt: 1 }], { status: 'done' });\nassert(none.total === 0 && none.items.length === 0, 'no matches gives no items');"
     }
    ],
    "required": true,
    "order": 1
   },
   {
    "id": "webf-ex-stretch-board-summary",
    "chapterId": "webf-major-project",
    "title": "Stretch: a board summary for the dashboard",
    "instructions": "## Task\n\nThe dashboard header needs a summary of the board. Write **`boardSummary(tasks, today)`** where `today` is a `'YYYY-MM-DD'` string (injected so the function is deterministic).\n\nReturn `{ byStatus, overdueIds, completionRate, nextDue }`:\n\n- `byStatus`: `{ todo, in_progress, done }` counts (all three keys always present).\n- `overdueIds`: ids of tasks that are **not done** and whose `dueDate` is before `today` (strictly earlier), sorted ascending.\n- `completionRate`: percentage of tasks that are done, rounded to the nearest whole number; `0` when there are no tasks.\n- `nextDue`: the task (the object) that is not done with the earliest `dueDate` that is on or after `today`; ties go to the lower id; `null` if there is none.\n\nDate strings in `YYYY-MM-DD` form compare correctly as plain strings. Do not modify the input.",
    "language": "javascript",
    "starter": "function boardSummary(tasks, today) {\n  // TODO\n  return { byStatus: {}, overdueIds: [], completionRate: 0, nextDue: null };\n}\n",
    "solution": "function boardSummary(tasks, today) {\n  const byStatus = { todo: 0, in_progress: 0, done: 0 };\n  tasks.forEach(t => { if (t.status in byStatus) byStatus[t.status]++; });\n  const open = tasks.filter(t => t.status !== 'done' && t.dueDate);\n  const overdueIds = open.filter(t => t.dueDate < today).map(t => t.id).sort((a, b) => a - b);\n  const upcoming = open\n    .filter(t => t.dueDate >= today)\n    .sort((a, b) => (a.dueDate < b.dueDate ? -1 : a.dueDate > b.dueDate ? 1 : a.id - b.id));\n  const completionRate = tasks.length ? Math.round((byStatus.done / tasks.length) * 100) : 0;\n  return { byStatus, overdueIds, completionRate, nextDue: upcoming[0] || null };\n}\n",
    "hints": [
     "Start byStatus as { todo: 0, in_progress: 0, done: 0 } and increment.",
     "Open tasks with a due date: filter status !== \"done\" && dueDate.",
     "Copy before sorting (filter already creates a copy).",
     "Math.round(done / total * 100), guarding total === 0."
    ],
    "tests": [
     {
      "name": "counts by status",
      "check": "const s = boardSummary([{ id: 1, status: 'todo' }, { id: 2, status: 'done' }, { id: 3, status: 'done' }], '2025-01-01');\nassert(s.byStatus.todo === 1 && s.byStatus.done === 2 && s.byStatus.in_progress === 0, 'byStatus should have all three keys, got ' + JSON.stringify(s.byStatus));"
     },
     {
      "name": "overdue tasks",
      "check": "const tasks = [\n  { id: 3, status: 'todo', dueDate: '2025-01-01' },\n  { id: 1, status: 'in_progress', dueDate: '2024-12-31' },\n  { id: 2, status: 'done', dueDate: '2024-01-01' },\n  { id: 4, status: 'todo', dueDate: null },\n];\nconst s = boardSummary(tasks, '2025-01-02');\nassert(s.overdueIds.join() === '1,3', 'overdue = not done and due before today, sorted; got ' + s.overdueIds.join());\nassert(boardSummary([{ id: 9, status: 'todo', dueDate: '2025-01-02' }], '2025-01-02').overdueIds.length === 0, 'due today is not overdue');"
     },
     {
      "name": "completion rate",
      "check": "assert(boardSummary([], '2025-01-01').completionRate === 0, 'no tasks gives 0');\nconst t = [{ id: 1, status: 'done' }, { id: 2, status: 'todo' }, { id: 3, status: 'todo' }];\nassert(boardSummary(t, '2025-01-01').completionRate === 33, 'one of three is 33 percent');\nassert(boardSummary([{ id: 1, status: 'done' }, { id: 2, status: 'done' }, { id: 3, status: 'todo' }], 'x').completionRate === 67, 'two of three rounds to 67');"
     },
     {
      "name": "next due task",
      "check": "const tasks = [\n  { id: 5, status: 'todo', dueDate: '2025-03-01' },\n  { id: 2, status: 'todo', dueDate: '2025-02-01' },\n  { id: 1, status: 'todo', dueDate: '2025-02-01' },\n  { id: 3, status: 'done', dueDate: '2025-01-10' },\n  { id: 4, status: 'todo', dueDate: '2024-12-01' },\n];\nconst before = JSON.stringify(tasks);\nconst s = boardSummary(tasks, '2025-01-05');\nassert(s.nextDue && s.nextDue.id === 1, 'next due is the earliest upcoming open task, ties to lower id; got ' + JSON.stringify(s.nextDue));\nassert(JSON.stringify(tasks) === before, 'do not modify the input');\nassert(boardSummary([{ id: 1, status: 'done', dueDate: '2030-01-01' }], '2025-01-05').nextDue === null, 'no open upcoming task gives null');"
     }
    ],
    "required": false,
    "order": 2
   }
  ],
  "questions": [
   {
    "id": "webf-q-jsx-class",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "Which attribute name do you use in JSX to set a CSS class on an element?",
    "options": [
     "className",
     "class",
     "cssClass",
     "classList"
    ],
    "correct": "a",
    "explanation": "JSX is JavaScript, and class is a reserved word, so React uses className. The same reason gives htmlFor instead of for.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-props-readonly",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "A child component receives a prop `user`. What is the correct way to change it?",
    "options": [
     "Assign to props.user inside the child",
     "Call Object.assign(props, { user: newUser })",
     "Ask the parent to change it, for example by calling a callback prop that updates the parent state",
     "Use document.querySelector to overwrite the value"
    ],
    "correct": "c",
    "explanation": "Props are read-only inputs. Data flows down and changes are requested by calling functions that the parent passed in.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-state-snapshot",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "Inside one render, what does this log after the click handler runs?\n\nconst [count, setCount] = useState(0);\nfunction handle() { setCount(count + 1); console.log(count); }",
    "options": [
     "1, because setCount updates the variable immediately",
     "0, because state is a snapshot for that render",
     "undefined, because setCount returns nothing",
     "It depends on the browser"
    ],
    "correct": "b",
    "explanation": "The variable count holds the value from this render and does not change. The new value appears in the next render.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-updater-fn",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "After one click, how much does count grow?\n\nsetCount(c => c + 1);\nsetCount(c => c + 1);",
    "options": [
     "By 1, because the second call is ignored",
     "By 0, because the calls cancel out",
     "By 2 only if you also call useEffect",
     "By 2, because each updater receives the latest pending value"
    ],
    "correct": "d",
    "explanation": "Updater functions are queued and each receives the result of the previous one. With setCount(count + 1) twice you would only get +1.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-mutation-bug",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "Why does this fail to update the screen?\n\ntodos.push(newTodo);\nsetTodos(todos);",
    "options": [
     "The same array reference is passed back, so React sees no change",
     "push is not allowed on arrays in React",
     "setTodos only accepts objects, not arrays",
     "The key prop is missing"
    ],
    "correct": "a",
    "explanation": "React compares references to decide whether state changed. Create a new array with [...todos, newTodo] instead.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-keys-index",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "Why is using the array index as key risky for a list where items can be removed or reordered?",
    "options": [
     "Index keys make React throw an error",
     "Index keys are slower to compute than ids",
     "Keys identify component instances, so state can stick to the wrong row when indexes shift",
     "Index keys are not allowed to be numbers"
    ],
    "correct": "c",
    "explanation": "React uses keys to match old and new elements. If a row moves but its index key stays, its internal state (such as a typed input) stays at the old position.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-derived-state",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "A component stores `items` in state and also `itemCount` in state, updating both. What is the best fix?",
    "options": [
     "Wrap itemCount in useEffect so it syncs",
     "Remove itemCount from state and compute items.length during render",
     "Store both in a ref so they never diverge",
     "Keep both but add a comment to update them together"
    ],
    "correct": "b",
    "explanation": "Derived values should be calculated, not stored. Two copies of one fact can drift apart; a calculation cannot.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-effect-deps",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "What does an empty dependency array do?\n\nuseEffect(() => { doSomething(); }, []);",
    "options": [
     "Runs the effect after every render",
     "Never runs the effect",
     "Runs the effect before the first render",
     "Runs the effect after the first render only (and cleanup on unmount)"
    ],
    "correct": "d",
    "explanation": "[] means there are no reactive values, so React only runs the effect on mount. In Strict Mode development it runs twice on purpose to check cleanup.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-effect-cleanup",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "What is the main purpose of the function returned from useEffect?",
    "options": [
     "To stop or undo what the effect started, such as timers, listeners or requests",
     "To return the value the component will render",
     "To make the effect run again immediately",
     "To skip the next render"
    ],
    "correct": "a",
    "explanation": "Cleanup runs before the next effect and on unmount. It prevents leaks and stale responses overwriting fresh ones.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-effect-loop",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "What happens here?\n\nuseEffect(() => { setData({ ...data, seen: true }); }, [data]);",
    "options": [
     "It runs once because setData is stable",
     "It runs twice only in production",
     "An infinite loop, because each run creates a new object that changes data",
     "It throws because data is undefined"
    ],
    "correct": "c",
    "explanation": "The effect changes a value in its own dependency array, and a new object is never equal to the old one, so it re-triggers forever.",
    "difficulty": "advanced"
   },
   {
    "id": "webf-q-effect-derived",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "A colleague writes an effect that copies filtered todos into a second state variable whenever todos or filter change. What is the best fix?",
    "options": [
     "Add more dependencies to the effect",
     "Delete the effect and compute the filtered list in the render body",
     "Move the effect into a custom hook",
     "Use useContext to share the second state"
    ],
    "correct": "b",
    "explanation": "Filtering is a calculation on existing data, not a side effect. Computing it during render avoids an extra render and stale values.",
    "difficulty": "advanced"
   },
   {
    "id": "webf-q-context-use",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "Which problem is context best suited to solve?",
    "options": [
     "Speeding up every component render",
     "Replacing props for all parent-child communication",
     "Storing data permanently across browser sessions",
     "Passing app-wide, slow-changing values such as the current user or theme to deep descendants"
    ],
    "correct": "d",
    "explanation": "Context removes prop drilling for shared values. Every consumer re-renders when the value changes, so it is not ideal for fast-changing data.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-reducer-pure",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "Which statement about a reducer is true?",
    "options": [
     "It is a pure function of (state, action) that returns new state without side effects",
     "It may call fetch to save data before returning",
     "It should modify the state object directly for speed",
     "It runs only once when the component mounts"
    ],
    "correct": "a",
    "explanation": "Reducers must be pure: same inputs, same output, no mutation, no I/O. That makes them easy to test and safe for React to call twice in Strict Mode.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-reducer-output",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "What does this print?\n\nconst r = (s, a) => a.type === \"inc\" ? { ...s, n: s.n + 1 } : s;\nconst s0 = { n: 1 };\nconst s1 = r(s0, { type: \"inc\" });\nconsole.log(s0.n, s1.n, r(s1, { type: \"x\" }) === s1);",
    "options": [
     "2 2 true",
     "1 2 false",
     "1 2 true",
     "1 1 true"
    ],
    "correct": "c",
    "explanation": "The spread creates a new object so s0 stays at 1. An unknown action returns the same object, so the reference comparison is true.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-custom-hook",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "What makes a function a custom hook?",
    "options": [
     "It is exported as default from its file",
     "Its name starts with use and it calls other hooks to share stateful logic",
     "It returns JSX",
     "It is wrapped in React.memo"
    ],
    "correct": "b",
    "explanation": "The use prefix lets React and the linter enforce the rules of hooks. Custom hooks share logic, not UI or state between components.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-money-cents",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "Why store prices as integer cents in a cart?",
    "options": [
     "Integers render faster in JSX",
     "React cannot render decimal numbers",
     "The browser rejects decimals in state",
     "Floating point arithmetic gives rounding errors such as 0.1 + 0.2 !== 0.3"
    ],
    "correct": "d",
    "explanation": "Whole numbers add exactly. Convert to a formatted string only when displaying.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-jsx-escape",
    "chapterId": "webf-react",
    "kind": "multiple_choice",
    "prompt": "A user types <script>alert(1)</script> into a field and you render {comment} in JSX. What happens?",
    "options": [
     "It is shown as literal text because JSX escapes string values",
     "The script runs because JSX inserts raw HTML",
     "React removes the whole comment",
     "The page crashes with a parse error"
    ],
    "correct": "a",
    "explanation": "JSX escapes text by default. Only dangerouslySetInnerHTML injects raw HTML, which is why the name is a warning.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-http-safe",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "Which HTTP method should never change data on the server?",
    "options": [
     "POST",
     "PUT",
     "DELETE",
     "GET"
    ],
    "correct": "d",
    "explanation": "GET is defined as safe: clients, caches and crawlers may call it freely, so it must have no side effects.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-status-created",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "A POST request successfully creates a note. Which status code fits best?",
    "options": [
     "200 OK with an error field",
     "201 Created",
     "204 No Content",
     "302 Found"
    ],
    "correct": "b",
    "explanation": "201 tells the client a new resource exists. Returning the new resource in the body saves a second request.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-status-401-403",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "A signed-in user tries to delete another team member's project they have no rights to. What should the API return?",
    "options": [
     "403 Forbidden",
     "401 Unauthorized",
     "404 Not Found always",
     "500 Internal Server Error"
    ],
    "correct": "a",
    "explanation": "401 means the client is not authenticated. 403 means the server knows who they are and refuses. (Some APIs use 404 to hide existence, but 403 is the standard answer.)",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-params-query",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "Which is the right place for an optional filter such as \"only notes containing milk\"?",
    "options": [
     "A route param: /notes/:milk",
     "The request body of a GET request",
     "The query string: /notes?q=milk",
     "A custom response header"
    ],
    "correct": "c",
    "explanation": "Route params identify a resource; the query string refines a list; bodies carry data for create and update requests.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-middleware-order",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "Why does this route see req.body as undefined?\n\napp.post(\"/notes\", create);\napp.use(express.json());",
    "options": [
     "POST routes never have a body",
     "express.json() is registered after the route, so it never parsed the body for it",
     "express.json() only works with PUT",
     "create must be declared async"
    ],
    "correct": "b",
    "explanation": "Middleware and routes run in registration order. The body parser must be registered before the handlers that use req.body.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-middleware-next",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "What happens if a middleware neither sends a response nor calls next()?",
    "options": [
     "Express automatically calls next()",
     "Express returns a 404",
     "Express sends 200 with an empty body",
     "The request hangs until the client times out"
    ],
    "correct": "d",
    "explanation": "Express does not guess. The chain stops at that function and the client waits for a response that never comes.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-double-send",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "What error results from this handler?\n\napp.get(\"/x\", (req, res) => {\n  res.json({ a: 1 });\n  res.json({ b: 2 });\n});",
    "options": [
     "An error because headers cannot be set after the response was already sent",
     "The second JSON overwrites the first silently",
     "Express merges both objects",
     "The client receives two responses"
    ],
    "correct": "a",
    "explanation": "A response can be sent once. Use return res.json(...) in early-exit branches so the function stops.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-route-order",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "Given these routes, what does GET /notes/stats reach?\n\napp.get(\"/notes/:id\", getNote);\napp.get(\"/notes/stats\", stats);",
    "options": [
     "stats, because literals beat params",
     "Both handlers in sequence",
     "getNote with id \"stats\", because the first match wins",
     "A 404, because the routes conflict"
    ],
    "correct": "c",
    "explanation": "Express uses the first matching route. Register specific paths before parameterised ones.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-param-type",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "What type is req.params.id for the route /notes/:id when requesting /notes/42?",
    "options": [
     "The number 42",
     "A string, \"42\"",
     "A BigInt",
     "An object with a value field"
    ],
    "correct": "b",
    "explanation": "Everything parsed from the URL is a string. Convert and validate it, for example with Number.isInteger(Number(raw)).",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-error-mw",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "How does Express recognise an error-handling middleware?",
    "options": [
     "Its name ends with Error",
     "It is registered with app.error()",
     "It returns a Promise",
     "It declares four parameters: (err, req, res, next)"
    ],
    "correct": "d",
    "explanation": "Express inspects the function arity. Four parameters marks it as an error handler, and it is normally registered after all routes.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-error-leak",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "Why should the error handler send a generic message for 500 errors rather than err.message?",
    "options": [
     "Internal messages and stacks can reveal implementation details to attackers",
     "Clients cannot parse long messages",
     "err.message is always empty in Node",
     "HTTP forbids bodies on 500 responses"
    ],
    "correct": "a",
    "explanation": "Log the detailed error on the server and return something safe. Database errors can expose table names or queries.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-validate-whitelist",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "Which is the safest way to create a record from a request?",
    "options": [
     "Insert req.body directly for flexibility",
     "Trust the client because the form has no such fields",
     "Validate, then copy only the known fields from req.body into a new object",
     "Insert req.body and delete fields that look dangerous afterwards"
    ],
    "correct": "c",
    "explanation": "Attackers can send any JSON. Whitelisting prevents mass assignment, such as a client setting isAdmin or id.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-validate-id",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "What does Number(\"abc\") produce and how should the handler respond?",
    "options": [
     "0, so treat it as the first record",
     "NaN, so respond 400 Bad Request for an invalid id",
     "undefined, so respond 404",
     "An exception, so respond 500"
    ],
    "correct": "b",
    "explanation": "NaN is not an integer. Rejecting it early with 400 is better than passing it to the database layer.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-layers",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "In a routes/controllers/services structure, which layer should know about req and res?",
    "options": [
     "Only services",
     "All three equally",
     "Only the database layer",
     "Controllers (and routes), but not services"
    ],
    "correct": "d",
    "explanation": "Keeping HTTP details out of services makes business rules reusable and testable without mock requests.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-env-config",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "Where should a production database password live?",
    "options": [
     "In environment variables injected by the platform, never committed to Git",
     "In a constant at the top of server.js",
     "In a committed config.json for convenience",
     "In a public GitHub gist"
    ],
    "correct": "a",
    "explanation": "Config that varies by environment or is secret comes from the environment. Use a gitignored .env locally.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-mock-res-chain",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "Why must a mock res.status() return res in tests?",
    "options": [
     "Because status needs to be async",
     "Because real handlers write res.status(201).json(obj), which chains on the returned object",
     "Because json only works on the global object",
     "It does not need to return anything"
    ],
    "correct": "b",
    "explanation": "Express methods like status return the response object so calls can be chained. A mock that returns undefined would crash on .json.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-idempotent",
    "chapterId": "webf-node-express",
    "kind": "multiple_choice",
    "prompt": "Which statement about DELETE /notes/5 is correct?",
    "options": [
     "It must always return 200 with the deleted note",
     "It is unsafe and therefore cannot be repeated",
     "It is idempotent: repeating it leaves the same server state",
     "It is only valid inside a transaction"
    ],
    "correct": "c",
    "explanation": "After the first delete the note is gone; further deletes change nothing more (they may return 404). That is what idempotent means.",
    "difficulty": "advanced"
   },
   {
    "id": "webf-q-pk-fk",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "What does a foreign key constraint guarantee?",
    "options": [
     "A value must refer to an existing row in the other table",
     "The column is automatically indexed and unique",
     "The row is encrypted",
     "The table can never be deleted"
    ],
    "correct": "a",
    "explanation": "A foreign key lets the database reject rows that point to something that does not exist, keeping relationships consistent.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-left-join",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "A query lists tasks with their assignee email. Some tasks have no assignee and must still appear. Which join?",
    "options": [
     "JOIN users ON users.id = tasks.assignee_id",
     "CROSS JOIN users",
     "LEFT JOIN users ON users.id = tasks.assignee_id",
     "RIGHT JOIN tasks ON 1 = 0"
    ],
    "correct": "c",
    "explanation": "An inner JOIN drops rows without a match. LEFT JOIN keeps every task and fills user columns with NULL.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-index-why",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "Why add an index on tasks(project_id)?",
    "options": [
     "It makes INSERT faster",
     "It lets the database find rows for a project without scanning the whole table",
     "It enforces that project_id is unique",
     "It encrypts the column"
    ],
    "correct": "b",
    "explanation": "Indexes speed up lookups, joins and sorts on the indexed columns but cost extra storage and slower writes.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-where-missing",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "What does this statement do?\n\nUPDATE tasks SET status = 'done';",
    "options": [
     "Nothing, because WHERE is required",
     "Updates only the first row",
     "Raises a syntax error",
     "Sets status to done for every row in tasks"
    ],
    "correct": "d",
    "explanation": "Without WHERE the statement applies to all rows. Check the row count and use transactions when working by hand.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-injection-why",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "What is the root cause of SQL injection?",
    "options": [
     "User input is concatenated into the SQL text, so data is interpreted as code",
     "The database stores passwords in plain text",
     "Tables have no primary keys",
     "The connection is not using HTTPS"
    ],
    "correct": "a",
    "explanation": "Parameterised queries keep the command and the values separate, so input can never change the structure of the query.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-param-query",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "Which call is safe against injection?",
    "options": [
     "pool.query(`SELECT * FROM users WHERE email = '${email}'`)",
     "pool.query(\"SELECT * FROM users WHERE email = $1\", [email])",
     "pool.query(\"SELECT * FROM users WHERE email = '\" + email + \"'\")",
     "pool.query(\"SELECT * FROM users WHERE email = \" + JSON.stringify(email))"
    ],
    "correct": "b",
    "explanation": "Only the placeholder version sends the value separately from the SQL text. Manual quoting or escaping is easy to get wrong.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-dynamic-order",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "A user chooses the sort column from a dropdown. Placeholders cannot hold identifiers. What is the safest approach?",
    "options": [
     "Escape the quotes in the name and insert it",
     "Use a placeholder anyway, it will work",
     "Map the choice to a whitelist of allowed column names and reject everything else",
     "Allow any string that is shorter than 20 characters"
    ],
    "correct": "c",
    "explanation": "Identifiers cannot be bound as parameters, so only a fixed list of known-good names may be placed in the query text.",
    "difficulty": "advanced"
   },
   {
    "id": "webf-q-migration",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "Why commit migration files to Git?",
    "options": [
     "They make queries run faster",
     "They replace the need for backups",
     "They store user data safely",
     "Every environment applies the same ordered schema changes"
    ],
    "correct": "d",
    "explanation": "Migrations make schema history reproducible and reviewable, and let CI and production match a developer database.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-password-hash",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "Which is the right way to store a password?",
    "options": [
     "A slow salted hash from bcrypt or argon2",
     "Encrypted with AES so it can be recovered",
     "A plain SHA-256 hash",
     "Base64 encoded"
    ],
    "correct": "a",
    "explanation": "Password storage should be one-way and deliberately expensive to brute force. Encryption is reversible and fast hashes are cheap for attackers.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-login-message",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "Why should login return the same message for a wrong email and a wrong password?",
    "options": [
     "To keep the response smaller",
     "To avoid revealing which email addresses have accounts",
     "Because the database cannot tell the difference",
     "Because bcrypt requires it"
    ],
    "correct": "b",
    "explanation": "Different messages allow account enumeration. Use one generic message and similar timing.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-jwt-secret",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "Which statement about a JWT is true?",
    "options": [
     "The payload is encrypted with the secret",
     "It cannot expire",
     "Its payload can be read by anyone who has the token; the signature only proves it was not altered",
     "It can safely hold the user password"
    ],
    "correct": "c",
    "explanation": "JWTs are signed, not encrypted. Keep sensitive data out of them and use short expiry times.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-cookie-flags",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "Which cookie attribute stops page JavaScript from reading the cookie?",
    "options": [
     "Secure",
     "SameSite=None",
     "Path=/",
     "HttpOnly"
    ],
    "correct": "d",
    "explanation": "HttpOnly hides the cookie from document.cookie, so an XSS bug cannot read a session id directly. Secure only restricts to HTTPS.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-idor",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "A member calls DELETE /tasks/9 and the server deletes it without checking the task belongs to their team. What is this flaw?",
    "options": [
     "Broken access control (an insecure direct object reference)",
     "Cross-site scripting",
     "SQL injection",
     "A CORS misconfiguration"
    ],
    "correct": "a",
    "explanation": "Knowing an id must never be enough. The server must load the resource and verify the caller is allowed to act on it.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-frontend-auth",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "A button is hidden in the UI for viewers. Is the delete action now protected?",
    "options": [
     "Yes, because hidden elements cannot be clicked",
     "No, the API must check permissions itself because anyone can call it directly",
     "Yes, if the button has a disabled attribute",
     "Yes, if the route uses HTTPS"
    ],
    "correct": "b",
    "explanation": "Client code is under the user's control. Hiding controls is usability; enforcement belongs on the server.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-xss-fix",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "User comments are inserted with element.innerHTML = comment. What is the best fix?",
    "options": [
     "Lowercase the comment",
     "Remove only the word script",
     "Assign element.textContent = comment, or escape the text before inserting",
     "Set the cookie to Secure"
    ],
    "correct": "c",
    "explanation": "textContent never parses HTML. Filtering particular words is fragile because attackers have many other payloads such as img onerror.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-csrf",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "Which measure most directly helps against CSRF on a cookie-based session?",
    "options": [
     "Hashing the session id",
     "Using a longer password",
     "Compressing responses",
     "SameSite cookies plus a CSRF token on state-changing requests"
    ],
    "correct": "d",
    "explanation": "CSRF abuses the browser attaching cookies automatically. SameSite and tokens ensure the request really came from your site.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-cors-meaning",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "What does CORS actually control?",
    "options": [
     "Whether the browser lets a page from another origin read a response from your API",
     "Whether curl can call your API",
     "Whether your API uses HTTPS",
     "How many requests a user can make"
    ],
    "correct": "a",
    "explanation": "CORS is enforced by browsers. It is not authentication and does not stop non-browser clients.",
    "difficulty": "advanced"
   },
   {
    "id": "webf-q-rate-429",
    "chapterId": "webf-db-auth-security",
    "kind": "multiple_choice",
    "prompt": "Which response fits a client that exceeded its rate limit?",
    "options": [
     "401 Unauthorized",
     "429 Too Many Requests, ideally with a Retry-After header",
     "200 with an empty list",
     "500 Internal Server Error"
    ],
    "correct": "b",
    "explanation": "429 tells clients to slow down and when to retry; the other codes have different meanings.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-pyramid",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Why should most of your automated tests be unit tests?",
    "options": [
     "They are fast and cheap, so you can run many of them on every change",
     "They test the whole system most realistically",
     "They never need to be updated",
     "They replace the need for integration tests"
    ],
    "correct": "a",
    "explanation": "The pyramid balances cost and confidence. Unit tests give quick feedback; higher levels verify that the pieces work together.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-e2e-use",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "When is an end-to-end test the right tool?",
    "options": [
     "To check every edge case of a string helper",
     "To verify the return value of a reducer",
     "To verify a critical user journey such as sign-in and creating a task in a real browser",
     "To replace all unit tests"
    ],
    "correct": "c",
    "explanation": "E2E tests are slow and can be flaky, so reserve them for a few essential flows. Edge cases belong in unit tests.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-behaviour",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Which test is better design?",
    "options": [
     "One that asserts getTotal called the private helper roundCents exactly once",
     "One that asserts the output of getTotal() for a given cart",
     "One that only checks getTotal is defined",
     "One that copies the implementation into the test"
    ],
    "correct": "b",
    "explanation": "Testing behaviour lets you refactor internals freely. Asserting on implementation details makes tests break when nothing is wrong.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-deterministic",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "A cache test is flaky because it waits for real time. What is the best fix?",
    "options": [
     "Add a longer setTimeout to the test",
     "Run the test twice and accept either result",
     "Remove the expiry feature",
     "Inject a clock function and advance a fake time in the test"
    ],
    "correct": "d",
    "explanation": "Dependencies on time, randomness and network should be injected so tests are deterministic and fast.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-red-green",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Why deliberately break the code after writing a new test?",
    "options": [
     "To confirm the test can actually fail, so it is checking something",
     "To increase coverage numbers",
     "To make the CI run faster",
     "To test the test framework itself"
    ],
    "correct": "a",
    "explanation": "A test that cannot fail gives false confidence. Seeing it go red proves it detects the bug it was written for.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-supertest",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Why split buildApp() from the file that calls app.listen()?",
    "options": [
     "listen() can only be called once per project",
     "Express forbids routes in the same file as listen",
     "Tests can import the app and call it in memory without opening a port",
     "It makes the server respond faster"
    ],
    "correct": "c",
    "explanation": "A separate factory makes the app easy to test and to reuse with different configuration.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-npm-ci",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Why does a CI pipeline use npm ci instead of npm install?",
    "options": [
     "It installs faster by skipping dependencies",
     "It installs exactly the versions in package-lock.json for reproducible builds",
     "It upgrades every package to the latest version",
     "It only installs devDependencies"
    ],
    "correct": "b",
    "explanation": "npm ci is strict: it fails if the lock file and package.json disagree and never rewrites the lock file.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-ci-secrets",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Where should a deploy token used by a GitHub Actions workflow be stored?",
    "options": [
     "Directly in the workflow YAML file",
     "In a committed .env file",
     "In the README for the team",
     "In the repository secrets settings, referenced as ${{ secrets.NAME }}"
    ],
    "correct": "d",
    "explanation": "Anything committed is visible in history. Secrets are stored encrypted by the platform and injected at run time.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-lcp",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "What does Largest Contentful Paint (LCP) measure?",
    "options": [
     "How long the main content takes to appear",
     "How much the layout shifts after loading",
     "How quickly the page responds to clicks",
     "The total size of the JavaScript bundle"
    ],
    "correct": "a",
    "explanation": "LCP is a loading metric; INP measures responsiveness and CLS measures visual stability.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-cls-fix",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Images cause the page to jump when they load. What is the simplest fix?",
    "options": [
     "Lazy-load all images above the fold",
     "Give the images width and height attributes so space is reserved",
     "Convert the images to PNG",
     "Remove the alt text"
    ],
    "correct": "b",
    "explanation": "Reserving space stops content from moving when the image arrives, which lowers Cumulative Layout Shift.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-lazy-loading",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "What does React.lazy with dynamic import() achieve?",
    "options": [
     "The component renders twice as fast",
     "The component is cached forever",
     "The component code is split into a separate file and loaded when first needed",
     "The component runs on the server only"
    ],
    "correct": "c",
    "explanation": "Code splitting reduces the initial bundle, so the first load downloads less JavaScript.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-cache-control",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Which caching strategy suits app.3f9c1a.js, a build file with a content hash in its name?",
    "options": [
     "Cache-Control: no-store",
     "Cache-Control: no-cache on every request",
     "No caching header at all",
     "Cache-Control: public, max-age=31536000, immutable"
    ],
    "correct": "d",
    "explanation": "When content changes the filename changes, so the old URL can be cached for a year. The HTML that points to it should be revalidated.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-alt-empty",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "What does alt=\"\" on an image tell assistive technology?",
    "options": [
     "The image is missing and must be fixed",
     "The image is decorative and should be skipped",
     "The image should be read as \"image\"",
     "The image is a link"
    ],
    "correct": "b",
    "explanation": "Empty alt is intentional and valid. A missing alt attribute is the failure, because a screen reader may read the file name instead.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-placeholder-label",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Is placeholder text a sufficient label for an input?",
    "options": [
     "Yes, if the text is long enough",
     "Yes, but only for email inputs",
     "No, it vanishes while typing and is not a reliable accessible name",
     "Yes, if the placeholder is grey"
    ],
    "correct": "c",
    "explanation": "Use a visible label associated with the control via for/id or by wrapping it.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-heading-skip",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Which heading sequence is a problem for screen reader navigation?",
    "options": [
     "h1, h3, h4",
     "h1, h2, h3",
     "h1, h2, h2",
     "h1, h2, h3, h2"
    ],
    "correct": "a",
    "explanation": "Going down more than one level (h1 to h3) breaks the outline. Going back up is fine.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-docker-layer",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Why does a Dockerfile copy package.json and run npm ci before copying the rest of the source?",
    "options": [
     "Because Docker cannot copy folders",
     "Because npm ci must run as root",
     "To keep the image from containing source code",
     "So the dependency layer is cached when only source files change"
    ],
    "correct": "d",
    "explanation": "Docker caches layers in order. Putting rarely changing steps first avoids reinstalling dependencies on every code edit.",
    "difficulty": "advanced"
   },
   {
    "id": "webf-q-logging",
    "chapterId": "webf-test-perf-deploy",
    "kind": "multiple_choice",
    "prompt": "Which logging practice is correct for production?",
    "options": [
     "Console.log the whole request body for debugging",
     "Structured JSON logs to stdout that never include passwords or tokens",
     "Write logs to a file inside the container only",
     "Log the user password when login fails"
    ],
    "correct": "b",
    "explanation": "Platforms collect stdout, structured logs are searchable, and sensitive data must never be logged.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-f-state-update",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "In React, what is the correct way to add an item to an array held in state?",
    "options": [
     "setItems([...items, newItem])",
     "items.push(newItem); setItems(items)",
     "items[items.length] = newItem",
     "setItems(items.concat)"
    ],
    "correct": "a",
    "explanation": "State must be replaced with a new array so React sees a new reference. Mutating and passing the same array back does not trigger a re-render.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-f-effect-cleanup",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "A component starts a setInterval inside useEffect. What must the effect do?",
    "options": [
     "Call setInterval again on every render",
     "Return a cleanup function that calls clearInterval",
     "Nothing, intervals stop on their own",
     "Store the interval id in useState and set it every tick"
    ],
    "correct": "b",
    "explanation": "Cleanup stops the timer on unmount or before the effect re-runs. Without it timers accumulate and keep updating unmounted components.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-f-reducer-why",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "What is the main advantage of putting cart or task logic in a reducer?",
    "options": [
     "It makes the component render faster",
     "It stores the state permanently",
     "It is a pure function that can be tested without rendering anything",
     "It avoids the need for immutability"
    ],
    "correct": "c",
    "explanation": "Pure reducers take state and an action and return new state, so ordinary unit tests cover every transition.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-f-derived",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "Where should the total price of a cart be computed?",
    "options": [
     "In useEffect, then saved with setTotal",
     "In a global variable updated on each click",
     "In the database only",
     "During render (or in a selector) from the items, not stored as separate state"
    ],
    "correct": "d",
    "explanation": "Derived values cannot go out of sync if they are calculated from the source of truth each time.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-f-status-201",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "Which status code should POST /api/tasks return when it creates a task?",
    "options": [
     "201 Created",
     "200 with { created: true }",
     "302 Found",
     "204 No Content"
    ],
    "correct": "a",
    "explanation": "201 signals a new resource, and returning the task saves the client another request.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-f-validation",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "A client sends {\"title\":\"x\",\"isAdmin\":true} to create a task. What is the right server behaviour?",
    "options": [
     "Store the entire body for flexibility",
     "Validate, then copy only whitelisted fields so isAdmin is ignored",
     "Reject the request with 500",
     "Store it but hide isAdmin in responses"
    ],
    "correct": "b",
    "explanation": "Whitelisting prevents mass assignment attacks. Never persist a request body wholesale.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-f-error-mw",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "Where is the Express error-handling middleware registered?",
    "options": [
     "Before express.json()",
     "Inside each route handler",
     "After all routes and other middleware, with four parameters",
     "It is registered automatically"
    ],
    "correct": "c",
    "explanation": "Errors pass forward through the chain to the first error handler, so it must come after the code that can produce errors.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-f-sqli",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "Which statement is a safe query for a user-supplied status?",
    "options": [
     "pool.query(\"SELECT * FROM tasks WHERE status = '\" + status + \"'\")",
     "pool.query(`SELECT * FROM tasks WHERE status = '${status}'`)",
     "pool.query(\"SELECT * FROM tasks WHERE status = \" + status)",
     "pool.query(\"SELECT * FROM tasks WHERE status = $1\", [status])"
    ],
    "correct": "d",
    "explanation": "Only the placeholder form keeps values out of the SQL text, which is what defeats injection.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-f-authz",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "A viewer calls DELETE /api/tasks/4 directly with curl. What should happen?",
    "options": [
     "The server checks permission and answers 403 Forbidden",
     "It succeeds because the UI hid the button",
     "It succeeds if the token is valid",
     "It returns 200 but does nothing"
    ],
    "correct": "a",
    "explanation": "Authorisation must be enforced on the server for every request. A valid login does not imply permission.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-f-jwt",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "Which statement about a signed token (JWT) is correct?",
    "options": [
     "The payload is encrypted",
     "Anyone can read its payload, so it must not contain secrets",
     "It can be revoked instantly without server state",
     "The signature hides the payload"
    ],
    "correct": "b",
    "explanation": "A JWT proves integrity, not secrecy. Keep it short-lived and free of sensitive data.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-f-cookie",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "Which Set-Cookie attributes best protect a session cookie?",
    "options": [
     "Path=/ only",
     "Domain=* and Max-Age=forever",
     "HttpOnly; Secure; SameSite=Lax",
     "HttpOnly removed so the client can read it"
    ],
    "correct": "c",
    "explanation": "HttpOnly blocks script access, Secure limits it to HTTPS and SameSite reduces CSRF risk.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-f-xss",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "What is the correct defence when inserting user-supplied text into HTML?",
    "options": [
     "Remove the word script",
     "Trim the whitespace",
     "Convert it to lowercase",
     "Encode it (or use textContent) so it is treated as text, not markup"
    ],
    "correct": "d",
    "explanation": "Output encoding turns markup characters into harmless entities. Blacklists of words are easily bypassed.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-f-rate",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "What does a fixed-window rate limiter need to decide whether to allow a request?",
    "options": [
     "A counter per key, the window start time and the current time",
     "The user password",
     "A database transaction",
     "The full request body"
    ],
    "correct": "a",
    "explanation": "It resets the counter when the window has elapsed and otherwise compares the count with the limit. Injecting the clock makes it testable.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-f-test-design",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "Which test is most likely to be flaky?",
    "options": [
     "One that injects a fake clock and advances it",
     "One that waits two real seconds for a cache entry to expire",
     "One that calls a pure function with fixed inputs",
     "One that builds a fresh store for each test"
    ],
    "correct": "b",
    "explanation": "Real time and shared state cause nondeterminism. Inject time and isolate data.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-f-ci",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "What is the main purpose of running tests in CI on every pull request?",
    "options": [
     "To replace code review",
     "To make the application faster in production",
     "To catch breakages on a clean machine before the code is merged",
     "To avoid writing tests locally"
    ],
    "correct": "c",
    "explanation": "CI gives everyone the same verified environment and blocks merging when checks fail.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-f-a11y",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "Which change fixes this accessibility problem? <input placeholder=\"Email\">",
    "options": [
     "Make the placeholder grey",
     "Add a title attribute only",
     "Change the input type to text",
     "Add a visible <label for=\"email\"> linked to the input id"
    ],
    "correct": "d",
    "explanation": "A programmatically associated label gives a reliable accessible name; placeholders disappear and are not labels.",
    "difficulty": "intermediate"
   },
   {
    "id": "webf-q-f-cache",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "Which pair of headers is sensible for a Vite build?",
    "options": [
     "Hashed JS and CSS cached for a year with immutable; index.html with no-cache",
     "Everything cached for a year",
     "Everything no-store",
     "index.html cached for a year, assets no-cache"
    ],
    "correct": "a",
    "explanation": "File names that change with content can be cached indefinitely; the HTML must be revalidated so it references the newest files.",
    "difficulty": "advanced"
   },
   {
    "id": "webf-q-f-deploy",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "Which is the correct place for the production DATABASE_URL?",
    "options": [
     "A constant in server.js",
     "An environment variable set in the hosting platform, never committed to Git",
     "The README",
     "A committed .env file"
    ],
    "correct": "b",
    "explanation": "Secrets and environment-specific settings belong in the platform configuration. A leaked secret must be rotated.",
    "difficulty": "beginner"
   },
   {
    "id": "webf-q-f-transition",
    "chapterId": "webf-major-project",
    "kind": "multiple_choice",
    "prompt": "In the task domain core, which transition is NOT allowed?",
    "options": [
     "todo to in_progress",
     "in_progress to done",
     "todo to done directly",
     "done to in_progress (reopen)"
    ],
    "correct": "c",
    "explanation": "The state machine forces work through in_progress. Encoding allowed transitions in one table makes invalid moves easy to reject and test.",
    "difficulty": "intermediate"
   }
  ]
 }
];
