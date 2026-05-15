import type { VariantJSON, BrandProfile, Section } from "@/app/types";

function brandVars(brand: BrandProfile) {
  return {
    primary: brand.primaryColor || "#6366F1",
    secondary: brand.secondaryColor || "#0F172A",
    accent: brand.accentColor || brand.primaryColor || "#6366F1",
    bg: brand.backgroundColor || "#ffffff",
    text: brand.textColor || "#374151",
    headingFont: `${brand.headingFont || brand.bodyFont || "Inter"}, system-ui, sans-serif`,
    bodyFont: `${brand.bodyFont || "Inter"}, system-ui, sans-serif`,
  };
}

function e(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderSection(section: Section, b: ReturnType<typeof brandVars>): string {
  switch (section.type) {
    case "hero":
      return `
<section style="background:${b.bg};background-image:radial-gradient(ellipse 90% 60% at 50% -10%,${b.accent}22 0%,transparent 70%);font-family:${b.bodyFont};padding:100px 48px 88px;text-align:center;position:relative;overflow:hidden;">
  <div style="display:inline-flex;align-items:center;gap:8px;background:${b.accent}14;border:1px solid ${b.accent}38;border-radius:100px;padding:6px 18px;font-size:0.72rem;font-weight:700;color:${b.accent};letter-spacing:0.08em;text-transform:uppercase;margin-bottom:32px;">✦ New</div>
  <h1 style="font-family:${b.headingFont};font-size:clamp(2.6rem,6vw,4.75rem);font-weight:900;color:${b.secondary};line-height:1.04;letter-spacing:-0.03em;max-width:900px;margin:0 auto 24px;">${e(section.headline)}</h1>
  <p style="font-size:clamp(1.05rem,2vw,1.25rem);color:${b.text};opacity:0.6;max-width:560px;margin:0 auto 52px;line-height:1.7;font-weight:400;">${e(section.subheadline)}</p>
  <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;">
    <button style="background:${b.accent};color:#fff;border:none;border-radius:10px;padding:17px 38px;font-size:1rem;font-weight:700;cursor:pointer;font-family:${b.bodyFont};box-shadow:0 8px 28px ${b.accent}48;letter-spacing:0.01em;">${e(section.ctaText)}</button>
    ${section.ctaSecondaryText ? `<button style="background:transparent;color:${b.secondary};border:1.5px solid ${b.secondary}28;border-radius:10px;padding:17px 38px;font-size:1rem;font-weight:600;cursor:pointer;font-family:${b.bodyFont};">${e(section.ctaSecondaryText)} →</button>` : ""}
  </div>
</section>`;

    case "benefit-block":
      return `
<section style="background:${b.secondary};font-family:${b.bodyFont};padding:88px 48px;">
  <div style="text-align:center;margin-bottom:60px;">
    <h2 style="font-family:${b.headingFont};font-size:clamp(1.8rem,3.5vw,2.75rem);font-weight:800;color:#fff;letter-spacing:-0.025em;margin-bottom:20px;line-height:1.1;">${e(section.heading)}</h2>
    <div style="width:40px;height:3px;background:${b.accent};margin:0 auto;border-radius:2px;"></div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;max-width:1100px;margin:0 auto;">
    ${section.benefits.map((bx, i) => `
    <div style="padding:36px 32px;border-radius:16px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);">
      <div style="font-size:2.8rem;font-weight:900;color:${b.accent};opacity:0.22;line-height:1;margin-bottom:24px;font-family:${b.headingFont};letter-spacing:-0.05em;">${String(i + 1).padStart(2, "0")}</div>
      <h3 style="font-family:${b.headingFont};font-size:1.05rem;font-weight:700;color:#fff;margin-bottom:12px;line-height:1.3;">${e(bx.title)}</h3>
      <p style="font-size:0.88rem;line-height:1.7;color:rgba(255,255,255,0.48);">${e(bx.description)}</p>
    </div>`).join("")}
  </div>
</section>`;

    case "feature-list":
      return `
<section style="background:${b.bg};font-family:${b.bodyFont};padding:88px 48px;">
  <h2 style="font-family:${b.headingFont};font-size:clamp(1.8rem,3.5vw,2.75rem);font-weight:800;color:${b.secondary};text-align:center;margin-bottom:56px;letter-spacing:-0.025em;line-height:1.1;">${e(section.heading)}</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;max-width:960px;margin:0 auto;">
    ${section.features.map((f) => `
    <div style="display:flex;gap:16px;align-items:flex-start;padding:24px 28px;border-radius:14px;border:1px solid ${b.accent}20;background:${b.accent}06;">
      <div style="width:22px;height:22px;border-radius:50%;background:${b.accent};display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:11px;color:#fff;font-weight:800;margin-top:2px;">✓</div>
      <div>
        <div style="font-family:${b.headingFont};font-weight:700;font-size:0.95rem;color:${b.secondary};margin-bottom:6px;">${e(f.name)}</div>
        <div style="font-size:0.85rem;color:${b.text};opacity:0.62;line-height:1.65;">${e(f.detail)}</div>
      </div>
    </div>`).join("")}
  </div>
</section>`;

    case "comparison-table":
      return `
<section style="background:${b.accent}08;font-family:${b.bodyFont};padding:88px 48px;">
  <h2 style="font-family:${b.headingFont};font-size:clamp(1.8rem,3.5vw,2.75rem);font-weight:800;color:${b.secondary};text-align:center;margin-bottom:56px;letter-spacing:-0.025em;line-height:1.1;">${e(section.heading)}</h2>
  <div style="max-width:760px;margin:0 auto;border-radius:16px;overflow:hidden;box-shadow:0 4px 32px rgba(0,0,0,0.08);border:1px solid ${b.accent}20;">
    <table style="width:100%;border-collapse:collapse;font-size:0.93rem;background:${b.bg};">
      <thead><tr>
        <th style="padding:18px 24px;text-align:left;font-family:${b.headingFont};color:${b.text};background:${b.accent}10;font-weight:700;font-size:0.78rem;letter-spacing:0.06em;text-transform:uppercase;">Metric</th>
        <th style="padding:18px 24px;text-align:center;font-family:${b.headingFont};color:${b.text};background:${b.accent}10;font-weight:600;opacity:0.55;font-size:0.78rem;letter-spacing:0.06em;text-transform:uppercase;">Before</th>
        <th style="padding:18px 24px;text-align:center;font-family:${b.headingFont};color:#fff;background:${b.accent};font-weight:700;font-size:0.78rem;letter-spacing:0.06em;text-transform:uppercase;">After ✦</th>
      </tr></thead>
      <tbody>
        ${section.rows.map((row) => `
        <tr>
          <td style="padding:16px 24px;font-weight:600;color:${b.secondary};border-top:1px solid ${b.accent}14;font-size:0.92rem;">${e(row.label)}</td>
          <td style="padding:16px 24px;text-align:center;color:${b.text};opacity:0.5;border-top:1px solid ${b.accent}14;font-size:0.92rem;">✗ ${e(row.before)}</td>
          <td style="padding:16px 24px;text-align:center;color:${b.accent};font-weight:700;border-top:1px solid ${b.accent}14;background:${b.accent}06;font-size:0.92rem;">✓ ${e(row.after)}</td>
        </tr>`).join("")}
      </tbody>
    </table>
  </div>
</section>`;

    case "code-snippet":
      return `
<section style="background:#0D1117;font-family:${b.bodyFont};padding:88px 48px;">
  <div style="text-align:center;margin-bottom:48px;">
    <div style="display:inline-block;background:${b.accent}22;border:1px solid ${b.accent}44;border-radius:6px;padding:4px 12px;font-size:0.7rem;font-weight:700;color:${b.accent};letter-spacing:0.08em;text-transform:uppercase;margin-bottom:20px;">${e(section.language || "Code")}</div>
    <h2 style="font-family:${b.headingFont};font-size:clamp(1.8rem,3.5vw,2.75rem);font-weight:800;color:#F0F6FF;letter-spacing:-0.025em;margin-bottom:14px;line-height:1.1;">${e(section.heading)}</h2>
    <p style="color:rgba(240,246,255,0.45);font-size:1rem;line-height:1.65;max-width:540px;margin:0 auto;">${e(section.description)}</p>
  </div>
  <div style="max-width:760px;margin:0 auto;background:#161B22;border-radius:14px;border:1px solid rgba(240,246,255,0.08);overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,0.5);">
    <div style="display:flex;align-items:center;padding:14px 20px;border-bottom:1px solid rgba(240,246,255,0.06);background:#0D1117;gap:8px;">
      <div style="width:11px;height:11px;border-radius:50%;background:#FF5F57;"></div>
      <div style="width:11px;height:11px;border-radius:50%;background:#FFBD2E;"></div>
      <div style="width:11px;height:11px;border-radius:50%;background:#28CA41;"></div>
      <div style="flex:1;"></div>
      <div style="font-size:0.7rem;color:rgba(240,246,255,0.3);font-family:'Fira Code',monospace;letter-spacing:0.04em;">${e(section.language)}</div>
    </div>
    <pre style="font-family:'Fira Code','Cascadia Code','Consolas',monospace;font-size:0.85rem;line-height:1.8;color:#CDD9E5;margin:0;padding:28px 32px;white-space:pre-wrap;word-break:break-word;overflow-x:auto;">${e(section.code)}</pre>
  </div>
</section>`;

    case "cta-strip":
      return `
<section style="background:linear-gradient(135deg,${b.accent} 0%,${b.primary} 100%);font-family:${b.bodyFont};padding:88px 48px;text-align:center;position:relative;overflow:hidden;">
  <div style="position:absolute;inset:0;background-image:radial-gradient(circle at 20% 50%,rgba(255,255,255,0.12) 0%,transparent 50%),radial-gradient(circle at 80% 50%,rgba(255,255,255,0.08) 0%,transparent 50%);pointer-events:none;"></div>
  <h2 style="font-family:${b.headingFont};font-size:clamp(2rem,4vw,3rem);font-weight:900;color:#fff;margin-bottom:16px;letter-spacing:-0.025em;line-height:1.1;position:relative;">${e(section.heading)}</h2>
  <p style="color:rgba(255,255,255,0.75);margin:0 auto 40px;font-size:1.05rem;line-height:1.65;max-width:480px;position:relative;">${e(section.subtext)}</p>
  <button style="background:#fff;color:${b.accent};border:none;border-radius:10px;padding:17px 42px;font-size:1rem;font-weight:800;cursor:pointer;font-family:${b.bodyFont};box-shadow:0 8px 32px rgba(0,0,0,0.2);letter-spacing:0.01em;position:relative;">${e(section.ctaText)}</button>
</section>`;

    case "testimonial":
      return `
<section style="background:${b.bg};font-family:${b.bodyFont};padding:88px 48px;">
  <h2 style="font-family:${b.headingFont};font-size:clamp(1.8rem,3.5vw,2.75rem);font-weight:800;color:${b.secondary};text-align:center;margin-bottom:56px;letter-spacing:-0.025em;line-height:1.1;">${e(section.heading)}</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;max-width:1000px;margin:0 auto;">
    ${section.quotes.map((q) => `
    <div style="background:${b.bg};border-radius:16px;padding:36px 32px 32px;border:1px solid ${b.accent}18;box-shadow:0 4px 24px rgba(0,0,0,0.05);display:flex;flex-direction:column;">
      <div style="font-size:3.5rem;line-height:0.8;color:${b.accent};font-family:Georgia,serif;margin-bottom:16px;opacity:0.35;">&ldquo;</div>
      <div style="color:${b.accent};font-size:0.85rem;margin-bottom:14px;letter-spacing:0.04em;">★★★★★</div>
      <p style="font-size:0.95rem;line-height:1.75;color:${b.text};margin-bottom:24px;flex:1;font-style:italic;">${e(q.text)}</p>
      <div style="display:flex;align-items:center;gap:14px;padding-top:20px;border-top:1px solid ${b.accent}14;">
        <div style="width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,${b.accent},${b.primary});display:flex;align-items:center;justify-content:center;font-size:0.8rem;font-weight:800;color:#fff;flex-shrink:0;">${e(q.author.charAt(0).toUpperCase())}</div>
        <div>
          <div style="font-weight:700;color:${b.secondary};font-size:0.9rem;">${e(q.author)}</div>
          <div style="font-size:0.78rem;color:${b.accent};opacity:0.8;margin-top:2px;">${e(q.role)}</div>
        </div>
      </div>
    </div>`).join("")}
  </div>
</section>`;

    case "problem-solution":
      return `
<section style="font-family:${b.bodyFont};display:flex;min-height:420px;">
  <div style="flex:1;padding:80px 56px;background:#111827;display:flex;flex-direction:column;justify-content:center;">
    <div style="display:inline-block;background:rgba(255,255,255,0.07);border-radius:6px;padding:4px 12px;font-size:0.7rem;font-weight:700;color:rgba(255,255,255,0.4);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:20px;">The Problem</div>
    <h3 style="font-family:${b.headingFont};font-size:clamp(1.5rem,2.5vw,2rem);font-weight:800;color:rgba(255,255,255,0.85);margin-bottom:20px;line-height:1.2;letter-spacing:-0.02em;">${e(section.problemHeading)}</h3>
    <p style="font-size:1rem;line-height:1.75;color:rgba(255,255,255,0.42);">${e(section.problemText)}</p>
  </div>
  <div style="flex:1;padding:80px 56px;background:${b.accent};background-image:radial-gradient(circle at 80% 20%,rgba(255,255,255,0.15) 0%,transparent 50%);display:flex;flex-direction:column;justify-content:center;">
    <div style="display:inline-block;background:rgba(255,255,255,0.2);border-radius:6px;padding:4px 12px;font-size:0.7rem;font-weight:700;color:rgba(255,255,255,0.9);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:20px;">The Solution</div>
    <h3 style="font-family:${b.headingFont};font-size:clamp(1.5rem,2.5vw,2rem);font-weight:800;color:#fff;margin-bottom:20px;line-height:1.2;letter-spacing:-0.02em;">${e(section.solutionHeading)}</h3>
    <p style="font-size:1rem;line-height:1.75;color:rgba(255,255,255,0.75);">${e(section.solutionText)}</p>
  </div>
</section>`;

    default:
      return "";
  }
}

export function exportToHtml(variant: VariantJSON, brand: BrandProfile): string {
  const b = brandVars(brand);
  const sections = variant.sections.map((s) => renderSection(s, b)).join("\n");
  const googleFontName = (brand.headingFont || brand.bodyFont || "").replace(/\s+/g, "+");
  const fontLink = googleFontName && !["Inter", "system-ui", "sans-serif"].includes(googleFontName)
    ? `<link href="https://fonts.googleapis.com/css2?family=${googleFontName}:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">`
    : `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${e(variant.archetypeName)} — Landing Page</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  ${fontLink}
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: ${b.bodyFont}; background: ${b.bg}; color: ${b.text}; -webkit-font-smoothing: antialiased; }
    h1, h2, h3 { font-family: ${b.headingFont}; }
    button { font-family: inherit; }
    @media (max-width: 640px) {
      section[style*="display:flex"] { flex-direction: column !important; }
    }
  </style>
</head>
<body>
${sections}
</body>
</html>`;
}
