import type { PrivacyDocument } from "../types";

export const privacyEN: PrivacyDocument = {
  title: "Privacy Policy",
  updated: "Last updated: December 16, 2026",
  metaDescription:
    "Learn how Bravus Games processes and protects personal data on its website and in its video games.",
  gamesHeading: "Privacy by video game",
  gamesDescription:
    "Review the data and processing specific to each Bravus Games title.",
  emptyGamesMessage: "There are no published game entries yet.",
  commonSections: [
    {
      title: "Common information",
      blocks: [
        { type: "h3", text: "Data controller" },
        {
          type: "ul",
          items: [
            ["Controller: Higinio Suárez de Rada"],
            ["Trading name: Bravus Games"],
            ["Country: Spain"],
            [
              "Email: ",
              {
                text: "hello@bravusgames.com",
                href: "mailto:hello@bravusgames.com",
              },
            ],
          ],
        },
        { type: "h3", text: "Scope" },
        {
          type: "p",
          content: [
            "This policy applies to the Bravus Games corporate website, communications with people who contact us, and the studio's video games described in their respective privacy entries. Each entry identifies the processing specific to that game.",
          ],
        },
        { type: "h3", text: "Corporate website, Vercel and communications" },
        {
          type: "p",
          content: [
            "The corporate website is hosted on Vercel. To deliver and protect the website, Vercel and other infrastructure providers may process technical connection data such as IP address, date and time, browser, operating system, requested URL and technical events. The purpose is to deliver and protect the website; where applicable, the legal basis is our legitimate interest in keeping the infrastructure available and secure. Vercel states that it may process information in the United States and other jurisdictions. See its ",
            { text: "Privacy Notice", href: "https://vercel.com/legal/privacy-notice", external: true },
            " and ",
            { text: "Data Processing Addendum", href: "https://vercel.com/legal/dpa", external: true },
            ".",
          ],
        },
        {
          type: "p",
          content: [
            "If you email ",
            {
              text: "hello@bravusgames.com",
              href: "mailto:hello@bravusgames.com",
            },
            ", we may receive your name, email address, message, attachments and information you choose to provide. We process this data to respond to and manage your enquiry. The legal basis is taking pre-contractual steps or managing the relationship you requested, complying with legal obligations and, where applicable, our legitimate interest in managing communications and protecting the service. We retain enquiries for as long as needed to respond and manage them, and afterwards for as long as needed to address potential liabilities.",
          ],
        },
        {
          type: "p",
          content: [
            "Personal data is not sold. Infrastructure providers apply their own notices and terms to technical processing needed to provide the service.",
          ],
        },
        { type: "h3", text: "Security" },
        {
          type: "p",
          content: [
            "Bravus Games adopts reasonable technical and organisational measures, taking risk into account, to protect data against unauthorised access, loss, alteration, disclosure or destruction. No system connected to the Internet can guarantee absolute security.",
          ],
        },
        { type: "h3", text: "Children" },
        {
          type: "p",
          content: [
            "Bravus Games may publish video games for a general audience. Where a game may be used by children, its design and data processing will be reviewed specifically. If processing requires consent and Spanish rules on children's consent apply, the necessary measures will be adopted. We will not knowingly request unnecessary personal data from children.",
          ],
        },
        { type: "h3", text: "Rights, deletion and complaints" },
        {
          type: "p",
          content: [
            "Where applicable, you may request access, rectification, erasure, objection, restriction of processing, portability or withdrawal of consent. You may also request deletion of data associated with a video game. Email ",
            {
              text: "hello@bravusgames.com",
              href: "mailto:hello@bravusgames.com",
            },
            ". Include the information needed to locate the data, but do not send access secrets. We may request additional information only where needed to verify your identity.",
          ],
        },
        {
          type: "p",
          content: [
            "If you believe your rights have been infringed, you may lodge a complaint with the Spanish Data Protection Agency (Agencia Española de Protección de Datos — AEPD). Providers may retain backups or logs under their own periods, which are stated in the relevant entry where known.",
          ],
        },
        { type: "h3", text: "Updates" },
        {
          type: "p",
          content: [
            "We will update this policy when processing, providers, features or legal requirements change. The update date appears at the beginning. Information for each game will be reviewed to reflect how it actually works and to keep it aligned with store information, including Google Play where applicable.",
          ],
        },
      ],
    },
  ],
  games: [
    {
      id: "impostor-one",
      name: "Impostor One",
      version: "v1.0.0",
      icon: "/images/games/el-impostor.svg",
      iconAlt: "Impostor One icon",
      platform: "Android · Google Play",
      productLine: "Bravus Games",
      summary: [
        { label: "Account", value: "No account or registration required" },
        { label: "Offline", value: "Games and preferences stored locally" },
        { label: "Online", value: "Supabase · Database and Realtime" },
        {
          label: "Privacy",
          value: "No ads, purchases, analytics or crash reporting",
        },
      ],
      sections: [
        {
          title: "Data, purposes and legal bases",
          blocks: [
            {
              type: "p",
              content: [
                "To host and synchronise an online game, the app processes a name or alias, avatar, player, room and session identifiers, room code, roles, words, votes, scores and game state. These are used to create, maintain and synchronise the game, show it to its participants and protect access to it. Participants can see the public data for their game; role or word information is shown to the relevant participant according to the game rules.",
              ],
            },
            {
              type: "p",
              content: [
                "The legal basis for processing needed to provide online features and save games and preferences offline at the player's request is performance of that functionality (GDPR Article 6(1)(b)). Technical measures to authorise access and prevent misuse are based, where applicable, on the legitimate interest in keeping the service secure and operational (Article 6(1)(f)). Handling requests and applicable legal duties are based on compliance with legal obligations (Article 6(1)(c)). These bases and rights are applied in accordance with the GDPR and applicable Spanish law, including the LOPDGDD.",
              ],
            },
          ],
        },
        {
          title: "Local storage and online features",
          blocks: [
            {
              type: "p",
              content: [
                "In offline mode, games and preferences are stored on the device and are not synchronised to the backend. They remain there until app data is cleared or the app is uninstalled.",
              ],
            },
            {
              type: "p",
              content: [
                "The app stores a token on the device and the backend stores its hash to authorise operations; the token is not stored in clear text in the backend. Online play transmits the data needed for the game to Supabase.",
              ],
            },
          ],
        },
        {
          title: "Providers and international transfers",
          blocks: [
            {
              type: "p",
              content: [
                "Supabase provides database and Realtime infrastructure. The project's primary region is Central EU (Frankfurt), Germany. Supabase states that some metadata, technical logs, telemetry and support data may be processed outside the selected region. See its ",
                {
                  text: "Privacy Policy",
                  href: "https://supabase.com/privacy",
                  external: true,
                },
                ", its ",
                { text: "Data Residency and Transfers information", href: "https://supabase.com/legal/privacy-resources/data-residency-and-transfers-faq", external: true },
                " and its ",
                { text: "Data Processing Addendum", href: "https://supabase.com/legal/customer-resources/data-processing-addendum", external: true },
                ".",
              ],
            },
          ],
        },
        {
          title: "Retention and deletion",
          blocks: [
            {
              type: "p",
              content: [
                "Empty rooms are deleted after 6 hours. Occupied rooms are deleted after 24 hours without effective changes. A cleanup task runs every 15 minutes and deletion cascades to associated players.",
              ],
            },
            {
              type: "p",
              content: [
                "These periods apply to rooms and associated players in the app; they do not set retention periods for technical logs or other data handled by the provider. The local token can be removed by clearing app data. To request deletion of online data, contact Bravus Games at the address in the common section and include the room code or information needed to locate the data, but do not send access secrets.",
              ],
            },
          ],
        },
        {
          title: "Game-specific details",
          blocks: [
            {
              type: "p",
              content: [
                "The game has no chat, voice, geolocation or access to contacts. Online communications use HTTPS/WSS; access to data is restricted through RLS and operation authorisation via RPC/token.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
