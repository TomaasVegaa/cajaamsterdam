/* ==========================================================================
   Amsterdam Love Store — Cliente Híbrido
   1. PHP + MySQL (XAMPP local / Hostinger)
   2. Supabase Cloud PostgreSQL (Vercel — sincronizado PC ↔ Celular)
   3. Fallback localStorage (solo si no hay PHP ni Supabase configurado)
   ========================================================================== */

const SUPABASE_CONFIG = {
  url: 'https://suxjekulhznpkqgvuisc.supabase.co',
  publishableKey: 'sb_publishable_L38O_SGopgISeJJxm7tjnw_5xG6fvrU'
};

const SB_TOKEN_KEY = 'amsterdam_sb_token_v1';
const LOCAL_STORAGE_KEY = 'amsterdam_caja_local_v3';
const LOCAL_SESSION_KEY = 'amsterdam_caja_sess_v3';

const Store = {
  mode: 'supabase', // 'api' (PHP+MySQL) | 'supabase' (Vercel+Supabase) | 'local'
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

  /* ---------- Supabase RPC Helper ---------- */
  _getSbToken() {
    return localStorage.getItem(SB_TOKEN_KEY) || '';
  },

  _setSbToken(token) {
    if (!token) localStorage.removeItem(SB_TOKEN_KEY);
    else localStorage.setItem(SB_TOKEN_KEY, token);
  },

  async sbRpc(fnName, params = {}) {
    const base = SUPABASE_CONFIG.url.replace(/\/+$/, '');
    const res = await fetch(`${base}/rest/v1/rpc/${fnName}`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_CONFIG.publishableKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(params)
    });

    let data = null;
    try {
      data = await res.json();
    } catch {
      throw new Error('Respuesta inválida de Supabase.');
    }

    if (!res.ok) {
      if (data && data.code === 'PGRST202') {
        throw new Error('Falta ejecutar database/supabase_schema.sql en el SQL Editor de Supabase.');
      }
      throw new Error(data?.message || data?.error || `Error de Supabase (${res.status})`);
    }

    if (data && data.ok === false) {
      const err = new Error(data.error || 'Error en la operación.');
      err.status = data.status || 400;
      throw err;
    }

    return data;
  },

  /* ---------- Local Fallback Helpers ---------- */
  _getLocalDB() {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === 3 && Array.isArray(parsed.users)) return parsed;
      } catch { /* fallback to seed */ }
    }
    const seed = buildLocalDemoSeed();
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(seed));
    return seed;
  },

  _saveLocalDB(db) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(db));
  },

  _nowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  },

  /* ---------- PHP API Helper ---------- */
  async api(url, options = {}) {
    const res = await fetch(url, {
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      ...options
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      const err = new Error('NO_PHP_BACKEND');
      err.noPhp = true;
      throw err;
    }

    const data = await res.json();
    if (!res.ok || !data.ok) {
      const err = new Error(data?.error || `Error del servidor (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  },

  /* ---------- Auth & Mode Auto-Detection ---------- */
  async checkSession() {
    // 1. Detectar si corre en servidor PHP + MySQL (XAMPP / Hostinger)
    try {
      const data = await this.api('api/auth.php', { method: 'GET' });
      this.mode = 'api';
      this.state.user = data.user || null;
      return this.state.user;
    } catch (err) {
      if (!err.noPhp && err.name !== 'TypeError' && err.name !== 'SyntaxError') {
        throw err;
      }
    }

    // 2. Si no hay PHP (Vercel), usar Supabase Cloud
    if (SUPABASE_CONFIG.url && SUPABASE_CONFIG.publishableKey) {
      this.mode = 'supabase';
      const token = this._getSbToken();
      if (!token) {
        this.state.user = null;
        return null;
      }
      const data = await this.sbRpc('rpc_check_session', { p_token: token });
      if (!data.user) this._setSbToken('');
      this.state.user = data.user || null;
      return this.state.user;
    }

    // 3. Fallback localStorage
    this.mode = 'local';
    const db = this._getLocalDB();
    try {
      const saved = JSON.parse(localStorage.getItem(LOCAL_SESSION_KEY) || 'null');
      if (saved && saved.userId) {
        const u = db.users.find(x => x.id === saved.userId && x.active);
        if (u) {
          this.state.user = { id: u.id, username: u.username, name: u.name, role: u.role, branchId: u.branchId };
          return this.state.user;
        }
      }
    } catch { /* ignore */ }
    this.state.user = null;
    return null;
  },

  async login(username, password) {
    if (this.mode === 'supabase') {
      const data = await this.sbRpc('rpc_login', {
        p_username: username,
        p_password: password
      });
      this._setSbToken(data.token);
      this.state.user = data.user;
      return data.user;
    }

    if (this.mode === 'local') {
      const db = this._getLocalDB();
      const u = db.users.find(x => x.username === username && x.password === password && x.active);
      if (!u) throw new Error('Usuario o contraseña incorrectos.');
      const safeUser = { id: u.id, username: u.username, name: u.name, role: u.role, branchId: u.branchId };
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify({ userId: u.id }));
      this.state.user = safeUser;
      return safeUser;
    }

    const data = await this.api('api/auth.php?action=login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
    this.state.user = data.user;
    return data.user;
  },

  async logout() {
    if (this.mode === 'supabase') {
      const token = this._getSbToken();
      if (token) {
        try { await this.sbRpc('rpc_logout', { p_token: token }); } catch { /* ignore */ }
      }
      this._setSbToken('');
    } else if (this.mode === 'local') {
      localStorage.removeItem(LOCAL_SESSION_KEY);
    } else {
      try { await this.api('api/auth.php?action=logout', { method: 'POST' }); } catch { /* ignore */ }
    }
    this.state = {
      serverDate: null, serverTime: null, user: null,
      products: [], registers: {}, movements: [], closures: [], users: []
    };
  },

  async load() {
    if (this.mode === 'supabase') {
      const data = await this.sbRpc('rpc_bootstrap', { p_token: this._getSbToken() });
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
    }

    if (this.mode === 'local') {
      const db = this._getLocalDB();
      const u = this.state.user;
      const isOwner = u?.role === 'owner';
      const registers = isOwner
        ? db.registers
        : { [u.branchId]: db.registers[u.branchId] || { isOpen: false, date: this.getTodayStr(), openingCash: 0 } };
      const movements = isOwner ? db.movements : db.movements.filter(m => m.branchId === u.branchId);
      const closures = isOwner ? db.closures : db.closures.filter(c => c.branchId === u.branchId);
      const users = isOwner
        ? db.users.map(x => ({ id: x.id, username: x.username, name: x.name, role: x.role, branchId: x.branchId, active: x.active }))
        : [];

      this.state = {
        serverDate: this.getTodayStr(),
        serverTime: this._nowTime(),
        user: u,
        products: db.products,
        registers,
        movements,
        closures,
        users
      };
      return this.state;
    }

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
    if (this.mode !== 'local' && this.state.serverDate) return this.state.serverDate;
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  },

  getBranch(branchId) {
    return AMSTERDAM_CONFIG.branches.find(b => b.id === branchId) || {
      id: branchId, name: branchId, shortName: branchId, address: '', color: '#64748B'
    };
  },

  getPayment(payId) {
    return AMSTERDAM_CONFIG.paymentMethods.find(p => p.id === payId) || {
      id: payId, label: payId, isCash: false, color: '#64748B'
    };
  },

  getRegisterSummary(branchId) {
    const reg = this.state.registers[branchId] || {
      isOpen: false, date: this.getTodayStr(), openedAt: null, openedBy: null, openingCash: 0
    };
    const dateStr = reg.date || this.getTodayStr();
    const dayMovs = this.state.movements.filter(m => m.branchId === branchId && m.date === dateStr);

    let cashIn = 0, cashOut = 0, totalSales = 0, totalExpenses = 0, salesCount = 0;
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
      reg, dateStr, movements: dayMovs, openingCash, cashIn, cashOut,
      expectedCash, digitalSales, totalSales, totalExpenses,
      netResult: totalSales - totalExpenses, salesCount, byPayment
    };
  },

  async openRegister(branchId, openingCash) {
    if (this.mode === 'supabase') {
      await this.sbRpc('rpc_open_register', {
        p_token: this._getSbToken(),
        p_branch_id: branchId,
        p_opening_cash: Number(openingCash) || 0
      });
      await this.load();
      return;
    }

    if (this.mode === 'local') {
      const db = this._getLocalDB();
      db.registers[branchId] = {
        isOpen: true,
        date: this.getTodayStr(),
        openedAt: this._nowTime(),
        openedBy: this.state.user.name,
        openingCash: Number(openingCash) || 0
      };
      this._saveLocalDB(db);
      await this.load();
      return;
    }

    await this.api('api/registers.php?action=open', {
      method: 'POST',
      body: JSON.stringify({ branchId, openingCash: Number(openingCash) || 0 })
    });
    await this.load();
  },

  async addMovement(mov) {
    if (this.mode === 'supabase') {
      const data = await this.sbRpc('rpc_add_movement', {
        p_token: this._getSbToken(),
        p_payload: mov
      });
      await this.load();
      return data;
    }

    if (this.mode === 'local') {
      const db = this._getLocalDB();
      const reg = db.registers[mov.branchId];
      const newMov = {
        id: Date.now(),
        date: reg?.date || this.getTodayStr(),
        time: this._nowTime(),
        user: this.state.user.name,
        ...mov
      };
      db.movements.unshift(newMov);
      this._saveLocalDB(db);
      await this.load();
      return newMov;
    }

    const data = await this.api('api/movements.php', {
      method: 'POST',
      body: JSON.stringify(mov)
    });
    await this.load();
    return data.movement;
  },

  async deleteMovement(movId) {
    if (this.mode === 'supabase') {
      await this.sbRpc('rpc_delete_movement', {
        p_token: this._getSbToken(),
        p_mov_id: Number(movId)
      });
      await this.load();
      return;
    }

    if (this.mode === 'local') {
      const db = this._getLocalDB();
      db.movements = db.movements.filter(m => String(m.id) !== String(movId));
      this._saveLocalDB(db);
      await this.load();
      return;
    }

    await this.api(`api/movements.php?id=${encodeURIComponent(movId)}`, { method: 'DELETE' });
    await this.load();
  },

  async closeRegister(branchId, countedCash, notes) {
    if (this.mode === 'supabase') {
      const data = await this.sbRpc('rpc_close_register', {
        p_token: this._getSbToken(),
        p_branch_id: branchId,
        p_counted_cash: Number(countedCash) || 0,
        p_notes: notes || ''
      });
      await this.load();
      return data.closure;
    }

    if (this.mode === 'local') {
      const db = this._getLocalDB();
      const summary = this.getRegisterSummary(branchId);
      const counted = Number(countedCash) || 0;
      const closure = {
        id: Date.now(),
        date: summary.dateStr,
        closedAt: this._nowTime(),
        branchId,
        user: this.state.user.name,
        openingCash: summary.openingCash,
        cashIn: summary.cashIn,
        cashOut: summary.cashOut,
        expectedCash: summary.expectedCash,
        countedCash: counted,
        difference: counted - summary.expectedCash,
        totalSales: summary.totalSales,
        totalExpenses: summary.totalExpenses,
        netResult: summary.netResult,
        byPayment: { ...summary.byPayment },
        notes: notes || ''
      };
      db.closures.unshift(closure);
      db.registers[branchId] = { isOpen: false, date: summary.dateStr, openedAt: null, openedBy: null, openingCash: 0 };
      this._saveLocalDB(db);
      await this.load();
      return closure;
    }

    const data = await this.api('api/registers.php?action=close', {
      method: 'POST',
      body: JSON.stringify({ branchId, countedCash: Number(countedCash) || 0, notes: notes || '' })
    });
    await this.load();
    return data.closure;
  },

  async addProduct(product) {
    if (this.mode === 'supabase') {
      const data = await this.sbRpc('rpc_add_product', {
        p_token: this._getSbToken(),
        p_name: product.name,
        p_category: product.category,
        p_price: Number(product.price) || 0
      });
      await this.load();
      return data;
    }

    if (this.mode === 'local') {
      const db = this._getLocalDB();
      const newProd = { id: Date.now(), ...product };
      db.products.unshift(newProd);
      this._saveLocalDB(db);
      await this.load();
      return newProd;
    }

    const data = await this.api('api/products.php', {
      method: 'POST',
      body: JSON.stringify(product)
    });
    await this.load();
    return data.product;
  },

  async updateProductPrice(productId, newPrice) {
    if (this.mode === 'supabase') {
      await this.sbRpc('rpc_update_product_price', {
        p_token: this._getSbToken(),
        p_id: Number(productId),
        p_price: Number(newPrice) || 0
      });
      await this.load();
      return;
    }

    if (this.mode === 'local') {
      const db = this._getLocalDB();
      const p = db.products.find(x => String(x.id) === String(productId));
      if (p) p.price = Number(newPrice) || p.price;
      this._saveLocalDB(db);
      await this.load();
      return;
    }

    await this.api('api/products.php', {
      method: 'PUT',
      body: JSON.stringify({ id: productId, price: Number(newPrice) || 0 })
    });
    await this.load();
  },

  async createUser(payload) {
    if (this.mode === 'supabase') {
      const data = await this.sbRpc('rpc_create_user', {
        p_token: this._getSbToken(),
        p_username: payload.username,
        p_password: payload.password,
        p_name: payload.name,
        p_role: payload.role,
        p_branch_id: payload.branchId || null
      });
      await this.load();
      return data;
    }

    if (this.mode === 'local') {
      const db = this._getLocalDB();
      if (db.users.some(x => x.username === payload.username)) {
        throw new Error('Ese usuario ya existe.');
      }
      const newUser = {
        id: Date.now(),
        username: payload.username,
        password: payload.password,
        name: payload.name,
        role: payload.role,
        branchId: payload.role === 'owner' ? null : payload.branchId,
        active: true
      };
      db.users.push(newUser);
      this._saveLocalDB(db);
      await this.load();
      return newUser;
    }

    const data = await this.api('api/users.php', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    await this.load();
    return data.user;
  },

  async updateUser(payload) {
    if (this.mode === 'supabase') {
      await this.sbRpc('rpc_update_user', {
        p_token: this._getSbToken(),
        p_id: Number(payload.id),
        p_name: payload.name,
        p_role: payload.role,
        p_branch_id: payload.branchId || null,
        p_active: !!payload.active,
        p_password: payload.password || ''
      });
      await this.load();
      return;
    }

    if (this.mode === 'local') {
      const db = this._getLocalDB();
      const u = db.users.find(x => String(x.id) === String(payload.id));
      if (!u) throw new Error('Usuario no encontrado.');
      u.name = payload.name;
      u.role = payload.role;
      u.branchId = payload.role === 'owner' ? null : payload.branchId;
      u.active = !!payload.active;
      if (payload.password) u.password = payload.password;
      this._saveLocalDB(db);
      await this.load();
      return;
    }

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
