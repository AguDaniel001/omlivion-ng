import type { Legal } from "contentlayer/generated";

export interface LegalSection {
  id: string;
  title: string;
  code: string;
}

export interface LegalConfig {
  title: string;
  lastUpdated: string;
  readTime: string;
  sections: LegalSection[];
}

export function toLegalConfig(legals: Legal[]): LegalConfig {
  const sorted = [...legals].sort((a, b) => a.order - b.order);

  return {
    title: "Legal",
    lastUpdated: "August 12, 2026",
    readTime: "9 min",
    sections: sorted.map((doc) => ({
      id: doc.slug,
      title: doc.title,
      code: doc.body.code,
    })),
  };
}
