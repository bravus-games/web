import type { PrivacyDocument } from "../types";

export const privacyEN: PrivacyDocument = {
  title: "Privacy Policy",
  updated: "Last updated: December 25, 2026",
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
            "We will update this policy when the data, purposes or providers involved in processing change, or when legal requirements change. The update date appears at the beginning. Each game's entry will reflect how it actually works and stay aligned with store information, including Google Play where applicable.",
          ],
        },
      ],
    },
  ],
  games: [
    {
      id: "impostor-one",
      name: "Impostor One",
      icon: "/images/games/impostor-one-play-icon-512.png",
      iconAlt: "Impostor One icon",
      sections: [
        {
          title: "Data, use and legal basis",
          blocks: [
            {
              type: "p",
              content: [
                "Impostor One requires no account or registration, has no ads or purchases, and does not include built-in usage analytics or crash reporting tools. To create and synchronise online games, it processes a name or alias, avatar, player, room and session identifiers, room code, roles, words, votes, scores and game state. This data is used to manage and display the game to its participants and protect access. Participants see public game data; roles and words are shown according to the game rules.",
              ],
            },
            {
              type: "p",
              content: [
                "The legal basis for processing needed to provide online features and save games and preferences offline at the player's request is performance of that functionality (GDPR Article 6(1)(b)). Technical measures to authorise access, prevent misuse and diagnose issues are based, where applicable, on the legitimate interest in keeping the service secure and operational (Article 6(1)(f)). Handling requests and applicable legal duties are based on compliance with legal obligations (Article 6(1)(c)). These bases and rights are applied in accordance with the GDPR and applicable Spanish law, including the LOPDGDD.",
              ],
            },
          ],
        },
        {
          title: "Local and online data",
          blocks: [
            {
              type: "p",
              content: [
                "Offline games and preferences are stored on the device and are not synchronised to the server. Clear app data or uninstall the app to delete them.",
              ],
            },
            {
              type: "p",
              content: [
                "For online games, the app stores a session key (token) on the device. The server stores a cryptographic fingerprint of that key, not the key itself. Clearing app data also deletes the local token.",
              ],
            },
          ],
        },
        {
          title: "Provider and international transfers",
          blocks: [
            {
              type: "p",
              content: [
                "Online games use Supabase for the database and real-time synchronisation. The project's primary region is Frankfurt, Germany. Supabase states that some technical and support data may be processed outside that region. See its ",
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
            {
              type: "p",
              content: [
                "When you use Online mode, the Supabase API gateway logs technical connection data: IP address, approximate location inferred from the IP address (country, region and city), user agent (browser or web component information), TLS fingerprint (JA4), request and trace identifiers, server response time and HTTP status code. These logs help operate and protect the online service, detect unusual traffic and diagnose errors or performance issues. The standard API log retention period on Supabase’s Free plan is 24 hours.",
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
                "Empty rooms expire after 6 hours and occupied rooms after 24 hours without effective changes. They are deleted in the next scheduled cleanup, which runs every 15 minutes, if the service is operating. Associated players are deleted as well.",
              ],
            },
            {
              type: "p",
              content: [
                "These periods apply to the app's rooms and players, not other provider data. To request deletion of online data, email the address in the common section and include the room code. Do not send access keys.",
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
                "The game works without chat, voice, location permissions or access to contacts. Online communications are encrypted in transit. Database rules restrict access to data, and server operations require authorisation with a token.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "pueblo-de-lobos",
      name: "Pueblo de lobos",
      icon: "/images/games/pueblo-de-lobos-play-icon-512.png",
      iconAlt: "Pueblo de lobos icon",
      sections: [
        {
          title: "Data and local storage",
          blocks: [
            {
              type: "p",
              content: [
                "Pueblo de lobos is played on one mobile device and does not require an account or registration. To create and resume games, the app stores on the device the names entered and their order, role setup and assignments, each player's status, confirmed night actions, votes, game phases and nights, eliminations and the outcome. It also stores your language and sound preferences. The app does not ask for contact details or create profiles.",
              ],
            },
            {
              type: "p",
              content: [
                "Game data is not sent to or synchronised with a server. The app has no account service, online games, analytics, advertising or crash-reporting service. It uses Capacitor to run as an Android app, along with interface libraries; it does not integrate analytics, advertising, account, crash-reporting or remote-storage SDKs that receive game data.",
              ],
            },
          ],
        },
        {
          title: "Network and privacy page",
          blocks: [
            {
              type: "p",
              content: [
                "The app does not transmit names, roles, votes or game state. If you open this policy from the app, your device loads bravusgames.com. That website is hosted on Vercel and may process technical connection data to deliver and protect the page, as explained in the common section of this policy.",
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
                "Game data and preferences remain on the device until deleted. On Android, you can remove them in your device settings, in Pueblo de lobos app information, using the option to clear app data, or by uninstalling the app. If you play in a browser, clear the site's data in that browser's settings. This also deletes saved names, role setup and game progress. The app keeps no online copy of the game.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "mentalidad-de-oveja",
      name: "Mentalidad de Oveja",
      icon: "/images/games/mentalidad-de-oveja-play-icon-512.png",
      iconAlt: "Mentalidad de Oveja icon",
      sections: [
        {
          title: "Data and local storage",
          blocks: [
            {
              type: "p",
              content: [
                "Last updated: December 25, 2026. Mentalidad de Oveja is played on one mobile device and does not require an account or registration. The app does not send player names, avatars, votes, scores, questions or game state to a server. It does not include advertising, usage analytics or crash reporting.",
              ],
            },
            {
              type: "p",
              content: [
                "The game remains in the device's memory while it is open. The app stores language, sound and vibration preferences locally on the device, and the history of questions used during a session in the browser or web component's session storage. This data is not synchronised with Bravus Games or a server.",
              ],
            },
          ],
        },
        {
          title: "External features you choose to use",
          blocks: [
            {
              type: "p",
              content: [
                "If you choose to rate the game or open a store listing, your device connects to Google Play (",
                { text: "Mentalidad de Oveja listing", href: "https://play.google.com/store/apps/details?id=com.bravusgames.mentalidaddeoveja", external: true },
                ") or the ",
                { text: "Apple App Store", href: "https://www.apple.com/app-store/", external: true },
                ". If you share the game, the app opens the system share sheet with a public link. If you send feedback, it opens your email app with the app language and browser or device information prefilled in a draft. These providers process the data they receive under their own policies. Bravus Games does not receive a copy of store activity, shared content or email unless you send it to us.",
              ],
            },
            {
              type: "p",
              content: [
                "When you open this policy, your device loads bravusgames.com. The website is hosted on Vercel and may process technical connection data to deliver and protect the page, as explained in the common information section of this policy.",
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
                "Game progress is cleared when you close or reload the app. Local preferences remain until you clear app or site data, or uninstall the app. The session question history is removed when you close the tab or end the web component session. Bravus Games does not keep an online copy of the game.",
              ],
            },
            {
              type: "p",
              content: [
                "For privacy enquiries, email ",
                { text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" },
                ". You may exercise the rights available under applicable law as described in the common section of this policy.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
