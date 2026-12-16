import type { LegalDocument, LegalKey } from "./types";
import { privacyES } from "./privacy/es";

export const legalDocumentsEs = {
  legalNotice: {
  title: "Aviso Legal",
  updated: "Última actualización: 10 de agosto de 2026",
  metaDescription: "Aviso legal de Bravus Games: datos identificativos del titular, condiciones de uso, propiedad intelectual y responsabilidad del sitio web.",
  sections: [
    {
      title: "1. Datos identificativos",
      blocks: [
        { type: "p", content: ["En cumplimiento de la normativa aplicable a los servicios de la sociedad de la información, se informa a los usuarios de los siguientes datos:"] },
        { type: "ul", items: [["Titular: Higinio Suárez de Rada"], ["Nombre comercial: Bravus Games / Bravus Games Studio"], ["NIF: 51104005Y"], ["Domicilio: C/ Serrano, 145, 28002 Madrid, España"], ["Correo electrónico: ", { text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }], ["Sitio web: ", { text: "www.bravusgames.com", href: "https://www.bravusgames.com", external: true }]] },
        { type: "p", content: ["Bravus Games es actualmente una iniciativa desarrollada por una persona física."] },
      ],
    },
    {
      title: "2. Objeto del sitio web",
      blocks: [
        { type: "p", content: ["El sitio web de Bravus Games tiene como finalidad presentar el estudio, sus videojuegos, proyectos, publicaciones y demás actividades relacionadas con el diseño, desarrollo y distribución de videojuegos y experiencias digitales."] },
        { type: "p", content: ["El acceso al sitio web es, con carácter general, libre y gratuito, sin perjuicio de que determinados contenidos, servicios o videojuegos puedan estar sujetos en el futuro a condiciones específicas."] },
      ],
    },
    {
      title: "3. Condiciones de uso",
      blocks: [
        { type: "p", content: ["El usuario se compromete a utilizar el sitio web de forma diligente, lícita y respetuosa con la normativa aplicable, los derechos de terceros y el presente Aviso Legal."] },
        { type: "p", content: ["No está permitido utilizar este sitio web para:"] },
        { type: "ul", items: [["realizar actividades ilícitas o fraudulentas;"], ["introducir malware, código malicioso o mecanismos destinados a alterar su funcionamiento;"], ["intentar acceder sin autorización a sistemas, servidores o recursos asociados;"], ["vulnerar derechos de propiedad intelectual o industrial;"], ["utilizar contenidos de Bravus Games con fines comerciales sin autorización;"], ["realizar actuaciones que puedan afectar negativamente al funcionamiento o seguridad del sitio."]] },
        { type: "p", content: ["Bravus Games se reserva el derecho a limitar o impedir el acceso cuando exista un uso abusivo o contrario a estas condiciones."] },
      ],
    },
    {
      title: "4. Propiedad intelectual e industrial",
      blocks: [
        { type: "p", content: ["Salvo que se indique expresamente lo contrario, los contenidos que forman parte de este sitio web —incluidos textos, diseño gráfico, estructura, interfaces, logotipos, marcas, denominaciones, ilustraciones, imágenes, iconos, material audiovisual, software y demás elementos— son propiedad de Higinio Suárez de Rada o se utilizan legítimamente con autorización de sus titulares."] },
        { type: "p", content: ["La marca, denominaciones y elementos gráficos de Bravus Games y Bravus Games Studio no podrán utilizarse de forma que pueda generar confusión sobre la existencia de una relación, colaboración, patrocinio o autorización que no exista."] },
        { type: "p", content: ["Queda prohibida la reproducción, distribución, transformación, comunicación pública, explotación comercial o utilización no autorizada de los contenidos, salvo en los casos permitidos por la legislación aplicable."] },
        { type: "p", content: ["Las marcas, productos, servicios o contenidos de terceros que puedan aparecer en la web pertenecen a sus respectivos titulares."] },
      ],
    },
    {
      title: "5. Videojuegos y servicios de terceros",
      blocks: [
        { type: "p", content: ["Bravus Games puede publicar videojuegos a través de plataformas de terceros, entre ellas Google Play y Apple App Store."] },
        { type: "p", content: ["El uso de dichas plataformas está sometido también a sus propias condiciones de servicio, políticas de privacidad y reglas de funcionamiento."] },
        { type: "p", content: ["El acceso mediante enlaces desde esta web a servicios de terceros no implica que Bravus Games controle o sea responsable de sus sistemas, contenidos o políticas."] },
      ],
    },
    {
      title: "6. Enlaces externos",
      blocks: [
        { type: "p", content: ["El sitio puede incluir enlaces a tiendas de aplicaciones, redes sociales y otras páginas externas."] },
        { type: "p", content: ["Bravus Games no garantiza:"] },
        { type: "ul", items: [["la disponibilidad permanente de esos servicios;"], ["la exactitud de sus contenidos;"], ["sus medidas de seguridad;"], ["ni sus prácticas de privacidad."]] },
        { type: "p", content: ["Cada proveedor externo es responsable de sus propios servicios."] },
      ],
    },
    {
      title: "7. Disponibilidad del sitio",
      blocks: [
        { type: "p", content: ["Bravus Games procura mantener el sitio web disponible y actualizado, pero no puede garantizar un funcionamiento continuo o libre de errores."] },
        { type: "p", content: ["Podrán producirse interrupciones debido a:"] },
        { type: "ul", items: [["mantenimiento;"], ["actualizaciones;"], ["fallos técnicos;"], ["incidencias de proveedores;"], ["causas de fuerza mayor;"], ["situaciones ajenas al control razonable del titular."]] },
      ],
    },
    {
      title: "8. Exclusión de responsabilidad",
      blocks: [
        { type: "p", content: ["Bravus Games no será responsable de daños producidos exclusivamente por:"] },
        { type: "ul", items: [["un uso contrario a estas condiciones;"], ["actuaciones de terceros;"], ["fallos de servicios externos;"], ["interrupciones imprevisibles;"], ["software malicioso introducido por terceros;"], ["circunstancias ajenas a su control razonable."]] },
        { type: "p", content: ["Lo anterior se entiende sin perjuicio de cualquier responsabilidad que no pueda excluirse legalmente."] },
      ],
    },
    {
      title: "9. Seguridad",
      blocks: [
        { type: "p", content: ["Se adoptan medidas razonables para proteger el sitio web y reducir riesgos técnicos, aunque ningún sistema conectado a Internet puede garantizar una seguridad absoluta."] },
        { type: "p", content: ["Los usuarios deberán aplicar también medidas de seguridad adecuadas en sus propios dispositivos."] },
      ],
    },
    {
      title: "10. Protección de datos",
      blocks: [
        { type: "p", content: ["El tratamiento de datos personales relacionado con el sitio web y los videojuegos se regula en la ", { text: "Política de Privacidad", href: "/es/privacidad" }, "."] },
        { type: "p", content: ["Para cualquier consulta relacionada con privacidad:"] },
        { type: "p", content: [{ text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }] },
      ],
    },
    {
      title: "11. Modificaciones",
      blocks: [
        { type: "p", content: ["Bravus Games podrá actualizar este Aviso Legal cuando resulte necesario por cambios:"] },
        { type: "ul", items: [["legales;"], ["técnicos;"], ["operativos;"], ["en la estructura del sitio;"], ["o en los servicios ofrecidos."]] },
        { type: "p", content: ["La versión vigente será siempre la publicada en esta página."] },
      ],
    },
    {
      title: "12. Legislación aplicable",
      blocks: [
        { type: "p", content: ["Este sitio se rige por la legislación española, sin perjuicio de la aplicación de normas imperativas de protección de consumidores, protección de datos o Derecho internacional privado cuando correspondan."] },
      ],
    },
  ],
},
  privacy: privacyES,
  support: {
  title: "Soporte",
  updated: "Última actualización: 10 de agosto de 2026",
  metaDescription: "Contacta con el soporte de Bravus Games para dudas sobre juegos, compras, privacidad o eliminación de cuenta.",
  sections: [
    {
      title: "¿Necesitas ayuda?",
      blocks: [
        { type: "p", content: ["Si tienes una duda o has encontrado un problema en un juego de Bravus Games, puedes escribir a:"] },
        { type: "p", content: [{ text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }] },
        { type: "p", content: ["Para ayudarnos a investigar el problema, incluye cuando sea posible:"] },
        { type: "ul", items: [["nombre del videojuego;"], ["dispositivo;"], ["versión de Android o iOS;"], ["versión del juego;"], ["descripción clara del problema;"], ["pasos para reproducirlo;"], ["capturas de pantalla si ayudan a entenderlo."]] },
        { type: "p", content: ["No incluyas contraseñas, datos bancarios ni información personal que no sea necesaria."] },
      ],
    },
    {
      title: "Compras",
      blocks: [
        { type: "p", content: ["Si la incidencia está relacionada con una compra, indícanos:"] },
        { type: "ul", items: [["juego;"], ["plataforma;"], ["fecha aproximada;"], ["producto adquirido."]] },
        { type: "p", content: ["No envíes datos completos de tarjetas de pago."] },
      ],
    },
    {
      title: "Privacidad",
      blocks: [
        { type: "p", content: ["Para solicitudes relacionadas con ", { text: "privacidad o protección de datos", href: "/es/privacidad" }, ":"] },
        { type: "p", content: [{ text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }] },
      ],
    },
    {
      title: "Eliminación de cuenta",
      blocks: [
        { type: "p", content: ["Si un juego permite crear una cuenta, esta página incluirá las instrucciones necesarias para solicitar:"] },
        { type: "ul", items: [["eliminación de la cuenta;"], ["eliminación de los datos asociados;"], ["información sobre datos que deban conservarse legalmente."]] },
        { type: "p", content: ["Actualmente, Bravus Games todavía no dispone de videojuegos publicados con cuentas de usuario. Esta sección se actualizará cuando resulte necesario."] },
      ],
    },
  ],
},
} satisfies Record<LegalKey, LegalDocument | typeof privacyES>;
