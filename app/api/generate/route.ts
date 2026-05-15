import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import type { BrandProfile, Archetype, VariantJSON } from "@/app/types";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const { brand, archetype, featureDescription, productName, targetAudience } = await req.json() as {
    brand: BrandProfile;
    archetype: Archetype;
    featureDescription: string;
    productName?: string;
    targetAudience?: string;
  };

  const systemPrompt = `You are a conversion copywriter. Generate a landing page variant as structured JSON. No images, no icons, no external assets. Typography and layout only.

You must return ONLY valid JSON. No markdown, no explanation, no code fences. Raw JSON only.

Section type schemas:
- hero: { type, headline, subheadline, ctaText, ctaSecondaryText? }
- benefit-block: { type, heading, benefits: [{title, description}] }
- feature-list: { type, heading, features: [{name, detail}] }
- comparison-table: { type, heading, rows: [{label, before, after}] }
- code-snippet: { type, heading, description, code, language }
- cta-strip: { type, heading, subtext, ctaText }
- testimonial: { type, heading, quotes: [{text, author, role}] }
- problem-solution: { type, problemHeading, problemText, solutionHeading, solutionText }

Return this exact shape:
{
  "archetypeId": "string",
  "archetypeName": "string",
  "sections": [/* array of section objects */]
}`;

  const userPrompt = `Generate a landing page variant for this feature.

Archetype: ${archetype.name}
Section order: ${archetype.sectionOrder.join(" → ")}
Persuasion emphasis: ${archetype.emphasis}

Feature description: ${featureDescription}
${productName ? `Product name: ${productName}` : ""}
${targetAudience ? `Target audience: ${targetAudience}` : ""}

Company type: ${brand.companyType}
Tone context: ${brand.toneSummary || "Professional and clear"}

Write compelling, specific copy. No filler text. Follow the section order exactly. Keep each section tight and purposeful.

The archetypeId is "${archetype.id}" and archetypeName is "${archetype.name}".`;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 3000,
      messages: [{ role: "user", content: userPrompt }],
      system: [{ type: "text", text: systemPrompt, cache_control: { type: "ephemeral" } }],
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";

    // Strip any accidental markdown fences
    const cleaned = text.replace(/^```[a-z]*\n?/i, "").replace(/\n?```$/i, "").trim();

    let variant: VariantJSON;
    try {
      variant = JSON.parse(cleaned);
    } catch {
      // Try extracting JSON object
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        return NextResponse.json({ error: "Claude returned invalid JSON" }, { status: 500 });
      }
      variant = JSON.parse(jsonMatch[0]);
    }

    return NextResponse.json({ variant });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Generation failed: ${message}` }, { status: 500 });
  }
}
