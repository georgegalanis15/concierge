import type { PartnersContent } from '../types';

// Página Para profesionales (/partners). Revisar con un hablante nativo y confirmar cada afirmación antes del lanzamiento.
export const partners: PartnersContent = {
  groups: [
    {
      id: 'attorneys',
      title: 'Abogados de sucesiones y de adultos mayores',
      challenge: 'Los cónyuges sobrevivientes, los clientes mayores y los albaceas suelen verse abrumados por los trámites que siguen a su asesoría.',
      help: 'Reunimos estados de cuenta, organizamos documentos, mantenemos las facturas al día y damos seguimiento a los pasos administrativos de una sucesión o un plan de cuidado, para que sus clientes lleguen preparados a las reuniones y sus recomendaciones se pongan en práctica.',
      points: [
        'Inventarios de cuentas, pólizas y obligaciones para albaceas',
        'Recopilación de documentos y seguimiento con instituciones financieras',
        'Pago ininterrumpido de facturas tras un fallecimiento o una incapacidad',
        'Registros organizados en el formato que usted prefiera',
      ],
      services: ['life-transition-support', 'estate-document-organization', 'elder-family-financial-care'],
    },
    {
      id: 'cpas',
      title: 'Contadores (CPA) y preparadores de impuestos',
      challenge: 'Algunos de sus clientes más valiosos son también los más desorganizados.',
      help: 'Convertimos la caja de recibos y las cuentas dispersas en registros limpios y conciliados, con un paquete de documentos completo entregado mucho antes de abril, no en la semana del plazo.',
      points: [
        'Recopilación de documentos fiscales durante todo el año',
        'Registros conciliados de cuentas bancarias y tarjetas de crédito',
        'Listas de documentos adaptadas a su forma de trabajar',
        'Un único punto de contacto para sus preguntas de seguimiento',
      ],
      services: ['tax-preparation-coordination', 'bill-pay-household-management', 'business-owner-executive-support'],
    },
    {
      id: 'wealth-advisors',
      title: 'Asesores patrimoniales independientes (RIA)',
      challenge: 'Sus mejores clientes esperan un servicio de family office, y crearlo internamente implica contratar personal.',
      help: 'Actuamos como su back office externo para la administración del hogar, de modo que pueda ofrecer un servicio de concierge al estilo family office a sus clientes más importantes sin aumentar su plantilla.',
      points: [
        'Pago de facturas, flujo de efectivo y administración del hogar para sus clientes',
        'Coordinación con usted sobre necesidades de liquidez, pagos de impuestos y documentos',
        'Un servicio discreto que le mantiene en el centro de la relación',
        'Sin asesoría de inversiones ni venta de productos: nunca competimos con usted',
      ],
      services: ['advisor-coordination', 'cash-flow-budgeting', 'bill-pay-household-management'],
    },
    {
      id: 'care-managers',
      title: 'Gestores de cuidado y directores de residencias para mayores',
      challenge: 'Los adultos mayores son blanco frecuente de fraudes, y a muchos les cuesta mantenerse al día con facturas y reclamaciones médicas.',
      help: 'Nos encargamos de las finanzas cotidianas de las personas a su cuidado: pagamos facturas, vigilamos fraudes y estafas, y ponemos en orden las reclamaciones médicas, con actualizaciones claras para sus familias.',
      points: [
        'Pago de facturas y supervisión de cuentas',
        'Vigilancia de fraudes y actividad inusual',
        'Seguimiento de facturas médicas y reclamaciones al seguro',
        'Actualizaciones periódicas para los familiares designados',
      ],
      services: ['elder-family-financial-care', 'medical-bill-claim-advocacy', 'bill-pay-household-management'],
    },
  ],
  principles: [
    {
      title: 'Su relación es lo primero',
      body: 'Trabajamos dentro del alcance que usted y su cliente acuerden, le mantenemos informado con el permiso del cliente y le remitimos cualquier pregunta de asesoría.',
    },
    {
      title: 'Confidencialidad por defecto',
      body: 'Cada relación comienza con un acuerdo de confidencialidad por escrito, y solo compartimos información con las personas que el cliente autoriza.',
    },
    {
      title: 'Funciones claramente separadas',
      body: 'No somos una firma de inversiones, de impuestos ni un bufete de abogados. Nunca competimos con su asesoría; ayudamos a los clientes a ponerla en práctica.',
    },
    {
      title: 'Sin honorarios por referencia, en ningún sentido',
      body: 'No pagamos ni aceptamos honorarios por referencia ni comisiones. Los clientes nos contratan directamente, y nuestro único incentivo es hacer bien el trabajo.',
    },
  ],
};
