import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import type { BrandProfile, Archetype } from "@/app/types";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const { brand, featureDescription, productName, targetAudience } = await req.json() as {
    brand: BrandProfile;
    featureDescription: string;
    productName?: string;
    targetAudience?: string;
  };

  const systemPrompt = `You are a conversion-focused landing page strategist. Given a brand profile and feature description, you design structurally diverse landing page archetypes.

Each archetype must have a different section order, different emphasis, and different persuasion strategy. The archetypes should be specifically chosen for this type of company — a developer tool should get different archetypes than an e-commerce site.

Available section types: hero, benefit-block, feature-list, comparison-table, code-snippet, cta-strip, testimonial, problem-solution

Rules:
- Return exactly 5 archetypes
- Each must have a unique structural approach
- Section orders must differ meaningfully between archetypes
- Emphasis must vary (e.g. one leads with social proof, another with technical detail)
- Tailor choices to the company type: ${brand.companyType}

Return ONLY valid JSON matching this schema:
{
  "archetypes": [
    {
      "id": "string (slug)",
      "name": "string",
      "sectionOrder": ["hero", "benefit-block", ...],
      "emphasis": "one sentence describing the persuasion angle"
    }
  ]
}`;

  const userPrompt = `Brand profile:
- Company type: ${brand.companyType}
- Tone: ${brand.toneSummary || "Not detected"}
- Primary color: ${brand.primaryColor || "Not detected"}

Feature description: ${featureDescription}
${productName ? `Product name: ${productName}` : ""}
${targetAudience ? `Target audience: ${targetAudience}` : ""}

Design 5 structurally distinct landing page archetypes for this feature.`;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 900,
      messages: [{ role: "user", content: userPrompt }],
      system: [{ type: "text", text: systemPrompt, cache_control: { type: "ephemeral" } }],
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";

    // Extract JSON from response (may be wrapped in markdown)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "Claude returned invalid JSON" }, { status: 500 });
    }

    const parsed = JSON.parse(jsonMatch[0]) as { archetypes: Archetype[] };
    return NextResponse.json({ archetypes: parsed.archetypes });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Plan failed: ${message}` }, { status: 500 });
  }
}
