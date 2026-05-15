import { NextRequest, NextResponse } from "next/server";
import { chromium } from "playwright";
import Anthropic from "@anthropic-ai/sdk";
import type { BrandProfile, ScrapeResult } from "@/app/types";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const { url } = await req.json();
  if (!url || typeof url !== "string") {
    return NextResponse.json({ error: "Missing url" }, { status: 400 });
  }

  let normalized = url.trim();
  if (!normalized.startsWith("http://") && !normalized.startsWith("https://")) {
    normalized = "https://" + normalized;
  }

  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();

    await page.goto(normalized, { waitUntil: "domcontentloaded", timeout: 25000 });
    await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(600);

    // Take a full-viewport screenshot for visual brand analysis
    const screenshotBuffer = await page.screenshot({ type: "png", fullPage: false });
    const screenshotBase64 = screenshotBuffer.toString("base64");

    // Also scrape lightweight metadata from the DOM
    const meta = await page.evaluate(() => {
      function cleanFont(font: string) {
        return font.split(",")[0].replace(/['"]/g, "").trim();
      }

      // Google Fonts font names from link tags
      const googleFonts: string[] = [];
      document.querySelectorAll<HTMLLinkElement>("link[href*='fonts.googleapis.com']").forEach((el) => {
        try {
          const u = new URL(el.href);
          const fam = u.searchParams.get("family");
          if (fam) {
            fam.split("|").forEach((f) => {
              const name = f.split(":")[0].replace(/\+/g, " ").trim();
              if (name) googleFonts.push(name);
            });
          }
        } catch { /* ignore */ }
      });

      // Computed fonts as fallback
      const bodyFont = cleanFont(window.getComputedStyle(document.body).fontFamily);
      let headingFont: string | null = null;
      for (const h of Array.from(document.querySelectorAll("h1,h2,h3")).slice(0, 5)) {
        const f = cleanFont(window.getComputedStyle(h).fontFamily);
        if (f && f.toLowerCase() !== bodyFont.toLowerCase()) { headingFont = f; break; }
      }

      // Favicon
      const faviconEl = document.querySelector<HTMLLinkElement>(
        "link[rel='apple-touch-icon'], link[rel='icon'][sizes='192x192'], link[rel='icon'], link[rel='shortcut icon']"
      );

      // Text content for tone & classification
      const title = document.title;
      const metaDesc =
        document.querySelector<HTMLMetaElement>("meta[name='description']")?.content ||
        document.querySelector<HTMLMetaElement>("meta[property='og:description']")?.content || "";
      const h1Text = Array.from(document.querySelectorAll("h1"))
        .map((h) => h.textContent?.trim()).filter(Boolean).slice(0, 2).join(" ");
      const h2Text = Array.from(document.querySelectorAll("h2"))
        .map((h) => h.textContent?.trim()).filter(Boolean).slice(0, 2).join(" ");
      const ogTitle = document.querySelector<HTMLMetaElement>("meta[property='og:title']")?.content || "";

      return {
        googleFonts,
        bodyFont,
        headingFont,
        faviconUrl: faviconEl?.href || null,
        title,
        metaDesc,
        h1Text,
        h2Text,
        ogTitle,
      };
    });

    await browser.close();
    browser = undefined;

    // ── Claude visual brand extraction ────────────────────────────────────────
    const claudeRes = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 600,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: { type: "base64", media_type: "image/png", data: screenshotBase64 },
            },
            {
              type: "text",
              text: `Analyze this website screenshot and extract its visual brand identity.

Return ONLY valid JSON — no explanation, no markdown fences:
{
  "primaryColor": "#hex or null",
  "secondaryColor": "#hex or null",
  "accentColor": "#hex (the CTA/button/link highlight color) or null",
  "backgroundColor": "#hex (the main page background) or null",
  "textColor": "#hex (the main body text color) or null",
  "companyType": "B2B SaaS | dev tool | e-commerce | B2C | startup",
  "toneSummary": "one sentence describing the brand voice and main value prop"
}

Rules:
- All color values must be hex codes (e.g. #1a1a2e). Use null if truly undetectable.
- primaryColor: the dominant brand color (often used in the header, logo, or hero)
- accentColor: the color used on the main call-to-action button
- Do not return #000000 for backgroundColor unless the site actually has a black background
- Do not return #ffffff for primaryColor unless the brand is genuinely white-on-dark
- Be precise — read pixel colors carefully from the screenshot`,
            },
          ],
        },
      ],
    });

    const rawText = claudeRes.content[0].type === "text" ? claudeRes.content[0].text : "";
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Claude returned invalid JSON during brand extraction");
    }

    const visualBrand = JSON.parse(jsonMatch[0]) as {
      primaryColor: string | null;
      secondaryColor: string | null;
      accentColor: string | null;
      backgroundColor: string | null;
      textColor: string | null;
      companyType: string;
      toneSummary: string;
    };

    // ── Resolve fonts ─────────────────────────────────────────────────────────
    const headingFont =
      (meta.googleFonts.length >= 2 ? meta.googleFonts[0] : null) ||
      meta.headingFont ||
      (meta.googleFonts.length === 1 ? meta.googleFonts[0] : null) ||
      null;

    const bodyFont =
      (meta.googleFonts.length >= 2 ? meta.googleFonts[1] : null) ||
      (meta.googleFonts.length === 1 ? meta.googleFonts[0] : null) ||
      meta.bodyFont ||
      "Inter";

    // ── Tone summary fallback ─────────────────────────────────────────────────
    const toneSummary =
      visualBrand.toneSummary ||
      (meta.h1Text || meta.metaDesc || meta.ogTitle || meta.title).slice(0, 120) ||
      null;

    const brand: BrandProfile = {
      primaryColor: visualBrand.primaryColor,
      secondaryColor: visualBrand.secondaryColor,
      accentColor: visualBrand.accentColor,
      backgroundColor: visualBrand.backgroundColor,
      textColor: visualBrand.textColor,
      headingFont,
      bodyFont,
      faviconUrl: meta.faviconUrl,
      toneSummary,
      companyType: visualBrand.companyType || "B2B SaaS",
    };

    const warnings: string[] = [];
    if (!brand.primaryColor) warnings.push("primaryColor");
    if (!brand.secondaryColor) warnings.push("secondaryColor");
    if (!brand.backgroundColor) warnings.push("backgroundColor");
    if (!brand.textColor) warnings.push("textColor");
    if (!brand.headingFont) warnings.push("headingFont");
    if (!brand.toneSummary) warnings.push("toneSummary");

    return NextResponse.json({ brand, warnings } satisfies ScrapeResult);
  } catch (err: unknown) {
    if (browser) await browser.close().catch(() => {});
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Scrape failed: ${message}` }, { status: 500 });
  }
}
