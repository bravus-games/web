import type { PrivacyDocument } from "../types";

export const privacyES: PrivacyDocument = {
  title: "Política de Privacidad",
  updated: "Última actualización: 25 de diciembre de 2026",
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
            "Actualizaremos esta política cuando cambien los datos, finalidades o proveedores del tratamiento, o los requisitos legales. La fecha de actualización figura al inicio. La ficha de cada juego se mantendrá alineada con su funcionamiento real y con la información de la tienda, incluida Google Play cuando corresponda.",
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
      iconAlt: "Icono de Impostor One",
      sections: [
        {
          title: "Datos, uso y base jurídica",
          blocks: [
            {
              type: "p",
              content: [
                "Impostor One no requiere cuenta ni registro, no incluye anuncios ni compras y no integra herramientas de analítica de uso ni de informes de fallos. Para crear y sincronizar partidas online, trata el nombre o alias, avatar, identificadores del jugador, sala y sesión, código de sala, roles, palabras, votos, puntuaciones y estado de la partida. Estos datos se usan para gestionar y mostrar la partida a sus participantes y proteger el acceso. Los participantes ven los datos públicos; los roles y palabras se muestran según las reglas del juego.",
              ],
            },
            {
              type: "p",
              content: [
                "La base jurídica del tratamiento necesario para ofrecer las funciones online y guardar partidas y preferencias offline solicitadas por el jugador es la ejecución de esa funcionalidad (art. 6.1.b RGPD). Las medidas técnicas para autorizar el acceso, evitar usos indebidos y diagnosticar incidencias se apoyan, cuando corresponda, en el interés legítimo de mantener un servicio seguro y operativo (art. 6.1.f RGPD). La gestión de solicitudes y obligaciones aplicables se basa en el cumplimiento de obligaciones legales (art. 6.1.c RGPD). Las bases y derechos se interpretan conforme al RGPD y a la normativa española aplicable, incluida la LOPDGDD.",
              ],
            },
          ],
        },
        {
          title: "Datos locales y online",
          blocks: [
            {
              type: "p",
              content: [
                "Las partidas offline y las preferencias se guardan en el dispositivo y no se sincronizan con el servidor. Para eliminarlas, borra los datos de la aplicación o desinstálala.",
              ],
            },
            {
              type: "p",
              content: [
                "En partidas online, la aplicación guarda una clave de sesión (token) en el dispositivo. El servidor guarda una huella criptográfica de esa clave, no la clave en sí. Al borrar los datos de la aplicación también se elimina el token local.",
              ],
            },
          ],
        },
        {
          title: "Proveedor y transferencias internacionales",
          blocks: [
            {
              type: "p",
              content: [
                "Las partidas online usan Supabase para la base de datos y la sincronización en tiempo real. La región principal del proyecto es Frankfurt, Alemania. Supabase indica que algunos datos técnicos y de soporte pueden procesarse fuera de esa región. Consulta su ",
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
            {
              type: "p",
              content: [
                "Al usar el modo Online, la pasarela de API de Supabase registra datos técnicos de la conexión: dirección IP, ubicación aproximada inferida de la IP (país, región y ciudad), agente de usuario (información del navegador o componente web), huella TLS (JA4), identificadores de petición y de traza, tiempo de respuesta del servidor y código de estado HTTP. Estos registros ayudan a operar y proteger el servicio Online, detectar tráfico anómalo y diagnosticar errores o problemas de rendimiento. La retención estándar de los registros de API en el plan gratuito de Supabase es de 24 horas.",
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
                "Las salas vacías caducan a las 6 horas y las ocupadas, tras 24 horas sin cambios efectivos. Se eliminan en la siguiente ejecución de limpieza, programada cada 15 minutos, si el servicio está operativo. La eliminación incluye a los jugadores asociados.",
              ],
            },
            {
              type: "p",
              content: [
                "Estos plazos se refieren a las salas y jugadores de la aplicación, no a otros datos del proveedor. Para solicitar la eliminación de datos online, escribe a la dirección de la sección común e indica el código de sala, sin enviar claves de acceso.",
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
                "El juego funciona sin chat, voz, permisos de ubicación ni acceso a contactos. La comunicación online viaja cifrada. El acceso a los datos está restringido por reglas de la base de datos y las operaciones del servidor requieren autorización mediante token.",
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
      iconAlt: "Icono de Pueblo de lobos",
      sections: [
        {
          title: "Datos y almacenamiento local",
          blocks: [
            {
              type: "p",
              content: [
                "Pueblo de lobos se juega en un solo móvil y no requiere cuenta ni registro. Para crear y recuperar partidas, la app guarda en el dispositivo los nombres introducidos y su orden, la configuración y asignación de roles, el estado de cada jugador, las acciones nocturnas confirmadas, los votos, las fases y noches jugadas, las eliminaciones y el resultado. También guarda tus preferencias de idioma y sonido. No se piden datos de contacto ni se crean perfiles.",
              ],
            },
            {
              type: "p",
              content: [
                "La partida no se envía ni se sincroniza con un servidor. La app no incorpora servicios de cuenta, partidas online, analítica, publicidad ni informes de fallos. Usa Capacitor para funcionar como app Android y bibliotecas de interfaz; no integra SDKs de analítica, publicidad, cuentas, informes de fallos o almacenamiento remoto que reciban datos de la partida.",
              ],
            },
          ],
        },
        {
          title: "Red y página de privacidad",
          blocks: [
            {
              type: "p",
              content: [
                "La app no transmite los nombres, roles, votos ni el estado de la partida. Si abres esta política desde la app, el dispositivo carga bravusgames.com. Esa web está alojada en Vercel y puede procesar datos técnicos de conexión para servir y proteger la página, como se explica en la sección común de esta política.",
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
                "Los datos de la partida y las preferencias permanecen en el dispositivo hasta que se borran. En Android, puedes eliminarlos desde Ajustes del dispositivo, en la información de Pueblo de lobos, con la opción para borrar los datos de la app, o desinstalando la app. Si juegas en un navegador, borra los datos del sitio en los ajustes de ese navegador. Esto elimina también los nombres, el reparto y el progreso guardados. La app no conserva una copia online de la partida.",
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
      iconAlt: "Icono de Mentalidad de Oveja",
      sections: [
        {
          title: "Datos y almacenamiento local",
          blocks: [
            {
              type: "p",
              content: [
                "Última actualización: 25 de diciembre de 2026. Mentalidad de Oveja se juega en un solo móvil y no requiere cuenta ni registro. La app no envía al servidor los nombres de los jugadores, sus avatares, votos, puntuaciones, preguntas ni el estado de la partida. No incorpora publicidad, analítica de uso ni informes de fallos.",
              ],
            },
            {
              type: "p",
              content: [
                "La partida se mantiene en la memoria del dispositivo mientras está abierta. La app guarda localmente las preferencias de idioma, sonido y vibración en el almacenamiento del dispositivo, y el historial de preguntas usadas durante la sesión en el almacenamiento de sesión del navegador o componente web. Estos datos no se sincronizan con Bravus Games ni con un servidor.",
              ],
            },
          ],
        },
        {
          title: "Funciones externas que eliges usar",
          blocks: [
            {
              type: "p",
              content: [
                "Si eliges valorar el juego o abrir una ficha de tienda, el dispositivo se conecta con Google Play (",
                { text: "ficha de Mentalidad de Oveja", href: "https://play.google.com/store/apps/details?id=com.bravusgames.mentalidaddeoveja", external: true },
                ") o con la ",
                { text: "App Store de Apple", href: "https://www.apple.com/app-store/", external: true },
                ". Si compartes el juego, la app abre el menú de compartir del sistema con un enlace público. Si envías una sugerencia, abre tu aplicación de correo con el idioma de la app y la información del navegador o dispositivo rellenados en el borrador. Estos proveedores procesan los datos que reciban conforme a sus propias políticas; Bravus Games no recibe una copia de la actividad de tienda, del contenido compartido ni del correo salvo que tú nos lo envíes.",
              ],
            },
            {
              type: "p",
              content: [
                "Al abrir esta política, tu dispositivo carga bravusgames.com. La web está alojada en Vercel y puede procesar datos técnicos de conexión para servir y proteger la página, como se explica en la información común de esta política.",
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
                "El progreso de la partida desaparece al cerrar o recargar la app. Las preferencias locales permanecen hasta que se borran los datos de la app o del sitio, o se desinstala la app. El historial de preguntas de sesión se elimina al cerrar la pestaña o la sesión del componente web. No existe una copia de la partida en los servidores de Bravus Games.",
              ],
            },
            {
              type: "p",
              content: [
                "Para consultas sobre privacidad, escribe a ",
                { text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" },
                ". Puedes ejercer los derechos que te reconozca la normativa aplicable conforme a la sección común de esta política.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
