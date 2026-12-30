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

- `experiences.ts`, `projects.ts`, `education.ts`, and `courses.ts` fill the matching sections. Leave out `end` for anything ongoing.
- `skills.ts` lists the skills in the picker. Tag a role or project with a skill (its `skills` field) and the picker finds it.
- `site.ts` holds the resume link, email, and social links.
