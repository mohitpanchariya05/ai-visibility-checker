# AI Visibility Checker 🔍💜

**Is AI recommending your brand — or your competitor?**

A free, single-file web tool that scores how visible a brand is in AI assistants
(ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews), compares competitor
share of voice, and exports a prioritised GEO action plan.

Built by [Vector Insight Global](https://vectorinsightglobal.com) · Founder: **Mohit Panchariya**

> Original concept implementation for education and lead generation. It does not
> query any AI provider, needs no API keys, and sends no data anywhere — everything
> runs in the visitor's browser.

## ✨ Features

- **GEO score 0–100** with animated ring, grade (A–F) and plain-English verdict
- **25-signal checklist** across 5 weighted categories:
  Entity & Brand (25%) · Content & Answers (25%) · Technical (20%) ·
  Authority & Citations (20%) · Reviews & Social (10%)
- **Prompt test matrix** — record mentions/citations per AI engine
- **Competitor share of voice** with animated bars (up to 4 competitors)
- **Priority action plan** — biggest gaps first, with potential point gain
- **Report export** — HTML, JSON, CSV, copy-summary, print/PDF
- **Bonus generators** — `llms.txt`, Organization JSON-LD schema, 25 audit prompts
- Sample data, localStorage autosave, fully responsive, print stylesheet
- SEO-ready: meta/OG tags, WebApplication schema, FAQ section
- Zero dependencies, zero CDN, one `index.html` (~49 KB)

## 🧮 Scoring model

```
Overall = 70% × checklist score + 30% × prompt score
Prompt score = 50% mention rate + 30% citation rate + 20% share of voice
```

No prompt tests yet? The score falls back to the checklist only and says so —
honest by design. Scores are an educational estimate from user inputs, not a
guarantee of AI mentions, citations, traffic or sales.

## 🚀 Run it

```bash
# just open it
open index.html

# or serve locally
python3 -m http.server 8000
# → http://localhost:8000
```

## 🌐 Deploy to a subdomain (e.g. tools.vectorinsightglobal.com)

Any static host works — the app is one file:

1. **Hostinger hPanel** → Websites → Subdomains → create `tools`
   (document root e.g. `public_html/tools` or `domains/vectorinsightglobal.com/public_html/tools`)
2. Upload `index.html` into that folder (File Manager or FTP)
3. Enable free SSL for the subdomain in hPanel
4. Visit `https://tools.vectorinsightglobal.com` and verify on mobile + desktop
5. Link it from the main site (`/links/`, Services, blog CTAs) and add it to `llms.txt`

Alternatives: GitHub Pages, Netlify, Cloudflare Pages — drag-and-drop the folder.

## 🧪 Tests

Pure scoring logic is embedded in `index.html` between `LOGIC START/END` markers
and unit-tested by extraction — no build step, no framework:

```bash
node tests/test_logic.js
# 31 passed, 0 failed
```

## 📁 Structure

```
ai-visibility-checker/
├── index.html          # the entire app (UI + logic + styles)
├── tests/
│   └── test_logic.js   # logic unit tests (Node, zero deps)
├── README.md
└── LICENSE             # MIT
```

## 🗺️ Roadmap

- [ ] Optional live prompt testing via provider APIs (user-supplied keys)
- [ ] Month-over-month comparison from saved JSON reports
- [ ] Hindi/Hinglish UI toggle
- [ ] Embeddable widget version for client sites
- [ ] PDF export with branded cover

## 🤝 Want this done for you?

Vector Insight Global runs full GEO audits — 25-question prompt testing across
AI engines, competitor analysis and a 30-day visibility plan:
<https://vectorinsightglobal.com/ai-search-visibility-audit/>

## 📄 License

MIT — free to use, fork and adapt with attribution.
