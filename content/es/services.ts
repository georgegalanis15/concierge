import type { ServiceSlug, ServiceText } from '../types';

// Traducción al español neutro (EE. UU.). Revisar con un hablante nativo antes del lanzamiento.
export const services: Record<ServiceSlug, ServiceText> = {
  'bill-pay-household-management': {
    title: 'Pago de facturas y gestión financiera del hogar',
    summary:
      'Gestionamos el lado financiero de su hogar —facturas, nómina del personal doméstico, suscripciones y cuentas— para que nada se pase por alto y nada requiera su atención salvo cuando deba.',
    metaDescription:
      'Pago de facturas, nómina del personal doméstico y negociación con proveedores, con total discreción, para familias y ejecutivos. Cada pago a tiempo, cada cuenta conciliada.',
    whatItIs: [
      'Un equipo dedicado administra en su nombre el flujo constante de obligaciones del hogar: servicios, gastos de propiedades, membresías, pagos al personal, colegiaturas y las decenas de pequeños asuntos que se acumulan entre varias residencias.',
      'Usted decide cuánta autoridad tenemos. Pagamos, conciliamos, señalamos cualquier anomalía y le entregamos un resumen mensual claro, para que siempre sepa cómo están las cosas sin tener que revisarlas.',
    ],
    whoItsFor: [
      'Familias con más de una residencia o con personal doméstico',
      'Ejecutivos y fundadores cuyo tiempo vale más en otras tareas',
      'Quienes desean un segundo par de ojos que detecte errores, cargos duplicados y renovaciones olvidadas',
    ],
    included: [
      'Pago programado y puntual de facturas según las reglas de aprobación que usted defina',
      'Conciliación mensual de cuentas bancarias y tarjetas de crédito',
      'Revisión de facturas y estados de cuenta para detectar errores o actividad inusual',
      'Nómina de niñeras, personal de limpieza y jardineros, gestionada a través de su proveedor de nómina',
      'Revisión de las facturas recurrentes y negociación con proveedores para obtener mejores condiciones',
      'Seguimiento de suscripciones, membresías y renovaciones',
      'Un resumen mensual breve y en lenguaje claro',
    ],
    howItWorks: [
      { title: 'Mapear', body: 'Hacemos un inventario de cada obligación recurrente, cuenta y beneficiario, y acordamos con usted los límites de aprobación.' },
      { title: 'Transición', body: 'Trasladamos las facturas a un calendario tranquilo y predecible, sin alterar lo que ya funciona.' },
      { title: 'Operar', body: 'Cada mes nos encargamos de pagos y conciliaciones, y le presentamos solo lo que requiere una decisión.' },
    ],
  },

  'cash-flow-budgeting': {
    title: 'Flujo de efectivo, presupuesto y supervisión del gasto',
    summary:
      'Una visión clara y actualizada de lo que entra, lo que sale y lo que está previsto, construida en torno a su forma de vivir y no a una plantilla genérica.',
    metaDescription:
      'Gestión privada del flujo de efectivo, presupuesto y supervisión del gasto para hogares de alto patrimonio. Claridad sin hojas de cálculo.',
    whatItIs: [
      'Reunimos ingresos, gastos y compromisos futuros de sus cuentas en una sola imagen clara, actualizada con regularidad.',
      'El objetivo no es restringir, sino aclarar: saber que hay liquidez para impuestos, compras importantes e imprevistos, y que el gasto coincide con sus intenciones.',
    ],
    whoItsFor: [
      'Hogares con ingresos irregulares, como bonos, distribuciones o retiros de un negocio',
      'Familias que desean visibilidad compartida sin compartir cada contraseña',
      'Clientes que se preparan para un gran cambio: una venta, una mudanza, una nueva etapa',
    ],
    included: [
      'Vista consolidada del flujo de efectivo de las cuentas que usted decida incluir',
      'Un plan de gasto práctico, alineado con sus prioridades',
      'Planificación de liquidez para pagos de impuestos y gastos importantes previstos',
      'Revisiones de gasto mensuales o trimestrales',
      'Alertas tempranas cuando los saldos o el gasto se desvían del plan',
      'Coordinación con su gestor patrimonial sobre necesidades de efectivo',
    ],
    howItWorks: [
      { title: 'Comprender', body: 'Revisamos los últimos doce meses para ver patrones reales, no suposiciones.' },
      { title: 'Planificar', body: 'Juntos definimos un plan de gasto y liquidez que refleje lo que le importa.' },
      { title: 'Supervisar', body: 'Damos seguimiento al plan y nos reunimos con usted con la frecuencia que prefiera.' },
    ],
  },

  'tax-preparation-coordination': {
    title: 'Coordinación de la preparación de impuestos',
    summary:
      'Reunimos, organizamos y entregamos todo lo que su contador (CPA) necesita, completo y a tiempo, y damos seguimiento a pagos estimados y plazos durante todo el año.',
    metaDescription:
      'Coordinación de la preparación de impuestos en colaboración con su CPA. Documentos organizados, plazos controlados y menos urgencias de último minuto.',
    whatItIs: [
      'La temporada de impuestos suele tratarse menos de impuestos y más de papeleo. Recopilamos estados de cuenta, recibos y formularios de cada fuente, los organizamos como su CPA prefiere y damos seguimiento a lo que falte.',
      'No preparamos declaraciones ni damos asesoría fiscal. Facilitamos el trabajo de su CPA y reducimos su propia participación.',
    ],
    whoItsFor: [
      'Clientes con varias entidades, propiedades, sociedades o formularios K-1',
      'Quienes han pedido prórrogas porque los documentos llegaron tarde',
      'Familias que desean que los pagos estimados se controlen y nunca se omitan',
    ],
    included: [
      'Recopilación y organización de documentos fiscales durante todo el año',
      'Una lista de documentos elaborada junto con su CPA',
      'Seguimiento de pagos estimados y fechas de presentación',
      'Gestión ante instituciones por formularios faltantes o corregidos',
      'Entrega segura de un paquete completo a su CPA',
      'Coordinación de las preguntas del CPA para que usted responda una sola vez',
    ],
    howItWorks: [
      { title: 'Alinear', body: 'Nos reunimos con su CPA para acordar exactamente qué necesita y en qué formato.' },
      { title: 'Recopilar', body: 'Durante el año reunimos y archivamos los documentos a medida que llegan.' },
      { title: 'Entregar', body: 'Entregamos un paquete completo y organizado y atendemos las preguntas posteriores.' },
    ],
  },

  'estate-document-organization': {
    title: 'Organización patrimonial y documental',
    summary:
      'Sus documentos importantes —planes sucesorios, escrituras, pólizas, títulos y registros de cuentas— organizados, actualizados y accesibles para las personas correctas en el momento oportuno.',
    metaDescription:
      'Organización patrimonial y documental y una bóveda segura de documentos familiares. Sepa dónde está todo y quién tiene acceso.',
    whatItIs: [
      'Creamos un registro bien estructurado de sus documentos importantes y de la información que su familia y asesores necesitarían en una emergencia.',
      'Configuramos y mantenemos una bóveda segura de documentos familiares para sus documentos esenciales, acordamos quién debe tener acceso y la mantenemos al día a medida que cambia su vida. No redactamos documentos legales; trabajamos con su abogado.',
    ],
    whoItsFor: [
      'Familias que tienen un plan sucesorio pero no saben dónde está cada documento',
      'Clientes que desean un plan claro y seguro para “si algo me sucede”',
      'Albaceas y fiduciarios que necesitan poner orden en registros existentes',
    ],
    included: [
      'Inventario de documentos legales, de propiedades, de seguros y financieros clave',
      'Configuración y mantenimiento continuo de una bóveda segura de documentos familiares',
      'Un plan de acceso acordado con usted y con su abogado',
      'Un resumen de información de emergencia para familiares designados',
      'Recordatorios anuales de los documentos que deben actualizarse',
      'Coordinación con su abogado sucesorio sobre documentos faltantes',
    ],
    howItWorks: [
      { title: 'Inventariar', body: 'Localizamos y catalogamos lo que existe hoy, y anotamos lo que falta.' },
      { title: 'Organizar', body: 'Organizamos su bóveda de documentos familiares con una estructura lógica y acordamos quién puede ver qué.' },
      { title: 'Mantener', body: 'Mantenemos los registros al día y proponemos revisiones cuando cambian las circunstancias.' },
    ],
  },

  'insurance-review': {
    title: 'Revisión de seguros y gestión de pólizas',
    summary:
      'Una visión completa de su cobertura —viviendas, vehículos, colecciones, responsabilidad civil, vida y salud—, con renovaciones controladas y posibles vacíos comentados con su corredor.',
    metaDescription:
      'Revisión de seguros y gestión de pólizas para hogares complejos. Renovaciones controladas, pólizas organizadas y vacíos señalados a su corredor.',
    whatItIs: [
      'Los hogares de alto patrimonio suelen tener muchas pólizas con varias aseguradoras, cada una con una fecha de renovación distinta. Las reunimos en un calendario organizado y lo mantenemos al día.',
      'No somos una agencia de seguros ni vendemos pólizas. Le ayudamos a usted y a su corredor a ver el panorama completo para decidir con intención.',
    ],
    whoItsFor: [
      'Propietarios de varias propiedades, vehículos, embarcaciones o colecciones valiosas',
      'Familias cuya cobertura no se ha revisado desde un cambio importante de vida',
      'Clientes que desean que renovaciones y primas se gestionen de forma confiable',
    ],
    included: [
      'Un calendario consolidado de pólizas, límites y fechas de renovación',
      'Recordatorios de renovación y coordinación del pago de primas',
      'Preguntas y posibles vacíos documentados para su corredor',
      'Apoyo con la documentación y el seguimiento de reclamaciones',
      'Registro de avalúos e inventarios de bienes de valor',
      'Reunión anual de revisión de cobertura con su corredor',
    ],
    howItWorks: [
      { title: 'Reunir', body: 'Recopilamos cada póliza y su hoja de declaraciones en un solo lugar.' },
      { title: 'Revisar', body: 'Resumimos la cobertura y preparamos preguntas para su corredor.' },
      { title: 'Gestionar', body: 'Damos seguimiento continuo a renovaciones, pagos y reclamaciones.' },
    ],
  },

  'real-estate-property-finance': {
    title: 'Coordinación financiera de bienes raíces y propiedades',
    summary:
      'La administración financiera de sus propiedades —hipotecas, impuestos prediales, cuotas de asociación, administradores y registros— coordinada en un solo lugar.',
    metaDescription:
      'Coordinación financiera de bienes raíces para propietarios de varias viviendas. Hipotecas, impuestos prediales, administradores y registros en orden.',
    whatItIs: [
      'Cada propiedad trae sus propios prestamistas, autoridades fiscales, asociaciones, proveedores y administradores. Coordinamos el aspecto financiero de todos ellos.',
      'Mantenemos organizados los calendarios de pago, los registros y la documentación, y actuamos como punto único de contacto con administradores y proveedores cuando usted prefiera no hacerlo.',
    ],
    whoItsFor: [
      'Propietarios de residencias principales, vacacionales y de inversión',
      'Familias con residencias en más de un estado o país',
      'Clientes con propiedades en alquiler que desean registros claros y ordenados',
    ],
    included: [
      'Coordinación de pagos de hipoteca, impuesto predial y cuotas de asociación',
      'Registros de ingresos y gastos por propiedad',
      'Enlace con administradores de propiedades y proveedores clave',
      'Seguimiento de avalúos, plazos de apelación y cambios en cuentas de depósito (escrow)',
      'Registros organizados para apoyar a su CPA y a su abogado',
      'Apoyo durante refinanciamientos y solicitudes de documentos de prestamistas',
    ],
    howItWorks: [
      { title: 'Perfilar', body: 'Elaboramos un perfil financiero de cada propiedad y sus obligaciones.' },
      { title: 'Coordinar', body: 'Definimos calendarios y nos convertimos en el punto de contacto que usted designe.' },
      { title: 'Informar', body: 'Usted recibe una visión clara de los costos y la documentación de cada propiedad.' },
    ],
  },

  'major-purchase-concierge': {
    title: 'Concierge para compras importantes',
    summary:
      'Apoyo sereno y organizado para adquisiciones significativas —viviendas, vehículos, arte y yates—, desde la documentación y la logística de fondos hasta el seguro y el cierre.',
    metaDescription:
      'Concierge para compras importantes de viviendas, vehículos, arte y yates. Documentación, logística de fondos, seguros y cierre coordinados con discreción.',
    whatItIs: [
      'Las compras importantes implican muchas piezas: documentación, transferencias, plazos, seguros, registros y los asesores de cada etapa. Nosotros las mantenemos coordinadas.',
      'No negociamos en su nombre ni le aconsejamos si comprar o no. Nos aseguramos de que el camino administrativo, desde la decisión hasta la posesión, sea fluido y nada quede pendiente.',
    ],
    whoItsFor: [
      'Compradores de segundas viviendas, aeronaves, yates, arte o vehículos de colección',
      'Clientes que compran en otros estados o a través de entidades',
      'Quienes desean un único punto de contacto organizado hasta el cierre',
    ],
    included: [
      'Un cronograma y una lista de verificación compartidos con sus asesores',
      'Coordinación de solicitudes de documentos y firmas',
      'Planificación de la logística de fondos con su banco y su gestor patrimonial',
      'Coordinación del seguro antes de la entrega',
      'Organización de títulos, registros y documentos de propiedad',
      'Configuración posterior a la compra: pagos, almacenamiento y mantenimiento',
    ],
    howItWorks: [
      { title: 'Preparar', body: 'Definimos cada paso, cada plazo y cada parte involucrada.' },
      { title: 'Coordinar', body: 'Gestionamos la documentación y la comunicación hasta el cierre.' },
      { title: 'Instalar', body: 'Configuramos pagos, registros y seguros continuos para el nuevo bien.' },
    ],
  },

  'elder-family-financial-care': {
    title: 'Cuidado financiero de adultos mayores y familiares',
    summary:
      'Apoyo respetuoso y cercano para padres mayores y familiares —facturas, beneficios, costos de cuidado, reclamaciones médicas y trámites— que les ayuda a mantener su independencia sin trasladar la carga a sus hijos adultos.',
    metaDescription:
      'Cuidado financiero de adultos mayores: facturas, vigilancia de fraudes, reclamaciones médicas y trámites, preservando su independencia sin sobrecargar a la familia.',
    whatItIs: [
      'Cuando un padre o familiar necesita ayuda con sus finanzas, las familias suelen enfrentar distancia, falta de tiempo y conversaciones difíciles. Intervenimos con cuidado y con dignidad.',
      'Gestionamos las finanzas cotidianas, vigilamos fraudes y estafas, señalamos la actividad inusual, ponemos en orden las facturas médicas y mantenemos informados a los familiares designados, siempre dentro de la autoridad debidamente otorgada. Los padres siguen al frente de su propia vida, y sus hijos ganan tranquilidad en lugar de un segundo trabajo.',
    ],
    whoItsFor: [
      'Hijos adultos que apoyan a un padre a distancia',
      'Familias que coordinan los costos de cuidado entre varios hermanos',
      'Personas que planifican con anticipación sus propios años futuros',
    ],
    included: [
      'Pago de facturas y supervisión de cuentas del familiar',
      'Vigilancia de fraudes y estafas, con aviso inmediato de cualquier actividad inusual',
      'Organización de documentos médicos, de cuidado y de beneficios',
      'Seguimiento de facturas médicas y reclamaciones al seguro',
      'Coordinación de la facturación con proveedores de cuidado',
      'Actualizaciones periódicas a los familiares designados',
      'Coordinación con el abogado de la familia sobre documentos de representación',
    ],
    howItWorks: [
      { title: 'Escuchar', body: 'Nos reunimos con la familia y, cuando es posible, con la persona a quien apoyaremos.' },
      { title: 'Establecer', body: 'Confirmamos la autoridad adecuada y acordamos cómo se compartirán las novedades.' },
      { title: 'Cuidar', body: 'Nos ocupamos del día a día y mantenemos a todos debidamente informados.' },
    ],
  },

  'medical-bill-claim-advocacy': {
    title: 'Gestión de facturas médicas y reclamaciones',
    summary:
      'Revisamos las facturas médicas frente a lo que su aseguradora indica que usted debe, detectamos errores y damos seguimiento con proveedores y aseguradoras hasta resolver cada reclamación, para que no sea usted quien espere al teléfono.',
    metaDescription:
      'Gestión de facturas médicas y reclamaciones al seguro: facturas cotejadas con la aseguradora, errores detectados y seguimiento de reclamaciones y apelaciones.',
    whatItIs: [
      'La facturación médica es confusa incluso cuando todo sale bien. Llegan cobros de varios proveedores, las aseguradoras explican los beneficios con su propio lenguaje y los errores son frecuentes. Lo organizamos todo y nos aseguramos de que usted pague solo lo que realmente debe.',
      'Con su autorización por escrito, hablamos con proveedores y aseguradoras en su nombre, damos seguimiento a cada reclamación abierta y preparamos la documentación de apelación cuando se rechaza una reclamación. No ofrecemos asesoría legal ni médica y no podemos garantizar el resultado de ninguna reclamación o apelación.',
    ],
    whoItsFor: [
      'Familias que enfrentan una hospitalización, una cirugía o un tratamiento continuo',
      'Padres mayores atendidos por varios proveedores',
      'Profesionales ocupados sin tiempo para disputar facturas o esperar al teléfono',
    ],
    included: [
      'Cotejo de cada factura médica con la explicación de beneficios de su aseguradora',
      'Detección de cargos duplicados, errores de facturación y cobros fuera de la red',
      'Llamadas y cartas de seguimiento con proveedores y aseguradoras',
      'Seguimiento de cada reclamación abierta hasta su resolución',
      'Preparación de la documentación de apelación para reclamaciones rechazadas',
      'Pago de los saldos confirmados según las reglas de aprobación que usted defina',
    ],
    howItWorks: [
      { title: 'Reunir', body: 'Recopilamos facturas, estados del seguro y las autorizaciones necesarias para actuar en su nombre.' },
      { title: 'Revisar', body: 'Comparamos lo facturado, lo cubierto y lo adeudado, y anotamos todo lo que parezca incorrecto.' },
      { title: 'Resolver', body: 'Damos seguimiento hasta cerrar cada reclamación y pagamos solo lo que corresponde.' },
    ],
  },

  'life-transition-support': {
    title: 'Apoyo en transiciones de vida',
    summary:
      'Organización financiera serena y paso a paso tras la pérdida del cónyuge, un divorcio o una herencia, cuando hay mucho que atender y poca energía para hacerlo.',
    metaDescription:
      'Apoyo en transiciones de vida tras la viudez, un divorcio o una herencia: inventario de cuentas, reclamaciones y trámites organizados paso a paso con su abogado.',
    whatItIs: [
      'Los grandes cambios de vida llegan acompañados de una ola de trámites: cuentas que localizar, beneficios y pólizas que reclamar, títulos que cambiar y plazos que no esperan. Todo ello llega justo cuando menos fuerzas se tienen para enfrentarlo.',
      'Ponemos orden con delicadeza y a su ritmo: un inventario claro, una lista de pasos y un calendario de vencimientos, coordinados con su abogado, su contador (CPA) y su gestor patrimonial. No ofrecemos asesoría legal, fiscal ni de inversiones; nos aseguramos de que nada se pase por alto mientras usted se toma el tiempo que necesita.',
    ],
    whoItsFor: [
      'Cónyuges sobrevivientes que asumen las finanzas que antes gestionaba su pareja',
      'Personas que separan sus finanzas durante o después de un divorcio',
      'Herederos y albaceas que reciben o liquidan una herencia',
    ],
    included: [
      'Inventario de cuentas, pólizas, deudas y facturas recurrentes',
      'Una lista de pasos y un calendario de plazos',
      'Ayuda para tramitar reclamaciones de seguros de vida, pensiones y beneficios',
      'Coordinación con su abogado de los cambios de titularidad y de beneficiarios',
      'Pago ininterrumpido de facturas para que nada venza durante la transición',
      'Registros organizados para su abogado, su contador (CPA) y su gestor patrimonial',
    ],
    howItWorks: [
      { title: 'Estabilizar', body: 'Nos aseguramos de que las facturas esenciales se paguen y nada urgente se pase por alto.' },
      { title: 'Inventariar', body: 'Localizamos y registramos cada cuenta, póliza y obligación.' },
      { title: 'Resolver', body: 'Avanzamos por la lista con sus asesores, un paso a la vez.' },
    ],
  },

  'business-owner-executive-support': {
    title: 'Apoyo financiero para empresarios y ejecutivos',
    summary:
      'Administración financiera personal pensada para la realidad de fundadores, empresarios y ejecutivos: compensación compleja, entidades y muy poco tiempo libre.',
    metaDescription:
      'Apoyo financiero para empresarios y ejecutivos: finanzas personales organizadas en torno a acciones, entidades, viajes y agendas exigentes.',
    whatItIs: [
      'Para empresarios y ejecutivos, las finanzas personales y las del negocio tienden a entrelazarse. Mantenemos organizado el lado personal y los límites bien definidos.',
      'Damos seguimiento a eventos de acciones, plazos de compensación diferida, obligaciones personales y el papeleo que acompaña a una carrera exigente, en coordinación con el equipo financiero de su empresa y sus propios asesores.',
    ],
    whoItsFor: [
      'Fundadores y dueños de empresas privadas',
      'Ejecutivos con acciones, compensación diferida o paquetes de reubicación',
      'Profesionales cuya agenda deja poco espacio para la administración personal',
    ],
    included: [
      'Calendario de eventos, elecciones y plazos de compensación',
      'Separación clara y registros de gastos personales frente a empresariales',
      'Pago de facturas personales y supervisión del flujo de efectivo',
      'Coordinación con el equipo financiero de su empresa y con su CPA',
      'Registros organizados de distribuciones y reembolsos al propietario',
      'Informes de nivel ejecutivo en el formato que prefiera',
    ],
    howItWorks: [
      { title: 'Descubrir', body: 'Comprendemos su compensación, sus entidades y sus asesores actuales.' },
      { title: 'Estructurar', body: 'Establecemos procesos, calendarios y registros claros.' },
      { title: 'Apoyar', body: 'Gestionamos el lado personal para que usted se concentre en el negocio.' },
    ],
  },

  'advisor-coordination': {
    title: 'Coordinación con sus asesores',
    summary:
      'Trabajamos junto a sus abogados, contadores y gestores patrimoniales, manteniendo la información en movimiento, los plazos alineados y a todos trabajando con los mismos datos.',
    metaDescription:
      'Coordinación con sus abogados, contadores y gestores patrimoniales actuales. Un punto de contacto organizado que mantiene alineado a su equipo de asesores.',
    whatItIs: [
      'La mayoría de nuestros clientes ya cuenta con excelentes asesores. Lo que suele faltar es alguien que los conecte: que el CPA sepa lo que cambió el abogado y que el gestor patrimonial conozca el próximo pago de impuestos.',
      'No reemplazamos a sus asesores ni ofrecemos su asesoría. Hacemos que su trabajo sea más eficaz y que su vida sea más sencilla.',
    ],
    whoItsFor: [
      'Familias con varios asesores que rara vez hablan entre sí',
      'Clientes cansados de repetir la misma información a distintas firmas',
      'Quienes atraviesan un evento que involucra a varios asesores a la vez',
    ],
    included: [
      'Un punto de contacto único y organizado para su equipo de asesores',
      'Calendario compartido de plazos clave y reuniones de revisión',
      'Preparación de solicitudes de información y agendas de reunión',
      'Seguimiento de acuerdos después de las reuniones con asesores',
      'Prácticas seguras para compartir documentos entre firmas',
      'Un directorio actualizado de sus asesores y sus funciones',
    ],
    howItWorks: [
      { title: 'Presentar', body: 'Con su autorización, nos presentamos ante cada asesor.' },
      { title: 'Alinear', body: 'Acordamos cómo se compartirán la información y los documentos.' },
      { title: 'Coordinar', body: 'Mantenemos conectado al equipo y damos seguimiento a los próximos pasos.' },
    ],
  },
};
