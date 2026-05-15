"use client";

import { useRef } from "react";
import type { GeneratedVariant, BrandProfile } from "@/app/types";
import SectionRenderer from "./sections/SectionRenderer";

interface Props {
  variant: GeneratedVariant;
  brand: BrandProfile;
  index: number;
  onDownload: (variant: GeneratedVariant) => void;
}

export default function VariantCard({ variant, brand, index, onDownload }: Props) {
  const previewRef = useRef<HTMLDivElement>(null);

  if (variant.status === "error") {
    return (
      <div
        style={{
          background: "#FEF2F2",
          border: "1px solid #FECACA",
          borderRadius: "16px",
          padding: "32px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "0.9rem", color: "#B91C1C", marginBottom: "8px", fontWeight: 600 }}>
          Variant {index + 1} failed
        </div>
        <div style={{ fontSize: "0.85rem", color: "#991B1B" }}>{variant.error}</div>
      </div>
    );
  }

  if (variant.status === "pending" || variant.status === "streaming") {
    return (
      <div
        style={{
          background: "#F9FAFB",
          border: "1px solid #E5E7EB",
          borderRadius: "16px",
          padding: "48px 32px",
          textAlign: "center",
        }}
      >
        <Spinner />
        <div style={{ marginTop: "16px", color: "#6B7280", fontSize: "0.9rem" }}>
          Generating variant {index + 1}...
        </div>
      </div>
    );
  }

  const v = variant.variant;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
      {/* Header */}
      <div
        style={{
          background: "#F9FAFB",
          border: "1px solid #E5E7EB",
          borderRadius: "16px 16px 0 0",
          padding: "20px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "none",
        }}
      >
        <div>
          <span
            style={{
              display: "inline-block",
              background: "#15C39A22",
              color: "#0F172A",
              borderRadius: "6px",
              padding: "3px 10px",
              fontSize: "0.75rem",
              fontWeight: 700,
              marginBottom: "4px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Variant {index + 1}
          </span>
          <div style={{ fontWeight: 700, color: "#0F172A", fontSize: "1rem" }}>{v.archetypeName}</div>
        </div>
        <button
          onClick={() => onDownload(variant)}
          style={{
            backgroundColor: "#15C39A",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "10px 20px",
            fontSize: "0.875rem",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          Download HTML
        </button>
      </div>

      {/* Preview */}
      <div
        ref={previewRef}
        style={{
          border: "1px solid #E5E7EB",
          borderRadius: "0 0 16px 16px",
          overflowY: "auto",
          maxHeight: "640px",
          background: brand.backgroundColor || "#fff",
        }}
      >
        {v.sections.map((section, i) => (
          <SectionRenderer key={i} section={section} brand={brand} />
        ))}
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <div
      style={{
        width: "32px",
        height: "32px",
        border: "3px solid #E5E7EB",
        borderTop: "3px solid #15C39A",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
        margin: "0 auto",
      }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
