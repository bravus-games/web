import type { PrivacyDocument } from "../types";

export const privacyES: PrivacyDocument = {
  title: "Política de Privacidad",
  updated: "Última actualización: 16 de diciembre de 2026",
  metaDescription:
    "Consulta cómo Bravus Games trata y protege los datos personales en su web y videojuegos.",
  gamesHeading: "Privacidad por videojuego",
  gamesDescription:
    "Consulta los datos y tratamientos específicos de cada juego de Bravus Games.",
  emptyGamesMessage: "Todavía no hay fichas de videojuegos publicadas.",
  commonSections: [
    {
      title: "Información común",
      blocks: [
        { type: "h3", text: "Responsable del tratamiento" },
        {
          type: "ul",
          items: [
            ["Responsable: Higinio Suárez de Rada"],
            ["Nombre comercial: Bravus Games"],
            ["País: España"],
            [
              "Correo electrónico: ",
              {
                text: "hello@bravusgames.com",
                href: "mailto:hello@bravusgames.com",
              },
            ],
          ],
        },
        { type: "h3", text: "Ámbito" },
        {
          type: "p",
          content: [
            "Esta política se aplica a la web corporativa de Bravus Games, a las comunicaciones que mantenemos con las personas que nos contactan y a los videojuegos del estudio que se describen en sus respectivas fichas de privacidad. Cada ficha identifica los tratamientos propios de ese juego.",
          ],
        },
        { type: "h3", text: "Web corporativa, Vercel y comunicaciones" },
        {
          type: "p",
          content: [
            "La web corporativa está alojada en Vercel. Para servir y proteger la web, Vercel y otros proveedores de infraestructura pueden procesar datos técnicos de la conexión, como dirección IP, fecha y hora, navegador, sistema operativo, URL solicitada y eventos técnicos. Su finalidad es prestar y proteger la web; la base jurídica es el interés legítimo en mantener disponible y segura la infraestructura, cuando proceda. Vercel indica que puede procesar información en Estados Unidos y otras jurisdicciones. Consulta su ",
            { text: "Aviso de Privacidad", href: "https://vercel.com/legal/privacy-notice", external: true },
            " y su ",
            { text: "acuerdo de tratamiento de datos", href: "https://vercel.com/legal/dpa", external: true },
            ".",
          ],
        },
        {
          type: "p",
          content: [
            "Si escribes a ",
            {
              text: "hello@bravusgames.com",
              href: "mailto:hello@bravusgames.com",
            },
            ", podemos recibir tu nombre, dirección de correo, contenido del mensaje, archivos adjuntos e información que decidas facilitarnos. Tratamos esos datos para responder y gestionar la consulta. La base jurídica será la atención de medidas precontractuales o de la relación solicitada, el cumplimiento de obligaciones legales y, cuando corresponda, el interés legítimo en gestionar comunicaciones y proteger el servicio. Conservaremos las consultas durante el tiempo necesario para responder y gestionarlas y, después, durante el plazo necesario para atender posibles responsabilidades.",
          ],
        },
        {
          type: "p",
          content: [
            "No se venden datos personales. Los proveedores de infraestructura aplican sus propios avisos y condiciones al tratamiento técnico necesario para prestar el servicio.",
          ],
        },
        { type: "h3", text: "Seguridad" },
        {
          type: "p",
          content: [
            "Bravus Games adopta medidas técnicas y organizativas razonables, atendiendo al riesgo, para proteger los datos frente al acceso no autorizado, pérdida, alteración, divulgación o destrucción. Ningún sistema conectado a Internet puede garantizar una seguridad absoluta.",
          ],
        },
        { type: "h3", text: "Menores" },
        {
          type: "p",
          content: [
            "Bravus Games puede publicar videojuegos para público general. Cuando un juego pueda ser utilizado por menores, su diseño y tratamiento de datos se revisarán específicamente. Si un tratamiento requiere consentimiento y resulta aplicable la normativa española sobre consentimiento de menores, se adoptarán las medidas correspondientes. No solicitaremos conscientemente datos innecesarios de menores.",
          ],
        },
        { type: "h3", text: "Derechos, supresión y reclamaciones" },
        {
          type: "p",
          content: [
            "Puedes solicitar, cuando resulte aplicable, el acceso, rectificación, supresión, oposición, limitación del tratamiento, portabilidad o retirada del consentimiento. También puedes pedir la supresión de datos asociados a un videojuego. Escribe a ",
            {
              text: "hello@bravusgames.com",
              href: "mailto:hello@bravusgames.com",
            },
            ". Incluye la información necesaria para localizar los datos, sin enviar secretos de acceso. Podremos pedir información adicional solo cuando sea necesaria para verificar tu identidad.",
          ],
        },
        {
          type: "p",
          content: [
            "Si consideras que se han vulnerado tus derechos, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD). Los proveedores pueden conservar copias o registros sujetos a sus propios plazos, que se indican cuando se conocen en la ficha correspondiente.",
          ],
        },
        { type: "h3", text: "Actualizaciones" },
        {
          type: "p",
          content: [
            "Actualizaremos esta política cuando cambien los tratamientos, proveedores, funcionalidades o requisitos legales. La fecha de actualización figura al inicio. La información de cada juego se revisará para reflejar su funcionamiento real y mantenerla alineada con la información de la tienda, incluida Google Play cuando corresponda.",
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
      iconAlt: "Icono de Impostor One",
      platform: "Android · Google Play",
      productLine: "Bravus Games",
      summary: [
        { label: "Cuenta", value: "No requiere cuenta ni registro" },
        { label: "Offline", value: "Partidas y preferencias locales" },
        { label: "Online", value: "Supabase · Database y Realtime" },
        {
          label: "Privacidad",
          value: "Sin anuncios, compras, analítica ni informes de fallos",
        },
      ],
      sections: [
        {
          title: "Datos tratados, finalidades y bases jurídicas",
          blocks: [
            {
              type: "p",
              content: [
                "Para alojar y sincronizar una partida online se tratan el nombre o alias, avatar, identificadores de jugador, sala y sesión, código de sala, roles, palabras, votos, puntuaciones y estado de la partida. Se utilizan para crear, mantener y sincronizar la partida, mostrarla a sus participantes y proteger el acceso a ella. Los participantes pueden ver los datos públicos de su partida; la información de rol o palabra se muestra según las reglas del juego a quien corresponda.",
              ],
            },
            {
              type: "p",
              content: [
                "La base jurídica del tratamiento necesario para ofrecer las funciones online y guardar partidas y preferencias offline solicitadas por el jugador es la ejecución de esa funcionalidad (art. 6.1.b RGPD). Las medidas técnicas para autorizar el acceso y evitar usos indebidos se apoyan, cuando corresponda, en el interés legítimo de mantener un servicio seguro y operativo (art. 6.1.f RGPD). La gestión de solicitudes y obligaciones aplicables se basa en el cumplimiento de obligaciones legales (art. 6.1.c RGPD). Las bases y derechos se interpretan conforme al RGPD y a la normativa española aplicable, incluida la LOPDGDD.",
              ],
            },
          ],
        },
        {
          title: "Almacenamiento local y funcionalidades online",
          blocks: [
            {
              type: "p",
              content: [
                "En modo offline, las partidas y preferencias se guardan en el dispositivo y no se sincronizan con el backend. Permanecen allí hasta que se borren los datos de la aplicación o se desinstale.",
              ],
            },
            {
              type: "p",
              content: [
                "La aplicación conserva un token en el dispositivo y el backend conserva su hash para autorizar operaciones; el token no se guarda en claro en el backend. La conexión online transmite a Supabase los datos necesarios para la partida.",
              ],
            },
          ],
        },
        {
          title: "Proveedores y transferencias internacionales",
          blocks: [
            {
              type: "p",
              content: [
                "Supabase proporciona la infraestructura de base de datos y Realtime. La región principal del proyecto es Central EU (Frankfurt), Alemania. Supabase indica que algunos metadatos, registros técnicos, telemetría y datos de soporte pueden procesarse fuera de la región seleccionada. Consulta su ",
                {
                  text: "Política de Privacidad",
                  href: "https://supabase.com/privacy",
                  external: true,
                },
                ", la ",
                { text: "información sobre residencia y transferencias de datos", href: "https://supabase.com/legal/privacy-resources/data-residency-and-transfers-faq", external: true },
                " y su ",
                { text: "acuerdo de tratamiento de datos", href: "https://supabase.com/legal/customer-resources/data-processing-addendum", external: true },
                ".",
              ],
            },
          ],
        },
        {
          title: "Conservación y eliminación",
          blocks: [
            {
              type: "p",
              content: [
                "Las salas vacías se eliminan a las 6 horas. Las salas ocupadas se eliminan tras 24 horas sin cambios efectivos. Una tarea de limpieza se ejecuta cada 15 minutos y la eliminación incluye en cascada los jugadores asociados.",
              ],
            },
            {
              type: "p",
              content: [
                "Estos plazos se aplican a las salas y jugadores asociados de la aplicación; no establecen períodos para registros técnicos u otros datos que gestione el proveedor. El token local puede eliminarse al borrar los datos de la aplicación. Para solicitar la supresión de datos online, contacta con Bravus Games en la dirección indicada en la sección común e incluye el código de sala o la información necesaria para localizar los datos, sin enviar secretos de acceso.",
              ],
            },
          ],
        },
        {
          title: "Particularidades del juego",
          blocks: [
            {
              type: "p",
              content: [
                "El juego no incluye chat, voz, geolocalización ni acceso a contactos. La comunicación online usa HTTPS/WSS; el acceso a datos se limita mediante RLS y autorización de operaciones a través de RPC/token.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
