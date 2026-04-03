export const products = [
  {
    id: 'langosta',
    name: 'Langosta',
    price: 22,
    category: 'Mujeres',
    image: '/images/product-langosta.png',
    description: 'Collar de cuentas coral y perlas con dije marino dorado.',
    accent: 'coral',
    badge: 'Best seller',
  },
  {
    id: 'koa',
    name: 'Koa',
    price: 18,
    category: 'Mujeres',
    image: '/images/product-koa.png',
    description: 'Ojo turco azul profundo con perlas y vidrio artesanal.',
    accent: 'navy',
    badge: 'Nuevo',
  },
  {
    id: 'al-mar',
    name: 'Al Mar',
    price: 5,
    category: 'Mujeres',
    image: '/images/product-al-mar.png',
    description: 'Pulsera turquesa para un look fresco y minimalista.',
    accent: 'turquoise',
    badge: 'Summer drop',
  },
  {
    id: 'nana',
    name: 'Nana',
    price: 5,
    category: 'Niños',
    image: '/images/product-nana.png',
    description: 'Pulsera playera con estrella de mar coral y cuentas claras.',
    accent: 'coral',
    badge: 'Mini vibes',
  },
  {
    id: 'malu',
    name: 'Malu',
    price: 6,
    category: 'Hombres',
    image: '/images/product-malu.png',
    description: 'Collar de piedras en tonos tierra con energía natural.',
    accent: 'navy',
    badge: 'Beach men',
  },
];

export const categories = ['Todos', 'Mujeres', 'Hombres', 'Niños'];

export const deliveryOptions = [
  {
    id: 'pickup',
    label: 'Recogido',
    description: 'Coordinamos punto de entrega en Panamá.',
    price: 0,
  },
  {
    id: 'city',
    label: 'Envío Panamá Centro',
    description: 'Bella Vista, Obarrio, El Cangrejo y áreas cercanas.',
    price: 3.5,
  },
  {
    id: 'coast',
    label: 'Envío Costa / Este',
    description: 'Costa del Este, San Francisco, Paitilla y alrededores.',
    price: 4.5,
  },
  {
    id: 'west',
    label: 'Envío Panamá Oeste',
    description: 'Arraiján, La Chorrera y zonas vecinas.',
    price: 6,
  },
];

export const paymentMethods = [
  {
    id: 'Yappy',
    label: 'Yappy',
    description: 'Pago rápido desde tu banca móvil.',
  },
  {
    id: 'ACH',
    label: 'ACH',
    description: 'Transferencia bancaria tradicional.',
  },
];
