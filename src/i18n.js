/* TIQ - i18n layer. Spanish is the source language; T(es) returns the English
   string when the page language is 'en', otherwise the original Spanish.
   The whole App re-renders when language changes, so every T() call re-evaluates. */

let __TIQ_LANG = 'es';
export function setI18nLang(l) { __TIQ_LANG = (l === 'en') ? 'en' : 'es'; }
export function getLang() { return __TIQ_LANG; }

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
  'llevamos tu tienda de ropa al siguiente nivel.': 'we take your clothing store to the next level.',
  'tu problema, nuestro problema.': 'your problem, our problem.',
  'prendas vendidas / día': 'garments sold / day',
  'VER SERVICIOS': 'VIEW SERVICES',
  'drops lanzados': 'drops launched',

  /* ===== Marquees ===== */
  'No plugins': 'No plugins',
  'No plantillas': 'No templates',
  'Solo código puro': 'Pure code only',
  'Nativo': 'Native',
  'Seguro': 'Secure',
  'Para moda': 'For fashion',
  'Todo en uno': 'All in one',
  'Sistema nativo': 'Native system',
  'Alta seguridad': 'High security',
  'Para tiendas de ropa': 'For clothing stores',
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
  'Para moda. Punto.': 'For fashion. Period.',
  'Tallas, colores, drops, devoluciones, fotos como editorial. Construido desde adentro del retail, no genérico.':
    'Sizes, colors, drops, returns, editorial photos. Built from inside retail, not generic.',
  'VERTICAL ESPECÍFICO — FASHION': 'SPECIFIC VERTICAL — FASHION',
  'PRINCIPIO 02': 'PRINCIPLE 02',
  'Cuenta regresiva, stock liberado a la hora exacta, paneles que aguantan tráfico real sin caerse.':
    'Countdown, stock released at the exact hour, panels that handle real traffic without crashing.',
  'CARGA — 10k usuarios concurrentes': 'LOAD — 10k concurrent users',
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
  'Web Informativa High-End': 'High-End Brand Website',
  'Una vitrina digital tan cuidada como la prenda. Tipografía, transiciones y storytelling diseñados para que la marca respire — sin temas reciclados.':
    'A digital storefront as crafted as the garment. Typography, transitions and storytelling designed to let the brand breathe — no recycled themes.',
  'Alta disponibilidad': 'High availability',
  'Entrega 3–5 semanas': 'Delivery 3–5 weeks',
  'Inventario + Panel Admin': 'Inventory + Admin Panel',
  'Un panel que tu equipo realmente usa. Stock por talla y color, fotos como en lookbook, métricas que dicen algo. Nativo, sin plugins.':
    'A panel your team actually uses. Stock by size and color, lookbook-style photos, metrics that mean something. Native, no plugins.',
  'Gestión visual': 'Visual management',
  'Estadísticas': 'Analytics',
  'Fotos de producto': 'Product photos',
  'Entrega 6–10 semanas': 'Delivery 6–10 weeks',

  /* ===== Why / Orbital ===== */
  'POR QUÉ NOSOTROS': 'WHY US',
  'para moda*': 'for fashion*',
  'Mientras otros crean sistemas para cualquier negocio, nosotros optimizamos e-commerces de moda. Cada característica nace de un problema real que vimos en tienda.':
    'While others build systems for any business, we optimize fashion e-commerce. Every feature is born from a real problem we saw in-store.',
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
  'Sin sprints rígidos ni rituales. Cuatro momentos, ritmo orgánico, decisiones tomadas en llamada — no en tickets.':
    'No rigid sprints or rituals. Four moments, organic pace, decisions made on a call — not in tickets.',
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
  'Una respuesta en menos de 24 horas. Sin formularios. Sin promesas. Solo un mensaje y una llamada.':
    'A reply in under 24 hours. No forms. No promises. Just a message and a call.',
};

export function T(s) {
  if (__TIQ_LANG === 'en') {
    return Object.prototype.hasOwnProperty.call(TIQ_EN, s) ? TIQ_EN[s] : s;
  }
  return s;
}
