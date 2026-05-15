"use client";

import type {
  Section,
  BrandProfile,
  HeroSection,
  BenefitBlockSection,
  FeatureListSection,
  ComparisonTableSection,
  CodeSnippetSection,
  CtaStripSection,
  TestimonialSection,
  ProblemSolutionSection,
} from "@/app/types";

interface Props {
  section: Section;
  brand: BrandProfile;
}

function brandStyles(brand: BrandProfile) {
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

function Hero({ section, brand }: { section: HeroSection; brand: BrandProfile }) {
  const s = brandStyles(brand);
  return (
    <section
      style={{
        background: s.bg,
        backgroundImage: `radial-gradient(ellipse 90% 60% at 50% -10%, ${s.accent}22 0%, transparent 70%)`,
        fontFamily: s.bodyFont,
        padding: "100px 48px 88px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          background: `${s.accent}14`,
          border: `1px solid ${s.accent}38`,
          borderRadius: "100px",
          padding: "6px 18px",
          fontSize: "0.72rem",
          fontWeight: 700,
          color: s.accent,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: "32px",
        }}
      >
        ✦ New
      </div>
      <h1
        style={{
          fontFamily: s.headingFont,
          fontSize: "clamp(2.6rem, 6vw, 4.75rem)",
          fontWeight: 900,
          color: s.secondary,
          lineHeight: 1.04,
          letterSpacing: "-0.03em",
          maxWidth: "900px",
          margin: "0 auto 24px",
        }}
      >
        {section.headline}
      </h1>
      <p
        style={{
          fontSize: "clamp(1.05rem, 2vw, 1.25rem)",
          color: s.text,
          opacity: 0.6,
          maxWidth: "560px",
          margin: "0 auto 52px",
          lineHeight: 1.7,
          fontWeight: 400,
        }}
      >
        {section.subheadline}
      </p>
      <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
        <button
          style={{
            background: s.accent,
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            padding: "17px 38px",
            fontSize: "1rem",
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: s.bodyFont,
            boxShadow: `0 8px 28px ${s.accent}48`,
            letterSpacing: "0.01em",
          }}
        >
          {section.ctaText}
        </button>
        {section.ctaSecondaryText && (
          <button
            style={{
              background: "transparent",
              color: s.secondary,
              border: `1.5px solid ${s.secondary}28`,
              borderRadius: "10px",
              padding: "17px 38px",
              fontSize: "1rem",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: s.bodyFont,
            }}
          >
            {section.ctaSecondaryText} →
          </button>
        )}
      </div>
    </section>
  );
}

function BenefitBlock({ section, brand }: { section: BenefitBlockSection; brand: BrandProfile }) {
  const s = brandStyles(brand);
  return (
    <section
      style={{
        background: s.secondary,
        fontFamily: s.bodyFont,
        padding: "88px 48px",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <h2
          style={{
            fontFamily: s.headingFont,
            fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)",
            fontWeight: 800,
            color: "#fff",
            letterSpacing: "-0.025em",
            marginBottom: "20px",
            lineHeight: 1.1,
          }}
        >
          {section.heading}
        </h2>
        <div style={{ width: "40px", height: "3px", background: s.accent, margin: "0 auto", borderRadius: "2px" }} />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {section.benefits.map((b, i) => (
          <div
            key={i}
            style={{
              padding: "36px 32px",
              borderRadius: "16px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div
              style={{
                fontSize: "2.8rem",
                fontWeight: 900,
                color: s.accent,
                opacity: 0.22,
                lineHeight: 1,
                marginBottom: "24px",
                fontFamily: s.headingFont,
                letterSpacing: "-0.05em",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3
              style={{
                fontFamily: s.headingFont,
                fontSize: "1.05rem",
                fontWeight: 700,
                color: "#fff",
                marginBottom: "12px",
                lineHeight: 1.3,
              }}
            >
              {b.title}
            </h3>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.7, color: "rgba(255,255,255,0.48)" }}>
              {b.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeatureList({ section, brand }: { section: FeatureListSection; brand: BrandProfile }) {
  const s = brandStyles(brand);
  return (
    <section
      style={{
        background: s.bg,
        fontFamily: s.bodyFont,
        padding: "88px 48px",
      }}
    >
      <h2
        style={{
          fontFamily: s.headingFont,
          fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)",
          fontWeight: 800,
          color: s.secondary,
          textAlign: "center",
          marginBottom: "56px",
          letterSpacing: "-0.025em",
          lineHeight: 1.1,
        }}
      >
        {section.heading}
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "16px",
          maxWidth: "960px",
          margin: "0 auto",
        }}
      >
        {section.features.map((f, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: "16px",
              alignItems: "flex-start",
              padding: "24px 28px",
              borderRadius: "14px",
              border: `1px solid ${s.accent}20`,
              background: `${s.accent}06`,
            }}
          >
            <div
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "50%",
                background: s.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                fontSize: "11px",
                color: "#fff",
                fontWeight: 800,
                marginTop: "2px",
              }}
            >
              ✓
            </div>
            <div>
              <div
                style={{
                  fontFamily: s.headingFont,
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  color: s.secondary,
                  marginBottom: "6px",
                }}
              >
                {f.name}
              </div>
              <div style={{ fontSize: "0.85rem", color: s.text, opacity: 0.62, lineHeight: 1.65 }}>
                {f.detail}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ComparisonTable({ section, brand }: { section: ComparisonTableSection; brand: BrandProfile }) {
  const s = brandStyles(brand);
  return (
    <section
      style={{
        background: `${s.accent}08`,
        fontFamily: s.bodyFont,
        padding: "88px 48px",
      }}
    >
      <h2
        style={{
          fontFamily: s.headingFont,
          fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)",
          fontWeight: 800,
          color: s.secondary,
          textAlign: "center",
          marginBottom: "56px",
          letterSpacing: "-0.025em",
          lineHeight: 1.1,
        }}
      >
        {section.heading}
      </h2>
      <div style={{ maxWidth: "760px", margin: "0 auto", borderRadius: "16px", overflow: "hidden", boxShadow: "0 4px 32px rgba(0,0,0,0.08)", border: `1px solid ${s.accent}20` }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.93rem", background: s.bg }}>
          <thead>
            <tr>
              <th
                style={{
                  padding: "18px 24px",
                  textAlign: "left",
                  fontFamily: s.headingFont,
                  color: s.text,
                  background: `${s.accent}10`,
                  fontWeight: 700,
                  fontSize: "0.78rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Metric
              </th>
              <th
                style={{
                  padding: "18px 24px",
                  textAlign: "center",
                  fontFamily: s.headingFont,
                  color: s.text,
                  background: `${s.accent}10`,
                  fontWeight: 600,
                  opacity: 0.55,
                  fontSize: "0.78rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Before
              </th>
              <th
                style={{
                  padding: "18px 24px",
                  textAlign: "center",
                  fontFamily: s.headingFont,
                  color: "#fff",
                  background: s.accent,
                  fontWeight: 700,
                  fontSize: "0.78rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                After ✦
              </th>
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row, i) => (
              <tr key={i}>
                <td
                  style={{
                    padding: "16px 24px",
                    fontWeight: 600,
                    color: s.secondary,
                    borderTop: `1px solid ${s.accent}14`,
                    fontSize: "0.92rem",
                  }}
                >
                  {row.label}
                </td>
                <td
                  style={{
                    padding: "16px 24px",
                    textAlign: "center",
                    color: s.text,
                    opacity: 0.5,
                    borderTop: `1px solid ${s.accent}14`,
                    fontSize: "0.92rem",
                  }}
                >
                  ✗ {row.before}
                </td>
                <td
                  style={{
                    padding: "16px 24px",
                    textAlign: "center",
                    color: s.accent,
                    fontWeight: 700,
                    borderTop: `1px solid ${s.accent}14`,
                    background: `${s.accent}06`,
                    fontSize: "0.92rem",
                  }}
                >
                  ✓ {row.after}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function CodeSnippet({ section, brand }: { section: CodeSnippetSection; brand: BrandProfile }) {
  const s = brandStyles(brand);
  return (
    <section
      style={{
        background: "#0D1117",
        fontFamily: s.bodyFont,
        padding: "88px 48px",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <div
          style={{
            display: "inline-block",
            background: `${s.accent}22`,
            border: `1px solid ${s.accent}44`,
            borderRadius: "6px",
            padding: "4px 12px",
            fontSize: "0.7rem",
            fontWeight: 700,
            color: s.accent,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}
        >
          {section.language || "Code"}
        </div>
        <h2
          style={{
            fontFamily: s.headingFont,
            fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)",
            fontWeight: 800,
            color: "#F0F6FF",
            letterSpacing: "-0.025em",
            marginBottom: "14px",
            lineHeight: 1.1,
          }}
        >
          {section.heading}
        </h2>
        <p
          style={{
            color: "rgba(240,246,255,0.45)",
            fontSize: "1rem",
            lineHeight: 1.65,
            maxWidth: "540px",
            margin: "0 auto",
          }}
        >
          {section.description}
        </p>
      </div>
      <div
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          background: "#161B22",
          borderRadius: "14px",
          border: "1px solid rgba(240,246,255,0.08)",
          overflow: "hidden",
          boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "14px 20px",
            borderBottom: "1px solid rgba(240,246,255,0.06)",
            background: "#0D1117",
            gap: "8px",
          }}
        >
          {["#FF5F57", "#FFBD2E", "#28CA41"].map((c) => (
            <div key={c} style={{ width: "11px", height: "11px", borderRadius: "50%", background: c }} />
          ))}
          <div style={{ flex: 1 }} />
          <div
            style={{
              fontSize: "0.7rem",
              color: "rgba(240,246,255,0.3)",
              fontFamily: "'Fira Code', monospace",
              letterSpacing: "0.04em",
            }}
          >
            {section.language}
          </div>
        </div>
        <pre
          style={{
            fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', monospace",
            fontSize: "0.85rem",
            lineHeight: 1.8,
            color: "#CDD9E5",
            margin: 0,
            padding: "28px 32px",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            overflowX: "auto",
          }}
        >
          {section.code}
        </pre>
      </div>
    </section>
  );
}

function CtaStrip({ section, brand }: { section: CtaStripSection; brand: BrandProfile }) {
  const s = brandStyles(brand);
  return (
    <section
      style={{
        background: `linear-gradient(135deg, ${s.accent} 0%, ${s.primary} 100%)`,
        fontFamily: s.bodyFont,
        padding: "88px 48px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.08) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />
      <h2
        style={{
          fontFamily: s.headingFont,
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 900,
          color: "#fff",
          marginBottom: "16px",
          letterSpacing: "-0.025em",
          lineHeight: 1.1,
          position: "relative",
        }}
      >
        {section.heading}
      </h2>
      <p
        style={{
          color: "rgba(255,255,255,0.75)",
          marginBottom: "40px",
          fontSize: "1.05rem",
          lineHeight: 1.65,
          maxWidth: "480px",
          margin: "0 auto 40px",
          position: "relative",
        }}
      >
        {section.subtext}
      </p>
      <button
        style={{
          background: "#fff",
          color: s.accent,
          border: "none",
          borderRadius: "10px",
          padding: "17px 42px",
          fontSize: "1rem",
          fontWeight: 800,
          cursor: "pointer",
          fontFamily: s.bodyFont,
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          letterSpacing: "0.01em",
          position: "relative",
        }}
      >
        {section.ctaText}
      </button>
    </section>
  );
}

function Testimonial({ section, brand }: { section: TestimonialSection; brand: BrandProfile }) {
  const s = brandStyles(brand);
  return (
    <section
      style={{
        background: s.bg,
        fontFamily: s.bodyFont,
        padding: "88px 48px",
      }}
    >
      <h2
        style={{
          fontFamily: s.headingFont,
          fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)",
          fontWeight: 800,
          color: s.secondary,
          textAlign: "center",
          marginBottom: "56px",
          letterSpacing: "-0.025em",
          lineHeight: 1.1,
        }}
      >
        {section.heading}
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "24px",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {section.quotes.map((q, i) => (
          <div
            key={i}
            style={{
              background: s.bg,
              borderRadius: "16px",
              padding: "36px 32px 32px",
              border: `1px solid ${s.accent}18`,
              boxShadow: `0 4px 24px rgba(0,0,0,0.05)`,
              display: "flex",
              flexDirection: "column",
              gap: "0",
            }}
          >
            <div
              style={{
                fontSize: "3.5rem",
                lineHeight: 0.8,
                color: s.accent,
                fontFamily: "Georgia, serif",
                marginBottom: "16px",
                opacity: 0.35,
              }}
            >
              &ldquo;
            </div>
            <div style={{ color: s.accent, fontSize: "0.85rem", marginBottom: "14px", letterSpacing: "0.04em" }}>
              ★★★★★
            </div>
            <p
              style={{
                fontSize: "0.95rem",
                lineHeight: 1.75,
                color: s.text,
                marginBottom: "24px",
                flex: 1,
                fontStyle: "italic",
              }}
            >
              {q.text}
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                paddingTop: "20px",
                borderTop: `1px solid ${s.accent}14`,
              }}
            >
              <div
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${s.accent}, ${s.primary})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.8rem",
                  fontWeight: 800,
                  color: "#fff",
                  flexShrink: 0,
                }}
              >
                {q.author.charAt(0).toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight: 700, color: s.secondary, fontSize: "0.9rem" }}>{q.author}</div>
                <div style={{ fontSize: "0.78rem", color: s.accent, opacity: 0.8, marginTop: "2px" }}>{q.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProblemSolution({ section, brand }: { section: ProblemSolutionSection; brand: BrandProfile }) {
  const s = brandStyles(brand);
  return (
    <section
      style={{
        fontFamily: s.bodyFont,
        padding: "0",
        display: "flex",
        minHeight: "420px",
      }}
    >
      <div
        style={{
          flex: 1,
          padding: "80px 56px",
          background: "#111827",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "rgba(255,255,255,0.07)",
            borderRadius: "6px",
            padding: "4px 12px",
            fontSize: "0.7rem",
            fontWeight: 700,
            color: "rgba(255,255,255,0.4)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}
        >
          The Problem
        </div>
        <h3
          style={{
            fontFamily: s.headingFont,
            fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
            fontWeight: 800,
            color: "rgba(255,255,255,0.85)",
            marginBottom: "20px",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}
        >
          {section.problemHeading}
        </h3>
        <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "rgba(255,255,255,0.42)" }}>
          {section.problemText}
        </p>
      </div>
      <div
        style={{
          flex: 1,
          padding: "80px 56px",
          background: s.accent,
          backgroundImage: "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.15) 0%, transparent 50%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "rgba(255,255,255,0.2)",
            borderRadius: "6px",
            padding: "4px 12px",
            fontSize: "0.7rem",
            fontWeight: 700,
            color: "rgba(255,255,255,0.9)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}
        >
          The Solution
        </div>
        <h3
          style={{
            fontFamily: s.headingFont,
            fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
            fontWeight: 800,
            color: "#fff",
            marginBottom: "20px",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}
        >
          {section.solutionHeading}
        </h3>
        <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "rgba(255,255,255,0.75)" }}>
          {section.solutionText}
        </p>
      </div>
    </section>
  );
}

export default function SectionRenderer({ section, brand }: Props) {
  switch (section.type) {
    case "hero":
      return <Hero section={section} brand={brand} />;
    case "benefit-block":
      return <BenefitBlock section={section} brand={brand} />;
    case "feature-list":
      return <FeatureList section={section} brand={brand} />;
    case "comparison-table":
      return <ComparisonTable section={section} brand={brand} />;
    case "code-snippet":
      return <CodeSnippet section={section} brand={brand} />;
    case "cta-strip":
      return <CtaStrip section={section} brand={brand} />;
    case "testimonial":
      return <Testimonial section={section} brand={brand} />;
    case "problem-solution":
      return <ProblemSolution section={section} brand={brand} />;
    default:
      return null;
  }
}
