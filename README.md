# Bing Luo's academic homepage

Live site: https://luobing1008.github.io/

## Default editing location

The approved redesign was promoted from `cv-test/` to the repository root on 8 December 2026. **Future updates belong to the new root homepage by default.**

- `index.html`: homepage content.
- `publications.html`: full publication list.
- `styles.css`, `publications.css`, `script.js`: presentation and progressive enhancements.
- `assets/`: new homepage images and event media.
- `images/` and `links/`: existing public resources; preserve existing URLs.
- `AGENTS.md`: current maintenance instructions and content preferences.

## Previous homepage

https://luobing1008.github.io/old-page/ preserves the previous homepage's exact HTML, CSS, and local resources. It is linked from the new homepage footer. Treat `old-page/` as a frozen archive, not the default editing target.

The former `cv-test/` public entry points redirect to the new homepage and full publication list. Supporting preview files and the historical content/source notes in `cv-test/README.md` are retained for reference; do not maintain a second public version there.

## Local preview and deployment

Run `node cv-test/preview.mjs` from the repository, then open http://127.0.0.1:8000/ . The local server binds only to localhost and serves the repository root.

Check desktop and mobile layouts, publication links, media dialogs, and the old-page archive before deployment. GitHub Pages serves the static root site from `main`; `.nojekyll` disables unnecessary Jekyll processing.

Commit and push only when the owner authorizes publication. The 8 December 2026 promotion, archive creation, and publication were explicitly authorized; subsequent pushes require authorization for that work.
