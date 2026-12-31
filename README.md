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

- `experiences.ts`, `projects.ts`, `education.ts`, and `courses.ts` fill the matching sections. Leave out `end` for a role that's ongoing.
- `skills.ts` lists the skills. Tag a role or project with one (its `skills` field) and the Skills section says where you used it.
- `site.ts` holds the resume link, email, and social links.
