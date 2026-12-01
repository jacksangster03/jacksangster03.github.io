// Privacy notice for the contact form, in both languages. Provider facts are taken from the Web3Forms privacy
// policy and data processing agreement (both dated 13 July 2026, checked 1 December 2026). Review this text
// whenever the form provider, the retention setting or the site's third-party requests change.
import type { Lang } from './config';

export interface PrivacySection { h: string; p: (string | { text: string; href: string })[][] }

const links = {
  w3fPrivacy: 'https://web3forms.com/privacy',
  w3fDpa: 'https://web3forms.com/dpa',
  google: 'https://policies.google.com/privacy',
  github: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
  aepd: 'https://www.aepd.es',
};

export const updated = '2026-12-01';

export const privacy: Record<Lang, { intro: string; updated: string; sections: PrivacySection[] }> = {
  en: {
    intro: 'This notice explains what happens to the information you send through the contact form on this website.',
    updated: 'Last updated',
    sections: [
      { h: 'Who is responsible', p: [['Jack Sangster, Madrid, Spain, is responsible for the personal data you send through the contact form. You can reach me at jacksangster.033@gmail.com.']] },
      { h: 'What is collected', p: [['When you send a message, the form sends your name, your email address, your message, the language of the page and the address of the page you sent it from. Nothing else is requested. The form sets no cookies, and this website uses no analytics, advertising or tracking.']] },
      { h: 'Why it is used', p: [['Only to read your message and reply to it, including any follow-up conversation you start. It is not used for marketing or mailing lists and is not shared with anyone else. The legal basis is my legitimate interest in replying to messages you choose to send (Article 6(1)(f) GDPR) and, where your message concerns a role or a project, steps taken at your request before a possible contract (Article 6(1)(b) GDPR).']] },
      { h: 'Who processes it', p: [['Messages are delivered by Web3Forms (Web3Creative), which acts as a data processor and forwards each message to my Gmail inbox, provided by Google. According to the Web3Forms ', { text: 'privacy policy', href: links.w3fPrivacy }, ' and ', { text: 'data processing agreement', href: links.w3fDpa }, ', its sub-processors include Amazon Web Services, Cloudflare and Hetzner for hosting and delivery, and CleanTalk and Akismet for spam filtering, which may receive your IP address and email address. Google handles the email under its ', { text: 'privacy policy', href: links.google }, '.']] },
      { h: 'International transfers', p: [['Web3Forms states that it operates from India and uses infrastructure providers that may process data in several regions, including outside the European Economic Area. Its data processing agreement incorporates the European Commission’s Standard Contractual Clauses for these transfers. Google may also process email data outside the European Economic Area.']] },
      { h: 'How long it is kept', p: [['Web3Forms keeps a copy of each submission for the retention period set for this form; its policy allows from 7 days to a maximum of 3 years. I keep messages in my inbox only as long as needed to reply and follow up, and delete them no later than 12 months after our last exchange, or sooner if you ask.']] },
      { h: 'Your rights', p: [['You can ask me for access to, correction or deletion of your data, restrict or object to its use, or ask for a copy, by emailing jacksangster.033@gmail.com. If you think your data has been mishandled, you can complain to the Spanish data protection authority, the ', { text: 'Agencia Española de Protección de Datos', href: links.aepd }, '.']] },
      { h: 'Elsewhere on this website', p: [['Your choice of colour theme and language is saved in your own browser (local storage) and never sent anywhere; messages are never stored in the browser. The site is hosted on GitHub Pages, and GitHub may log IP addresses for security under its ', { text: 'privacy statement', href: links.github }, '. Fonts, scripts and images are all served from this website itself, so browsing it contacts no other service; Web3Forms is contacted only when you send a message.']] },
    ],
  },
  es: {
    intro: 'Este aviso explica qué ocurre con la información que envías a través del formulario de contacto de esta web.',
    updated: 'Última actualización',
    sections: [
      { h: 'Responsable', p: [['Jack Sangster, con domicilio en Madrid (España), es el responsable de los datos personales que envías a través del formulario de contacto. Puedes escribirme a jacksangster.033@gmail.com.']] },
      { h: 'Qué datos se recogen', p: [['Cuando envías un mensaje, el formulario envía tu nombre, tu dirección de correo electrónico, tu mensaje, el idioma de la página y la dirección de la página desde la que lo envías. No se pide nada más. El formulario no instala cookies, y esta web no utiliza analítica, publicidad ni seguimiento.']] },
      { h: 'Para qué se usan', p: [['Solo para leer tu mensaje y responderte, incluida cualquier conversación posterior que inicies. No se usan con fines de marketing ni para listas de correo, y no se comparten con nadie más. La base jurídica es mi interés legítimo en responder a los mensajes que decides enviarme (artículo 6.1.f del RGPD) y, cuando tu mensaje trata sobre un puesto o un proyecto, la aplicación de medidas precontractuales a petición tuya (artículo 6.1.b del RGPD).']] },
      { h: 'Quién los trata', p: [['Los mensajes se entregan a través de Web3Forms (Web3Creative), que actúa como encargado del tratamiento y reenvía cada mensaje a mi bandeja de Gmail, un servicio de Google. Según la ', { text: 'política de privacidad', href: links.w3fPrivacy }, ' y el ', { text: 'acuerdo de tratamiento de datos', href: links.w3fDpa }, ' de Web3Forms, entre sus subencargados figuran Amazon Web Services, Cloudflare y Hetzner, para el alojamiento y la entrega, y CleanTalk y Akismet, para el filtrado de spam, que pueden recibir tu dirección IP y tu dirección de correo. Google trata el correo según su ', { text: 'política de privacidad', href: links.google }, '.']] },
      { h: 'Transferencias internacionales', p: [['Web3Forms indica que opera desde la India y que utiliza proveedores de infraestructura que pueden tratar datos en varias regiones, también fuera del Espacio Económico Europeo. Su acuerdo de tratamiento de datos incorpora las cláusulas contractuales tipo de la Comisión Europea para estas transferencias. Google también puede tratar los datos del correo fuera del Espacio Económico Europeo.']] },
      { h: 'Plazo de conservación', p: [['Web3Forms conserva una copia de cada envío durante el plazo configurado para este formulario; su política permite desde 7 días hasta un máximo de 3 años. Yo conservo los mensajes en mi bandeja solo el tiempo necesario para responder y hacer el seguimiento, y los elimino como máximo 12 meses después de nuestro último intercambio, o antes si me lo pides.']] },
      { h: 'Tus derechos', p: [['Puedes solicitarme el acceso, la rectificación o la supresión de tus datos, limitar su uso u oponerte a él, o pedir una copia, escribiendo a jacksangster.033@gmail.com. Si consideras que tus datos no se han tratado correctamente, puedes presentar una reclamación ante la ', { text: 'Agencia Española de Protección de Datos', href: links.aepd }, '.']] },
      { h: 'En el resto de la web', p: [['El tema de color y el idioma que eliges se guardan en tu propio navegador (almacenamiento local) y nunca se envían a ningún sitio; los mensajes nunca se guardan en el navegador. La web está alojada en GitHub Pages, y GitHub puede registrar direcciones IP por motivos de seguridad según su ', { text: 'declaración de privacidad', href: links.github }, '. Las fuentes tipográficas, los scripts y las imágenes se sirven desde esta misma web, de modo que navegar por ella no conecta con ningún otro servicio; solo se contacta con Web3Forms cuando envías un mensaje.']] },
    ],
  },
};
