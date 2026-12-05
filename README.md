# CinePrompt Lab

![CinePrompt Lab Workbench](./preview/lab-1440.png)

A free, open-source director’s workbench for AI video creators, AIGC animation teams, and independent filmmakers. No login or build step. Prompts and budget inputs stay in the browser.

Live demo: [https://xuyewild.github.io/cineprompt-lab/](https://xuyewild.github.io/cineprompt-lab/)

## Use the lab

1. Pick a director preset or enter a subject and action. Set the aspect ratio, shot size, move, lens, and lighting.
2. Play or scrub the six-second 24 fps Canvas preview. The guides represent the selected aspect ratio. The shot duration suggested in the prompt can differ from the preview duration.
3. Select Kling, Runway Gen-4, Google Veo, Jimeng, Hailuo, or Sora. Copy the full shot brief, including the negative list and settings guidance. Paste the fields your version supports. CinePrompt Lab produces text directly in the browser and makes no generation calls.
4. Estimate spend using your per-attempt price and USD-to-CNY rate. Use **ZH** or **EN** to switch languages. Text you enter manually stays as written.

The camera simulator uses wireframes and approximate shot geometry. Each model-specific brief is a writing aid. Check available controls and durations in the generator you use.

## Budget model

- Usable shots = finished runtime ÷ average shot length, rounded up.
- Generate-first attempts = usable shots × generations per usable shot. Wasted attempts = generate-first attempts − usable shots.
- The two rehearsal scenarios avoid 55% and 60% of wasted attempts, respectively, rounded down to whole attempts. Each scenario keeps the same number of usable shots.
- Savings = avoided attempts × USD cost per attempt. The CNY result applies the entered exchange rate. The rehearsal bar shows the estimate at 55% fewer wasted attempts.

The starting values of $0.50 per attempt and ¥7.20 per USD are illustrative inputs, not vendor quotes or a live exchange rate. Enter a rate for each platform to compare your own plans. A platform’s entered rate is remembered until the page reloads. The 55–60% range is a planning assumption.

## Serve and verify

Open [index.html](./index.html) locally to use the bundled partner cards, or run `python3 -m http.server 8000` from this directory and browse to [http://127.0.0.1:8000/](http://127.0.0.1:8000/). HTTP reads [affiliates.json](./affiliates.json) directly. On a local file, the browser uses the bundled official links.

Run `node verify.mjs` to start the verifier’s temporary loopback HTTP server, exercise the site with Playwright and Chromium Headless Shell, and write desktop and mobile captures to [preview/](./preview/). The verifier first tries an available Playwright installation, followed by the local npm cache. If Playwright is missing on a new machine, install it locally and run `npx playwright install chromium --only-shell`. You can override dependency discovery with `PLAYWRIGHT_MODULE` and `CHROMIUM_HEADLESS_SHELL`.

## Deploy to GitHub Pages

Publish the repository as `xuyewild/cineprompt-lab` and select the publishing branch and root directory in **Settings → Pages**. The site’s runtime files are `index.html`, `styles.css`, `app.js`, and `affiliates.json`. All runtime resources are relative to the page and work under the repository path without bundling.

The partner cards ship with direct official links and no active referral tracking. To activate a real program, add its approved HTTPS link, update the bilingual disclosure copy if needed, then set that entry’s `affiliate_enabled` to `true`. An empty or invalid affiliate URL uses the official link.

MIT © Wild Digital Studio. See [LICENSE](./LICENSE).
