import type { CompanyContent } from '../types';
import { site } from '../site';

// NOTA: Confirme que cada afirmación refleja sus prácticas reales antes del lanzamiento.
export const company: CompanyContent = {
  philosophy: [
    'El patrimonio trae oportunidades y también administración: cuentas, propiedades, pólizas, plazos y personas que coordinar. Si nadie la atiende, esa administración consume en silencio el tiempo y la atención que debía proteger.',
    'METRON existe para llevar esa carga con cuidado. Trabajamos en segundo plano, mantenemos todo en orden y le presentamos solo lo que realmente requiere su criterio. Nuestra medida de éxito es sencilla: que usted tenga menos asuntos en mente.',
    'Deliberadamente no somos una firma de inversión, un despacho fiscal ni un bufete de abogados. Esa independencia nos permite trabajar junto a sus asesores de confianza, no competir con ellos, y concentrarnos por completo en que su vida financiera funcione bien.',
  ],
  nameMeaning: {
    greek: 'μέτρον',
    gloss: 'Griego antiguo · sustantivo · “medida”',
    paragraphs: [
      'La palabra *metron* significa “medida” en griego antiguo y es la raíz de la palabra “metro”. Evoca la máxima griega *metron ariston*, “la moderación es lo mejor”, atribuida a Cleóbulo, uno de los Siete Sabios de Grecia.',
      'La elegimos porque describe nuestra forma de trabajar: precisión en los detalles y equilibrio en el conjunto. Cada pago conciliado, cada plazo controlado y cada documento en su lugar, con un enfoque sereno y proporcionado que le presenta solo lo que requiere su atención.',
      'Es también el estándar que nos exigimos: todo en su justa medida, nada pasado por alto y nada en exceso.',
    ],
  },
  values: [
    {
      title: 'Discreción',
      body: 'Sus asuntos son privados. Compartimos información solo con las personas que usted autoriza, limitamos nuestro propio acceso al mínimo necesario y nunca hablamos de nuestros clientes, ni por nombre ni por detalle.',
    },
    {
      title: 'Mentalidad fiduciaria',
      body: 'Actuamos en su interés, no en el nuestro. No aceptamos comisiones, honorarios por referencia ni incentivos por productos, y le decimos con claridad cuando algo está fuera de nuestro alcance.',
    },
    {
      title: 'Capacidad de respuesta',
      body: 'Usted cuenta con un contacto dedicado que conoce su situación. Respondemos con prontitud, y nada espera a la próxima revisión si requiere atención inmediata.',
    },
  ],
  audiences: [
    {
      title: 'Ejecutivos y fundadores',
      body: 'Parejas profesionales con doble ingreso, ejecutivos y fundadores con poco tiempo libre. Recupere horas cada mes y no vuelva a olvidar una factura del hogar ni un plazo fiscal.',
      services: ['business-owner-executive-support', 'bill-pay-household-management', 'tax-preparation-coordination'],
    },
    {
      title: 'Familias con varias residencias',
      body: 'Hogares con varias propiedades, personal doméstico y numerosas pólizas, gestionados desde un centro sereno y organizado.',
      services: ['real-estate-property-finance', 'bill-pay-household-management', 'insurance-review'],
    },
    {
      title: 'Padres mayores y sus familias',
      body: 'Un apoyo que ayuda a los padres a mantener su independencia —vigilando fraudes y poniendo en orden las facturas médicas— sin trasladar la carga a sus hijos adultos.',
      services: ['elder-family-financial-care', 'medical-bill-claim-advocacy', 'estate-document-organization'],
    },
    {
      title: 'Transiciones de vida',
      body: 'Tras la pérdida del cónyuge, un divorcio o una herencia: organización financiera serena y paso a paso cuando todo parece demasiado.',
      services: ['life-transition-support', 'estate-document-organization', 'advisor-coordination'],
    },
  ],
  trustPoints: [
    {
      title: 'Confidencialidad por defecto',
      body: 'Cada relación comienza con un acuerdo de confidencialidad por escrito, que obliga individualmente a cada integrante del equipo.',
    },
    {
      title: 'Acceso mínimo necesario',
      body: 'Solicitamos solo el acceso que cada tarea requiere, preferimos permisos de solo lectura siempre que es posible y documentamos cada autorización.',
    },
    {
      title: 'Sin custodia de sus activos',
      body: 'Su dinero permanece en sus cuentas, en sus instituciones y a su nombre. Operamos dentro de los límites de aprobación que usted defina.',
    },
    {
      title: 'Independientes de la venta de productos',
      body: 'No vendemos inversiones, seguros ni productos financieros; nuestro único interés es que todo se haga bien.',
    },
  ],
  credentialsPlaceholder:
    'Marcador de posición: aquí se agregarán membresías profesionales, verificación de antecedentes, fianzas y detalles de seguros.',
  disclaimer: `${site.name} presta servicios de administración financiera y concierge, y no es un asesor de inversiones registrado, un corredor de bolsa (broker-dealer), una firma de contadores públicos (CPA) ni un bufete de abogados. No ofrecemos asesoría de inversiones, fiscal ni legal.`,
  hours: 'Lunes a viernes, de 9:00 a. m. a 6:00 p. m. (hora del Este) (marcador de posición)',
  location: 'Atendemos a clientes en todo el país, de forma totalmente virtual',
};
