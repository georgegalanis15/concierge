import type { FaqGroup } from '../types';

// Marque con `featured: true` las preguntas que deben aparecer en la vista previa de la página de inicio.
export const faqs: FaqGroup[] = [
  {
    id: 'about-our-services',
    topic: 'Sobre nuestros servicios',
    items: [
      {
        question: '¿Qué hace exactamente un concierge financiero?',
        answer:
          'Nos encargamos de la administración cotidiana de su vida financiera: pagar facturas, conciliar cuentas, organizar documentos, controlar plazos y coordinar con sus asesores. Piense en nosotros como el equipo de operaciones detrás de las finanzas de su hogar.',
        featured: true,
      },
      {
        question: '¿Ofrecen asesoría de inversiones, fiscal o legal?',
        answer:
          'No. No somos un asesor de inversiones registrado, un corredor de bolsa, una firma de CPA ni un bufete de abogados. Trabajamos junto a los profesionales en quienes ya confía —o le ayudamos a encontrar profesionales debidamente calificados— y facilitamos su trabajo.',
        featured: true,
      },
      {
        question: '¿Pueden trabajar con mis asesores actuales?',
        answer:
          'Sí, y lo preferimos. Gran parte de nuestro trabajo consiste en coordinar con su abogado, su CPA y su gestor patrimonial para que todos tengan lo que necesitan cuando lo necesitan.',
      },
      {
        question: '¿Pueden ayudarme con facturas médicas y reclamaciones al seguro?',
        answer:
          'Sí. Con su autorización por escrito, cotejamos las facturas con los estados de su aseguradora, damos seguimiento a errores y reclamaciones rechazadas, y preparamos la documentación de apelación. No podemos garantizar el resultado de una reclamación, pero nos aseguramos de que nada se pase por alto ni quede sin respuesta.',
      },
      {
        question: '¿Pueden ayudarme tras un fallecimiento, un divorcio o una herencia?',
        answer:
          'Sí. Aportamos una organización serena y paso a paso al lado financiero de los grandes cambios de vida: localizar cuentas, tramitar reclamaciones, mantener las facturas al día y coordinar los trámites con su abogado, al ritmo que a usted le convenga.',
      },
    ],
  },
  {
    id: 'privacy-and-security',
    topic: 'Privacidad y seguridad',
    items: [
      {
        question: '¿Cómo protegen mi privacidad?',
        answer:
          'Cada relación comienza con un acuerdo de confidencialidad. Limitamos el acceso al mínimo necesario, preferimos permisos de solo lectura y compartimos información únicamente con las personas que usted autoriza.',
        featured: true,
      },
      {
        question: '¿Van a custodiar o mover mi dinero?',
        answer:
          'Sus activos permanecen en sus propias cuentas y a su nombre. Cuando nos pide pagar facturas, lo hacemos dentro de los límites y reglas de aprobación que usted define, y cada pago queda documentado.',
      },
      {
        question: '¿Por qué su formulario de contacto no pregunta por mis finanzas?',
        answer:
          'Es intencional. Nunca solicitamos números de cuenta, números de Seguro Social ni saldos a través de nuestro sitio web ni por correo electrónico. La información confidencial solo se intercambia una vez iniciada la relación, por canales seguros que establecemos juntos.',
      },
    ],
  },
  {
    id: 'getting-started',
    topic: 'Primeros pasos',
    items: [
      {
        question: '¿Qué sucede en la primera llamada?',
        answer:
          'Una conversación tranquila y confidencial sobre su situación y lo que le gustaría delegar. No hay ningún compromiso, y le diremos con honestidad si somos la opción adecuada.',
        featured: true,
      },
      {
        question: '¿Cuánto tarda la incorporación?',
        answer:
          'Depende de la complejidad. La mayoría de los hogares quedan completamente incorporados en pocas semanas; hacemos la transición por etapas para no interrumpir nada.',
      },
      {
        question: '¿Trabajan con clientes en distintos estados?',
        answer:
          'Sí. Somos una firma totalmente virtual que atiende a clientes en todo Estados Unidos, incluidas familias con viviendas en varios estados.',
      },
      {
        question: 'Soy abogado, CPA o asesor. ¿Cómo funcionan las referencias?',
        answer:
          'Preséntenos a su cliente o pídale que se comunique directamente con nosotros. Acordamos el alcance con él, le mantenemos informado con su permiso y le remitimos cualquier pregunta de asesoría. No pagamos ni aceptamos honorarios por referencia. Puede leer más en nuestra página Para profesionales.',
      },
    ],
  },
  {
    id: 'engagement-and-fees',
    topic: 'Contratación y honorarios',
    items: [
      {
        question: '¿Cuánto cuesta?',
        answer:
          'Los honorarios dependen del alcance y la complejidad de cada relación. Después de una conversación inicial, le entregamos una propuesta clara por escrito. Precios disponibles a solicitud.',
      },
      {
        question: '¿Reciben comisiones u honorarios por referencia?',
        answer:
          'No. Nos pagan únicamente nuestros clientes, y no aceptamos comisiones, honorarios por referencia ni incentivos por productos.',
      },
      {
        question: '¿Puedo cambiar el alcance más adelante?',
        answer: 'Por supuesto. Muchos clientes comienzan con un alcance acotado y lo amplían a medida que crecen la confianza y las necesidades.',
      },
    ],
  },
];
