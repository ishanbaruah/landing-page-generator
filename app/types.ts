export interface BrandProfile {
  primaryColor: string | null;
  secondaryColor: string | null;
  accentColor: string | null;
  backgroundColor: string | null;
  textColor: string | null;
  headingFont: string | null;
  bodyFont: string | null;
  faviconUrl: string | null;
  toneSummary: string | null;
  companyType: string | null; // e.g. "B2B SaaS", "dev tool", "B2C", "e-commerce"
}

export interface ScrapeResult {
  brand: BrandProfile;
  warnings: string[]; // fields that could not be detected
}

export interface Archetype {
  id: string;
  name: string;
  sectionOrder: string[]; // e.g. ["hero", "benefit-block", "code-snippet", "cta-strip"]
  emphasis: string; // e.g. "technical credibility first, then social proof"
}

// Section types
export interface HeroSection {
  type: "hero";
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaSecondaryText?: string;
}

export interface BenefitBlockSection {
  type: "benefit-block";
  heading: string;
  benefits: { title: string; description: string }[];
}

export interface FeatureListSection {
  type: "feature-list";
  heading: string;
  features: { name: string; detail: string }[];
}

export interface ComparisonTableSection {
  type: "comparison-table";
  heading: string;
  rows: { label: string; before: string; after: string }[];
}

export interface CodeSnippetSection {
  type: "code-snippet";
  heading: string;
  description: string;
  code: string;
  language: string;
}

export interface CtaStripSection {
  type: "cta-strip";
  heading: string;
  subtext: string;
  ctaText: string;
}

export interface TestimonialSection {
  type: "testimonial";
  heading: string;
  quotes: { text: string; author: string; role: string }[];
}

export interface ProblemSolutionSection {
  type: "problem-solution";
  problemHeading: string;
  problemText: string;
  solutionHeading: string;
  solutionText: string;
}

export type Section =
  | HeroSection
  | BenefitBlockSection
  | FeatureListSection
  | ComparisonTableSection
  | CodeSnippetSection
  | CtaStripSection
  | TestimonialSection
  | ProblemSolutionSection;

export interface VariantJSON {
  archetypeId: string;
  archetypeName: string;
  sections: Section[];
}

export interface GeneratedVariant {
  archetypeId: string;
  archetypeName: string;
  variant: VariantJSON;
  status: "pending" | "streaming" | "done" | "error";
  error?: string;
}
