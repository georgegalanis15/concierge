import type { LegalContent } from '../types';
import { site } from '../site';

/**
 * TEXTO LEGAL DE MARCADOR DE POSICIÓN — PARA REVISIÓN DE UN ABOGADO.
 * Estructura ilustrativa únicamente; no constituye asesoría legal.
 */
const PH = '[Marcador de posición — para revisión de un abogado]';

export const legal: LegalContent = {
  privacy: {
    title: 'Política de privacidad',
    description: `Cómo ${site.name} recopila, utiliza y protege la información enviada a través de este sitio web.`,
    lastUpdated: 'Última actualización: [fecha] — marcador de posición',
    sections: [
      {
        heading: 'Información que recopilamos',
        paragraphs: [
          `${PH} A través de este sitio web recopilamos únicamente la información que usted decide enviar en nuestro formulario de contacto: su nombre, correo electrónico, teléfono opcional, método de contacto preferido, servicios de interés, una indicación general de la complejidad de su hogar y su mensaje.`,
          'No solicitamos números de cuenta, números de Seguro Social, saldos ni otra información financiera confidencial a través de este sitio web.',
        ],
      },
      {
        heading: 'Cómo utilizamos la información',
        paragraphs: [`${PH} Utilizamos la información que nos envía únicamente para responder a su consulta y coordinar una cita.`],
      },
      {
        heading: 'Divulgación a terceros',
        paragraphs: [`${PH} No vendemos información personal. Describa los proveedores de servicios (por ejemplo, de correo electrónico o alojamiento web) que procesan datos en su nombre.`],
      },
      {
        heading: 'Cookies y analítica',
        paragraphs: [`${PH} Describa las cookies, herramientas de analítica o tecnologías de seguimiento utilizadas en este sitio, o indique que no se utiliza ninguna.`],
      },
      {
        heading: 'Conservación y seguridad de los datos',
        paragraphs: [`${PH} Describa cuánto tiempo se conservan las consultas y las medidas de protección utilizadas.`],
      },
      {
        heading: 'Sus derechos',
        paragraphs: [`${PH} Describa los derechos de privacidad estatales aplicables (por ejemplo, conforme a la ley de California) y cómo ejercerlos.`],
      },
      {
        heading: 'Contacto',
        paragraphs: [`${PH} Puede enviar sus preguntas sobre esta política a ${site.email}.`],
      },
    ],
  },
  terms: {
    title: 'Términos de uso',
    description: `Los términos que rigen el uso del sitio web de ${site.name}.`,
    lastUpdated: 'Última actualización: [fecha] — marcador de posición',
    sections: [
      {
        heading: 'Aceptación de los términos',
        paragraphs: [`${PH} Al acceder a este sitio web, usted acepta estos términos.`],
      },
      {
        heading: 'Solo con fines informativos',
        paragraphs: [
          `${PH} El contenido de este sitio web es únicamente informativo y no constituye asesoría de inversiones, fiscal, legal ni de ningún otro tipo profesional. Usar este sitio o contactarnos no crea una relación de cliente.`,
        ],
      },
      {
        heading: 'Propiedad intelectual',
        paragraphs: [`${PH} Describa la titularidad del contenido, las marcas y el diseño del sitio web.`],
      },
      {
        heading: 'Limitación de responsabilidad',
        paragraphs: [`${PH} Inserte el texto de limitación de responsabilidad y exclusión de garantías.`],
      },
      {
        heading: 'Legislación aplicable',
        paragraphs: [`${PH} Especifique la legislación aplicable y la jurisdicción.`],
      },
    ],
  },
  disclosures: {
    title: 'Divulgaciones',
    description: `Información importante sobre la naturaleza y los límites de los servicios que presta ${site.name}.`,
    lastUpdated: 'Última actualización: [fecha] — marcador de posición',
    sections: [
      {
        heading: 'Naturaleza de los servicios',
        paragraphs: [
          `${PH} ${site.name} presta servicios de administración financiera y concierge, y no es un asesor de inversiones registrado, un corredor de bolsa (broker-dealer), una firma de CPA ni un bufete de abogados. No ofrecemos asesoría de inversiones, fiscal ni legal.`,
        ],
      },
      {
        heading: 'Profesionales externos',
        paragraphs: [`${PH} Los clientes siguen siendo responsables de contratar profesionales debidamente autorizados para asuntos de inversión, fiscales y legales. Describa cómo se gestionan las referencias, si las hay, y confirme que no se recibe compensación por ellas.`],
      },
      {
        heading: 'Custodia de activos',
        paragraphs: [`${PH} Indique que los activos de los clientes permanecen en cuentas a nombre del cliente y describa el alcance de cualquier autorización de pago otorgada.`],
      },
      {
        heading: 'Testimonios',
        paragraphs: [`${PH} Los testimonios que aparecen en este sitio son marcadores de posición hasta que se reemplacen con declaraciones aprobadas de clientes. Agregue cualquier divulgación requerida sobre testimonios.`],
      },
    ],
  },
};
