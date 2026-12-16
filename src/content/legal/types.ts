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

export type PrivacyGame = {
  id: string;
  name: string;
  version: string;
  icon: string;
  iconAlt: string;
  platform: string;
  productLine: string;
  summary: { label: string; value: string }[];
  sections: LegalSection[];
};

export type PrivacyDocument = Omit<LegalDocument, "sections"> & {
  gamesHeading: string;
  gamesDescription: string;
  emptyGamesMessage: string;
  commonSections: LegalSection[];
  games: PrivacyGame[];
};

export type LegalContentMap = {
  legalNotice: LegalDocument;
  privacy: PrivacyDocument;
  support: LegalDocument;
};

export type LegalKey = "legalNotice" | "privacy" | "support";
