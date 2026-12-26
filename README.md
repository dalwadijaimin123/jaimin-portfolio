# Dalwadi Jaimin — Portfolio V3 · Live GitHub Edition

A premium, accessible, mobile-responsive portfolio built with **HTML, CSS and vanilla JavaScript**. No npm, API keys, databases or frameworks needed.

## What's new in V3

- **LIVE GITHUB REPOSITORIES:** pulls real public, non-fork, non-archived projects from `@dalwadijaimin123` using GitHub REST API when the website loads.
- Repo cards show descriptions, language, star/fork counts, source links and valid live-demo URLs when set in GitHub's repository Homepage setting.
- Search by name, description, language, topics. Filter by language. Sort by latest update, stars, or name. Load more and refresh.
- Real profile avatar and public follower count when GitHub API responds.
- Clear errors and links to browse GitHub when API unavailable or rate-limited.
- The theme toggle, keyboard command palette, motion, responsive design and accessible controls are all kept.
- Primary contact email matches the GitHub public email provided in conversation (`jaimindalwadi5195@gmail.com`). Change it if you'd rather use another address.

**Privacy:** Only public GitHub data are fetched directly from each visitor's browser. Private repositories cannot be fetched. No token is embedded. GitHub's unauthenticated API rate limit applies per visitor; rate limiting and network failures show a readable fallback link. The site does not silently invent project data.

## Preview locally

```bash
python -m http.server 8000
```
Open `http://localhost:8000`. Your browser needs an internet connection to load live projects. Fetching via `file://` may not work reliably; use the local server.

## Publish to GitHub

Extract this ZIP, then **upload the contents** of the folder (not the ZIP) to the repository root (or use git below). Do not upload secret `.env` files, API tokens, or private data.

```bash
git init
git add .
git commit -m "Upgrade portfolio to V3 with live GitHub repositories"
git branch -M main
git remote add origin https://github.com/dalwadijaimin123/jaimin-portfolio.git
git push -u origin main
```

If the repo already exists, clone it and copy/replace the V3 files into it, then `git add . && git commit -m "Upgrade portfolio V3" && git push`. Do **not** re-run `git init`/`remote add` in an existing clone.

## Deploy to Vercel

1. Open `https://vercel.com/new` and log in with GitHub.
2. Import `dalwadijaimin123/jaimin-portfolio` (or the repository you used).
3. Framework preset **Other**; root directory **/**; build command empty; output directory **.** if asked.
4. Deploy. Vercel provides the live `*.vercel.app` URL only **after** successful deployment.
5. On later GitHub pushes, a connected Vercel project typically deploys updates automatically.

## Customize

- GitHub username is set in `script.js`: `const USER = 'dalwadijaimin123';`
- Edit personal introduction in `index.html`.
- Edit dark/light colors and GitHub cards in `styles.css`.
- Add a live URL under **GitHub repository → About → Website** so a "Live demo" button appears automatically.
- `vercel.json` provides headers for security and caching.
- Contact form opens visitor's **email application**; no backend or email service exists. This is intentionally not described as a message sent automatically.

## Notes

- V3 uses standard `fetch` and DOM APIs. No external JS packages are required.
- This ChatGPT session is not connected to the GitHub or Vercel plugins; uploading/publishing to your accounts requires you to connect them or follow the steps above.
