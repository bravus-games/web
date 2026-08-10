import type { LegalDocument, LegalKey } from "./types";

export const legalDocumentsEs: Record<LegalKey, LegalDocument> = {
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
  privacy: {
  title: "Política de Privacidad",
  updated: "Última actualización: 10 de agosto de 2026",
  metaDescription: "Consulta cómo Bravus Games trata y protege los datos personales de usuarios, jugadores y personas que contactan con nosotros.",
  sections: [
    {
      title: "1. Introducción",
      blocks: [
        { type: "p", content: ["En Bravus Games queremos que los usuarios sepan de forma clara qué ocurre con sus datos personales."] },
        { type: "p", content: ["Esta Política de Privacidad explica cómo podemos tratar información personal a través de:"] },
        { type: "ul", items: [[{ text: "www.bravusgames.com", href: "https://www.bravusgames.com", external: true }, ";"], ["nuestras comunicaciones;"], ["los videojuegos publicados bajo la marca Bravus Games;"], ["y los servicios relacionados con esos videojuegos."]] },
        { type: "p", content: ["La información se actualizará cuando cambien los servicios o tecnologías realmente utilizadas."] },
      ],
    },
    {
      title: "2. Responsable del tratamiento",
      blocks: [
        { type: "ul", items: [["Responsable: Higinio Suárez de Rada"], ["Nombre comercial: Bravus Games / Bravus Games Studio"], ["NIF: 51104005Y"], ["Domicilio: C/ Serrano, 145, 28002 Madrid, España"], ["Correo electrónico: ", { text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }]] },
      ],
    },
    {
      title: "3. Ámbito",
      blocks: [
        { type: "p", content: ["Esta política puede aplicarse a:"] },
        { type: "ul", items: [["usuarios de la web;"], ["personas que contacten con Bravus Games;"], ["jugadores;"], ["personas que soliciten soporte;"], ["usuarios de futuras cuentas de jugador;"], ["y demás personas cuyos datos puedan tratarse legítimamente en relación con nuestros servicios."]] },
      ],
    },
    {
      title: "4. Información que actualmente puede tratar la web",
      blocks: [
        { type: "p", content: ["Actualmente la web no dispone de cuentas de usuario ni formularios que almacenen información directamente en una base de datos propia."] },
        { type: "p", content: ["Si escribes a:"] },
        { type: "p", content: [{ text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }] },
        { type: "p", content: ["podremos recibir:"] },
        { type: "ul", items: [["nombre;"], ["dirección de correo;"], ["contenido del mensaje;"], ["archivos adjuntos;"], ["información técnica que decidas facilitarnos;"], ["cualquier otro dato incluido voluntariamente en la comunicación."]] },
        { type: "p", content: ["No debes enviarnos información especialmente sensible que no sea necesaria para gestionar tu consulta."] },
      ],
    },
    {
      title: "5. Datos técnicos",
      blocks: [
        { type: "p", content: ["Como ocurre con prácticamente cualquier servicio web, determinados proveedores de infraestructura pueden procesar datos técnicos necesarios para servir, proteger y operar la web."] },
        { type: "p", content: ["Dependiendo de la infraestructura utilizada, esta información podría incluir:"] },
        { type: "ul", items: [["dirección IP;"], ["fecha y hora de acceso;"], ["navegador;"], ["sistema operativo;"], ["información básica del dispositivo;"], ["URL solicitada;"], ["registros técnicos;"], ["eventos de seguridad."]] },
        { type: "p", content: ["El tratamiento concreto dependerá de la configuración efectiva de los servicios utilizados."] },
        { type: "p", content: ["No utilizaremos esta cláusula para justificar herramientas de seguimiento que no estén realmente implantadas."] },
      ],
    },
    {
      title: "6. Finalidades del tratamiento",
      blocks: [
        { type: "p", content: ["Los datos podrán tratarse, según corresponda, para:"] },
        { type: "h3", text: "Atención de comunicaciones" },
        { type: "p", content: ["Responder consultas, mensajes y solicitudes."] },
        { type: "h3", text: "Soporte" },
        { type: "p", content: ["Investigar errores o incidencias comunicadas por jugadores."] },
        { type: "h3", text: "Funcionamiento de futuros videojuegos" },
        { type: "p", content: ["Cuando un título lo requiera, podrán tratarse datos necesarios para funciones como:"] },
        { type: "ul", items: [["cuentas;"], ["progreso;"], ["sincronización;"], ["clasificación;"], ["multijugador;"], ["compras;"], ["soporte;"], ["seguridad."]] },
        { type: "h3", text: "Seguridad y prevención del abuso" },
        { type: "p", content: ["Detectar:"] },
        { type: "ul", items: [["fraude;"], ["accesos indebidos;"], ["manipulación;"], ["comportamientos abusivos;"], ["incidencias técnicas."]] },
        { type: "h3", text: "Mejora del producto" },
        { type: "p", content: ["Si se incorporan legalmente servicios de analítica, podremos obtener información agregada o individual, según la herramienta, destinada a entender el rendimiento y mejorar los juegos."] },
        { type: "h3", text: "Cumplimiento legal" },
        { type: "p", content: ["Atender obligaciones legales, solicitudes de autoridades o ejercicio de derechos."] },
      ],
    },
    {
      title: "7. Bases jurídicas",
      blocks: [
        { type: "p", content: ["La base legal dependerá de cada tratamiento."] },
        { type: "p", content: ["Podrá ser:"] },
        { type: "ul", items: [["la ejecución de un contrato o medidas precontractuales;"], ["el consentimiento del usuario;"], ["el cumplimiento de una obligación legal;"], ["el interés legítimo, cuando proceda y tras analizar que no prevalezcan los derechos del interesado."]] },
      ],
    },
    {
      title: "8. Futuros videojuegos y apps",
      blocks: [
        { type: "p", content: ["Cada videojuego puede utilizar tecnologías y servicios diferentes."] },
        { type: "p", content: ["En función del título, podría existir tratamiento relacionado con:"] },
        { type: "ul", items: [["identificadores de usuario;"], ["cuenta o perfil;"], ["email;"], ["identificadores de dispositivo;"], ["ID publicitario;"], ["progreso;"], ["estadísticas de juego;"], ["compras;"], ["interacción con anuncios;"], ["fallos o crashes;"], ["rendimiento;"], ["notificaciones;"], ["país o región aproximada;"], ["datos de soporte;"], ["datos antifraude;"], ["información necesaria para funcionalidades online."]] },
        { type: "p", content: ["Que una categoría aparezca aquí no significa que actualmente se recopile ni que vaya a recopilarse en todos los juegos."] },
        { type: "p", content: ["Antes del lanzamiento de cada app se revisará esta política y la información de la tienda para que reflejen el funcionamiento real."] },
      ],
    },
    {
      title: "9. Servicios de terceros y SDK",
      blocks: [
        { type: "p", content: ["Los videojuegos pueden integrar en el futuro proveedores especializados."] },
        { type: "p", content: ["Por ejemplo, podrían existir proveedores de:"] },
        { type: "ul", items: [["hosting;"], ["base de datos;"], ["autenticación;"], ["analítica;"], ["publicidad;"], ["atribución;"], ["almacenamiento;"], ["informes de errores;"], ["comunicaciones;"], ["notificaciones;"], ["pagos;"], ["servicios cloud;"], ["seguridad."]] },
        { type: "p", content: ["Solo deberán aparecer como proveedores efectivos en esta política cuando realmente sean utilizados."] },
        { type: "p", content: ["Cuando se publique un juego se identificará, cuando proceda, qué servicios utiliza y cuál es su función."] },
      ],
    },
    {
      title: "10. Publicidad",
      blocks: [
        { type: "p", content: ["Algunos juegos podrían monetizarse mediante publicidad."] },
        { type: "p", content: ["Si un videojuego utiliza publicidad:"] },
        { type: "ul", items: [["se documentará la plataforma utilizada;"], ["se indicará si existe publicidad personalizada o no personalizada;"], ["se revisará el uso de identificadores publicitarios;"], ["se solicitará consentimiento cuando resulte obligatorio;"], ["se actualizarán las declaraciones de Google Play y Apple."]] },
        { type: "p", content: ["No debe interpretarse esta sección como confirmación de que actualmente se utilice publicidad."] },
      ],
    },
    {
      title: "11. Analítica y diagnóstico",
      blocks: [
        { type: "p", content: ["Determinados videojuegos podrían utilizar herramientas destinadas a:"] },
        { type: "ul", items: [["analizar sesiones;"], ["detectar errores;"], ["medir rendimiento;"], ["conocer estadísticas de uso;"], ["estudiar retención;"], ["mejorar la experiencia."]] },
        { type: "p", content: ["Cuando se utilicen, se identificará el proveedor y el tratamiento efectivo."] },
      ],
    },
    {
      title: "12. Compras",
      blocks: [
        { type: "p", content: ["Si los juegos incorporan compras dentro de la aplicación, normalmente el procesamiento del pago será realizado por la tienda correspondiente, como Google Play o Apple."] },
        { type: "p", content: ["Bravus Games podrá recibir información relacionada con la transacción necesaria para gestionar:"] },
        { type: "ul", items: [["contenido adquirido;"], ["restauraciones;"], ["incidencias;"], ["prevención del fraude."]] },
        { type: "p", content: ["No se recibirán necesariamente todos los datos financieros del usuario."] },
      ],
    },
    {
      title: "13. Cuentas de usuario",
      blocks: [
        { type: "p", content: ["Si en el futuro un juego permite crear una cuenta, se informará de:"] },
        { type: "ul", items: [["datos necesarios;"], ["finalidad;"], ["conservación;"], ["autenticación;"], [{ text: "eliminación de cuenta", href: "/es/soporte" }, ";"], ["tratamiento asociado."]] },
      ],
    },
    {
      title: "14. Menores",
      blocks: [
        { type: "p", content: ["Bravus Games puede publicar videojuegos para público general."] },
        { type: "p", content: ["Cuando un juego pueda ser utilizado por menores, su diseño, publicidad, SDK y tratamiento de datos se revisarán específicamente antes de publicarse."] },
        { type: "p", content: ["Si un tratamiento requiere consentimiento y resulta aplicable la normativa española sobre consentimiento de menores, se adoptarán las medidas correspondientes."] },
        { type: "p", content: ["No solicitaremos conscientemente datos innecesarios de menores."] },
      ],
    },
    {
      title: "15. Destinatarios",
      blocks: [
        { type: "p", content: ["Los datos no se venderán a terceros."] },
        { type: "p", content: ["Podrán comunicarse o ponerse a disposición de terceros únicamente cuando exista una base legal válida, por ejemplo:"] },
        { type: "ul", items: [["proveedores necesarios para operar el servicio;"], ["plataformas de distribución;"], ["proveedores de soporte;"], ["autoridades competentes;"], ["asesores cuando resulte legalmente necesario."]] },
        { type: "p", content: ["Los proveedores que traten datos por cuenta de Bravus Games estarán sujetos a las obligaciones contractuales correspondientes cuando proceda."] },
      ],
    },
    {
      title: "16. Transferencias internacionales",
      blocks: [
        { type: "p", content: ["Algunos proveedores tecnológicos pueden operar fuera del Espacio Económico Europeo."] },
        { type: "p", content: ["Cuando exista una transferencia internacional de datos, se aplicará el mecanismo legal correspondiente, como:"] },
        { type: "ul", items: [["decisión de adecuación;"], ["cláusulas contractuales tipo;"], ["otras garantías reconocidas por la legislación."]] },
      ],
    },
    {
      title: "17. Plazos de conservación",
      blocks: [
        { type: "p", content: ["Los datos se conservarán durante el tiempo necesario para la finalidad correspondiente."] },
        { type: "p", content: ["Por ejemplo:"] },
        { type: "h3", text: "Consultas" },
        { type: "p", content: ["Durante el tiempo necesario para responder y gestionar la solicitud y, posteriormente, durante el plazo necesario para atender posibles responsabilidades."] },
        { type: "h3", text: "Datos de cuenta" },
        { type: "p", content: ["Mientras la cuenta esté activa y posteriormente durante los plazos legalmente aplicables."] },
        { type: "h3", text: "Datos técnicos" },
        { type: "p", content: ["Durante los períodos definidos por cada proveedor y configuración, atendiendo a criterios de minimización."] },
        { type: "h3", text: "Obligaciones legales" },
        { type: "p", content: ["Durante el plazo exigido por la normativa aplicable."] },
      ],
    },
    {
      title: "18. Seguridad",
      blocks: [
        { type: "p", content: ["Bravus Games adoptará medidas técnicas y organizativas razonables, atendiendo al riesgo, para reducir situaciones como:"] },
        { type: "ul", items: [["acceso no autorizado;"], ["pérdida;"], ["alteración;"], ["divulgación;"], ["destrucción."]] },
        { type: "p", content: ["La seguridad se revisará a medida que aumente la complejidad de los servicios."] },
      ],
    },
    {
      title: "19. Derechos",
      blocks: [
        { type: "p", content: ["Puedes ejercer, cuando resulten aplicables, tus derechos de:"] },
        { type: "ul", items: [["acceso;"], ["rectificación;"], ["supresión;"], ["oposición;"], ["limitación;"], ["portabilidad;"], ["retirada del consentimiento."]] },
        { type: "p", content: ["Escribe a:"] },
        { type: "p", content: [{ text: "hello@bravusgames.com", href: "mailto:hello@bravusgames.com" }] },
        { type: "p", content: ["Incluye la información necesaria para identificar tu solicitud."] },
        { type: "p", content: ["Podremos solicitar información adicional únicamente cuando sea necesaria para verificar tu identidad."] },
      ],
    },
    {
      title: "20. Reclamaciones",
      blocks: [
        { type: "p", content: ["Si consideras que tus derechos de protección de datos han sido vulnerados, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD)."] },
      ],
    },
    {
      title: "21. Decisiones automatizadas",
      blocks: [
        { type: "p", content: ["Actualmente Bravus Games no declara realizar decisiones automatizadas que produzcan efectos jurídicos significativos sobre los usuarios."] },
        { type: "p", content: ["Si esta situación cambia, se informará conforme a la normativa aplicable."] },
      ],
    },
    {
      title: "22. Venta de datos personales",
      blocks: [
        { type: "p", content: ["Bravus Games no vende datos personales de los usuarios."] },
      ],
    },
    {
      title: "23. Cambios en la política",
      blocks: [
        { type: "p", content: ["Actualizaremos esta política cuando cambien:"] },
        { type: "ul", items: [["nuestros juegos;"], ["los datos tratados;"], ["los proveedores;"], ["la monetización;"], ["las funcionalidades;"], ["la legislación;"], ["las políticas de Google Play o Apple."]] },
        { type: "p", content: ["La fecha de actualización aparecerá siempre al inicio o al final."] },
      ],
    },
  ],
},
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
};
