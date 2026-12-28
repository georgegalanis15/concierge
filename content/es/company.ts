import type { CompanyContent } from '../types';
import { site } from '../site';

// NOTA: Confirme que cada afirmación refleja sus prácticas reales antes del lanzamiento.
export const company: CompanyContent = {
  philosophy: [
    'El patrimonio trae oportunidades y también administración: cuentas, propiedades, pólizas, plazos y personas que coordinar. Si nadie la atiende, esa administración consume en silencio el tiempo y la atención que debía proteger.',
    'Clearbook existe para llevar esa carga con cuidado. Trabajamos en segundo plano, mantenemos todo en orden y le presentamos solo lo que realmente requiere su criterio. Nuestra medida de éxito es sencilla: que usted tenga menos asuntos en mente.',
    'Deliberadamente no somos una firma de inversión, un despacho fiscal ni un bufete de abogados. Esa independencia nos permite trabajar junto a sus asesores de confianza, no competir con ellos, y concentrarnos por completo en que su vida financiera funcione bien.',
  ],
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
      title: 'Particulares',
      body: 'Personas que prefieren dedicar su tiempo a cualquier cosa que no sean trámites, estados de cuenta y calendarios de pago.',
    },
    {
      title: 'Familias',
      body: 'Hogares con varias residencias y varias generaciones que necesitan un centro sereno y organizado para su vida financiera.',
    },
    {
      title: 'Ejecutivos',
      body: 'Líderes con compensación compleja y agendas exigentes que necesitan que sus finanzas personales simplemente funcionen.',
    },
    {
      title: 'Empresarios',
      body: 'Fundadores y dueños que desean una separación clara —y una coordinación fluida— entre las finanzas del negocio y las personales.',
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
