"use client";

import { useState } from "react";
import type { BrandProfile } from "@/app/types";

interface Props {
  brand: BrandProfile;
  warnings: string[];
  onConfirm: (brand: BrandProfile) => void;
}

const FIELD_LABELS: { key: keyof BrandProfile; label: string; type: "color" | "text" }[] = [
  { key: "primaryColor", label: "Primary color", type: "color" },
  { key: "secondaryColor", label: "Secondary color", type: "color" },
  { key: "accentColor", label: "Accent / CTA color", type: "color" },
  { key: "backgroundColor", label: "Background color", type: "color" },
  { key: "textColor", label: "Body text color", type: "color" },
  { key: "headingFont", label: "Heading font", type: "text" },
  { key: "bodyFont", label: "Body font", type: "text" },
  { key: "companyType", label: "Company type", type: "text" },
  { key: "toneSummary", label: "Tone / headline", type: "text" },
];

export default function BrandProfileEditor({ brand, warnings, onConfirm }: Props) {
  const [edited, setEdited] = useState<BrandProfile>({ ...brand });

  function handleChange(key: keyof BrandProfile, value: string) {
    setEdited((prev) => ({ ...prev, [key]: value || null }));
  }

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        border: "1px solid #E5E7EB",
        boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
        padding: "40px",
        maxWidth: "640px",
        width: "100%",
        margin: "0 auto",
      }}
    >
      <h2
        style={{
          fontSize: "1.4rem",
          fontWeight: 700,
          color: "#0F172A",
          marginBottom: "8px",
        }}
      >
        Brand profile
      </h2>
      <p style={{ color: "#6B7280", fontSize: "0.9rem", marginBottom: "32px", lineHeight: 1.5 }}>
        We extracted these signals from your site. Override anything that looks off before we generate.
      </p>

      {warnings.length > 0 && (
        <div
          style={{
            background: "#FFF7ED",
            border: "1px solid #FED7AA",
            borderRadius: "8px",
            padding: "12px 16px",
            marginBottom: "24px",
            fontSize: "0.85rem",
            color: "#92400E",
            lineHeight: 1.5,
          }}
        >
          <strong>Not detected:</strong> {warnings.join(", ")}. We&apos;ll use sensible fallbacks — or fill them in below.
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {FIELD_LABELS.map(({ key, label, type }) => {
          const value = edited[key] as string | null;
          const missing = warnings.includes(key);
          return (
            <div key={key} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: missing ? "#F59E0B" : "#374151",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                }}
              >
                {label}
                {missing && " (not detected)"}
              </label>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                {type === "color" && value && (
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "6px",
                      backgroundColor: value,
                      border: "1px solid #E5E7EB",
                      flexShrink: 0,
                    }}
                  />
                )}
                <input
                  type="text"
                  value={value || ""}
                  placeholder={type === "color" ? "#000000" : "e.g. Inter"}
                  onChange={(e) => handleChange(key, e.target.value)}
                  style={{
                    flex: 1,
                    padding: "10px 14px",
                    borderRadius: "8px",
                    border: `1px solid ${missing ? "#FCD34D" : "#E5E7EB"}`,
                    fontSize: "0.9rem",
                    color: "#0F172A",
                    background: missing ? "#FFFBEB" : "#F9FAFB",
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Color preview strip */}
      <div style={{ marginTop: "32px", marginBottom: "32px" }}>
        <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
          Color preview
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {[
            { label: "Primary", color: edited.primaryColor },
            { label: "Secondary", color: edited.secondaryColor },
            { label: "Accent", color: edited.accentColor },
            { label: "Background", color: edited.backgroundColor },
            { label: "Text", color: edited.textColor },
          ].map(({ label, color }) => (
            <div
              key={label}
              title={`${label}: ${color || "none"}`}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "8px",
                  backgroundColor: color || "#E5E7EB",
                  border: "1px solid #E5E7EB",
                }}
              />
              <span style={{ fontSize: "0.65rem", color: "#9CA3AF" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => onConfirm(edited)}
        style={{
          width: "100%",
          backgroundColor: "#15C39A",
          color: "#fff",
          border: "none",
          borderRadius: "10px",
          padding: "16px",
          fontSize: "1rem",
          fontWeight: 700,
          cursor: "pointer",
          fontFamily: "inherit",
          letterSpacing: "0.01em",
        }}
      >
        Looks good — generate my landing pages
      </button>
    </div>
  );
}
