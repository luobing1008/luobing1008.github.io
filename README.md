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

https://luobing1008.github.io/old-page/ preserves the previous homepage's exact HTML, CSS, and local resources. Treat `old-page/` as a frozen archive, not the default editing target.

The former `cv-test/` public entry points redirect to the new homepage and full publication list. Supporting preview files and the historical content/source notes in `cv-test/README.md` are retained for reference; do not maintain a second public version there.

## Local preview and deployment

Run `node cv-test/preview.mjs` from the repository, then open http://127.0.0.1:8000/ . The local server binds only to localhost and serves the repository root.

Check desktop and mobile layouts, publication links, media dialogs, and the old-page archive before deployment. GitHub Pages serves the static root site from `main`; `.nojekyll` disables unnecessary Jekyll processing.

Commit and push only when the owner authorizes publication. The 8 December 2026 promotion, archive creation, and publication were explicitly authorized; subsequent pushes require authorization for that work.

## Content and image updates — 12 December 2026

- The homepage biography is a concise adaptation of the owner's approved introduction in the parent workspace's `memory/bing-luo-approved-bio.txt` (11 December 2026). The approved memory file remains unchanged.
- SeekBench uses the final [ICLR 2026 title](https://iclr.cc/virtual/2026/poster/10007188): “Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents.” The [arXiv record](https://arxiv.org/abs/2509.22391) retains the earlier “A Benchmark for…” wording. Both homepage and full publication list now use the conference title; existing paper links remain intact.
- News shows the latest ten entries, ending with the Cambridge sabbatical announcement. All 49 remaining entries are retained in the earlier-news disclosure.
- Nine featured projects have three labeled groups: On-Device & Federated LLM Systems; AI Agents & Evaluation; Federated Learning Platforms & Applications. Their order and existing paper/code/demo links are preserved.
- Nineteen research/event card images use 55 WebP variants under `assets/thumbnails/`, normally 400, 800, and 1200px wide, capped at source width. Existing original files and full-size image links are unchanged. WebP quality is 90 (85 for the already-compressed DeepRacer photo). The 800px-or-smaller set totals 1,222,354 bytes versus 11,622,228 bytes for the originals, a reduction of 89.48%; actual transfer depends on viewport, pixel density, and lazy loading.
- The reproducible thumbnail script and original SHA-256 manifest are kept outside the public repository in the parent workspace (`create-card-thumbnails.py`, `card-thumbnails-manifest.json`).

The two expanded federated learning groups now have three cards each and use the same responsive grid as the nine visible projects. The two new cards use separate full-size figures and responsive WebP thumbnails.

- **Incentives for Network Effects** shows Figure 1 from the [journal preprint](https://arxiv.org/html/2601.04648v1#S1.F1) in `assets/fl-network-effects.png`. The card links to the [MobiHoc 2024 manuscript](https://arxiv.org/abs/2408.13223) and the [TMC 2026 extension](https://doi.org/10.1109/TMC.2026.3717853).
- **Federated Learning in 6G Networks** shows Figure 1 from the [author preprint](https://arxiv.org/abs/2303.08322) in `assets/fl-6g-networks.png`. The card links to the [IEEE Network 2023 article](https://doi.org/10.1109/MNET.006.2200437).
- **FednP** appears in both publication lists. The [Duke publication record](https://scholars.duke.edu/publication/1681736) verifies the title, author order, and IEEE TMC 2025 DOI. Juncheng Jia and Bing Luo are marked as corresponding authors per the owner's confirmation.
- The FedCampus project row credits former DKU undergraduates Sichang He and Beilong Tang. The 2024 [FedCampus MobiHoc paper](https://arxiv.org/abs/2409.00327) credits Tang, and the [FedKit INFOCOM paper](https://arxiv.org/abs/2402.10464) credits both He and Tang. Both already appear in the supervised undergraduate alumni list. Boyan Zhang is in the owner-confirmed current FedCampus roster.
