import type { LegalDocument, LegalKey } from "./types";
import { privacyEN } from "./privacy/en";

export const legalDocumentsEn = {
  legalNotice: {
  title: "Legal Notice",
  updated: "Last updated: August 10, 2026",
  metaDescription: "Legal notice for Bravus Games: owner identification details, terms of use, intellectual property and website liability.",
  sections: [
    {
      title: "1. Identification details",
      blocks: [
        { type: "p", content: ["In accordance with the applicable Spanish regulations governing information society services, users are provided with the following identification details:"] },
        { type: "ul", items: [["Owner: Higinio Suárez de Rada"], ["Trading name: Bravus Games / Bravus Games Studio"], ["Tax ID (NIF): 51104005Y"], ["Address: C/ Serrano, 145, 28002 Madrid, Spain"], ["Email: ", { text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }], ["Website: ", { text: "www.bravusgames.com", href: "https://www.bravusgames.com", external: true }]] },
        { type: "p", content: ["Bravus Games is currently an initiative operated by an individual."] },
      ],
    },
    {
      title: "2. Purpose of the website",
      blocks: [
        { type: "p", content: ["The Bravus Games website is intended to present the studio, its video games, projects, releases and other activities related to the design, development and distribution of video games and digital experiences."] },
        { type: "p", content: ["Access to the website is generally free of charge, although certain content, services or video games may in the future be subject to specific terms."] },
      ],
    },
    {
      title: "3. Terms of use",
      blocks: [
        { type: "p", content: ["Users agree to use the website diligently, lawfully and in accordance with applicable law, third-party rights and this Legal Notice."] },
        { type: "p", content: ["The website may not be used to:"] },
        { type: "ul", items: [["engage in unlawful or fraudulent activities;"], ["introduce malware, malicious code or mechanisms intended to interfere with its operation;"], ["attempt to gain unauthorised access to systems, servers or associated resources;"], ["infringe intellectual or industrial property rights;"], ["use Bravus Games content for commercial purposes without authorisation;"], ["perform actions that may negatively affect the operation or security of the website."]] },
        { type: "p", content: ["Bravus Games reserves the right to restrict or prevent access in cases of abusive or unlawful use."] },
      ],
    },
    {
      title: "4. Intellectual and industrial property",
      blocks: [
        { type: "p", content: ["Unless expressly stated otherwise, the content forming part of this website —including text, graphic design, structure, interfaces, logos, trademarks, names, illustrations, images, icons, audiovisual material, software and other elements— belongs to Higinio Suárez de Rada or is lawfully used with the authorisation of the relevant rights holders."] },
        { type: "p", content: ["The Bravus Games and Bravus Games Studio names, trademarks and visual elements may not be used in a manner that could create confusion regarding the existence of a relationship, collaboration, sponsorship or authorisation that does not exist."] },
        { type: "p", content: ["Reproduction, distribution, transformation, public communication, commercial exploitation or unauthorised use of such content is prohibited except where permitted by applicable law."] },
        { type: "p", content: ["Third-party trademarks, products, services or content appearing on the website belong to their respective owners."] },
      ],
    },
    {
      title: "5. Video games and third-party services",
      blocks: [
        { type: "p", content: ["Bravus Games may publish video games through third-party platforms, including Google Play and Apple App Store."] },
        { type: "p", content: ["Use of those platforms is also subject to their own terms of service, privacy policies and operating rules."] },
        { type: "p", content: ["Links from this website to third-party services do not imply that Bravus Games controls or is responsible for their systems, content or policies."] },
      ],
    },
    {
      title: "6. External links",
      blocks: [
        { type: "p", content: ["The website may contain links to app stores, social networks and other external websites."] },
        { type: "p", content: ["Bravus Games does not guarantee:"] },
        { type: "ul", items: [["the permanent availability of those services;"], ["the accuracy of their content;"], ["their security measures;"], ["or their privacy practices."]] },
        { type: "p", content: ["Each third-party provider is responsible for its own services."] },
      ],
    },
    {
      title: "7. Website availability",
      blocks: [
        { type: "p", content: ["Bravus Games makes reasonable efforts to keep the website available and up to date but cannot guarantee uninterrupted or error-free operation."] },
        { type: "p", content: ["Interruptions may occur due to:"] },
        { type: "ul", items: [["maintenance;"], ["updates;"], ["technical failures;"], ["provider incidents;"], ["force majeure;"], ["circumstances beyond the reasonable control of the owner."]] },
      ],
    },
    {
      title: "8. Limitation of liability",
      blocks: [
        { type: "p", content: ["Bravus Games shall not be liable for damages resulting exclusively from:"] },
        { type: "ul", items: [["use contrary to these terms;"], ["actions of third parties;"], ["failures of external services;"], ["unforeseen interruptions;"], ["malicious software introduced by third parties;"], ["circumstances beyond its reasonable control."]] },
        { type: "p", content: ["This shall apply without prejudice to any liability that cannot legally be excluded."] },
      ],
    },
    {
      title: "9. Security",
      blocks: [
        { type: "p", content: ["Reasonable measures are taken to protect the website and reduce technical risks, although no Internet-connected system can guarantee absolute security."] },
        { type: "p", content: ["Users should also apply appropriate security measures to their own devices."] },
      ],
    },
    {
      title: "10. Data protection",
      blocks: [
        { type: "p", content: ["The processing of personal data relating to the website and Bravus Games video games is governed by the ", { text: "Privacy Policy", href: "/en/privacy" }, "."] },
        { type: "p", content: ["For privacy-related enquiries:"] },
        { type: "p", content: [{ text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }] },
      ],
    },
    {
      title: "11. Changes",
      blocks: [
        { type: "p", content: ["Bravus Games may update this Legal Notice where necessary due to changes in:"] },
        { type: "ul", items: [["law;"], ["technology;"], ["operations;"], ["the website structure;"], ["or the services provided."]] },
        { type: "p", content: ["The current version will always be the one published on this page."] },
      ],
    },
    {
      title: "12. Applicable law",
      blocks: [
        { type: "p", content: ["This website is governed by Spanish law, without prejudice to mandatory consumer protection, data protection or private international law rules that may apply."] },
      ],
    },
  ],
},
  privacy: privacyEN,
  support: {
  title: "Support",
  updated: "Last updated: August 10, 2026",
  metaDescription: "Contact Bravus Games support for help with games, purchases, privacy or account deletion.",
  sections: [
    {
      title: "Need help?",
      blocks: [
        { type: "p", content: ["If you have a question or have encountered an issue in a Bravus Games title, contact:"] },
        { type: "p", content: [{ text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }] },
        { type: "p", content: ["To help us investigate your issue, please include where possible:"] },
        { type: "ul", items: [["the name of the game;"], ["your device;"], ["Android or iOS version;"], ["game version;"], ["a clear description of the issue;"], ["steps to reproduce it;"], ["screenshots where useful."]] },
        { type: "p", content: ["Please do not send passwords, payment card details or personal information that is not necessary for your request."] },
      ],
    },
    {
      title: "Purchases",
      blocks: [
        { type: "p", content: ["If your issue relates to a purchase, please tell us:"] },
        { type: "ul", items: [["the game;"], ["the platform;"], ["approximate date;"], ["the product purchased."]] },
        { type: "p", content: ["Do not send full payment card details."] },
      ],
    },
    {
      title: "Privacy",
      blocks: [
        { type: "p", content: ["For requests relating to ", { text: "privacy or personal data", href: "/en/privacy" }, ":"] },
        { type: "p", content: [{ text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }] },
      ],
    },
    {
      title: "Account deletion",
      blocks: [
        { type: "p", content: ["If a Bravus Games title allows users to create an account, this page will provide the necessary instructions to request:"] },
        { type: "ul", items: [["deletion of the account;"], ["deletion of associated data;"], ["information about any data that must legally be retained."]] },
        { type: "p", content: ["Bravus Games currently has no published games with user account functionality. This section will be updated where necessary."] },
      ],
    },
  ],
},
} satisfies Record<LegalKey, LegalDocument | typeof privacyEN>;
