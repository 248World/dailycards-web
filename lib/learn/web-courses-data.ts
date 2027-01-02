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
 }
];
