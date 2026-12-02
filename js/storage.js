/* ==========================================================================
   Amsterdam Love Store — Cliente API (PHP + MySQL) y Helpers
   ========================================================================== */

const Store = {
  state: {
    serverDate: null,
    serverTime: null,
    user: null,
    products: [],
    registers: {},
    movements: [],
    closures: [],
    users: []
  },

  async api(url, options = {}) {
    const res = await fetch(url, {
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      ...options
    });

    let data = null;
    try {
      data = await res.json();
    } catch {
      throw new Error('Respuesta inválida del servidor. Verificá que el sitio esté corriendo en PHP.');
    }

    if (!res.ok || !data.ok) {
      const err = new Error(data?.error || `Error del servidor (${res.status})`);
      err.status = res.status;
      throw err;
    }

    return data;
  },

  async checkSession() {
    const data = await this.api('api/auth.php', { method: 'GET' });
    this.state.user = data.user || null;
    return this.state.user;
  },

  async login(username, password) {
    const data = await this.api('api/auth.php?action=login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
    this.state.user = data.user;
    return data.user;
  },

  async logout() {
    try {
      await this.api('api/auth.php?action=logout', { method: 'POST' });
    } catch {
      // ignore network error on logout
    }
    this.state = {
      serverDate: null,
      serverTime: null,
      user: null,
      products: [],
      registers: {},
      movements: [],
      closures: [],
      users: []
    };
  },

  async load() {
    const data = await this.api('api/bootstrap.php', { method: 'GET' });
    if (Array.isArray(data.branches) && data.branches.length > 0) {
      AMSTERDAM_CONFIG.branches = data.branches;
    }
    this.state = {
      serverDate: data.serverDate,
      serverTime: data.serverTime,
      user: data.user,
      products: data.products || [],
      registers: data.registers || {},
      movements: data.movements || [],
      closures: data.closures || [],
      users: data.users || []
    };
    return this.state;
  },

  getTodayStr() {
    if (this.state.serverDate) return this.state.serverDate;
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  },

  getBranch(branchId) {
    return AMSTERDAM_CONFIG.branches.find(b => b.id === branchId) || {
      id: branchId,
      name: branchId,
      shortName: branchId,
      address: '',
      color: '#64748B'
    };
  },

  getPayment(payId) {
    return AMSTERDAM_CONFIG.paymentMethods.find(p => p.id === payId) || {
      id: payId,
      label: payId,
      isCash: false,
      color: '#64748B'
    };
  },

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

  async openRegister(branchId, openingCash) {
    await this.api('api/registers.php?action=open', {
      method: 'POST',
      body: JSON.stringify({ branchId, openingCash: Number(openingCash) || 0 })
    });
    await this.load();
  },

  async addMovement(mov) {
    const data = await this.api('api/movements.php', {
      method: 'POST',
      body: JSON.stringify(mov)
    });
    await this.load();
    return data.movement;
  },

  async deleteMovement(movId) {
    await this.api(`api/movements.php?id=${encodeURIComponent(movId)}`, {
      method: 'DELETE'
    });
    await this.load();
  },

  async closeRegister(branchId, countedCash, notes) {
    const data = await this.api('api/registers.php?action=close', {
      method: 'POST',
      body: JSON.stringify({ branchId, countedCash: Number(countedCash) || 0, notes: notes || '' })
    });
    await this.load();
    return data.closure;
  },

  async addProduct(product) {
    const data = await this.api('api/products.php', {
      method: 'POST',
      body: JSON.stringify(product)
    });
    await this.load();
    return data.product;
  },

  async updateProductPrice(productId, newPrice) {
    await this.api('api/products.php', {
      method: 'PUT',
      body: JSON.stringify({ id: productId, price: Number(newPrice) || 0 })
    });
    await this.load();
  },

  async createUser(payload) {
    const data = await this.api('api/users.php', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    await this.load();
    return data.user;
  },

  async updateUser(payload) {
    await this.api('api/users.php', {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
    await this.load();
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
