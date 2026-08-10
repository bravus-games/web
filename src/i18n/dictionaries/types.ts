export type Dictionary = {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    games: string;
    studio: string;
    contact: string;
    seeGames: string;
  };
  hero: {
    title: string;
    titleBefore: string;
    titleLine1: string;
    titleLine2: string;
    titleLine2a: string;
    titleLine2b: string;
    titleHighlight: string;
    subtitle: string;
    cta: string;
    scroll: string;
  };
  games: {
    title: string;
    viewAll: string;
    available: string;
    comingSoon: string;
    googlePlay: string;
    categories: {
      party: { name: string; short: string; description: string };
      daily: { name: string; short: string; description: string };
      sports: { name: string; short: string; description: string };
    };
    items: {
      elImpostor: string;
      laMayoria: string;
      laCoartada: string;
      castronegro: string;
      elOrden: string;
      cercaCerca: string;
      palabraOculta: string;
      comboDiario: string;
      tipo7a0: string;
      copero: string;
      golazo: string;
      managerPro: string;
    };
  };
  manifesto: {
    line1: string;
    line2: string;
    items: {
      simple: { title: string; description: string };
      fun: { title: string; description: string };
      memorable: { title: string; description: string };
    };
  };
  about: {
    label: string;
    title: string;
    body: string;
  };
  contact: {
    title: string;
    body: string;
  };
  footer: {
    closingBefore: string;
    closingHighlight: string;
    tagline: string;
    games: string;
    studio: string;
    contact: string;
    legal: string;
    socialLabel: string;
    navLabel: string;
    rights: string;
    email: string;
    social: {
      instagram: string;
      tiktok: string;
      youtube: string;
      linkedin: string;
      x: string;
    };
    links: {
      legalNotice: string;
      privacy: string;
      terms: string;
      cookies: string;
      support: string;
    };
  };
  legal: {
    legalNotice: LegalPage;
    privacy: LegalPage;
    terms: LegalPage;
    cookies: LegalPage;
    support: LegalPage;
  };
};

type LegalPage = {
  title: string;
  updated: string;
  sections: { title: string; body: string }[];
};
