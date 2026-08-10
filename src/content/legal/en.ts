import type { LegalDocument, LegalKey } from "./types";

export const legalDocumentsEn: Record<LegalKey, LegalDocument> = {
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
  privacy: {
  title: "Privacy Policy",
  updated: "Last updated: August 10, 2026",
  metaDescription: "Learn how Bravus Games processes and protects personal data relating to website visitors, players and people who contact us.",
  sections: [
    {
      title: "1. Introduction",
      blocks: [
        { type: "p", content: ["At Bravus Games, we want users to clearly understand what happens to their personal data."] },
        { type: "p", content: ["This Privacy Policy explains how personal information may be processed through:"] },
        { type: "ul", items: [[{ text: "www.bravusgames.com", href: "https://www.bravusgames.com", external: true }, ";"], ["our communications;"], ["video games published under the Bravus Games brand;"], ["and services related to those games."]] },
        { type: "p", content: ["This information will be updated whenever the services or technologies actually used change."] },
      ],
    },
    {
      title: "2. Data controller",
      blocks: [
        { type: "ul", items: [["Controller: Higinio Suárez de Rada"], ["Trading name: Bravus Games / Bravus Games Studio"], ["Tax ID (NIF): 51104005Y"], ["Address: C/ Serrano, 145, 28002 Madrid, Spain"], ["Email: ", { text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }]] },
      ],
    },
    {
      title: "3. Scope",
      blocks: [
        { type: "p", content: ["This policy may apply to:"] },
        { type: "ul", items: [["website users;"], ["people who contact Bravus Games;"], ["players;"], ["people requesting support;"], ["users of future player accounts;"], ["and other individuals whose data may lawfully be processed in connection with our services."]] },
      ],
    },
    {
      title: "4. Information currently processed through the website",
      blocks: [
        { type: "p", content: ["The website currently does not provide user accounts or forms that store information directly in our own database."] },
        { type: "p", content: ["If you contact:"] },
        { type: "p", content: [{ text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }] },
        { type: "p", content: ["we may receive:"] },
        { type: "ul", items: [["your name;"], ["email address;"], ["the content of your message;"], ["attachments;"], ["technical information you choose to provide;"], ["any other information you voluntarily include in your communication."]] },
        { type: "p", content: ["Please do not send sensitive personal information that is not necessary for us to deal with your request."] },
      ],
    },
    {
      title: "5. Technical data",
      blocks: [
        { type: "p", content: ["As with most web services, certain infrastructure providers may process technical data required to deliver, protect and operate the website."] },
        { type: "p", content: ["Depending on the infrastructure actually used, this information may include:"] },
        { type: "ul", items: [["IP address;"], ["access date and time;"], ["browser;"], ["operating system;"], ["basic device information;"], ["requested URL;"], ["technical logs;"], ["security events."]] },
        { type: "p", content: ["The actual processing will depend on the effective configuration of the services used."] },
        { type: "p", content: ["This clause does not mean that tracking technologies are being used where they have not actually been implemented."] },
      ],
    },
    {
      title: "6. Purposes of processing",
      blocks: [
        { type: "p", content: ["Depending on the context, personal data may be processed for the following purposes:"] },
        { type: "h3", text: "Communications" },
        { type: "p", content: ["To respond to enquiries, messages and requests."] },
        { type: "h3", text: "Support" },
        { type: "p", content: ["To investigate bugs or issues reported by players."] },
        { type: "h3", text: "Operation of future games" },
        { type: "p", content: ["Where required by a particular title, data may be processed for features such as:"] },
        { type: "ul", items: [["accounts;"], ["progress;"], ["synchronisation;"], ["leaderboards;"], ["multiplayer;"], ["purchases;"], ["support;"], ["security."]] },
        { type: "h3", text: "Security and abuse prevention" },
        { type: "p", content: ["To detect:"] },
        { type: "ul", items: [["fraud;"], ["unauthorised access;"], ["manipulation;"], ["abusive behaviour;"], ["technical incidents."]] },
        { type: "h3", text: "Product improvement" },
        { type: "p", content: ["If analytics services are lawfully introduced, we may obtain aggregated or individual information, depending on the tool used, in order to understand performance and improve our games."] },
        { type: "h3", text: "Legal compliance" },
        { type: "p", content: ["To comply with legal obligations, authority requests or the exercise of legal rights."] },
      ],
    },
    {
      title: "7. Legal bases",
      blocks: [
        { type: "p", content: ["The legal basis will depend on each particular processing activity."] },
        { type: "p", content: ["It may include:"] },
        { type: "ul", items: [["performance of a contract or pre-contractual measures;"], ["the user's consent;"], ["compliance with a legal obligation;"], ["legitimate interests, where applicable and where the user's rights do not override those interests."]] },
      ],
    },
    {
      title: "8. Future games and apps",
      blocks: [
        { type: "p", content: ["Each game may use different technologies and services."] },
        { type: "p", content: ["Depending on the title, processing may involve:"] },
        { type: "ul", items: [["user identifiers;"], ["account or profile data;"], ["email address;"], ["device identifiers;"], ["advertising ID;"], ["game progress;"], ["gameplay statistics;"], ["purchases;"], ["advertising interactions;"], ["crashes;"], ["performance data;"], ["notifications;"], ["approximate country or region;"], ["support data;"], ["anti-fraud data;"], ["information required for online features."]] },
        { type: "p", content: ["The fact that a category is mentioned here does not mean that it is currently collected or that it will be collected by every Bravus Games title."] },
        { type: "p", content: ["Before each app is released, this policy and the information provided through the relevant app store will be reviewed to reflect the app's actual behaviour."] },
      ],
    },
    {
      title: "9. Third-party services and SDKs",
      blocks: [
        { type: "p", content: ["Our games may in the future integrate specialised providers."] },
        { type: "p", content: ["These may include providers of:"] },
        { type: "ul", items: [["hosting;"], ["databases;"], ["authentication;"], ["analytics;"], ["advertising;"], ["attribution;"], ["storage;"], ["crash reporting;"], ["communications;"], ["notifications;"], ["payments;"], ["cloud services;"], ["security."]] },
        { type: "p", content: ["Providers will only be identified as active providers in this policy when they are actually used."] },
        { type: "p", content: ["Where appropriate, the services used by each released game and their purpose will be disclosed."] },
      ],
    },
    {
      title: "10. Advertising",
      blocks: [
        { type: "p", content: ["Some games may in the future be monetised through advertising."] },
        { type: "p", content: ["Where advertising is used:"] },
        { type: "ul", items: [["the relevant platform will be documented;"], ["personalised or non-personalised advertising will be identified where applicable;"], ["use of advertising identifiers will be reviewed;"], ["consent will be obtained where legally required;"], ["Google Play and Apple declarations will be updated accordingly."]] },
        { type: "p", content: ["This section does not mean that advertising is currently being used."] },
      ],
    },
    {
      title: "11. Analytics and diagnostics",
      blocks: [
        { type: "p", content: ["Some games may use tools designed to:"] },
        { type: "ul", items: [["analyse sessions;"], ["detect errors;"], ["measure performance;"], ["obtain usage statistics;"], ["study retention;"], ["improve the user experience."]] },
        { type: "p", content: ["Where such tools are used, the relevant provider and actual processing will be identified."] },
      ],
    },
    {
      title: "12. Purchases",
      blocks: [
        { type: "p", content: ["Where games include in-app purchases, payments will normally be processed by the relevant platform, such as Google Play or Apple."] },
        { type: "p", content: ["Bravus Games may receive transaction-related information necessary to manage:"] },
        { type: "ul", items: [["purchased content;"], ["restorations;"], ["support issues;"], ["fraud prevention."]] },
        { type: "p", content: ["We will not necessarily receive the user's complete financial information."] },
      ],
    },
    {
      title: "13. User accounts",
      blocks: [
        { type: "p", content: ["If a game allows users to create an account in the future, users will be informed about:"] },
        { type: "ul", items: [["required data;"], ["purposes;"], ["retention;"], ["authentication;"], [{ text: "account deletion", href: "/en/support" }, ";"], ["related processing."]] },
      ],
    },
    {
      title: "14. Children",
      blocks: [
        { type: "p", content: ["Bravus Games may publish video games intended for a general audience."] },
        { type: "p", content: ["Where a game may be used by children, its design, advertising, SDKs and data processing will be reviewed specifically before release."] },
        { type: "p", content: ["Where consent is required and Spanish rules regarding children's consent apply, the necessary measures will be adopted."] },
        { type: "p", content: ["We will not knowingly request unnecessary personal information from children."] },
      ],
    },
    {
      title: "15. Recipients",
      blocks: [
        { type: "p", content: ["Personal data will not be sold to third parties."] },
        { type: "p", content: ["Data may only be disclosed or made available to third parties where there is a valid legal basis, for example:"] },
        { type: "ul", items: [["providers necessary to operate the service;"], ["distribution platforms;"], ["support providers;"], ["competent authorities;"], ["professional advisers where legally required."]] },
        { type: "p", content: ["Providers acting on behalf of Bravus Games will be subject to the relevant contractual obligations where required."] },
      ],
    },
    {
      title: "16. International data transfers",
      blocks: [
        { type: "p", content: ["Some technology providers may operate outside the European Economic Area."] },
        { type: "p", content: ["Where an international transfer of personal data takes place, an appropriate legal mechanism will be used, such as:"] },
        { type: "ul", items: [["an adequacy decision;"], ["Standard Contractual Clauses;"], ["other safeguards recognised by applicable law."]] },
      ],
    },
    {
      title: "17. Retention periods",
      blocks: [
        { type: "p", content: ["Personal data will be retained only for as long as necessary for the relevant purpose."] },
        { type: "p", content: ["For example:"] },
        { type: "h3", text: "Enquiries" },
        { type: "p", content: ["For the time necessary to respond to and manage the request and subsequently for as long as required to address potential legal liabilities."] },
        { type: "h3", text: "Account data" },
        { type: "p", content: ["For as long as the account remains active and afterwards for the applicable legal retention periods."] },
        { type: "h3", text: "Technical data" },
        { type: "p", content: ["For the retention periods defined by each provider and configuration, applying data minimisation principles."] },
        { type: "h3", text: "Legal obligations" },
        { type: "p", content: ["For the period required by applicable law."] },
      ],
    },
    {
      title: "18. Security",
      blocks: [
        { type: "p", content: ["Bravus Games will adopt reasonable technical and organisational measures, taking into account the level of risk, to reduce situations such as:"] },
        { type: "ul", items: [["unauthorised access;"], ["loss;"], ["alteration;"], ["disclosure;"], ["destruction."]] },
        { type: "p", content: ["Security measures will be reviewed as the complexity of our services increases."] },
      ],
    },
    {
      title: "19. Your rights",
      blocks: [
        { type: "p", content: ["Where applicable, you may exercise your rights to:"] },
        { type: "ul", items: [["access;"], ["rectification;"], ["erasure;"], ["objection;"], ["restriction;"], ["portability;"], ["withdrawal of consent."]] },
        { type: "p", content: ["Contact:"] },
        { type: "p", content: [{ text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }] },
        { type: "p", content: ["Please include the information necessary to identify and handle your request."] },
        { type: "p", content: ["We may request additional information only where necessary to verify your identity."] },
      ],
    },
    {
      title: "20. Complaints",
      blocks: [
        { type: "p", content: ["If you believe your data protection rights have been infringed, you may lodge a complaint with the Spanish Data Protection Agency (Agencia Española de Protección de Datos — AEPD)."] },
      ],
    },
    {
      title: "21. Automated decision-making",
      blocks: [
        { type: "p", content: ["Bravus Games does not currently declare that it carries out automated decision-making producing significant legal effects on users."] },
        { type: "p", content: ["If this changes, users will be informed in accordance with applicable law."] },
      ],
    },
    {
      title: "22. Sale of personal data",
      blocks: [
        { type: "p", content: ["Bravus Games does not sell users' personal data."] },
      ],
    },
    {
      title: "23. Changes to this policy",
      blocks: [
        { type: "p", content: ["We will update this policy whenever there are changes to:"] },
        { type: "ul", items: [["our games;"], ["the personal data processed;"], ["our providers;"], ["monetisation;"], ["features;"], ["applicable law;"], ["Google Play or Apple policies."]] },
        { type: "p", content: ["The latest update date will always be displayed at the beginning or end of the document."] },
      ],
    },
  ],
},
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
};
