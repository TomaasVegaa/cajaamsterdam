/* ==========================================================================
   Amsterdam Love Store — Catálogo, Sucursales, Usuarios y Datos Demo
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

  users: [
    {
      id: 'u_dueno',
      username: 'dueno',
      password: '1234',
      name: 'Martín',
      role: 'owner',
      roleLabel: 'Dueño / Administrador',
      branchId: null
    },
    {
      id: 'u_tuc',
      username: 'cajero_tuc',
      password: '1234',
      name: 'Camila',
      role: 'cashier',
      roleLabel: 'Cajera · Casa Central Tucumán',
      branchId: 'tucuman'
    },
    {
      id: 'u_yb',
      username: 'cajero_yb',
      password: '1234',
      name: 'Lucas',
      role: 'cashier',
      roleLabel: 'Cajero · Yerba Buena',
      branchId: 'yerba_buena'
    },
    {
      id: 'u_sgo',
      username: 'cajero_sgo',
      password: '1234',
      name: 'Sofía',
      role: 'cashier',
      roleLabel: 'Cajera · Santiago del Estero',
      branchId: 'santiago'
    },
    {
      id: 'u_web',
      username: 'cajero_web',
      password: '1234',
      name: 'Valentina',
      role: 'cashier',
      roleLabel: 'Operadora · Tienda Online',
      branchId: 'online'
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
  ],

  defaultProducts: [
    { id: 'p1', name: 'Varita Anal Triple Play', category: 'Juguetes', price: 29900 },
    { id: 'p2', name: 'Succionador Clitorial Pro', category: 'Juguetes', price: 44500 },
    { id: 'p3', name: 'Vibrador Bullet Silicona', category: 'Juguetes', price: 24900 },
    { id: 'p4', name: 'Combo Pareja Exploración', category: 'Juguetes', price: 58000 },
    { id: 'p5', name: 'Anillo Vibrador Recargable', category: 'Juguetes', price: 19500 },
    { id: 'p6', name: 'Aceite Labial Efecto Calor Mango', category: 'Cosmética', price: 13000 },
    { id: 'p7', name: 'Perfume Íntimo Inevitable Men VIP 100ml', category: 'Cosmética', price: 38500 },
    { id: 'p8', name: 'Gel Lubricante Neutro 100ml', category: 'Cosmética', price: 11500 },
    { id: 'p9', name: 'Gel Estimulante Efecto Frío/Calor', category: 'Cosmética', price: 14200 },
    { id: 'p10', name: 'Aceite de Masajes Comestible', category: 'Cosmética', price: 15900 },
    { id: 'p11', name: 'Conjunto Encaje Noir Mujer', category: 'Lencería', price: 26500 },
    { id: 'p12', name: 'Arnés Cuerpo Completo', category: 'Lencería', price: 22900 },
    { id: 'p13', name: 'Disfraz Hot Maid', category: 'Lencería', price: 31000 },
    { id: 'p14', name: 'Boxer Erótico Hombre', category: 'Lencería', price: 16800 },
    { id: 'p15', name: 'Esposas Ecocuero con Peluche', category: 'Cuero / Bondage', price: 20800 },
    { id: 'p16', name: 'Antifaz de Cuero', category: 'Cuero / Bondage', price: 12000 },
    { id: 'p17', name: 'Látigo Bondage', category: 'Cuero / Bondage', price: 11900 },
    { id: 'p18', name: 'Vela de Masaje Aromática', category: 'Accesorios', price: 13500 },
    { id: 'p19', name: 'Juego de Cartas Parejas', category: 'Accesorios', price: 14800 },
    { id: 'p20', name: 'Limpiador de Juguetes Antibacterial', category: 'Accesorios', price: 12500 },
    { id: 'p21', name: 'Gift Card Digital $25.000', category: 'Gift Cards', price: 25000 },
    { id: 'p22', name: 'Gift Card Digital $50.000', category: 'Gift Cards', price: 50000 }
  ]
};

/**
 * Generates realistic 7-day operational seed data relative to today's date
 * so the demo always looks fresh and alive.
 */
