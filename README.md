# zhenbinlin-dev

Personal portfolio site for [zhenbinlin.com](https://www.zhenbinlin.com).

## Quick start

```bash
yarn install
yarn dev        # local dev at http://localhost:5173
yarn build      # production build (prerenders the page into dist/index.html)
yarn deploy     # deploy to GitHub Pages
```

## Tech stack

React 18, Vite, TypeScript, Tailwind CSS, gh-pages

## Updating content

Everything on the page comes from `src/data`:

- `experiences.ts` and `education.ts` feed both their sections and the timeline at the top. Add an entry with a `start` and `end` month (leave out `end` if it's ongoing) and its bar appears in the right place.
- `projects.ts`, `skills.ts`, `courses.ts` fill the matching sections.
- `site.ts` holds the resume link, email, and social links.
