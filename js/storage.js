/* ==========================================================================
   Amsterdam Love Store — Persistencia en localStorage y Helpers
   ========================================================================== */

const STORAGE_KEY = 'amsterdam_caja_state_v1';
const SESSION_KEY = 'amsterdam_caja_session_v1';

const Store = {
  state: null,

  init() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === 1 && Array.isArray(parsed.movements)) {
          this.state = parsed;
          return this.state;
        }
      } catch (err) {
        console.warn('Error leyendo localStorage, restaurando datos demo:', err);
      }
    }
    return this.resetDemo();
  },

  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
  },

  resetDemo() {
    this.state = buildInitialSeedState();
    this.save();
    return this.state;
  },

  getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const userId = JSON.parse(raw).userId;
      return AMSTERDAM_CONFIG.users.find(u => u.id === userId) || null;
    } catch {
      return null;
    }
  },

  setSession(user) {
    if (!user) {
      localStorage.removeItem(SESSION_KEY);
    } else {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
    }
  },

  getTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  },

  getNowTimeStr() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  },

  getBranch(branchId) {
    return AMSTERDAM_CONFIG.branches.find(b => b.id === branchId);
  },

  getPayment(payId) {
    return AMSTERDAM_CONFIG.paymentMethods.find(p => p.id === payId) || { id: payId, label: payId, isCash: false, color: '#64748B' };
  },

  /**
   * Computes live register summary for a branch on its active date (or today).
   */
  getRegisterSummary(branchId) {
    const reg = this.state.registers[branchId] || {
      isOpen: false,
      date: this.getTodayStr(),
      openedAt: null,
      openedBy: null,
      openingCash: 0
    };
    const dateStr = reg.date || this.getTodayStr();
    const dayMovs = this.state.movements.filter(m => m.branchId === branchId && m.date === dateStr);

    let cashIn = 0;
    let cashOut = 0;
    let totalSales = 0;
    let totalExpenses = 0;
    let salesCount = 0;
    const byPayment = {};
    AMSTERDAM_CONFIG.paymentMethods.forEach(p => { byPayment[p.id] = 0; });

    dayMovs.forEach(m => {
      if (m.type === 'ingreso') {
        totalSales += m.amount;
        salesCount += 1;
        byPayment[m.paymentMethod] = (byPayment[m.paymentMethod] || 0) + m.amount;
        if (m.paymentMethod === 'efectivo') cashIn += m.amount;
      } else {
        totalExpenses += m.amount;
        if (m.paymentMethod === 'efectivo') cashOut += m.amount;
      }
    });

    const openingCash = reg.isOpen ? (Number(reg.openingCash) || 0) : 0;
    const expectedCash = openingCash + cashIn - cashOut;
    const digitalSales = totalSales - cashIn;

    return {
      reg,
      dateStr,
      movements: dayMovs,
      openingCash,
      cashIn,
      cashOut,
      expectedCash,
      digitalSales,
      totalSales,
      totalExpenses,
      netResult: totalSales - totalExpenses,
      salesCount,
      byPayment
    };
  },

  openRegister(branchId, openingCash, userName) {
    this.state.registers[branchId] = {
      isOpen: true,
      date: this.getTodayStr(),
      openedAt: this.getNowTimeStr(),
      openedBy: userName,
      openingCash: Number(openingCash) || 0
    };
    this.save();
  },

  addMovement(mov) {
    const id = `m_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    this.state.movements.unshift({ id, ...mov });
    this.save();
    return id;
  },

  deleteMovement(movId) {
    this.state.movements = this.state.movements.filter(m => m.id !== movId);
    this.save();
  },

  closeRegister(branchId, countedCash, notes, userName) {
    const summary = this.getRegisterSummary(branchId);
    const counted = Number(countedCash) || 0;
    const difference = counted - summary.expectedCash;

    const closure = {
      id: `c_${Date.now()}_${branchId}`,
      date: summary.dateStr,
      closedAt: this.getNowTimeStr(),
      branchId,
      user: userName,
      openingCash: summary.openingCash,
      cashIn: summary.cashIn,
      cashOut: summary.cashOut,
      expectedCash: summary.expectedCash,
      countedCash: counted,
      difference,
      totalSales: summary.totalSales,
      totalExpenses: summary.totalExpenses,
      netResult: summary.netResult,
      byPayment: { ...summary.byPayment },
      notes: notes || ''
    };

    this.state.closures.unshift(closure);
    this.state.registers[branchId] = {
      isOpen: false,
      date: summary.dateStr,
      openedAt: null,
      openedBy: null,
      openingCash: 0
    };
    this.save();
    return closure;
  },

  addProduct(product) {
    const id = `p_${Date.now()}`;
    this.state.products.unshift({ id, ...product });
    this.save();
    return id;
  },

  updateProductPrice(productId, newPrice) {
    const prod = this.state.products.find(p => p.id === productId);
    if (prod) {
      prod.price = Number(newPrice) || prod.price;
      this.save();
    }
  }
};

function formatARS(val) {
  const num = Number(val) || 0;
  const sign = num < 0 ? '-' : '';
  return `${sign}$ ${Math.abs(Math.round(num)).toLocaleString('es-AR')}`;
}

function formatDateShort(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}`;
}

function formatDateFull(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function escapeHTML(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
