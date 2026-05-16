# LandingGen

**AI-powered landing page generator that matches your brand and ships 5 conversion-ready variants in minutes.**

Live demo: [landing-page-generator-blush.vercel.app](https://landing-page-generator-blush.vercel.app)

---

## The Problem

Every time a team ships a new feature, they need a landing page. The usual path is slow: a designer mocks something up, a developer builds it, and a copywriter writes the words — all while trying to match an existing brand that isn't documented anywhere. The result is either a page that ships weeks late, or one that looks nothing like the rest of the site.

Freelancers and solo founders have it worse. They may not have a designer at all, and generic templates don't reflect their brand or speak to their specific audience.

## How It Works

LandingGen collapses that entire process into three steps:

### 1. Scan your site
Paste your domain. LandingGen uses a headless Playwright browser to visit your site, take a full-viewport screenshot, and scrape DOM metadata (fonts from Google Fonts link tags, favicon, page copy, meta descriptions). Claude then analyzes the screenshot pixel-by-pixel to extract your real brand colors — primary, secondary, accent, background, and text colors.

### 2. Review your brand profile
The extracted brand profile is shown to you before anything is generated. You can edit any field — colors, fonts, tone summary, company type — so the output is based on accurate data, not guesses.

### 3. Get 5 distinct landing page variants
Claude plans 5 structurally different page archetypes tailored to your company type (B2B SaaS, dev tool, e-commerce, etc.). Each archetype uses a different section order and a different persuasion strategy — one might lead with social proof, another with a technical code demo, another with a before/after comparison. All 5 are generated in parallel and rendered live as they complete.

Every variant is a fully self-contained HTML file you can download and ship immediately.

---

## What Gets Generated

Each landing page is assembled from typed sections:

| Section | What it contains |
|---|---|
| `hero` | Headline, subheadline, primary and secondary CTAs |
| `benefit-block` | 3–5 benefits with titles and descriptions |
| `feature-list` | Named features with detail lines |
| `comparison-table` | Before/after rows showing the transformation |
| `code-snippet` | Syntax-highlighted code example with description |
| `cta-strip` | Standalone call-to-action banner |
| `testimonial` | Pull quotes with author name and role |
| `problem-solution` | Two-column problem framing followed by the solution |

The section order and which sections appear varies per variant. The copy is specific to your feature — no filler text.

---

## Tech Stack

- **Next.js 16** — App Router, API routes
- **Playwright** — headless browser for screenshot capture and DOM scraping
- **Claude (claude-sonnet-4-6)** — brand extraction from screenshots, archetype planning, and copy generation
- **Tailwind CSS 4** — utility styling
- **TypeScript** — end to end

---

## Running Locally

**Prerequisites:** Node 20+, an [Anthropic API key](https://console.anthropic.com)

```bash
git clone https://github.com/ishanbaruah/landing-page-generator
cd landing-page-generator
npm install
npx playwright install chromium
```

Create `.env.local`:

```
ANTHROPIC_API_KEY=sk-ant-...
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploying

The app is already deployed to Vercel. To deploy your own instance:

```bash
vercel
```

Add `ANTHROPIC_API_KEY` as an environment variable in your Vercel project settings. Playwright's Chromium binary is installed automatically during the Vercel build.

---

## Project Structure

```
app/
  api/
    scrape/     # Playwright scrape + Claude visual brand extraction
    plan/       # Claude plans 5 page archetypes
    generate/   # Claude generates copy for one archetype
  components/
    BrandProfileEditor.tsx   # Editable brand review step
    VariantCard.tsx          # Per-variant preview card
    sections/
      SectionRenderer.tsx    # Renders each section type to React + HTML
  lib/
    exportHtml.ts            # Serializes a variant to a self-contained HTML file
  types.ts                   # Shared TypeScript types
  page.tsx                   # Main UI and step state machine
```
