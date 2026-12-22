// Ajustes visuales elegidos en el panel Tweaks 
export const SETTINGS = {
  customCursor: true,
};

// PENDIENTE: reemplazar con los datos reales antes de publicar.
export const CONTACT = {
  whatsapp: '50600000000',          // solo dígitos, con 506 al inicio
  whatsappLabel: '+506 0000 0000',
  instagram: 'clothingengine',
  email: 'hola@clothingengine.com',
};

export const whatsappLink = (text) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

// Footer year, read once on load (no hardcoded 2026 going stale).
export const YEAR = new Date().getFullYear();

// Page index: the menu and the jacket list the same sections, in page order, with the same names.
export const PAGE_INDEX = [
  { label: 'Inicio', href: '#top' },
  { label: 'Servicios', href: '#services' },
  { label: 'Proceso', href: '#process' },
  { label: 'Nosotros', href: '#about' },
  { label: 'Preguntas', href: '#faq' },
  { label: 'Agendar reunión gratis', href: '#contact' },
];
