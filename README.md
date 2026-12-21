# Finance and Accounting Essential

    index.html      page shell
    css/style.css   colours and layout
    js/content.js   main content and sources
    js/topics.js    page structure, more content, Latest updates
    js/app.js       navigation, search, calculator
    .nojekyll       tells GitHub Pages to serve files as they are

## Upload to GitHub
1. Unzip. Create a free account at github.com.
2. New repository, e.g. finance-hub, set to Public.
3. "uploading an existing file", then drag in index.html, README.md and the css and js folders. Commit.
4. Add file > Create new file, name it .nojekyll, commit (hidden files are often skipped by drag and drop).

## Publish
1. Repository Settings > Pages.
2. Source: Deploy from a branch. Branch: main, folder: / (root). Save.
3. After a few minutes the address appears: https://USERNAME.github.io/finance-hub/

## Update content
Open js/content.js on GitHub, click the pencil, edit, commit. The site updates in a few minutes.
- New section: add to an items list in content.js, then list its title under a topic in topics.js:  I("Title","g","<p>Text</p>",["gdt"],{date:"5 Jan 2027"}),
- New Prakas: same, under Prakas register. Put the number, topic and publication date in the text.
- New link: add to SOURCES. New page: add a topic to TREE in topics.js.
- Set CHECKED (or an item's date) only after you have re-checked it.
- If tax bands change, edit both the table in content.js and calc() in app.js.
