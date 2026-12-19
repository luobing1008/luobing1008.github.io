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
- Both publication lists use the published title and DOI for the SenSys 2024 room-occupancy demo, as recorded by [Scholars@Duke](https://scholars.duke.edu/publication/1652347).
- The owner confirmed Bing Luo as corresponding author for the SenSys, MobiHoc, and INFOCOM 2024 demos. Both lists mark these entries accordingly.
- News displays the current month and the previous five calendar months, starting no earlier than the July 2026 Clare Hall sabbatical announcement marked with `data-recent-news-start`. Add each update once to its year’s list within Earlier News, with a `YYYY-MM` date and the newest entries first. The homepage script separates recent items when the page loads.
- Nine featured projects appear in On-Device & Federated LLM Systems, AI Agents: Evaluation & Deployment, and Federated AI Platforms & Applications. The first group starts with MobileFineTuner, followed by Just Talk Once and EdgeFlowerTune.
- Both publication lists use ‡ for equal contribution. [MobileFineTuner v3](https://arxiv.org/html/2512.08211v3) credits Jiaxiang Geng, Lunyu Zhao, and Yiyi Lu. [Agent Memory at Scale v2](https://arxiv.org/html/2605.07313v2) names Jiaqi Shao and Yiyi Lu as co-first authors.
- The FedKit card uses the annotated experiment photo from [Figure 3](https://arxiv.org/html/2402.10464#S3.F3), rendered at 2840 × 1148 from page 2 of the paper. The thumbnail preserves the figure’s native aspect ratio and opens the full-resolution figure.
- The initial nineteen research/event card images use 55 WebP variants under `assets/thumbnails/`, normally 400, 800, and 1200px wide, capped at source width. The 800px-or-smaller set totals 1,222,354 bytes versus 11,622,228 bytes for the originals, a reduction of 89.48%. The four added paper figures use the same thumbnail sizes and link to their original PNG crops.
- The reproducible thumbnail script and original SHA-256 manifest are kept outside the public repository in the parent workspace (`create-card-thumbnails.py`, `card-thumbnails-manifest.json`).

Federated Learning Mechanism Design and Federated Learning Optimization are independent, default-collapsed disclosures with five cards each. Both use three columns on desktop, two on tablets, and one on mobile. Project and group anchors open the relevant disclosure. The 16:10 white frames contain each preview, and the client availability and adaptive sampling thumbnails trim only blank margins.

The first two optimization cards highlight Bing Luo’s first authorship and combined Google Scholar citation counts for each conference and journal pair. On 12 December 2026, Cost-Effective Federated Learning totaled 460 ([INFOCOM 2021: 311](https://scholar.google.com/scholar?oi=bibs&hl=en&cites=14323626604230759948) and [JSAC 2021: 149](https://scholar.google.com/scholar?oi=bibs&hl=en&cites=17198057883378136606)), and Adaptive Client Sampling totaled 395 ([INFOCOM 2022: 347](https://scholar.google.com/scholar?oi=bibs&hl=en&cites=10257931897281271300) and [TMC 2024: 48](https://scholar.google.com/scholar?oi=bibs&hl=en&cites=13599414381619032778)). These totals add the two separate Scholar counts in each pair.

- **Incentives for Network Effects** previews the negative-feedback panel of Figure 1 from the [journal preprint](https://arxiv.org/html/2601.04648v1#S1.F1) and opens the complete figure in `assets/fl-network-effects.png`. The card links to the [MobiHoc 2024 manuscript](https://arxiv.org/abs/2408.13223) and the [TMC 2026 extension](https://doi.org/10.1109/TMC.2026.3717853).
- **Federated Learning in 6G Networks** shows Figure 1 from the [author preprint](https://arxiv.org/abs/2303.08322) in `assets/fl-6g-networks.png`. The card links to the [IEEE Network 2023 article](https://doi.org/10.1109/MNET.006.2200437). The [author manuscript’s first page](https://arxiv.org/pdf/2303.08322#page=1) identifies Jianwei Huang as the corresponding author.
- The [ICDCS 2023 manuscript](https://arxiv.org/pdf/2304.07981#page=1) and the [IEEE INFOCOM 2021 manuscript](https://arxiv.org/pdf/2012.08336#page=1) identify Jianwei Huang as corresponding author in their first-page notes.
- **Incentives for Time-Varying Client Availability** pairs Shuo Wang's [ICDCS 2024 paper](https://scholars.duke.edu/publication/1646788) with the [TMC journal version](https://doi.org/10.1109/TMC.2025.3592202), which IEEE published online in July 2025 and assigned to its January 2026 issue. The card uses Figure 1 from the first page of the journal submission manuscript, titled *A Pricing Scheme for Mitigating System-Induced Bias in Federated Learning*. Shuo Wang's co-supervision credit appears as an underlined author name in the full publication list, as confirmed by the owner.
- **Stable Overlapping Coalitions** previews the proposed mechanism in panel (b) of Figure 1 from [Yan Gong's IEEE TMC 2026 paper](https://doi.org/10.1109/TMC.2026.3668791), p. 11791. The complete figure opens on click and includes panel (a), which shows client data distributions.
- **PriFairFed** uses Figure 1 from the [IEEE TMC 2025 paper](https://hu-chuang.github.io/research/TMC24a.pdf#page=6), p. 3998, showing the algorithm workflow. Nanxi Wu is the second author.
- **FednP** shows Figure 2 from the [IEEE TMC 2025 paper](https://doi.org/10.1109/TMC.2025.3586441), p. 12409, illustrating partition creation, prediction aggregation, and retraining affected subsets. The [Duke publication record](https://scholars.duke.edu/publication/1681736) verifies the title, author order, and DOI. Both publication lists mark Juncheng Jia and Bing Luo as corresponding authors, as confirmed by the owner.
- The FedCampus project row credits former DKU undergraduates Sichang He and Beilong Tang. The 2024 [FedCampus MobiHoc paper](https://arxiv.org/abs/2409.00327) credits Tang, and the [FedKit INFOCOM paper](https://arxiv.org/abs/2402.10464) credits both He and Tang. Both already appear in the supervised undergraduate alumni list. Boyan Zhang is in the owner-confirmed current FedCampus roster.

## Featured research updates — 13 December 2026

- EdgeFlowerTune links to the [project website](https://edgeflowertune.ai/) and [leaderboard](https://edgeflowertune.ai/#leaderboard).
