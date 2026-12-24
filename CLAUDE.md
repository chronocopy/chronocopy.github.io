# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Static Astro website, served at <https://chronocopy.github.io/>, that promotes chronocopy, a Rust command-line backup
tool for macOS.

## Commands

There are no tests. Run `npm run all` before a commit.

## Deploy

GitHub Pages serves the **committed** `docs/` folder from `main`, and there is no CI build. A change to the site
therefore goes out only when the rebuilt `docs/` is committed together with its source. Every build empties `docs/`,
so never edit it by hand. Files that have to survive belong in `public/`, including `.nojekyll`, without which Pages
would drop Astro's `_astro/` folder.

## The app is the source of truth

The site describes a program that lives in the [chronocopy/app](https://github.com/chronocopy/app) repository, usually
checked out next to this one as `../app`. Verify anything said about behaviour, flags or config keys there rather than
inferring it from the pages here.

- `src/config/commands.ts` is the whole content of the Docs page, written after the app's `docs/commands.md`
- `src/pages/config.astro` covers the same ground as the app's `docs/config.md`
- `src/assets/brand/` and `src/assets/demos/` are copies from the app's `assets/`. The demo SVGs are generated there by
  `scripts/make-demos.mjs`, so change them in the app and copy them over
- `public/llms.txt`, `public/llms-full.txt` and `public/docs/*.md` are copies of the files that the app generates from
  its code, served so that an AI can read them from the site. Refresh them with `npm run sync:llms`, never by hand
- `src/config/version.json` is the released version shown in the header and by the brew command. The same
  `npm run sync:llms` writes it from the app's `Cargo.toml`, so run it after each release

The anchors on the Docs page are the command `id`s in `commands.ts`, and other pages link to them with `doc('compress')`
from `links.ts` or with `<CmdLink id="compress" />`, so that a renamed `id` fails the build. Links to section `id`s on
the other pages are not checked.

## How the pages are put together

- Internal links go through `to('install/#brew')` from `links.ts`, which respects the base path. Paths end with a
  slash because `trailingSlash` is `always`.
- Code blocks are `<Snippet code={...} />`, since a hand-written `<pre>` shows the indentation of the source.
- `astroCompressHTML` in `.prettierrc` has to match `compressHTML` in `astro.config.ts`, or formatting adds visible
  spaces around links.
- The site has very little client JavaScript and has to stay usable without it. Behaviour that hides something, like
  the mobile menu or the fade-in of `.reveal` blocks, is scoped under the `.js` class on `<html>`. In a screenshot, a
  section that has not been scrolled into view yet will look empty.

## Writing

This applies to every page and text written for the site.

- The pages are in English, even when the request for them is written in Hungarian.
- Write as a person would, in a narrative, story-like voice with a personal thread ("in my experience", "it seemed to
  me") rather than a string of flat statements.
- Avoid very short sentences, vary the rhythm and leave out filler and stock AI phrasing.
