export type LegalInline =
  | string
  | {
      text: string;
      href: string;
      external?: boolean;
    };

export type LegalBlock =
  | { type: "p"; content: LegalInline[] }
  | { type: "ul"; items: LegalInline[][] }
  | { type: "h3"; text: string };

export type LegalSection = {
  title: string;
  blocks: LegalBlock[];
};

export type LegalDocument = {
  title: string;
  updated: string;
  metaDescription: string;
  sections: LegalSection[];
};

export type LegalKey = "legalNotice" | "privacy" | "support";
