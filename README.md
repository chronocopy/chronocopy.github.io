# chronocopy website

Static [Astro](https://astro.build) site that promotes [chronocopy](https://github.com/chronocopy/app),
a Rust command-line backup tool for macOS.

## Scripts

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Start the dev server                |
| `npm run lint`      | ESLint and Prettier check           |
| `npm run format`    | Format all files with Prettier      |
| `npm run check`     | Type check with `astro check`       |
| `npm run all`       | Format, lint, check and build       |
| `npm run build`     | Build the site into `docs/`         |
| `npm run sync:llms` | Copy the `llms` files from `../app` |

## Layout

- `src/config/site.ts`: name, domain, default title and description
- `src/config/links.ts`: the menu and the helper for internal links
- `src/config/commands.ts`: the text of the Docs page, to be kept in step with the app's `docs/commands.md`
- `src/assets/`: device pictures, and logo and demo SVGs copied from the app's `assets/`
- `src/layouts/`: page shells
- `src/components/`: Astro components (`seo/` holds meta tags and JSON-LD)
- `src/pages/`: routes, `robots.txt` and the 404 page
- `public/`: files copied as they are (icons, `og.png`, and `llms*.txt` with `docs/*.md` from the app)

## Deploy

GitHub Pages serves the committed `docs/` folder at <https://chronocopy.github.io/>. After a change, run `npm run all`
on your machine, then commit `docs/` together with the source and push.

Set this once under Settings, Pages: source **Deploy from a branch**, branch `main`, folder `/docs`.

Never edit `docs/` by hand, because every build empties it. Files that must survive go in `public/`, such as:

- `.nojekyll`: stops Pages from running Jekyll, which would drop Astro's `_astro/` folder
