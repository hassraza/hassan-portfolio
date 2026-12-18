# Muhammad Hassan Raza — portfolio

A single-page React application built with Create React App and plain CSS.

## Local development

Use Node.js 22 and npm. From this directory run:

```sh
npm ci
npm start
```

Open http://localhost:3000. The development server reloads after edits.

## Updating content

- Edit profile, skills, professional experience and community roles in `src/data/profile.js`.
- Edit education details and the introduction in `src/App.js` and `src/components/Hero.jsx`.
- Edit the ordered catalog in `src/data/projects.js`. Set `repo` to the exact public repository name under hassraza. Check for an existing title or repo first. Omit missing fields. Categories automatically populate the filters. The catalog is a snapshot and does not query GitHub at runtime.
- Place approved public PDFs in `public/documents/resume.pdf` and `public/documents/cv.pdf`. The links appear independently when the server returns a PDF content type for a HEAD request. Check both files before publishing.
- Update the page and social metadata in `public/index.html` when graduation status changes. If the domain changes, also update robots.txt and sitemap.xml.

## Review before release

```sh
npx eslint src --ext .js,.jsx
npm test -- --watchAll=false --runInBand
npm run build
```

When adding projects, update the inventory and category expectations in `src/App.test.js`.
Check the mobile menu, keyboard focus, project filters, links and downloads on desktop and mobile.
Verify that the correct Git branch is checked out and review the diff before committing.
The production output is `build/`. The existing Vercel and Netlify configurations are preserved. Publish only after approval.
