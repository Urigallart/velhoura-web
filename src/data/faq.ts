import { maintenancePrice, plans } from "./plans";

/**
 * Questions a business owner asks before hiring a studio. Every answer is
 * built from facts already on the page — no promised turnaround times or
 * guarantees the studio has not committed to.
 */

export type Faq = { q: string; a: string };

const webPrices = plans
  .filter((p) => p.pricePrefix)
  .map((p) => `${p.name} ${p.pricePrefix?.toLowerCase()} ${p.price}`)
  .join(", ");

export const faqs: Faq[] = [
  {
    q: "¿Qué servicios ofrecéis?",
    a: "Cinco áreas que se complementan: marketing digital (SEO, auditoría y consultoría), implantación de IA (IA para empresas, automatización y chatbots), web (diseño web, tiendas online, desarrollo y mantenimiento), software y apps a medida (también CRM inmobiliario) y marca (logotipo, identidad, naming, diseño gráfico, packaging, diseño 3D y vídeo corporativo). Puedes contratar una sola o todas.",
  },
  {
    q: "¿Cuánto cuesta una página web?",
    a: `Publicamos precios orientativos para que sepas por dónde empezar: ${webPrices}. Los proyectos a medida se presupuestan según lo que necesites, y siempre conoces el precio antes de que empecemos.`,
  },
  {
    q: "¿Con qué tecnología hacéis las webs?",
    a: "Programamos cada web desde cero con tecnología moderna como React y Next.js, la misma con la que está hecha esta página: sin plantillas y sin WordPress. Así son más rápidas y seguras, y si necesitas actualizar contenidos te dejamos un panel sencillo para cambiar textos e imágenes tú mismo.",
  },
  {
    q: "¿Con qué tipo de empresas trabajáis?",
    a: "Sobre todo con pymes, comercios y profesionales que quieren una presencia digital seria sin tener que coordinar a varios proveedores. Estamos en Barcelona y trabajamos con clientes de toda España y de otros países, en remoto.",
  },
  {
    q: "¿Cómo es el proceso?",
    a: "Primero hablamos de tu negocio y tus objetivos. Después te enviamos un plan por escrito con lo que haremos y su coste. Construimos por etapas, revisando contigo cada avance, y tras el lanzamiento medimos los resultados para seguir mejorando.",
  },
  {
    q: "¿Qué necesito para empezar?",
    a: "Solo contarnos a qué te dedicas y qué quieres conseguir. Si ya tienes logotipo, textos o fotos, nos sirven; si no, te ayudamos a prepararlos.",
  },
  {
    q: "¿Trabajáis con clientes de fuera de Barcelona o de otros países?",
    a: "Sí. Tenemos la base en Barcelona, pero trabajamos con negocios de toda España y de otros países. Todo el proyecto se lleva en remoto, por videollamada y email, y podemos trabajar en español o en inglés.",
  },
  {
    q: "¿Hacéis páginas web para autónomos y pequeños negocios?",
    a: "Sí, es la mayor parte de nuestro trabajo. Para un autónomo o un negocio pequeño solemos empezar por una landing o una web de pocas páginas, bien hecha y adaptada a móvil, que se puede ampliar más adelante cuando el negocio lo pida.",
  },
  {
    q: "¿Me ayudáis a aparecer en Google?",
    a: "Sí. Todas nuestras webs salen con el SEO técnico hecho: velocidad, estructura y textos pensados para que Google entienda a qué te dedicas. Si quieres ir más allá, trabajamos el posicionamiento SEO (también el local, esté donde esté tu negocio) y campañas de Google Ads para aparecer cuando te buscan.",
  },
  {
    q: "¿Y cuando la web ya está publicada?",
    a: `El mantenimiento es opcional y va aparte del precio de la web, desde ${maintenancePrice("es")}, que es la opción más económica (según el tipo de web o programa, puede subir): nos encargamos de las actualizaciones, copias de seguridad, de vigilar que siga en línea, de pequeños cambios de textos e imágenes y del soporte por email. Si prefieres llevarla tú, te la entregamos lista y te explicamos cómo hacerlo.`,
  },
];
