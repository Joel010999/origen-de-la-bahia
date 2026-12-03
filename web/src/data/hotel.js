// Datos del hotel — el desarrollador edita este archivo para cambiar textos, fotos y promos.
export const hotel = {
  nombre: 'Origen de la Bahía',
  tipo: 'Apart-hotel',
  ciudad: 'Puerto Manzano, Villa La Angostura',
  telefono: '+54 294 482-7263',
  whatsapp: '5492944517196',
  whatsappTexto: '+54 9 294 451 7196',
  email: 'reservas@origendelabahia.com.ar',
  direccion: 'Los Fresnos 108, Q8407 Puerto Manzano, Neuquén, Argentina',
  instagram: 'https://www.instagram.com/origendelabahia/',
  facebook: 'https://www.facebook.com/origen.delabahia.3',
  // Motor de reservas Pxsol (sin cambios respecto a la web actual)
  motor: {
    url: 'https://www.origendelabahia.com.ar/lp.html',
    insertApi: 'https://api-1-eb.pxsol.io/search/insert',
    pos: 'OrigendelaBahia',
    productId: '3512',
    checkin: 'https://www.origendelabahia.com.ar/app/',
    login: 'https://app.reservadirecto.com/login',
  },
  seo: {
    titulo: 'Origen de la Bahía | Apart-hotel en Villa La Angostura',
    descripcion:
      'Departamentos equipados a 50 m de la playa Bahía Manzano, con piscina climatizada, SPA y desayuno en el departamento. Reservá directo al mejor precio.',
  },
  resenas: {
    promedio: 8.9,
    total: 1164,
    etiqueta: 'Muy bueno',
    detalle: [
      ['Atención', 9.6],
      ['Ubicación', 9.4],
      ['Limpieza', 9.3],
      ['Precio / calidad', 9.0],
    ],
    testimonios: [
      {
        nombre: 'María Inés',
        origen: 'Argentina',
        puntaje: 10,
        texto:
          'Pasamos un fin de semana hermoso. Excelente atención, súper atentos a todo. El desayuno riquísimo. El quincho también muy lindo. Realmente recomendable, volveremos seguramente.',
      },
      {
        nombre: 'Nélida Cecilia',
        origen: 'Buenos Aires',
        puntaje: 10,
        texto:
          'Un lugar maravilloso, cálido, la vista del paisaje soñada. Nos demoramos por un temporal en la ruta y fueron muy flexibles con los horarios. La atención del personal fue excelente.',
      },
      {
        nombre: 'Viviane',
        origen: 'Huésped frecuente',
        puntaje: 10,
        texto:
          'Es un verdadero refugio. Es la segunda vez que tuvimos el placer de quedarnos en este hotel único.',
      },
      {
        nombre: 'Gonzalo',
        origen: 'Temuco, Chile',
        puntaje: 9.8,
        texto:
          'Nos atendieron como en casa: Rocío y Carla nos resolvieron todo con muy buena disposición y mucha alegría. La pileta templada a muy buena temperatura.',
      },
      {
        nombre: 'Romina',
        origen: 'Santa Fe',
        puntaje: 10,
        texto: 'Excelente vista. Un lugar muy cálido y cómodo. Volvería sin dudas.',
      },
    ],
  },
  beneficios: [
    { titulo: 'A 50 m de la playa', texto: 'Bahía Manzano, sobre el lago Nahuel Huapi' },
    { titulo: 'Piscina climatizada y SPA', texto: 'Jacuzzi y sauna incluidos, con turnos' },
    { titulo: 'Desayuno en el departamento', texto: 'En las unidades dentro del complejo' },
    { titulo: 'Cocina equipada y terraza', texto: 'Microondas, tostadora y vajilla completa' },
    { titulo: 'Estacionamiento gratis', texto: 'Cubierto en departamentos de 2 y 3 ambientes' },
    { titulo: 'Personal todos los días', texto: 'Atención de 8 a 22 h y emergencias 24 h' },
    { titulo: 'Wifi gratis', texto: 'En todo el complejo' },
    { titulo: 'Quincho y parrilla', texto: 'Zona de BBQ para huéspedes' },
  ],
  distancias: [
    ['Playa Bahía Manzano', '50 m'],
    ['Sendero Río Bonito', '300 m'],
    ['Centro de Villa La Angostura', '4,5 km'],
    ['Catamarán al Bosque de Arrayanes', '6 km'],
    ['Cerro Bayo', '8 km'],
    ['Aeropuerto de Bariloche', '70 km'],
  ],
  promo: {
    nombre: 'Bonus Night',
    bajada:
      'Reservando 4 noches o más, sumás 1 noche de regalo.',
    condiciones:
      'Válida en reservas directas. Seña del 40%, saldo al check-in. Promociones no acumulables. Desde el 13/07 hasta el 20/12/2026.',
  },
  reservaDirecta: [
    'Mejor tarifa garantizada',
    'Reservar por Booking, Airbnb o Expedia puede costar hasta un 30% más',
    'Confirmación inmediata',
    'Trato directo con el hotel',
  ],
};