function buildInitialSeedState() {
  const today = new Date();
  const fmtDate = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const daysAgo = (n) => {
    const d = new Date(today);
    d.setDate(d.getDate() - n);
    return fmtDate(d);
  };

  const products = AMSTERDAM_CONFIG.defaultProducts.map(p => ({ ...p }));
  const prodById = (id) => products.find(p => p.id === id);

  // Deterministic pseudo-random generator for consistent demo data
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];

  const cashierByBranch = {
    tucuman: 'Camila',
    yerba_buena: 'Lucas',
    santiago: 'Sofía',
    online: 'Valentina'
  };

  const popularIds = ['p2', 'p6', 'p8', 'p1', 'p7', 'p11', 'p15', 'p3', 'p9', 'p19', 'p4', 'p12', 'p16', 'p17', 'p21'];
  const payPoolLocal = ['efectivo', 'efectivo', 'transferencia', 'debito', 'credito', 'mercadopago'];
  const payPoolOnline = ['transferencia', 'credito', 'credito', 'mercadopago', 'debito'];

  const movements = [];
  const closures = [];
  const registers = {};
  let movCounter = 1;

  // Generate past 6 days (closed registers)
  for (let dOffset = 6; dOffset >= 1; dOffset--) {
    const dateStr = daysAgo(dOffset);

    AMSTERDAM_CONFIG.branches.forEach((branch) => {
      const openingCash = branch.id === 'online' ? 0 : (branch.id === 'tucuman' ? 35000 : 25000);
      const salesCount = branch.id === 'tucuman' ? 5 + Math.floor(rand() * 4)
        : branch.id === 'online' ? 4 + Math.floor(rand() * 4)
        : 3 + Math.floor(rand() * 3);

      let cashIn = 0;
      let cashOut = 0;
      let totalSales = 0;
      let totalExpenses = 0;
      const byPayment = { efectivo: 0, transferencia: 0, debito: 0, credito: 0, mercadopago: 0 };

      for (let i = 0; i < salesCount; i++) {
        const prod = prodById(pick(popularIds));
        const qty = rand() > 0.8 ? 2 : 1;
        const pay = branch.id === 'online' ? pick(payPoolOnline) : pick(payPoolLocal);
        const discountPct = pay === 'transferencia' ? 10 : 0;
        const rawAmount = prod.price * qty;
        const amount = Math.round(rawAmount * (1 - discountPct / 100));
        const hour = 10 + Math.floor((i / salesCount) * 10);
        const min = String(Math.floor(rand() * 59)).padStart(2, '0');

        movements.push({
          id: `m_${movCounter++}`,
          branchId: branch.id,
          date: dateStr,
          time: `${String(hour).padStart(2, '0')}:${min}`,
          type: 'ingreso',
          productId: prod.id,
          productName: prod.name,
          category: prod.category,
          quantity: qty,
          unitPrice: prod.price,
          discountPct,
          amount,
          paymentMethod: pay,
          note: discountPct ? '10% OFF Transferencia' : '',
          user: cashierByBranch[branch.id]
        });

        totalSales += amount;
        byPayment[pay] += amount;
        if (pay === 'efectivo') cashIn += amount;
      }

      // 1 expense per branch on most days
      if (rand() > 0.3) {
        const expCat = branch.id === 'online' ? 'Embalaje discreto / Bolsas' : pick(AMSTERDAM_CONFIG.expenseCategories.slice(0, 4));
        const expAmount = 4500 + Math.floor(rand() * 14) * 1000;
        const expPay = branch.id === 'online' ? 'transferencia' : (rand() > 0.35 ? 'efectivo' : 'transferencia');

        movements.push({
          id: `m_${movCounter++}`,
          branchId: branch.id,
          date: dateStr,
          time: '17:20',
          type: 'egreso',
          productId: null,
          productName: expCat,
          category: expCat,
          quantity: 1,
          unitPrice: expAmount,
          discountPct: 0,
          amount: expAmount,
          paymentMethod: expPay,
          note: 'Gasto operativo diario',
          user: cashierByBranch[branch.id]
        });

        totalExpenses += expAmount;
        if (expPay === 'efectivo') cashOut += expAmount;
      }

      const expectedCash = openingCash + cashIn - cashOut;
      // Realistic small variance occasionally
      let diff = 0;
      if (branch.id !== 'online' && dOffset === 2 && branch.id === 'santiago') diff = -1500;
      if (branch.id !== 'online' && dOffset === 4 && branch.id === 'yerba_buena') diff = 500;
      const countedCash = expectedCash + diff;

      closures.push({
        id: `c_${dateStr}_${branch.id}`,
        date: dateStr,
        closedAt: '21:15',
        branchId: branch.id,
        user: cashierByBranch[branch.id],
        openingCash,
        cashIn,
        cashOut,
        expectedCash,
        countedCash,
        difference: diff,
        totalSales,
        totalExpenses,
        netResult: totalSales - totalExpenses,
        byPayment,
        notes: diff === 0 ? 'Arqueo cuadrado sin novedades.' : (diff < 0 ? 'Faltante menor por cambio en efectivo.' : 'Sobrante de cambio.')
      });
    });
  }

  // Generate TODAY's open registers with active movements
  const todayStr = daysAgo(0);
  const todaySeedByBranch = {
    tucuman: {
      openingCash: 40000,
      openedAt: '09:30',
      sales: [
        { pid: 'p2', qty: 1, pay: 'credito', time: '10:15', note: '3 cuotas sin interés' },
        { pid: 'p6', qty: 2, pay: 'efectivo', time: '11:05', note: '' },
        { pid: 'p7', qty: 1, pay: 'transferencia', time: '12:40', disc: 10, note: '10% OFF Transferencia' },
        { pid: 'p15', qty: 1, pay: 'efectivo', time: '16:20', note: '' },
        { pid: 'p8', qty: 2, pay: 'debito', time: '18:10', note: '' }
      ],
      expenses: [
        { cat: 'Embalaje discreto / Bolsas', amount: 8500, pay: 'efectivo', time: '13:15', note: 'Bolsas kraft negras y cinta' }
      ]
    },
    yerba_buena: {
      openingCash: 30000,
      openedAt: '10:00',
      sales: [
        { pid: 'p4', qty: 1, pay: 'credito', time: '11:30', note: '3 cuotas' },
        { pid: 'p11', qty: 1, pay: 'efectivo', time: '15:45', note: '' },
        { pid: 'p18', qty: 2, pay: 'mercadopago', time: '17:50', note: 'QR en mostrador' }
      ],
      expenses: [
        { cat: 'Cadetería / Envíos locales', amount: 5000, pay: 'efectivo', time: '16:10', note: 'Moto envío Yerba Buena' }
      ]
    },
    santiago: {
      openingCash: 25000,
      openedAt: '09:45',
      sales: [
        { pid: 'p1', qty: 1, pay: 'efectivo', time: '10:50', note: '' },
        { pid: 'p9', qty: 1, pay: 'transferencia', time: '12:15', disc: 10, note: '10% OFF Transferencia' },
        { pid: 'p16', qty: 1, pay: 'efectivo', time: '17:30', note: '' }
      ],
      expenses: []
    },
    online: {
      openingCash: 0,
      openedAt: '09:00',
      sales: [
        { pid: 'p2', qty: 1, pay: 'transferencia', time: '09:40', disc: 10, note: 'Pedido Tiendanube #4821 - Andreani' },
        { pid: 'p22', qty: 1, pay: 'mercadopago', time: '13:05', note: 'Gift Card enviada por email' },
        { pid: 'p13', qty: 1, pay: 'credito', time: '15:20', note: 'Pedido Tiendanube #4822' }
      ],
      expenses: [
        { cat: 'Embalaje discreto / Bolsas', amount: 12000, pay: 'transferencia', time: '14:00', note: 'Cajas selladas Andreani' }
      ]
    }
  };

  AMSTERDAM_CONFIG.branches.forEach((branch) => {
    const cfg = todaySeedByBranch[branch.id];
    registers[branch.id] = {
      isOpen: true,
      date: todayStr,
      openedAt: cfg.openedAt,
      openedBy: cashierByBranch[branch.id],
      openingCash: cfg.openingCash
    };

    cfg.sales.forEach((s) => {
      const prod = prodById(s.pid);
      const disc = s.disc || 0;
      const amount = Math.round(prod.price * s.qty * (1 - disc / 100));
      movements.push({
        id: `m_${movCounter++}`,
        branchId: branch.id,
        date: todayStr,
        time: s.time,
        type: 'ingreso',
        productId: prod.id,
        productName: prod.name,
        category: prod.category,
        quantity: s.qty,
        unitPrice: prod.price,
        discountPct: disc,
        amount,
        paymentMethod: s.pay,
        note: s.note || '',
        user: cashierByBranch[branch.id]
      });
    });

    cfg.expenses.forEach((e) => {
      movements.push({
        id: `m_${movCounter++}`,
        branchId: branch.id,
        date: todayStr,
        time: e.time,
        type: 'egreso',
        productId: null,
        productName: e.cat,
        category: e.cat,
        quantity: 1,
        unitPrice: e.amount,
        discountPct: 0,
        amount: e.amount,
        paymentMethod: e.pay,
        note: e.note || '',
        user: cashierByBranch[branch.id]
      });
    });
  });

  return {
    version: 1,
    products,
    registers,
    movements,
    closures
  };
}
