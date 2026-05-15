"use client";

import { useState, useCallback } from "react";
import type { BrandProfile, ScrapeResult, Archetype, GeneratedVariant } from "@/app/types";
import BrandProfileEditor from "@/app/components/BrandProfileEditor";
import VariantCard from "@/app/components/VariantCard";
import { exportToHtml } from "@/app/lib/exportHtml";

type Step = "input" | "scraping" | "brand-review" | "generating" | "results";

interface FormState {
  url: string;
  featureDescription: string;
  productName: string;
  targetAudience: string;
}

export default function Home() {
  const [step, setStep] = useState<Step>("input");
  const [form, setForm] = useState<FormState>({
    url: "",
    featureDescription: "",
    productName: "",
    targetAudience: "",
  });
  const [scrapeResult, setScrapeResult] = useState<ScrapeResult | null>(null);
  const [confirmedBrand, setConfirmedBrand] = useState<BrandProfile | null>(null);
  const [variants, setVariants] = useState<GeneratedVariant[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function handleScrape() {
    if (!form.url.trim() || !form.featureDescription.trim()) return;
    setError(null);
    setStep("scraping");

    try {
      const res = await fetch("/api/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: form.url.trim() }),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || "Scrape failed");
      setScrapeResult(data);
      setStep("brand-review");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      setError(msg);
      setStep("input");
    }
  }

  const handleBrandConfirm = useCallback(
    async (brand: BrandProfile) => {
      setConfirmedBrand(brand);
      setError(null);
      setStep("generating");

      let archetypes: Archetype[];
      try {
        const planRes = await fetch("/api/plan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            brand,
            featureDescription: form.featureDescription,
            productName: form.productName || undefined,
            targetAudience: form.targetAudience || undefined,
          }),
        });
        const planData = await planRes.json();
        if (!planRes.ok || planData.error) throw new Error(planData.error || "Planning failed");
        archetypes = planData.archetypes;
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : String(e);
        setError(msg);
        setStep("brand-review");
        return;
      }

      const initialVariants: GeneratedVariant[] = archetypes.map((a) => ({
        archetypeId: a.id,
        archetypeName: a.name,
        variant: { archetypeId: a.id, archetypeName: a.name, sections: [] },
        status: "pending",
      }));
      setVariants(initialVariants);
      setStep("results");

      archetypes.forEach((archetype, i) => {
        fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            brand,
            archetype,
            featureDescription: form.featureDescription,
            productName: form.productName || undefined,
            targetAudience: form.targetAudience || undefined,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.error) throw new Error(data.error);
            setVariants((prev) => {
              const next = [...prev];
              next[i] = {
                archetypeId: archetype.id,
                archetypeName: archetype.name,
                variant: data.variant,
                status: "done",
              };
              return next;
            });
          })
          .catch((e: unknown) => {
            const msg = e instanceof Error ? e.message : String(e);
            setVariants((prev) => {
              const next = [...prev];
              next[i] = {
                archetypeId: archetype.id,
                archetypeName: archetype.name,
                variant: { archetypeId: archetype.id, archetypeName: archetype.name, sections: [] },
                status: "error",
                error: msg,
              };
              return next;
            });
          });
      });
    },
    [form]
  );

  function handleDownload(variant: GeneratedVariant) {
    if (!confirmedBrand || variant.status !== "done") return;
    const html = exportToHtml(variant.variant, confirmedBrand);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${variant.archetypeName.toLowerCase().replace(/\s+/g, "-")}-landing.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleStartOver() {
    setStep("input");
    setScrapeResult(null);
    setConfirmedBrand(null);
    setVariants([]);
    setError(null);
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F9FAFB", fontFamily: "Inter, system-ui, sans-serif" }}>
      <header
        style={{
          background: "#fff",
          borderBottom: "1px solid #E5E7EB",
          padding: "0 40px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              background: "#15C39A",
              borderRadius: "7px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "10px", height: "10px", background: "#fff", borderRadius: "2px" }} />
          </div>
          <span style={{ fontWeight: 700, color: "#0F172A", fontSize: "1rem" }}>LandingGen</span>
        </div>
        {step !== "input" && (
          <button
            onClick={handleStartOver}
            style={{
              background: "none",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
              padding: "8px 16px",
              fontSize: "0.85rem",
              color: "#6B7280",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Start over
          </button>
        )}
      </header>

      <main style={{ padding: "48px 24px", maxWidth: "1100px", margin: "0 auto" }}>
        {/* Input step */}
        {(step === "input" || step === "scraping") && (
          <div style={{ maxWidth: "560px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h1
                style={{
                  fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                  fontWeight: 800,
                  color: "#0F172A",
                  lineHeight: 1.2,
                  marginBottom: "16px",
                }}
              >
                {"Let's build your landing pages"}
              </h1>
              <p style={{ color: "#6B7280", fontSize: "1.05rem", lineHeight: 1.6 }}>
                {"Paste your domain and describe the feature. We'll match your brand and generate 5 distinct page variants."}
              </p>
            </div>

            <div
              style={{
                background: "#fff",
                border: "1px solid #E5E7EB",
                borderRadius: "16px",
                padding: "36px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              <Field
                label="Your website URL"
                required
                placeholder="e.g. stripe.com"
                value={form.url}
                onChange={(v) => setForm((f) => ({ ...f, url: v }))}
              />
              <Field
                label="Feature description"
                required
                placeholder="e.g. A new AI-powered invoice reconciliation tool that cuts manual work by 80%"
                value={form.featureDescription}
                onChange={(v) => setForm((f) => ({ ...f, featureDescription: v }))}
                multiline
              />
              <Field
                label="Product name"
                placeholder="e.g. InvoiceAI (optional)"
                value={form.productName}
                onChange={(v) => setForm((f) => ({ ...f, productName: v }))}
              />
              <Field
                label="Target audience"
                placeholder="e.g. Finance teams at mid-size companies (optional)"
                value={form.targetAudience}
                onChange={(v) => setForm((f) => ({ ...f, targetAudience: v }))}
              />

              {error && (
                <div
                  style={{
                    background: "#FEF2F2",
                    border: "1px solid #FECACA",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    fontSize: "0.875rem",
                    color: "#B91C1C",
                    lineHeight: 1.5,
                  }}
                >
                  {error}
                </div>
              )}

              <button
                onClick={handleScrape}
                disabled={step === "scraping" || !form.url.trim() || !form.featureDescription.trim()}
                style={{
                  backgroundColor:
                    step === "scraping" || !form.url.trim() || !form.featureDescription.trim()
                      ? "#9CA3AF"
                      : "#15C39A",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "16px",
                  fontSize: "1rem",
                  fontWeight: 700,
                  cursor:
                    step === "scraping" || !form.url.trim() || !form.featureDescription.trim()
                      ? "not-allowed"
                      : "pointer",
                  fontFamily: "inherit",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                }}
              >
                {step === "scraping" ? (
                  <>
                    <MiniSpinner />
                    Scanning your site...
                  </>
                ) : (
                  "Analyse site & continue"
                )}
              </button>
            </div>
          </div>
        )}

        {/* Brand review step */}
        {step === "brand-review" && scrapeResult && (
          <div>
            <StepHeader
              title="Review your brand"
              subtitle="We scanned your site and extracted these brand signals. Edit anything that looks off."
            />
            {error && (
              <div
                style={{
                  background: "#FEF2F2",
                  border: "1px solid #FECACA",
                  borderRadius: "8px",
                  padding: "12px 16px",
                  fontSize: "0.875rem",
                  color: "#B91C1C",
                  marginBottom: "24px",
                  maxWidth: "640px",
                  margin: "0 auto 24px",
                }}
              >
                {error}
              </div>
            )}
            <BrandProfileEditor
              brand={scrapeResult.brand}
              warnings={scrapeResult.warnings}
              onConfirm={handleBrandConfirm}
            />
          </div>
        )}

        {/* Results step */}
        {(step === "generating" || step === "results") && confirmedBrand && (
          <div>
            <StepHeader
              title="Your landing pages"
              subtitle="Five variants tailored to your brand. Download the one that fits."
            />

            {variants.length === 0 && (
              <div style={{ textAlign: "center", padding: "64px 0" }}>
                <MiniSpinner large />
                <p style={{ marginTop: "16px", color: "#6B7280" }}>Planning your variants...</p>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
              {variants.map((v, i) => (
                <VariantCard
                  key={v.archetypeId + i}
                  variant={v}
                  brand={confirmedBrand}
                  index={i}
                  onDownload={handleDownload}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  required,
  multiline,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  multiline?: boolean;
}) {
  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "11px 14px",
    borderRadius: "8px",
    border: "1px solid #E5E7EB",
    fontSize: "0.95rem",
    color: "#0F172A",
    background: "#F9FAFB",
    outline: "none",
    fontFamily: "inherit",
    resize: multiline ? "vertical" : undefined,
    minHeight: multiline ? "80px" : undefined,
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label
        style={{
          fontSize: "0.8rem",
          fontWeight: 600,
          color: "#374151",
          textTransform: "uppercase",
          letterSpacing: "0.04em",
        }}
      >
        {label}
        {required && <span style={{ color: "#15C39A", marginLeft: "3px" }}>*</span>}
      </label>
      {multiline ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={inputStyle}
        />
      ) : (
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={inputStyle}
        />
      )}
    </div>
  );
}

function StepHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "40px" }}>
      <h1
        style={{
          fontSize: "clamp(1.5rem, 3vw, 2rem)",
          fontWeight: 800,
          color: "#0F172A",
          marginBottom: "12px",
        }}
      >
        {title}
      </h1>
      <p style={{ color: "#6B7280", fontSize: "1rem", lineHeight: 1.6, maxWidth: "560px", margin: "0 auto" }}>
        {subtitle}
      </p>
    </div>
  );
}

function MiniSpinner({ large }: { large?: boolean }) {
  const size = large ? 40 : 16;
  const border = large ? 4 : 2;
  return (
    <div
      style={{
        display: "inline-block",
        width: size,
        height: size,
        border: `${border}px solid #E5E7EB`,
        borderTop: `${border}px solid #15C39A`,
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
        margin: large ? "0 auto" : undefined,
      }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
