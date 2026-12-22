# chronocopy.eu

Static [Astro](https://astro.build) site that promotes [chronocopy](https://github.com/chronocopy/app),
a Rust command-line backup tool for macOS.

## Scripts

| Command          | What it does                   |
| ---------------- | ------------------------------ |
| `npm run dev`    | Start the dev server           |
| `npm run lint`   | ESLint and Prettier check      |
| `npm run format` | Format all files with Prettier |
| `npm run check`  | Type check with `astro check`  |
| `npm run all`    | Format, lint, check and build  |
| `npm run build`  | Build the site into `dist/`    |

## Layout

- `src/config/site.ts`: name, domain, default title and description
- `src/layouts/`: page shells
- `src/components/`: Astro components (`seo/` holds meta tags and JSON-LD)
- `src/pages/`: routes, `robots.txt` and the 404 page
- `public/`: files copied as they are (icons, `og.png`)

## Deploy

`.github/workflows/deploy.yml` builds the site and uploads `dist/` to the web host with
[FTP-Deploy-Action](https://github.com/SamKirkland/FTP-Deploy-Action).
It runs **only when started by hand** (Actions, Deploy, Run workflow). To deploy on every push to `main`,
add the `push` trigger shown at the top of the file.

Set these under Settings, Secrets and variables, Actions:

| Name             | Kind     | Value                                                          |
| ---------------- | -------- | -------------------------------------------------------------- |
| `FTP_SERVER`     | secret   | FTP host name                                                  |
| `FTP_USERNAME`   | secret   | FTP user                                                       |
| `FTP_PASSWORD`   | secret   | FTP password                                                   |
| `FTP_SERVER_DIR` | variable | Web root as seen by the FTP user, ending in `/` (default `./`) |
| `FTP_PROTOCOL`   | variable | `ftps` (default), `ftps-legacy` or `ftp`                       |
| `FTP_PORT`       | variable | Only if not 21                                                 |

Keep `ftps` if the host supports it: plain `ftp` sends the password unencrypted.
The certificate is verified, so `FTP_SERVER` has to be a name that the certificate covers.

The action records what it has uploaded in `.ftp-deploy-sync-state.json` in the target directory.
Later runs upload only changed files, and delete only files that an earlier run uploaded.
