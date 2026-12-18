# Sam Ludovici: portfolio site

Plain HTML, CSS and JavaScript. No build step.

- `data/projects.json`: your projects, newest first. Each one becomes a project row.
- `data/site.json`: name, intro, photo, links, contact form, skills, education, awards and work.
- `images/photo.jpg`: your photo (square works best). Until it exists the page shows your initials.
- `index.html`, `style.css`, `script.js`: layout, look and behaviour. You shouldn't need to touch these.

## Add a project
1. Open `data/projects.json`.
2. Copy this block, paste it as the first item in the list, and put a comma after its closing `}`:
```json
{
  "title": "Project name",
  "date": "2027",
  "summary": "One or two sentences: what it does and what you built.",
  "skills": ["Python", "PyTorch"],
  "image": "images/projects/project-name.png",
  "imageAlt": "Short description of the picture",
  "links": [
    { "label": "Code on GitHub", "url": "https://github.com/Setudo/repo-name" },
    { "label": "Live demo", "url": "https://..." }
  ]
}
```
3. Put a picture for it in `images/projects/` (a screenshot works best, landscape about 1600 x 1000). Leave `image` out and the card shows the project's first letter instead.
4. Save, commit and push. The site updates in about a minute.

Projects alternate sides automatically: picture left, then right. New skills in `"skills"` automatically become filter buttons. If the page says projects could not load, the JSON has a typo (usually a missing comma or quote): paste it into jsonlint.com to find it.

## Add your photo
1. Make a folder called `images` next to `index.html`.
2. Put a square photo in it named `photo.jpg` (about 600 x 600 px).

## Connect the contact form (Formspree, free)
Your email never appears on the site. Messages go through Formspree, which forwards them to you.
1. Sign up at formspree.io with the email you want messages sent to.
2. Click "New form", name it "Portfolio", and copy the endpoint it gives you (looks like `https://formspree.io/f/abcdwxyz`).
3. In `data/site.json`, set `"contactForm": "https://formspree.io/f/abcdwxyz"`.
4. Commit and push. Send yourself a test message from the live site and confirm it in your inbox (Formspree asks you to confirm the first one).

Until step 3 is done, the form tells visitors to reach you on LinkedIn.

## Publish on GitHub Pages (one time)
1. On github.com, create a **public** repository named exactly `Setudo.github.io`.
2. Upload every file and the `data` folder from this folder (Add file > Upload files), then Commit.
3. Go to Settings > Pages. Under "Build and deployment", set Source to "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After about a minute, the site is live at https://setudo.github.io. Put that link on your CV.

## Preview on your laptop
Opening `index.html` directly won't load the data files (browsers block that). In VS Code, install the "Live Server" extension, right click `index.html` and choose "Open with Live Server".
