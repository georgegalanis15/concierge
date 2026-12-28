import type { EngagementContent, ProcessStep } from '../types';

export const engagement: EngagementContent = {
  tiers: [
    {
      id: 'essential',
      name: 'Esencial',
      tagline: 'Administración financiera fundamental, gestionada con confiabilidad.',
      idealFor: 'Personas y familias que desean delegar su administración financiera cotidiana y contar con una visión mensual clara.',
      scope: [
        'Pago de facturas y gestión financiera del hogar',
        'Conciliación y resumen mensual de cuentas',
        'Visión del flujo de efectivo y revisión del gasto',
        'Recopilación de documentos fiscales para su CPA',
        'Seguimiento de pólizas y renovaciones de seguros',
        'Contacto dedicado en horario laboral',
      ],
      pricing: 'Precios a solicitud',
    },
    {
      id: 'private',
      name: 'Privado',
      tagline: 'Cobertura integral y personalizada para vidas complejas.',
      idealFor: 'Familias con varias residencias, ejecutivos y empresarios que desean una coordinación amplia y proactiva en todos los aspectos de su vida financiera.',
      scope: [
        'Todo lo incluido en Esencial',
        'Coordinación de varias propiedades y del personal doméstico',
        'Organización patrimonial y documental con orientación sobre bóvedas digitales',
        'Concierge para compras importantes',
        'Cuidado financiero de adultos mayores y familiares',
        'Coordinación proactiva con todos sus asesores',
        'Respuesta prioritaria y disponibilidad ampliada',
      ],
      pricing: 'Precios a solicitud',
    },
  ],
  shared: [
    'Acuerdo de confidencialidad por escrito',
    'Sin comisiones ni venta de productos',
    'Reglas de aprobación bajo su control',
    'Informes en lenguaje claro',
  ],
  note: 'Cada relación se adapta a usted. Después de una conversación inicial, le entregamos una propuesta por escrito con un alcance y unos honorarios claros.',
};

export const process: ProcessStep[] = [
  {
    title: 'Llamada de descubrimiento',
    summary: 'Una conversación confidencial sobre su situación, sus prioridades y lo que le gustaría delegar.',
    details: [
      'Normalmente de 30 a 45 minutos, por teléfono o videollamada',
      'En esta etapa no se necesita ningún dato financiero confidencial',
      'Una opinión honesta sobre si somos la opción adecuada',
    ],
  },
  {
    title: 'Plan personalizado',
    summary: 'Una propuesta por escrito que define el alcance, las responsabilidades, las reglas de aprobación y los honorarios.',
    details: [
      'Adaptada a su hogar, no un paquete estándar',
      'Límites claros sobre lo que hacemos y lo que no',
      'Tiempo para revisarla con sus propios asesores',
    ],
  },
  {
    title: 'Incorporación',
    summary: 'Una transición cuidadosa y por etapas de cuentas, documentos y rutinas.',
    details: [
      'Acuerdo de confidencialidad firmado antes de compartir cualquier información',
      'Canales seguros establecidos para documentos y accesos',
      'Presentación ante sus asesores actuales, con su autorización',
    ],
  },
  {
    title: 'Acompañamiento continuo',
    summary: 'Una gestión constante y atenta, con revisiones periódicas con la frecuencia que usted prefiera.',
    details: [
      'Un contacto dedicado que conoce su situación',
      'Informes mensuales o trimestrales en lenguaje claro',
      'Alcance ajustado a medida que cambia su vida',
    ],
  },
];
