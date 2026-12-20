/* TIQ - i18n layer. Spanish is the source language; T(es) returns the English
   string when the page language is 'en', otherwise the original Spanish.
   The whole App re-renders when language changes, so every T() call re-evaluates. */

let __TIQ_LANG = 'es';
export function setI18nLang(l) { __TIQ_LANG = (l === 'en') ? 'en' : 'es'; }

const TIQ_EN = {
  /* ===== Nav / Menu ===== */
  'Contacto': 'Contact',
  'Menú': 'Menu',
  'Servicios': 'Services',
  '¿Por qué Clothing Engine?': 'Why Clothing Engine?',
  'Proceso': 'Process',
  'Nosotros': 'About',
  'Desarrollo Nativo · Para Moda': 'Native Development · For Fashion',

  /* ===== Hero ===== */
  'Hecho en Costa Rica': 'Made in Costa Rica',
  'Estudio nativo · Bogotá / Remoto': 'Native studio · Bogotá / Remote',
  'Edición 26 · MMXXVI': 'Edition 26 · MMXXVI',
  'tiendas optimizadas': 'stores optimized',
  'somos': 'we are',
  'moda': 'fashion',
  'dev nativo*': 'native dev*',
  'prendas vendidas / día': 'garments sold / day',
  'drops lanzados': 'drops launched',

  /* ===== Marquees ===== */
  'No plugins': 'No plugins',
  'No plantillas': 'No templates',
  'Solo código puro': 'Pure code only',
  'Nativo': 'Native',
  'Seguro': 'Secure',
  'Todo en uno': 'All in one',
  'Sistema nativo': 'Native system',
  'Alta seguridad': 'High security',
  'Tu problema nuestro problema': 'Your problem our problem',

  /* ===== Manifesto ===== */
  'SECCIÓN /MANIFESTO': 'SECTION /MANIFESTO',
  'CINCO COSAS QUE NO NEGOCIAMOS': "FIVE THINGS WE DON'T NEGOTIATE",
  'CUATRO COSAS QUE NO NEGOCIAMOS': "FOUR THINGS WE DON'T NEGOTIATE",
  'Cómo': 'How we',
  'pensamos.': 'think.',
  'Cinco principios que aplican a cada proyecto. Sin excepciones, sin negociación. Desliza →':
    'Five principles applied to every project. No exceptions, no negotiation. Swipe →',
  'Cuatro principios que aplican a cada proyecto. Sin excepciones, sin negociación. Desliza →':
    'Four principles applied to every project. No exceptions, no negotiation. Swipe →',
  'No plugins.': 'No plugins.',
  'Cada línea es nuestra. Sin dependencias frágiles, sin actualizaciones que rompen el carrito el viernes en la noche.':
    'Every line is ours. No fragile dependencies, no updates that break the cart on a Friday night.',
  'PRINCIPIO 01': 'PRINCIPLE 01',
  'PRINCIPIO 02': 'PRINCIPLE 02',
  'Cuenta regresiva, stock liberado a la hora exacta, paneles que aguantan tráfico real sin caerse.':
    'Countdown, stock released at the exact hour, panels that handle real traffic without crashing.',
  'PRINCIPIO 03': 'PRINCIPLE 03',
  'Sin intermediarios.': 'No middlemen.',
  'Pasarela directa a tu cuenta. Cero comisiones por venta. El dinero llega completo.':
    'Payment gateway straight to your account. Zero commission per sale. The money arrives in full.',
  'COMISIÓN — 0.0%': 'COMMISSION — 0.0%',
  'PRINCIPIO 04': 'PRINCIPLE 04',
  'Humanos al teléfono.': 'Humans on the phone.',
  'Sin tickets, sin chatbot. Cuando algo falla, hablas directo con quien escribió el código.':
    'No tickets, no chatbot. When something breaks, you talk directly to whoever wrote the code.',
  'RESPUESTA — < 24 horas': 'RESPONSE — < 24 hours',
  'PRINCIPIO 05': 'PRINCIPLE 05',
  'FIN /MANIFESTO': 'END /MANIFESTO',
  '¿Te suena?': 'Sound familiar?',
  'HABLEMOS': "LET'S TALK",

  /* ===== Services ===== */
  'SERVICIOS — LO QUE HACEMOS': 'SERVICES — WHAT WE DO',
  'Lo que construimos': 'What we build',
  'nativo*': 'native*',
  'Dos productos. Sin plantillas, sin plugins inflados. Código propio para que tu tienda no dependa de nadie.':
    'Two products. No templates, no bloated plugins. Our own code so your store depends on no one.',
  '/SERVICIO': '/SERVICE',
  'Entrega 3–5 semanas': 'Delivery 3–5 weeks',
  'Estadísticas': 'Analytics',
  'Fotos de producto': 'Product photos',
  'Entrega 6–10 semanas': 'Delivery 6–10 weeks',

  /* ===== Why / Orbital ===== */
  'POR QUÉ NOSOTROS': 'WHY US',
  'para moda*': 'for fashion*',
  'Haz click en cada nodo para explorar': 'Click each node to explore',
  'característica': 'feature',
  'Relacionado con': 'Related to',
  'Logística Inversa': 'Reverse Logistics',
  'Devoluciones y cambios de talla integrados al inventario. Tu cliente no se pierde, tu stock no se descuadra.':
    "Returns and size swaps integrated into inventory. Your customer isn't lost, your stock doesn't drift.",
  'Temporadas y Rebajas': 'Seasons & Sales',
  'Colecciones programadas, descuentos por temporada, archivado automático de prendas. Pensado para fashion retail.':
    'Scheduled collections, seasonal discounts, automatic archiving of garments. Made for fashion retail.',
  'Drops Programados': 'Scheduled Drops',
  'Lanzamientos con cuenta regresiva. Stock liberado a la hora exacta. Cero clientes esperando el F5.':
    'Launches with a countdown. Stock released at the exact hour. Zero customers hammering F5.',
  'Cero Comisiones': 'Zero Commissions',
  'Cobros directos a tu cuenta, sin intermediarios que se queden con un porcentaje por venta.':
    'Charges straight to your account, no middlemen taking a cut per sale.',
  'Efecto Galería': 'Gallery Effect',
  'Cada producto fotografiado como editorial. Layouts que respetan la composición de tus fotos, no las recortan.':
    'Every product shot like an editorial. Layouts that respect your photo composition instead of cropping it.',
  'Panel Limpio': 'Clean Panel',
  'Una interfaz que tu equipo entiende en 5 minutos. Sin menús infinitos. Lo importante, arriba.':
    'An interface your team gets in 5 minutes. No endless menus. What matters, up top.',
  'Vista VIP': 'VIP View',
  'Acceso anticipado para clientes recurrentes. Códigos privados, drops cerrados, contenido reservado.':
    'Early access for returning customers. Private codes, closed drops, reserved content.',

  /* ===== Process ===== */
  'POR QUÉ NOSOTROS ': 'WHY US ',
  'PROCESO — CÓMO TRABAJAMOS': 'PROCESS — HOW WE WORK',
  'Cómo trabajamos.': 'How we work.',
  'metodología orgánica*': 'organic methodology*',
  'Reunión Inicial': 'Kickoff Meeting',
  'Te escuchamos durante una hora. Sin formularios. Sin pitch. Aprendemos cómo opera tu marca antes de proponer cualquier cosa.':
    'We listen for an hour. No forms. No pitch. We learn how your brand operates before proposing anything.',
  'Análisis de negocio': 'Business analysis',
  'Definición de alcance': 'Scope definition',
  'Sin costo': 'Free',
  'Prototipo & Diseño': 'Prototype & Design',
  'Prototipos preliminares en tu mano antes del siguiente paso, iteramos contigo hasta que sientas que el producto es tuyo.':
    'Preliminary prototypes in your hand before the next step — we iterate with you until the product feels yours.',
  'Mockups interactivos': 'Interactive mockups',
  'Iteración continua': 'Continuous iteration',
  'Feedback directo': 'Direct feedback',
  'Desarrollo Nativo': 'Native Development',
  'Cero plugins. Código propio en stack moderno. Lo que construimos lo mantenemos — sin sorpresas de terceros.':
    'Zero plugins. Our own code on a modern stack. What we build, we maintain — no third-party surprises.',
  'Cero plugins': 'Zero plugins',
  'Código propio': 'Own code',
  'Entrega & Acompañamiento': 'Delivery & Support',
  'No desaparecemos al lanzar. Te capacitamos, monitoreamos las primeras semanas y respondemos por WhatsApp.':
    "We don't vanish at launch. We train you, monitor the first weeks and answer on WhatsApp.",
  'Soporte WhatsApp': 'WhatsApp support',
  'Encuesta de satisfacción': 'Satisfaction survey',
  'Capacitación incluida': 'Training included',
  '¿Listo para empezar? Una llamada de 60 minutos es suficiente.':
    'Ready to start? A 60-minute call is enough.',
  'INICIAR PROYECTO': 'START PROJECT',

  /* ===== El Panel ===== */
  'EL PANEL — DESLIZA PARA EXPLORAR': 'THE PANEL — SCROLL TO EXPLORE',
  'El panel admin.': 'The admin panel.',
  'Cinco estados, una sola interfaz. Desliza para ver cómo se siente operar tu tienda desde adentro.':
    'Five states, one interface. Scroll to feel what running your store from the inside is like.',
  'Inventario que respira': 'Inventory that breathes',
  'Stock por talla y color. Códigos visuales. Bajo stock con alerta inmediata. Tu equipo nunca vende lo que ya no existe.':
    "Stock by size and color. Visual codes. Low stock with instant alerts. Your team never sells what's gone.",
  'Drops con cuenta regresiva': 'Drops with a countdown',
  'Lanzamientos programados al segundo. Stock liberado a la hora exacta. Cero F5, cero clientes furiosos en Instagram.':
    'Launches scheduled to the second. Stock released at the exact hour. Zero F5, zero furious customers on Instagram.',
  'Analytics que dicen algo': 'Analytics that say something',
  'No 50 gráficas. Solo las cuatro métricas que mueven decisiones: qué se vende, qué no, en qué talla, en qué color.':
    "Not 50 charts. Just the four metrics that drive decisions: what sells, what doesn't, in which size, in which color.",
  'Devoluciones integradas': 'Integrated returns',
  'El cliente pide el cambio desde el panel. Tu inventario se actualiza solo. Cero correos, cero spreadsheets en paralelo.':
    'The customer requests the swap from the panel. Your inventory updates itself. Zero emails, zero parallel spreadsheets.',
  'Códigos privados, drops cerrados, acceso anticipado para clientes recurrentes. Una capa premium dentro del mismo sistema.':
    'Private codes, closed drops, early access for returning customers. A premium layer inside the same system.',
  'EN VIVO': 'LIVE',
  'ANTICIPADO': 'EARLY',

  /* ===== About ===== */
  'NOSOTROS': 'ABOUT',
  'No somos corporativos.': "We're not corporate.",
  'dos personas*': 'two people*',
  'Dos personas con tareas muy claras. Uno viene del ': 'Two people with very clear roles. One comes from ',
  ' con cinco años escribiendo software que aguanta tráfico real; el otro viene de ':
    ' with five years writing software that handles real traffic; the other comes from ',
  ', vendiendo prendas y rotando inventario hasta saber exactamente qué falla en el retail digital.':
    ', selling garments and rotating inventory until he knew exactly what breaks in digital retail.',
  'No tenemos cuenta nueva, ni equipo offshore, ni "stack agnóstico". Tenemos':
    'No fresh account, no offshore team, no "agnostic stack". We have',
  ' dos cabezas': ' two heads',
  ' que se pasan la pelota rápido y un código que ambos firmamos. Si te interesa hablar con humanos, estás en el lugar correcto.':
    " that pass the ball fast and code we both sign. If you want to talk to humans, you're in the right place.",
  'HABLAR CON NOSOTROS': 'TALK TO US',
  'Ingeniería': 'Engineering',

  /* ===== Contact ===== */
  'CONTACTO — HABLEMOS': "CONTACT — LET'S TALK",
  'Hagámoslo': "Let's make it",
  'real.': 'real.',

  /* ===== Second-hand positioning, values, FAQ, CTAs ===== */
  "Preguntas": "FAQ",
  "Páginas web y sistemas de inventario para tiendas de ropa de segunda mano.": "Websites and inventory systems for second-hand clothing stores.",
  "páginas web y sistemas de inventario para tiendas de ropa de segunda mano.": "websites and inventory systems for second-hand clothing stores.",
  "tú eliges qué necesitas.": "you choose what you need.",
  "AGENDAR REUNIÓN GRATIS": "BOOK A FREE MEETING",
  "Agendar reunión gratis": "Book a free meeting",
  "Ver servicios": "See services",
  "Para segunda mano": "For second-hand",
  "Cada prenda": "Every garment",
  "merece una": "deserves a",
  "segunda vida.": "second life.",
  "Para ropa de": "For second-hand",
  "segunda mano": "clothing",
  "Landing, panel": "Landing, panel",
  "o ambos": "or both",
  "Hecho en": "Made in",
  "Costa Rica": "Costa Rica",
  "VERTICAL — SEGUNDA MANO": "VERTICAL — SECOND-HAND",
  "Para segunda mano. Punto.": "For second-hand. Period.",
  "Piezas únicas, estado de cada prenda, drops y fotos como editorial. Construido desde adentro de una tienda real, no genérico.": "One-of-a-kind pieces, condition of every garment, drops and editorial photos. Built from inside a real store, not generic.",
  "DROPS — A LA HORA EXACTA": "DROPS — ON THE EXACT HOUR",
  "Drop-ready.": "Drop-ready.",
  "Landing page a la medida": "Custom landing page",
  "Una vitrina para tu tienda: tus fotos, tu estilo y un botón directo a WhatsApp o Instagram. Diseño propio, sin plantillas recicladas.": "A storefront for your shop: your photos, your style and a direct button to WhatsApp or Instagram. Original design, no recycled templates.",
  "UI/UX": "UI/UX",
  "Diseño responsive": "Responsive design",
  "SEO": "SEO",
  "Se puede pedir sola": "Available on its own",
  "Se puede pedir solo": "Available on its own",
  "Panel admin + inventario": "Admin panel + inventory",
  "En segunda mano cada prenda es única. Súbela con fotos, talla, estado y precio, y márcala como vendida en un clic. Hecho para tu equipo, sin plugins.": "In second-hand, every garment is unique. Upload it with photos, size, condition and price, and mark it sold in one click. Built for your team, no plugins.",
  "Piezas únicas": "One-of-a-kind pieces",
  "¿Las dos? También. Lo definimos juntos en la reunión.": "Both? Sure. We define it together in the meeting.",
  "Mientras otros crean sistemas para cualquier negocio, nosotros nos enfocamos en tiendas de ropa de segunda mano. Cada característica nace de un problema real que vimos en tienda.": "While others build systems for any business, we focus on second-hand clothing stores. Every feature comes from a real problem we saw in-store.",
  "DEMO · DATOS DE EJEMPLO": "DEMO · SAMPLE DATA",
  "Sin sprints rígidos ni rituales. Tres momentos, ritmo orgánico, decisiones tomadas en llamada — no en tickets.": "No rigid sprints or rituals. Three moments, an organic pace, decisions made on a call — not in tickets.",
  "Para tiendas de segunda mano": "For second-hand stores",
  "Clothing Engine.": "Clothing Engine.",
  "Somos dos estudiantes de ingeniería.": "We are two engineering students.",
  "estudia Ingeniería en Computación en el Tecnológico de Costa Rica (TEC).": "studies Computer Engineering at the Costa Rica Institute of Technology (TEC).",
  "estudia Ingeniería en Sistemas y es dueño de": "studies Systems Engineering and owns",
  ", una tienda de ropa de segunda mano: conoce el negocio desde adentro.": ", a second-hand clothing store, so the business is known from the inside.",
  "Sin cuentas nuevas ni procesos corporativos: hablas directo con quienes construyen tu sistema.": "No account managers or corporate processes: you talk directly to the people who build your system.",
  "PREGUNTAS FRECUENTES": "FREQUENTLY ASKED QUESTIONS",
  "Antes de escribirnos.": "Before you write to us.",
  "¿Cuánto cuesta?": "How much does it cost?",
  "Depende de lo que necesites: una landing, un panel admin o ambos, y qué tan grande es tu catálogo. Lo vemos en una reunión gratis y después te enviamos una cotización.": "It depends on what you need: a landing page, an admin panel or both, and how large your catalog is. We go over it in a free meeting and then send you a quote.",
  "¿Puedo pedir solo una de las dos cosas?": "Can I order just one of the two?",
  "Sí. Puedes empezar con la landing y sumar el panel después, o al revés. Tú decides el alcance.": "Yes. You can start with the landing page and add the panel later, or the other way around. You decide the scope.",
  "¿Qué necesito tener listo?": "What do I need to have ready?",
  "Tu logo, fotos de algunas prendas y una idea de cómo vendes hoy: Instagram, WhatsApp o tienda física. Si te falta algo, lo resolvemos juntos.": "Your logo, photos of a few garments and an idea of how you sell today: Instagram, WhatsApp or a physical store. If something is missing, we sort it out together.",
  "¿Qué pasa después de la entrega?": "What happens after delivery?",
  "Te capacitamos, monitoreamos las primeras semanas y respondemos por WhatsApp.": "We train you, monitor the first weeks and answer on WhatsApp.",
  "Hola, quiero agendar una reunión gratis para mi tienda.": "Hi, I'd like to book a free meeting for my store.",
  "Agenda una reunión gratis: conversamos sobre tu tienda y te decimos qué haríamos y cuánto costaría.": "Book a free meeting: we talk about your store and tell you what we'd build and what it would cost.",
  'Cerrar': 'Close',
  'Saltar al contenido': 'Skip to content',
};

export function T(s) {
  if (__TIQ_LANG === 'en') {
    if (Object.prototype.hasOwnProperty.call(TIQ_EN, s)) return TIQ_EN[s];
    if (import.meta.env.DEV && s) console.warn('[i18n] missing EN:', s);
    return s;
  }
  return s;
}
