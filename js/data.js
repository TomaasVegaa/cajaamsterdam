/* ==========================================================================
   Amsterdam Love Store — Configuración Base del Frontend
   ========================================================================== */

const AMSTERDAM_CONFIG = {
  branches: [
    {
      id: 'tucuman',
      name: 'Casa Central Tucumán',
      shortName: 'Tucumán Centro',
      address: 'Laprida 291, San Miguel de Tucumán',
      color: '#9F1239'
    },
    {
      id: 'yerba_buena',
      name: 'Yerba Buena',
      shortName: 'Yerba Buena',
      address: 'Lobo de la Vega 1099, Loc. 4 (Galería Mozart)',
      color: '#D97706'
    },
    {
      id: 'santiago',
      name: 'Santiago del Estero',
      shortName: 'Santiago',
      address: 'Avellaneda 133, 1° Piso Loc. 42 (Plaza Mayor)',
      color: '#1D4ED8'
    },
    {
      id: 'online',
      name: 'Tienda Online',
      shortName: 'Web / Andreani',
      address: 'amsterdamlovestore.com.ar (Tiendanube)',
      color: '#047857'
    }
  ],

  paymentMethods: [
    { id: 'efectivo', label: 'Efectivo', isCash: true, color: '#047857' },
    { id: 'transferencia', label: 'Transferencia', isCash: false, color: '#1D4ED8' },
    { id: 'debito', label: 'Débito', isCash: false, color: '#7C3AED' },
    { id: 'credito', label: 'Crédito (Cuotas)', isCash: false, color: '#9F1239' },
    { id: 'mercadopago', label: 'Mercado Pago / QR', isCash: false, color: '#0284C7' }
  ],

  expenseCategories: [
    'Proveedores / Mercadería',
    'Embalaje discreto / Bolsas',
    'Cadetería / Envíos locales',
    'Servicios / Alquiler',
    'Retiro del Dueño',
    'Limpieza / Gastos varios'
  ],

  productCategories: [
    'Juguetes',
    'Cosmética',
    'Lencería',
    'Cuero / Bondage',
    'Accesorios',
    'Gift Cards'
  ]
};
