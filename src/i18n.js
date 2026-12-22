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
  'Proceso': 'Process',
  'Nosotros': 'About',

  /* ===== Manifesto ===== */
  'Cómo': 'How we',
  'pensamos': 'think',
  'Cuatro principios que aplican a cada proyecto, sin excepciones.':
    'Four principles that apply to every project, no exceptions.',
  'Cuenta regresiva, stock liberado a la hora exacta, paneles que aguantan tráfico real sin caerse.':
    'Countdown, stock released at the exact hour, panels that handle real traffic without crashing.',
  'Sin intermediarios': 'No middlemen',
  'Pasarela directa a tu cuenta. Cero comisiones por venta. El dinero llega completo.':
    'Payment gateway straight to your account. Zero commission per sale. The money arrives in full.',
  'Humanos al teléfono': 'Humans on the phone',
  'Sin tickets, sin chatbot. Respondemos en menos de 24 horas y hablas directo con quien escribió el código.':
    'No tickets, no chatbot. We reply in under 24 hours, and you talk straight to the person who wrote the code.',

  /* ===== Services ===== */
  'Lo que construimos': 'What we build',
  'Dos productos. Sin plantillas, sin plugins inflados. Código propio para que tu tienda no dependa de nadie.':
    'Two products. No templates, no bloated plugins. Our own code so your store depends on no one.',

  /* ===== Why / Orbital ===== */

  /* ===== Process ===== */
  'Cómo trabajamos': 'How we work',
  'Reunión inicial': 'Kickoff meeting',
  'Te escuchamos durante una hora. Sin formularios. Sin pitch. Aprendemos cómo opera tu marca antes de proponer cualquier cosa.':
    'We listen for an hour. No forms. No pitch. We learn how your brand operates before proposing anything.',
  'Prototipo y diseño': 'Prototype and design',
  'Prototipos preliminares en tu mano antes del siguiente paso, iteramos contigo hasta que sientas que el producto es tuyo.':
    'Preliminary prototypes in your hand before the next step — we iterate with you until the product feels yours.',
  'Entrega y acompañamiento': 'Delivery and support',
  'No desaparecemos al lanzar. Te capacitamos, monitoreamos las primeras semanas y respondemos por WhatsApp.':
    "We don't vanish at launch. We train you, monitor the first weeks and answer on WhatsApp.",
  '¿Listo para empezar? Una llamada de 60 minutos es suficiente.':
    'Ready to start? A 60-minute call is enough.',

  /* ===== El Panel ===== */
  'Inventario que respira': 'Inventory that breathes',
  'Drops con cuenta regresiva': 'Drops with a countdown',

  /* ===== About ===== */
  'Sobre nosotros': 'About us',
  'y cada tienda, una página que la venda.': 'and every store, a page that sells it.',

  /* ===== Contact ===== */
  'Hagámoslo': "Let's make it",
  'real': 'real',

  /* ===== Second-hand positioning, values, FAQ, CTAs ===== */
  "Preguntas": "FAQ",
  "Páginas web y sistemas de inventario para tiendas de ropa de segunda mano.": "Websites and inventory systems for second-hand clothing stores.",
  "páginas web y sistemas de inventario para tiendas de ropa de segunda mano.": "websites and inventory systems for second-hand clothing stores.",
  "tú eliges qué necesitas.": "you choose what you need.",
  "AGENDAR REUNIÓN GRATIS": "BOOK A FREE MEETING",
  "Agendar reunión gratis": "Book a free meeting",
  "Cada prenda": "Every garment",
  "merece una": "deserves a",
  'segunda vida': 'second life',
  'Hecho para segunda mano': 'Made for second-hand',
  "Piezas únicas, estado de cada prenda, drops y fotos como editorial. Construido desde adentro de una tienda real, no genérico.": "One-of-a-kind pieces, condition of every garment, drops and editorial photos. Built from inside a real store, not generic.",
  'Listo para drops': 'Ready for drops',
  "Landing page a la medida": "Custom landing page",
  "Una vitrina para tu tienda: tus fotos, tu estilo y un botón directo a WhatsApp o Instagram. Diseño propio, sin plantillas recicladas.": "A storefront for your shop: your photos, your style and a direct button to WhatsApp or Instagram. Original design, no recycled templates.",
  "Se puede pedir sola": "Available on its own",
  "Se puede pedir solo": "Available on its own",
  "Panel admin + inventario": "Admin panel + inventory",
  "En segunda mano cada prenda es única. Súbela con fotos, talla, estado y precio, y márcala como vendida en un clic. Hecho para tu equipo, sin plugins.": "In second-hand, every garment is unique. Upload it with photos, size, condition and price, and mark it sold in one click. Built for your team, no plugins.",
  "¿Las dos? También. Lo definimos juntos en la reunión.": "Both? Sure. We define it together in the meeting.",
  'Demo · datos de ejemplo': 'Demo · sample data',
  "Tres pasos. Las decisiones se toman en una llamada, no por tickets.": "Three steps. Decisions get made on a call, not in tickets.",
  "Somos dos estudiantes de ingeniería.": "We are two engineering students.",
  "estudia Ingeniería en Computación en el Tecnológico de Costa Rica (TEC).": "studies Computer Engineering at the Costa Rica Institute of Technology (TEC).",
  "estudia Ingeniería en Sistemas y es dueño de": "studies Systems Engineering and owns",
  ", una tienda de ropa de segunda mano: conoce el negocio desde adentro.": ", a second-hand clothing store, so the business is known from the inside.",
  "Sin cuentas nuevas ni procesos corporativos: hablas directo con quienes construyen tu sistema.": "No account managers or corporate processes: you talk directly to the people who build your system.",
  'Antes de escribirnos': 'Before you write to us',
  "¿Cuánto cuesta?": "How much does it cost?",
  "Depende de lo que necesites: una landing, un panel admin o ambos, y qué tan grande es tu catálogo. Lo vemos en una reunión gratis y después te enviamos una cotización.": "It depends on what you need: a landing page, an admin panel or both, and how large your catalog is. We go over it in a free meeting and then send you a quote.",
  "¿Puedo pedir solo una de las dos cosas?": "Can I order just one of the two?",
  "Sí. Puedes empezar con la landing y sumar el panel después, o al revés. Tú decides el alcance.": "Yes. You can start with the landing page and add the panel later, or the other way around. You decide the scope.",
  "¿Qué necesito tener listo?": "What do I need to have ready?",
  "Tu logo, fotos de algunas prendas y una idea de cómo vendes hoy: Instagram, WhatsApp o tienda física. Si te falta algo, lo resolvemos juntos.": "Your logo, photos of a few garments and an idea of how you sell today: Instagram, WhatsApp or a physical store. If something is missing, we sort it out together.",
  "¿Qué pasa después de la entrega?": "What happens after delivery?",
  "Te dejamos todo funcionando y te enseñamos a usarlo, por ejemplo a subir prendas y marcarlas como vendidas. Si algo falla o quieres un cambio, nos escribes por WhatsApp y respondemos en menos de 24 horas.": "We leave everything running and show you how to use it, for example how to upload garments and mark them as sold. If something breaks or you want a change, message us on WhatsApp and we reply in under 24 hours.",
  "Hola, quiero agendar una reunión gratis para mi tienda.": "Hi, I'd like to book a free meeting for my store.",
  "Agenda una reunión gratis: conversamos sobre tu tienda y te decimos qué haríamos y cuánto costaría.": "Book a free meeting: we talk about your store and tell you what we'd build and what it would cost.",
  'Saltar al contenido': 'Skip to content',
  'Respondemos en menos de 24 h': 'We reply in under 24 h',
  'Ejemplo': 'Example',
  'Principios': 'Principles',
  'Panel': 'Panel',
  'Inicio': 'Home',
  'Cerrar': 'Close',
  /* ===== Jacket index ===== */
  'Cuello': 'Collar',
  'Mangas': 'Sleeves',
  'Bolsillo': 'Pocket',
  'Bolsillos': 'Pockets',
  'Parche': 'Patch',
  'Cremallera': 'Zipper',
  'Índice de la página': 'Page index',
  'Cada parte de la chaqueta lleva a una sección.': 'Each part of the jacket takes you to a section.',
  'Arrástrala para girarla.': 'Drag it to turn it.',
  'Chaqueta de trabajo negra de los 90, con cuello de pana y un parche CE': 'Black 90s work jacket with a corduroy collar and a CE patch',
  /* ===== Before / after ===== */
  'Del DM a tu tienda': 'From DMs to your store',
  'Arrastra la línea para comparar. Lo que hoy te preguntan uno por uno, en tu tienda ya está a la vista: precio, talla y si sigue disponible.': 'Drag the line to compare. What customers ask you one by one today is already in plain view in your store: price, size and whether it is still available.',
  'Hoy · por mensaje': 'Today · by DM',
  '23 sin leer': '23 unread',
  'tutienda.com': 'yourstore.com',
  'Con tu tienda en línea': 'With your online store',
  'eso esoo, a cuanto la detroit?': 'yesss, how much for the detroit?',
  'todavia tienes aquel vestido verde?': 'do you still have that green dress?',
  'de por casualidad la sudadera es L?': 'any chance the hoodie is an L?',
  'me puede apartar esa chema de los 90s?': 'can you hold that 90s shirt for me?',
  'Comparar antes y después': 'Compare before and after',
  'Ejemplo con datos inventados.': 'Example with made-up data.',
  /* ===== Panel demo, founders, values ===== */
  'Tu tienda, desde adentro': 'Your store, from the inside',
  "Así se ve un panel hecho para segunda mano. Baja para recorrer cinco vistas.": "This is what a panel built for second-hand looks like. Scroll to go through five views.",
  "Cada prenda es única: talla, estado y precio en una sola fila. Cuando se vende, se marca y desaparece de la tienda. Nadie vende lo que ya no existe.": "Every garment is unique: size, condition and price in a single row. Once sold, it's marked and leaves the store. Nobody sells what no longer exists.",
  "Programas el lanzamiento y las piezas se publican a la hora exacta. Tus clientes llegan avisados, sin refrescar la página.": "You schedule the launch and the pieces go live at the exact time. Your customers arrive notified, no page refreshing.",
  "Ventas que dicen algo": "Sales that say something",
  "Pocas métricas, las que mueven decisiones: qué se vende, qué no, en qué talla y a qué precio.": "A few metrics, the ones that drive decisions: what sells, what doesn't, in which size and at what price.",
  "Cambios y devoluciones": "Exchanges and returns",
  "El cambio de talla queda registrado y el inventario se ajusta solo. Sin correos sueltos ni hojas de cálculo en paralelo.": "The size exchange is logged and inventory adjusts itself. No stray emails or parallel spreadsheets.",
  "Clientes VIP": "VIP customers",
  "Códigos privados y acceso anticipado a los drops para tus clientes de siempre, dentro del mismo sistema.": "Private codes and early access to drops for your regulars, inside the same system.",
  "Ejemplo del panel admin": "Admin panel example",
  "panel.tutienda.com": "panel.yourstore.com",
  "Vistas del panel": "Panel views",
  "Inventario": "Inventory",
  "Drops": "Drops",
  "Ventas": "Sales",
  "Cambios": "Exchanges",
  "En vivo": "Live",
  "Prendas": "Garments",
  "Vendidas hoy": "Sold today",
  "Reservadas": "On hold",
  "Prenda": "Garment",
  "Talla · estado": "Size · condition",
  "Precio": "Price",
  "Estado": "Status",
  "Chaqueta Detroit": "Detroit jacket",
  "Vestido verde": "Green dress",
  "Sudadera universitaria": "College sweatshirt",
  "Camisa 90s": "90s shirt",
  "Disponible": "Available",
  "Vendida": "Sold",
  "Reservada": "On hold",
  "Ingeniería en Computación": "Computer Engineering",
  "Tecnológico de Costa Rica": "Costa Rica Institute of Technology",
  "Ingeniería en Sistemas": "Systems Engineering",
  "Dueño de Abstract Vintage": "Owner of Abstract Vintage",
  "Próximo drop": "Next drop",
  "Piezas": "Pieces",
  "Avisos": "Alerts",
  "Drop": "Drop",
  "Fecha": "Date",
  "Drop invierno": "Winter drop",
  "Sáb · 10:00": "Sat · 10:00",
  "Sáb · 17:00": "Sat · 17:00",
  "Por definir": "TBD",
  "Programado": "Scheduled",
  "Borrador": "Draft",
  "Ventas del mes": "Sales this month",
  "Ticket promedio": "Average order",
  "Talla top": "Top size",
  "Solicitudes": "Requests",
  "Resueltas": "Resolved",
  "Tiempo medio": "Average time",
  "Pedido": "Order",
  "Cambio": "Exchange",
  "Devolución": "Return",
  "Aprobado": "Approved",
  "Pendiente": "Pending",
  "Acceso": "Access",
  "1 h antes": "1 h early",
  "Compras VIP": "VIP purchases",
  "Cliente": "Customer",
  "Código": "Code",
  "Compras": "Purchases",
  "Activo": "Active",
  "Invitada": "Invited",
};

export function T(s) {
  if (__TIQ_LANG === 'en') {
    if (Object.prototype.hasOwnProperty.call(TIQ_EN, s)) return TIQ_EN[s];
    if (import.meta.env.DEV && s) console.warn('[i18n] missing EN:', s);
    return s;
  }
  return s;
}

// Quiet T for sample data cells that mix words with prices, codes and names:
// translates when an entry exists, otherwise shows the value as is, no warning.
export const Tdata = (s) => (__TIQ_LANG === 'en' && Object.prototype.hasOwnProperty.call(TIQ_EN, s) ? TIQ_EN[s] : s);
