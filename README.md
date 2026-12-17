# Praveen P K portfolio: how to edit and publish

## What is in this folder

| File | What it controls |
|------|------------------|
| `index.html` | The page structure and fixed text: hero, About paragraphs, education and experience timeline, contact details |
| `data/content.js` | Easy-to-edit content: name, resume path, photo, the 4 projects, skills and levels, certificates |
| `css/style.css` | Colours, fonts and layout. Colours are at the top under `:root` |
| `js/main.js` | The code that builds the page from `content.js`. You normally do not need to touch it |
| `assets/` | The resume PDF. Put your photo and certificate images here |

## How to edit

1. Install a free editor such as **VS Code** (or use Notepad). Right-click `index.html`, then Open with VS Code.
2. Make your change, save, and double-click `index.html` to preview it in the browser. Press Ctrl+R to refresh after each change.

### Common changes

- **Add a project:** open `data/content.js`, copy one full `{ ... }` block inside `PROJECTS`, paste it after a comma, and change the text and link. The `thumb` value can be `line`, `map`, `browser` or `gauge`.
- **Add real results to a project:** add a line to its `steps` list, for example `"Organic clicks grew from X to Y in 3 months (Search Console)"`. Use real numbers only.
- **Change a skill level:** in `SKILLS`, change `"S"` (Strong), `"C"` (Confident) or `"L"` (Learning).
- **Add a profile photo:** save the photo in `assets/` (for example `praveen.jpg`), then set `photo: "assets/praveen.jpg"` in `data/content.js`.
- **Add a certificate image:** save it in `assets/` and put its path as the third item of that certificate, for example `["Google Digital Skillshop", "Fundamentals of Digital Marketing", "assets/google-cert.jpg"]`.
- **Change About text, timeline, phone, email or LinkedIn:** open `index.html` and use Ctrl+F to find the text, then edit it.
- **Change colours:** open `css/style.css` and edit `--brand` (main teal) and `--accent` (coral) near the top.
- **Update the resume:** replace `assets/Praveen_PK_CV.pdf` with the new PDF, keeping the same file name.

### Rules that prevent breakage

- Keep every quote `"`, comma `,` and bracket `[ ]` `{ }` in `content.js`. A missing comma will make the page blank.
- If the page goes blank, press F12, open Console, and the error shows the line to fix.
- Do not use double quotes inside text. Use single quotes or rephrase.
- Replace the `og:` and description tags in `index.html` only if you change your name or job title.

## Publish for free

1. Keep the folder structure exactly as it is.
2. Go to **Netlify Drop** (app.netlify.com/drop) and drag the whole folder in, or use **GitHub Pages**.
3. Copy the link you get and use it in your resume, LinkedIn and emails.
4. To update later, upload the folder again.

The page loads fonts from Google Fonts, so it needs internet to look exactly right.
