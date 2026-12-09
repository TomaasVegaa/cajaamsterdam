/* ==========================================================================
   Amsterdam Love Store — Lógica Principal (Conectada a PHP + MySQL)
   ========================================================================== */

const ICONS = {
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>`,
  caja: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="15" x2="10" y2="15"/></svg>`,
  arqueos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  catalogo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  planilla: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="9" x2="15" y2="21"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  arrowUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>`,
  arrowDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  sheet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>`
};

const App = {
  user: null,
  currentView: 'dashboard',
  dashBranch: 'all',
  dashPeriod: '7d',
  cajaBranch: 'tucuman',
  cajaTypeFilter: 'all',
  cajaSearch: '',
  planillaMonth: '', // 'YYYY-MM'
  planillaBranch: 'tucuman',
  planillaShowEmpty: true,
  arqueosBranch: 'all',
  catalogCategory: 'all',
  catalogSearch: '',
  _escHandler: null,
  _syncTimer: null,
  _isSyncing: false,

  async init() {
    this.bindGlobalEvents();
    try {
      const user = await Store.checkSession();
      if (user) {
        await this.enterApp(user);
      } else {
        this.showLogin();
      }
    } catch (err) {
      this.showLogin();
      this.showToast(err.message || 'No se pudo conectar al servidor', 'error');
    }
  },

  bindGlobalEvents() {
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = document.getElementById('loginUser').value.trim().toLowerCase();
      const password = document.getElementById('loginPass').value;
      const errEl = document.getElementById('loginError');
      const btn = document.getElementById('btnLoginSubmit');

      if (!username || !password) {
        errEl.textContent = 'Ingresá usuario y contraseña.';
        errEl.classList.remove('hidden');
        return;
      }

      errEl.classList.add('hidden');
      btn.disabled = true;
      btn.textContent = 'Ingresando...';

      try {
        const user = await Store.login(username, password);
        await this.enterApp(user);
      } catch (err) {
        errEl.textContent = err.message || 'Credenciales incorrectas.';
        errEl.classList.remove('hidden');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Ingresar';
      }
    });

    document.querySelectorAll('[data-quick-login]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const uname = btn.getAttribute('data-quick-login');
        const errEl = document.getElementById('loginError');
        errEl.classList.add('hidden');
        try {
          const user = await Store.login(uname, '1234');
          await this.enterApp(user);
        } catch (err) {
          errEl.textContent = err.message || 'No se pudo ingresar con acceso rápido (cambiaste la contraseña).';
          errEl.classList.remove('hidden');
        }
      });
    });

    document.getElementById('btnLogoutDesktop').addEventListener('click', () => this.logout());
    document.getElementById('btnLogoutMobile').addEventListener('click', () => this.logout());
    document.getElementById('btnSyncMobile').addEventListener('click', () => this.syncNow(true));

    const appShell = document.getElementById('appShell');
    const toggleSidebarBtn = document.getElementById('btnToggleSidebar');
    if (localStorage.getItem('amsterdam_sidebar_collapsed') === '1') {
      appShell.classList.add('sidebar-collapsed');
    }
    if (toggleSidebarBtn) {
      toggleSidebarBtn.addEventListener('click', () => {
        const collapsed = appShell.classList.toggle('sidebar-collapsed');
        localStorage.setItem('amsterdam_sidebar_collapsed', collapsed ? '1' : '0');
        toggleSidebarBtn.setAttribute('aria-label', collapsed ? 'Expandir menú' : 'Contraer menú');
        setTimeout(() => window.dispatchEvent(new Event('resize')), 220);
      });
    }

    document.getElementById('btnUsersMobile').addEventListener('click', () => {
      if (this.user && this.user.role === 'owner') {
        this.currentView = 'usuarios';
        this.renderNav();
        this.renderView();
      }
    });
  },

  showLogin() {
    this.stopAutoSync();
    document.getElementById('loginScreen').classList.remove('hidden');
    document.getElementById('appShell').classList.add('hidden');
  },

  async enterApp(user) {
    this.user = user;
    await Store.load();

    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('appShell').classList.remove('hidden');

    const roleText = user.role === 'owner' ? 'Dueño' : Store.getBranch(user.branchId).shortName;
    document.getElementById('sidebarAvatar').textContent = user.name.charAt(0).toUpperCase();
    document.getElementById('sidebarUserName').textContent = user.name;
    document.getElementById('sidebarUserRole').textContent = roleText;
    document.getElementById('mobileUserSubtitle').textContent = `${user.name} · ${roleText}`;

    const todayStr = Store.getTodayStr();
    this.planillaMonth = todayStr.slice(0, 7);

    const btnUsersMobile = document.getElementById('btnUsersMobile');
    if (btnUsersMobile) btnUsersMobile.classList.toggle('hidden', user.role !== 'owner');

    if (user.role === 'owner') {
      this.currentView = 'dashboard';
      this.dashBranch = 'all';
      this.cajaBranch = AMSTERDAM_CONFIG.branches[0]?.id || 'tucuman';
      this.planillaBranch = AMSTERDAM_CONFIG.branches[0]?.id || 'tucuman';
      this.arqueosBranch = 'all';
    } else {
      this.currentView = 'caja';
      this.cajaBranch = user.branchId;
      this.planillaBranch = user.branchId;
      this.arqueosBranch = user.branchId;
    }

    this.renderNav();
    this.renderView();
    this.startAutoSync();
  },

  async logout() {
    this.stopAutoSync();
    this.closeModal();
    DashboardCharts.destroyAll();
    await Store.logout();
    this.user = null;
    document.getElementById('loginUser').value = '';
    document.getElementById('loginPass').value = '';
    this.showLogin();
  },

  startAutoSync() {
    this.stopAutoSync();
    if (Store.mode === 'local') return;
    // Sincronización automática cada 15 segundos entre PC y celular (PHP+MySQL o Supabase)
    this._syncTimer = setInterval(() => {
      if (document.hidden) return;
      if (document.getElementById('modalRoot').innerHTML !== '') return;
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'SELECT' || activeTag === 'TEXTAREA') return;
      this.syncNow(false);
    }, 15000);
  },

  stopAutoSync() {
    if (this._syncTimer) {
      clearInterval(this._syncTimer);
      this._syncTimer = null;
    }
  },

  async syncNow(showFeedback = false) {
    if (!this.user || this._isSyncing) return;
    this._isSyncing = true;
    try {
      await Store.load();
      this.renderView();
      if (showFeedback) this.showToast('Datos actualizados', 'success');
    } catch (err) {
      if (err.status === 401) {
        this.showToast('Tu sesión expiró', 'error');
        await this.logout();
      } else if (showFeedback) {
        this.showToast(err.message || 'Error al sincronizar', 'error');
      }
    } finally {
      this._isSyncing = false;
    }
  },

  handleApiError(err) {
    if (err && err.status === 401) {
      this.showToast('Tu sesión expiró', 'error');
      this.logout();
      return;
    }
    this.showToast(err?.message || 'Error de conexión', 'error');
  },

  getNavItems() {
    if (this.user.role === 'owner') {
      return [
        { id: 'dashboard', label: 'Resumen', icon: ICONS.dashboard, mobile: true },
        { id: 'caja', label: 'Caja', icon: ICONS.caja, mobile: true },
        { id: 'planilla', label: 'Planilla', icon: ICONS.sheet, mobile: true },
        { id: 'arqueos', label: 'Arqueos', icon: ICONS.arqueos, mobile: true },
        { id: 'catalogo', label: 'Catálogo', icon: ICONS.catalogo, mobile: true },
        { id: 'usuarios', label: 'Usuarios', icon: ICONS.users, mobile: false }
      ];
    }
    return [
      { id: 'caja', label: 'Caja', icon: ICONS.caja, mobile: true },
      { id: 'planilla', label: 'Planilla', icon: ICONS.sheet, mobile: true },
      { id: 'arqueos', label: 'Arqueos', icon: ICONS.arqueos, mobile: true },
      { id: 'catalogo', label: 'Catálogo', icon: ICONS.catalogo, mobile: true }
    ];
  },

  renderNav() {
    const items = this.getNavItems();
    const sidebarNav = document.getElementById('sidebarNav');
    const bottomNav = document.getElementById('bottomNav');

    sidebarNav.innerHTML = items.map(item => `
      <button type="button" class="sidebar-item ${this.currentView === item.id ? 'active' : ''}" data-nav="${item.id}" title="${escapeHTML(item.label)}">
        ${item.icon}
        <span>${item.label}</span>
      </button>
    `).join('');

    bottomNav.innerHTML = items.filter(i => i.mobile).map(item => `
      <button type="button" class="bottom-nav-item ${this.currentView === item.id ? 'active' : ''}" data-nav="${item.id}">
        ${item.icon}
        <span>${item.label}</span>
      </button>
    `).join('');

    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentView = btn.getAttribute('data-nav');
        this.renderNav();
        this.renderView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  },

  renderView() {
    DashboardCharts.destroyAll();
    if (this.currentView === 'dashboard' && this.user.role === 'owner') {
      this.renderDashboardView();
    } else if (this.currentView === 'caja') {
      this.renderCajaView();
    } else if (this.currentView === 'planilla') {
      this.renderPlanillaView();
    } else if (this.currentView === 'arqueos') {
      this.renderArqueosView();
    } else if (this.currentView === 'catalogo') {
      this.renderCatalogoView();
    } else if (this.currentView === 'usuarios' && this.user.role === 'owner') {
      this.renderUsuariosView();
    }
  },

  /* ========================================================================
     VISTA 1: RESUMEN (DUEÑO)
     ======================================================================== */
  getFilteredMovements() {
    const todayStr = Store.getTodayStr();
    const d7 = new Date();
    d7.setDate(d7.getDate() - 6);
    const min7Str = `${d7.getFullYear()}-${String(d7.getMonth() + 1).padStart(2, '0')}-${String(d7.getDate()).padStart(2, '0')}`;

    return Store.state.movements.filter(m => {
      if (this.dashBranch !== 'all' && m.branchId !== this.dashBranch) return false;
      if (this.dashPeriod === 'today' && m.date !== todayStr) return false;
      if (this.dashPeriod === '7d' && m.date < min7Str) return false;
      return true;
    });
  },

  renderDashboardView() {
    const movs = this.getFilteredMovements();
    const todayStr = Store.getTodayStr();
    const d7 = new Date();
    d7.setDate(d7.getDate() - 6);
    const min7Str = `${d7.getFullYear()}-${String(d7.getMonth() + 1).padStart(2, '0')}-${String(d7.getDate()).padStart(2, '0')}`;
    const movsAllBranches = Store.state.movements.filter(m => {
      if (this.dashPeriod === 'today' && m.date !== todayStr) return false;
      if (this.dashPeriod === '7d' && m.date < min7Str) return false;
      return true;
    });

    const sales = movs.filter(m => m.type === 'ingreso');
    const expenses = movs.filter(m => m.type === 'egreso');
    const totalIngresos = sales.reduce((acc, m) => acc + m.amount, 0);
    const totalEgresos = expenses.reduce((acc, m) => acc + m.amount, 0);
    const neto = totalIngresos - totalEgresos;

    const targetBranches = this.dashBranch === 'all'
      ? AMSTERDAM_CONFIG.branches
      : AMSTERDAM_CONFIG.branches.filter(b => b.id === this.dashBranch);

    const liveCashTotal = targetBranches.reduce((acc, b) => {
      const s = Store.getRegisterSummary(b.id);
      return acc + (s.reg.isOpen ? s.expectedCash : 0);
    }, 0);

    const prodStats = {};
    sales.forEach(m => {
      const key = m.productName || 'Venta libre';
      if (!prodStats[key]) {
        prodStats[key] = { name: key, qty: 0, total: 0 };
      }
      prodStats[key].qty += (Number(m.quantity) || 1);
      prodStats[key].total += m.amount;
    });
    const topProducts = Object.values(prodStats).sort((a, b) => b.total - a.total).slice(0, 5);
    const maxProdTotal = topProducts.length ? topProducts[0].total : 1;

    const recentVariance = Store.state.closures.filter(c => c.difference !== 0).slice(0, 3);

    const main = document.getElementById('mainContent');
    main.innerHTML = `
      <div class="page-container">
        <div class="page-header">
          <h1 class="page-title">Resumen</h1>
          <div class="filter-bar">
            <select id="dashBranchSelect" class="filter-select" aria-label="Sucursal">
              <option value="all" ${this.dashBranch === 'all' ? 'selected' : ''}>Todas</option>
              ${AMSTERDAM_CONFIG.branches.map(b => `
                <option value="${b.id}" ${this.dashBranch === b.id ? 'selected' : ''}>${escapeHTML(b.shortName)}</option>
              `).join('')}
            </select>

            <div class="segmented" role="group" aria-label="Período">
              <button type="button" class="${this.dashPeriod === 'today' ? 'active' : ''}" data-period="today">Hoy</button>
              <button type="button" class="${this.dashPeriod === '7d' ? 'active' : ''}" data-period="7d">7 días</button>
              <button type="button" class="${this.dashPeriod === 'all' ? 'active' : ''}" data-period="all">Todo</button>
            </div>

            <button type="button" id="btnSyncDash" class="btn btn-secondary btn-sm" title="Actualizar ahora">
              ${ICONS.refresh}
            </button>
            <button type="button" id="btnExportCSV" class="btn btn-secondary btn-sm" title="Exportar CSV">
              ${ICONS.download} CSV
            </button>
          </div>
        </div>

        <section class="kpi-grid">
          <div class="kpi-card highlight">
            <div class="kpi-label">Ingresos</div>
            <div class="kpi-value">${formatARS(totalIngresos)}</div>
            <div class="kpi-meta">${sales.length} ventas</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Egresos</div>
            <div class="kpi-value" style="color: var(--color-danger);">${formatARS(totalEgresos)}</div>
            <div class="kpi-meta">${expenses.length} gastos</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Neto</div>
            <div class="kpi-value" style="color: var(--color-success);">${formatARS(neto)}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Efectivo hoy</div>
            <div class="kpi-value">${formatARS(liveCashTotal)}</div>
          </div>
        </section>

        <section class="branch-grid">
          ${AMSTERDAM_CONFIG.branches.map(b => {
            const s = Store.getRegisterSummary(b.id);
            return `
              <div class="branch-card" data-open-branch="${b.id}" role="button" tabindex="0">
                <div class="branch-card-top">
                  <div class="branch-name">${escapeHTML(b.shortName)}</div>
                  <span class="badge ${s.reg.isOpen ? 'badge-success' : 'badge-neutral'}">
                    <span class="status-dot"></span>
                    ${s.reg.isOpen ? 'Abierta' : 'Cerrada'}
                  </span>
                </div>
                <div class="branch-metrics">
                  <div>
                    <span class="branch-metric-label">Ventas</span>
                    <span class="branch-metric-val">${formatARS(s.totalSales)}</span>
                  </div>
                  <div style="text-align:right;">
                    <span class="branch-metric-label">Efectivo</span>
                    <span class="branch-metric-val">${formatARS(s.expectedCash)}</span>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </section>

        <section class="charts-grid">
          <div class="card">
            <div class="card-header">
              <h2 class="card-title">Últimos 7 días</h2>
            </div>
            <div class="chart-wrap">
              <canvas id="chartDailyTrend"></canvas>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h2 class="card-title">Medios de pago</h2>
            </div>
            <div class="chart-wrap">
              <canvas id="chartPaymentMix"></canvas>
            </div>
          </div>
        </section>

        <section class="charts-grid charts-grid-equal">
          <div class="card">
            <div class="card-header">
              <h2 class="card-title">Sucursales</h2>
            </div>
            <div class="chart-wrap chart-wrap-sm">
              <canvas id="chartBranches"></canvas>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h2 class="card-title">Categorías</h2>
            </div>
            <div class="chart-wrap chart-wrap-sm">
              <canvas id="chartCategories"></canvas>
            </div>
          </div>
        </section>

        <section class="charts-grid">
          <div class="card">
            <div class="card-header">
              <h2 class="card-title">Más vendidos</h2>
            </div>
            ${topProducts.length === 0 ? `<div class="empty-state">Sin ventas en este período.</div>` : `
              <div class="ranking-list">
                ${topProducts.map((p, idx) => {
                  const pct = Math.max(8, Math.round((p.total / maxProdTotal) * 100));
                  return `
                    <div class="ranking-item">
                      <div class="ranking-row">
                        <div class="ranking-name">
                          <span class="ranking-pos ${idx < 3 ? 'top' : ''}">${idx + 1}</span>
                          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHTML(p.name)}</span>
                        </div>
                        <div class="mono" style="font-weight:700;flex-shrink:0;">
                          ${formatARS(p.total)} <span style="font-weight:500;font-size:0.75rem;color:var(--color-text-muted);">(${p.qty})</span>
                        </div>
                      </div>
                      <div class="ranking-bar-bg">
                        <div class="ranking-bar-fill" style="width:${pct}%;"></div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>

          <div class="card">
            <div class="card-header">
              <h2 class="card-title">Diferencias de caja</h2>
            </div>
            ${recentVariance.length === 0 ? `
              <span class="badge badge-success">Todo cuadrado</span>
            ` : `
              <div class="movement-list">
                ${recentVariance.map(c => {
                  const br = Store.getBranch(c.branchId);
                  const isNeg = c.difference < 0;
                  return `
                    <div class="movement-item" style="padding:10px 12px;">
                      <div>
                        <div class="movement-title">${escapeHTML(br ? br.shortName : c.branchId)}</div>
                        <div class="movement-meta">${formatDateShort(c.date)} · ${escapeHTML(c.user)}</div>
                      </div>
                      <span class="badge ${isNeg ? 'badge-danger' : 'badge-warning'} mono">
                        ${isNeg ? '' : '+'}${formatARS(c.difference)}
                      </span>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        </section>
      </div>
    `;

    document.getElementById('dashBranchSelect').addEventListener('change', (e) => {
      this.dashBranch = e.target.value;
      this.renderDashboardView();
    });

    document.querySelectorAll('[data-period]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.dashPeriod = btn.getAttribute('data-period');
        this.renderDashboardView();
      });
    });

    document.querySelectorAll('[data-open-branch]').forEach(card => {
      const go = () => {
        this.cajaBranch = card.getAttribute('data-open-branch');
        this.currentView = 'caja';
        this.renderNav();
        this.renderView();
      };
      card.addEventListener('click', go);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });

    document.getElementById('btnSyncDash').addEventListener('click', () => this.syncNow(true));
    document.getElementById('btnExportCSV').addEventListener('click', () => this.exportMovementsCSV(movs));

    const movsForTrend = Store.state.movements.filter(m => this.dashBranch === 'all' || m.branchId === this.dashBranch);
    DashboardCharts.renderAll({ movements: movs, selectedBranch: this.dashBranch });
    if (this.dashPeriod === 'today' && typeof Chart !== 'undefined') {
      if (DashboardCharts.instances.daily) DashboardCharts.instances.daily.destroy();
      DashboardCharts.renderDailyTrend(movsForTrend);
    }
    if (this.dashBranch !== 'all' && typeof Chart !== 'undefined') {
      if (DashboardCharts.instances.branches) DashboardCharts.instances.branches.destroy();
      DashboardCharts.renderBranchComparison(movsAllBranches);
    }
  },

  /* ========================================================================
     VISTA 2: CAJA DIARIA
     ======================================================================== */
  renderCajaView() {
    const branch = Store.getBranch(this.cajaBranch);
    const summary = Store.getRegisterSummary(this.cajaBranch);
    const isOpen = summary.reg.isOpen;

    let filteredMovs = summary.movements;
    if (this.cajaTypeFilter !== 'all') {
      filteredMovs = filteredMovs.filter(m => m.type === this.cajaTypeFilter);
    }
    if (this.cajaSearch.trim()) {
      const q = this.cajaSearch.trim().toLowerCase();
      filteredMovs = filteredMovs.filter(m =>
        (m.productName || '').toLowerCase().includes(q) ||
        (m.note || '').toLowerCase().includes(q)
      );
    }

    const main = document.getElementById('mainContent');
    main.innerHTML = `
      <div class="page-container">
        <div class="page-header">
          <h1 class="page-title">Caja · ${escapeHTML(branch.shortName)}</h1>
          <div class="filter-bar">
            ${this.user.role === 'owner' ? `
              <select id="cajaBranchSelect" class="filter-select" aria-label="Sucursal">
                ${AMSTERDAM_CONFIG.branches.map(b => `
                  <option value="${b.id}" ${this.cajaBranch === b.id ? 'selected' : ''}>${escapeHTML(b.shortName)}</option>
                `).join('')}
              </select>
            ` : ''}
            <button type="button" id="btnSyncCaja" class="btn btn-secondary btn-sm" title="Actualizar ahora">
              ${ICONS.refresh}
            </button>
          </div>
        </div>

        <div class="caja-status-bar">
          <div class="caja-status-info">
            <span class="badge ${isOpen ? 'badge-success' : 'badge-neutral'}">
              <span class="status-dot"></span>
              ${isOpen ? 'Abierta' : 'Cerrada'}
            </span>
            <span>${formatDateFull(summary.dateStr)}</span>
            ${isOpen ? `<span>· ${summary.reg.openedAt} · ${escapeHTML(summary.reg.openedBy)}</span>` : ''}
            ${isOpen ? `<span>· Inicial <strong class="mono">${formatARS(summary.openingCash)}</strong></span>` : ''}
          </div>
          ${!isOpen ? `
            <button type="button" id="btnOpenCaja" class="btn btn-primary btn-sm">
              ${ICONS.lock} Abrir Caja
            </button>
          ` : ''}
        </div>

        <section class="kpi-grid">
          <div class="kpi-card highlight">
            <div class="kpi-label">Efectivo en caja</div>
            <div class="kpi-value">${formatARS(summary.expectedCash)}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Ventas hoy</div>
            <div class="kpi-value" style="color:var(--color-success);">${formatARS(summary.totalSales)}</div>
            <div class="kpi-meta">${summary.salesCount} ops</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Digital</div>
            <div class="kpi-value" style="color:var(--color-info);">${formatARS(summary.digitalSales)}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Egresos</div>
            <div class="kpi-value" style="color:var(--color-danger);">${formatARS(summary.totalExpenses)}</div>
          </div>
        </section>

        <div class="caja-actions-row">
          <button type="button" id="btnNewSale" class="btn btn-success" ${!isOpen ? 'disabled' : ''}>
            ${ICONS.plus} Venta
          </button>
          <button type="button" id="btnNewExpense" class="btn btn-danger" ${!isOpen ? 'disabled' : ''}>
            ${ICONS.minus} Egreso
          </button>
          <button type="button" id="btnArqueoMain" class="btn btn-primary btn-arqueo" ${!isOpen ? 'disabled' : ''}>
            ${ICONS.arqueos} Arqueo / Cerrar
          </button>
        </div>

        <section class="card">
          <div class="card-header" style="flex-wrap:wrap;">
            <h2 class="card-title">Movimientos (${filteredMovs.length})</h2>
            <div class="filter-bar">
              <div class="segmented" role="group" aria-label="Tipo">
                <button type="button" class="${this.cajaTypeFilter === 'all' ? 'active' : ''}" data-mtype="all">Todos</button>
                <button type="button" class="${this.cajaTypeFilter === 'ingreso' ? 'active' : ''}" data-mtype="ingreso">Ventas</button>
                <button type="button" class="${this.cajaTypeFilter === 'egreso' ? 'active' : ''}" data-mtype="egreso">Egresos</button>
              </div>
              <input type="search" id="cajaSearchInput" class="filter-select" placeholder="Buscar..." value="${escapeHTML(this.cajaSearch)}" style="width:155px;" />
            </div>
          </div>

          ${filteredMovs.length === 0 ? `
            <div class="empty-state">Sin movimientos todavía.</div>
          ` : `
            <div class="movement-list">
              ${filteredMovs.map(m => {
                const pay = Store.getPayment(m.paymentMethod);
                const isInc = m.type === 'ingreso';
                return `
                  <div class="movement-item">
                    <div class="movement-left">
                      <div class="movement-icon ${m.type}" aria-hidden="true">
                        ${isInc ? ICONS.arrowUp : ICONS.arrowDown}
                      </div>
                      <div class="movement-info">
                        <div class="movement-title">
                          ${isInc && m.quantity > 1 ? `${m.quantity}× ` : ''}${escapeHTML(m.productName)}
                        </div>
                        <div class="movement-meta">
                          <span>${escapeHTML(m.time)}</span>
                          <span class="badge badge-neutral" style="padding:1px 7px;font-size:0.7rem;">${escapeHTML(pay.label)}</span>
                          ${m.shippingAmount > 0 ? `<span class="badge badge-primary" style="padding:1px 7px;font-size:0.7rem;">Envío ${formatARS(m.shippingAmount)}</span>` : ''}
                          ${m.note ? `<span>${escapeHTML(m.note)}</span>` : ''}
                        </div>
                      </div>
                    </div>
                    <div class="movement-right">
                      <div class="movement-amount ${m.type}">
                        ${isInc ? '+' : '-'}${formatARS(m.amount)}
                      </div>
                      ${isOpen ? `
                        <button type="button" class="icon-btn danger" data-del-mov="${m.id}" aria-label="Eliminar">
                          ${ICONS.trash}
                        </button>
                      ` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </section>
      </div>
    `;

    const branchSel = document.getElementById('cajaBranchSelect');
    if (branchSel) {
      branchSel.addEventListener('change', (e) => {
        this.cajaBranch = e.target.value;
        this.renderCajaView();
      });
    }

    document.getElementById('btnSyncCaja').addEventListener('click', () => this.syncNow(true));

    const btnOpen = document.getElementById('btnOpenCaja');
    if (btnOpen) btnOpen.addEventListener('click', () => this.openModalApertura());

    document.getElementById('btnNewSale').addEventListener('click', () => this.openModalVenta());
    document.getElementById('btnNewExpense').addEventListener('click', () => this.openModalEgreso());
    document.getElementById('btnArqueoMain').addEventListener('click', () => this.openModalArqueo());

    document.querySelectorAll('[data-mtype]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.cajaTypeFilter = btn.getAttribute('data-mtype');
        this.renderCajaView();
      });
    });

    document.getElementById('cajaSearchInput').addEventListener('input', (e) => {
      this.cajaSearch = e.target.value;
      this.renderCajaView();
      const inp = document.getElementById('cajaSearchInput');
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });

    document.querySelectorAll('[data-del-mov]').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (!confirm('¿Eliminar este movimiento?')) return;
        try {
          await Store.deleteMovement(btn.getAttribute('data-del-mov'));
          this.showToast('Eliminado', 'success');
          this.renderCajaView();
        } catch (err) {
          this.handleApiError(err);
        }
      });
    });
  },

  /* ========================================================================
     MODALES
     ======================================================================== */
  showModal(html) {
    this.closeModal();
    const root = document.getElementById('modalRoot');
    root.innerHTML = `<div class="modal-backdrop" id="modalBackdrop"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;

    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') this.closeModal();
    });

    root.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => this.closeModal());
    });

    this._escHandler = (e) => {
      if (e.key === 'Escape') this.closeModal();
    };
    document.addEventListener('keydown', this._escHandler);
  },

  closeModal() {
    document.getElementById('modalRoot').innerHTML = '';
    if (this._escHandler) {
      document.removeEventListener('keydown', this._escHandler);
      this._escHandler = null;
    }
  },

  openModalApertura() {
    const branch = Store.getBranch(this.cajaBranch);
    this.showModal(`
      <div class="modal-header">
        <h3 class="modal-title">Abrir Caja · ${escapeHTML(branch.shortName)}</h3>
        <button type="button" class="icon-btn" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <form id="formApertura">
        <div class="form-group">
          <label for="openingCashInput" class="form-label">Efectivo inicial ($)</label>
          <input type="number" id="openingCashInput" class="form-control mono" min="0" step="100" value="${branch.id === 'online' ? 0 : 30000}" required />
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
          <button type="submit" class="btn btn-primary">Abrir</button>
        </div>
      </form>
    `);

    document.getElementById('formApertura').addEventListener('submit', async (e) => {
      e.preventDefault();
      const amount = Number(document.getElementById('openingCashInput').value) || 0;
      const btn = e.target.querySelector('[type="submit"]');
      btn.disabled = true;
      try {
        await Store.openRegister(this.cajaBranch, amount);
        this.closeModal();
        this.showToast(`Caja abierta (${formatARS(amount)})`, 'success');
        this.renderCajaView();
      } catch (err) {
        btn.disabled = false;
        this.handleApiError(err);
      }
    });
  },

  openModalVenta() {
    const products = Store.state.products;
    let selectedProduct = null;
    let activeIndex = -1;
    let currentMatches = [];

    const normalizeText = (str) =>
      String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

    this.showModal(`
      <div class="modal-header">
        <h3 class="modal-title">Nueva Venta</h3>
        <button type="button" class="icon-btn" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <form id="formVenta" autocomplete="off">
        <div class="form-group">
          <label for="saleProductSearch" class="form-label">Producto</label>
          <div class="product-combobox" id="saleProductCombobox">
            <div class="combobox-input-wrap">
              <span class="combobox-icon" aria-hidden="true">${ICONS.search}</span>
              <input
                type="text"
                id="saleProductSearch"
                class="form-control combobox-input"
                placeholder="Buscar producto o escribir uno..."
                role="combobox"
                aria-expanded="false"
                aria-controls="saleProductDropdown"
                aria-autocomplete="list"
                required
              />
              <button type="button" id="saleProductClear" class="combobox-clear hidden" aria-label="Limpiar búsqueda">
                ${ICONS.close}
              </button>
            </div>
            <div id="saleProductDropdown" class="combobox-dropdown hidden" role="listbox"></div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="saleQty" class="form-label">Cantidad</label>
            <input type="number" id="saleQty" class="form-control mono" min="1" value="1" required />
          </div>
          <div class="form-group">
            <label for="salePrice" class="form-label">Precio ($)</label>
            <input type="number" id="salePrice" class="form-control mono" min="1" placeholder="0" required />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="salePay" class="form-label">Medio de pago</label>
            <select id="salePay" class="form-control">
              ${AMSTERDAM_CONFIG.paymentMethods.map(pm => `<option value="${pm.id}">${escapeHTML(pm.label)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label for="saleDiscount" class="form-label">Descuento</label>
            <div class="discount-input-group">
              <input type="number" id="saleDiscount" class="mono" min="0" max="100" value="0" />
              <div class="discount-toggle" role="group" aria-label="Tipo de descuento">
                <button type="button" class="active" data-disc-type="percent" aria-pressed="true">%</button>
                <button type="button" data-disc-type="fixed" aria-pressed="false">$</button>
              </div>
            </div>
          </div>
        </div>

        <div id="saleShippingWrap" class="form-group hidden">
          <label for="saleShipping" id="saleShippingLabel" class="form-label">Envío ($)</label>
          <input type="number" id="saleShipping" class="form-control mono" min="0" value="0" placeholder="0" />
        </div>

        <div class="form-group">
          <label for="saleNote" class="form-label">Nota (opcional)</label>
          <input type="text" id="saleNote" class="form-control" placeholder="Cuotas, envío..." />
        </div>

        <div class="summary-box">
          <div id="saleDiscountRow" class="summary-line hidden" style="color:var(--color-danger);font-size:0.82rem;">
            <span id="saleDiscountLabel">Descuento</span>
            <span id="saleDiscountPreview" class="mono">- $ 0</span>
          </div>
          <div id="saleShippingRow" class="summary-line hidden" style="color:var(--color-text-secondary);font-size:0.82rem;">
            <span>Envío</span>
            <span id="saleShippingPreview" class="mono">+ $ 0</span>
          </div>
          <div class="summary-line total" id="saleTotalRow" style="border-top:none;margin-top:0;padding-top:0;">
            <span>Total</span>
            <span id="saleTotalPreview" class="mono" style="color:var(--color-success);font-size:1.15rem;">$ 0</span>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
          <button type="submit" class="btn btn-success">Guardar</button>
        </div>
      </form>
    `);

    const combobox = document.getElementById('saleProductCombobox');
    const searchInp = document.getElementById('saleProductSearch');
    const clearBtn = document.getElementById('saleProductClear');
    const dropdown = document.getElementById('saleProductDropdown');
    const inpQty = document.getElementById('saleQty');
    const inpPrice = document.getElementById('salePrice');
    const selPay = document.getElementById('salePay');
    const inpDisc = document.getElementById('saleDiscount');
    const shipWrap = document.getElementById('saleShippingWrap');
    const shipLabel = document.getElementById('saleShippingLabel');
    const inpShip = document.getElementById('saleShipping');
    const shipRow = document.getElementById('saleShippingRow');
    const shipPreview = document.getElementById('saleShippingPreview');
    const discRow = document.getElementById('saleDiscountRow');
    const discLabel = document.getElementById('saleDiscountLabel');
    const discPreview = document.getElementById('saleDiscountPreview');
    const totalRow = document.getElementById('saleTotalRow');
    const preview = document.getElementById('saleTotalPreview');

    let discountType = 'percent';

    const updateShippingVisibility = () => {
      const pm = Store.getPayment(selPay.value);
      if (pm && pm.hasShipping) {
        shipWrap.classList.remove('hidden');
        shipLabel.textContent = `Envío ${pm.shortLabel || pm.label} ($) — opcional`;
      } else {
        shipWrap.classList.add('hidden');
        inpShip.value = 0;
      }
    };

    const calcSaleTotals = () => {
      const q = Math.max(1, Number(inpQty.value) || 1);
      const pr = Math.max(0, Number(inpPrice.value) || 0);
      const subtotal = q * pr;
      const rawDisc = Math.max(0, Number(inpDisc.value) || 0);
      let discountAmount = 0;
      let discountPct = 0;

      if (discountType === 'percent') {
        discountPct = Math.min(100, rawDisc);
        discountAmount = Math.round(subtotal * (discountPct / 100));
      } else {
        discountAmount = Math.min(subtotal, Math.round(rawDisc));
        discountPct = subtotal > 0 ? Math.round((discountAmount / subtotal) * 100) : 0;
      }

      const total = Math.max(0, subtotal - discountAmount);
      const pm = Store.getPayment(selPay.value);
      const shippingAmount = (pm && pm.hasShipping) ? Math.max(0, Math.round(Number(inpShip.value) || 0)) : 0;
      const grandTotal = total + shippingAmount;
      return { q, pr, subtotal, discountAmount, discountPct, rawDisc, total, shippingAmount, grandTotal };
    };

    const recalc = () => {
      const t = calcSaleTotals();
      preview.textContent = formatARS(t.grandTotal);
      const hasExtra = t.discountAmount > 0 || t.shippingAmount > 0;

      if (t.discountAmount > 0) {
        discRow.classList.remove('hidden');
        discLabel.textContent = discountType === 'percent' ? `Descuento (${t.discountPct}%)` : 'Descuento fijo';
        discPreview.textContent = `-${formatARS(t.discountAmount)}`;
      } else {
        discRow.classList.add('hidden');
      }

      if (t.shippingAmount > 0) {
        shipRow.classList.remove('hidden');
        shipPreview.textContent = `+${formatARS(t.shippingAmount)}`;
      } else {
        shipRow.classList.add('hidden');
      }

      if (hasExtra) {
        totalRow.style.borderTop = '';
        totalRow.style.marginTop = '';
        totalRow.style.paddingTop = '';
      } else {
        totalRow.style.borderTop = 'none';
        totalRow.style.marginTop = '0';
        totalRow.style.paddingTop = '0';
      }
    };

    document.querySelectorAll('[data-disc-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextType = btn.getAttribute('data-disc-type');
        if (nextType === discountType) return;
        discountType = nextType;
        document.querySelectorAll('[data-disc-type]').forEach(b => {
          const active = b.getAttribute('data-disc-type') === discountType;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (discountType === 'percent') {
          inpDisc.setAttribute('max', '100');
        } else {
          inpDisc.removeAttribute('max');
        }
        inpDisc.value = 0;
        recalc();
        inpDisc.focus();
        inpDisc.select();
      });
    });

    const closeDropdown = () => {
      dropdown.classList.add('hidden');
      searchInp.setAttribute('aria-expanded', 'false');
      activeIndex = -1;
    };

    const selectProduct = (prod) => {
      selectedProduct = prod;
      searchInp.value = prod.name;
      clearBtn.classList.remove('hidden');
      inpPrice.value = prod.price;
      recalc();
      closeDropdown();
    };

    const selectManual = (label) => {
      selectedProduct = null;
      searchInp.value = label;
      clearBtn.classList.toggle('hidden', !label);
      closeDropdown();
      inpPrice.focus();
    };

    const renderDropdown = () => {
      const rawQuery = searchInp.value.trim();
      const q = normalizeText(rawQuery);
      currentMatches = q
        ? products.filter(p =>
          normalizeText(p.name).includes(q) || normalizeText(p.category).includes(q)
        )
        : products.slice();

      activeIndex = currentMatches.length > 0 ? 0 : -1;

      const itemsHtml = currentMatches.map((p, idx) => `
        <button
          type="button"
          class="combobox-option ${idx === activeIndex ? 'active' : ''}"
          data-prod-id="${p.id}"
          data-opt-idx="${idx}"
          role="option"
        >
          <span class="combobox-option-main">
            <span class="combobox-option-name">${escapeHTML(p.name)}</span>
            <span class="combobox-option-cat">${escapeHTML(p.category)}</span>
          </span>
          <span class="combobox-option-price">${formatARS(p.price)}</span>
        </button>
      `).join('');

      const exactMatch = currentMatches.some(p => normalizeText(p.name) === q);
      const manualHtml = rawQuery && !exactMatch
        ? `<button type="button" class="combobox-option combobox-manual" data-manual="1">+ Usar "${escapeHTML(rawQuery)}" (manual)</button>`
        : '';

      dropdown.innerHTML = itemsHtml || manualHtml
        ? `${itemsHtml}${manualHtml}`
        : `<div class="combobox-empty">Sin resultados</div>`;

      dropdown.classList.remove('hidden');
      searchInp.setAttribute('aria-expanded', 'true');

      dropdown.querySelectorAll('[data-prod-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const prod = products.find(p => String(p.id) === btn.getAttribute('data-prod-id'));
          if (prod) selectProduct(prod);
        });
      });

      const manualBtn = dropdown.querySelector('[data-manual]');
      if (manualBtn) {
        manualBtn.addEventListener('click', () => selectManual(rawQuery));
      }
    };

    const updateActiveOption = () => {
      const opts = dropdown.querySelectorAll('[data-opt-idx]');
      opts.forEach((el, idx) => {
        const isActive = idx === activeIndex;
        el.classList.toggle('active', isActive);
        if (isActive) el.scrollIntoView({ block: 'nearest' });
      });
    };

    searchInp.addEventListener('focus', () => renderDropdown());

    searchInp.addEventListener('input', () => {
      const val = searchInp.value;
      clearBtn.classList.toggle('hidden', !val);
      if (selectedProduct && normalizeText(val) !== normalizeText(selectedProduct.name)) {
        selectedProduct = null;
      }
      renderDropdown();
    });

    searchInp.addEventListener('keydown', (e) => {
      const isOpen = !dropdown.classList.contains('hidden');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!isOpen) { renderDropdown(); return; }
        if (currentMatches.length > 0) {
          activeIndex = (activeIndex + 1) % currentMatches.length;
          updateActiveOption();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (isOpen && currentMatches.length > 0) {
          activeIndex = (activeIndex - 1 + currentMatches.length) % currentMatches.length;
          updateActiveOption();
        }
      } else if (e.key === 'Enter' && isOpen) {
        e.preventDefault();
        if (activeIndex >= 0 && currentMatches[activeIndex]) {
          selectProduct(currentMatches[activeIndex]);
        } else if (searchInp.value.trim()) {
          selectManual(searchInp.value.trim());
        }
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        e.stopPropagation();
        closeDropdown();
      }
    });

    clearBtn.addEventListener('click', () => {
      selectedProduct = null;
      searchInp.value = '';
      inpPrice.value = '';
      clearBtn.classList.add('hidden');
      recalc();
      searchInp.focus();
      renderDropdown();
    });

    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (!combobox.contains(e.target)) closeDropdown();
    });

    selPay.addEventListener('change', () => {
      updateShippingVisibility();
      if (discountType === 'percent') {
        if (selPay.value === 'transferencia' && Number(inpDisc.value) === 0) {
          inpDisc.value = 10;
        } else if (selPay.value !== 'transferencia' && Number(inpDisc.value) === 10) {
          inpDisc.value = 0;
        }
      }
      recalc();
    });

    updateShippingVisibility();
    [inpQty, inpPrice, inpDisc, inpShip].forEach(el => el.addEventListener('input', recalc));
    searchInp.focus();

    document.getElementById('formVenta').addEventListener('submit', async (e) => {
      e.preventDefault();
      const rawName = searchInp.value.trim();
      if (!rawName) {
        this.showToast('Ingresá o elegí un producto', 'error');
        searchInp.focus();
        return;
      }

      const prodObj = selectedProduct || products.find(p => normalizeText(p.name) === normalizeText(rawName)) || null;
      const prodName = prodObj ? prodObj.name : rawName;
      const category = prodObj ? prodObj.category : 'Accesorios';
      const totals = calcSaleTotals();

      if (totals.pr <= 0 || totals.total <= 0) {
        this.showToast('Ingresá un precio válido', 'error');
        inpPrice.focus();
        return;
      }

      const btn = e.target.querySelector('[type="submit"]');
      btn.disabled = true;

      try {
        await Store.addMovement({
          branchId: this.cajaBranch,
          type: 'ingreso',
          productId: prodObj ? prodObj.id : null,
          productName: prodName,
          category,
          quantity: totals.q,
          unitPrice: totals.pr,
          discountType,
          discountValue: totals.rawDisc,
          discountAmount: totals.discountAmount,
          discountPct: totals.discountPct,
          amount: totals.total,
          shippingAmount: totals.shippingAmount,
          paymentMethod: selPay.value,
          note: document.getElementById('saleNote').value.trim()
        });

        this.closeModal();
        this.showToast(`Venta: ${formatARS(totals.grandTotal)}`, 'success');
        this.renderCajaView();
      } catch (err) {
        btn.disabled = false;
        this.handleApiError(err);
      }
    });
  },

  openModalEgreso() {
    this.showModal(`
      <div class="modal-header">
        <h3 class="modal-title">Nuevo Egreso</h3>
        <button type="button" class="icon-btn" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <form id="formEgreso">
        <div class="form-group">
          <label for="expCat" class="form-label">Motivo</label>
          <select id="expCat" class="form-control">
            ${AMSTERDAM_CONFIG.expenseCategories.map(c => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join('')}
          </select>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="expAmount" class="form-label">Monto ($)</label>
            <input type="number" id="expAmount" class="form-control mono" min="1" placeholder="8500" required />
          </div>
          <div class="form-group">
            <label for="expPay" class="form-label">Sale de</label>
            <select id="expPay" class="form-control">
              <option value="efectivo">Efectivo</option>
              <option value="transferencia">Transferencia</option>
              <option value="mercadopago">Mercado Pago</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label for="expNote" class="form-label">Nota (opcional)</label>
          <input type="text" id="expNote" class="form-control" placeholder="Detalle..." />
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
          <button type="submit" class="btn btn-danger">Guardar</button>
        </div>
      </form>
    `);

    document.getElementById('formEgreso').addEventListener('submit', async (e) => {
      e.preventDefault();
      const amount = Number(document.getElementById('expAmount').value) || 0;
      if (amount <= 0) {
        this.showToast('Monto inválido', 'error');
        return;
      }
      const cat = document.getElementById('expCat').value;
      const btn = e.target.querySelector('[type="submit"]');
      btn.disabled = true;

      try {
        await Store.addMovement({
          branchId: this.cajaBranch,
          type: 'egreso',
          productId: null,
          productName: cat,
          category: cat,
          quantity: 1,
          unitPrice: amount,
          discountType: 'percent',
          discountValue: 0,
          discountAmount: 0,
          discountPct: 0,
          amount,
          paymentMethod: document.getElementById('expPay').value,
          note: document.getElementById('expNote').value.trim()
        });

        this.closeModal();
        this.showToast(`Egreso: ${formatARS(amount)}`, 'success');
        this.renderCajaView();
      } catch (err) {
        btn.disabled = false;
        this.handleApiError(err);
      }
    });
  },

  openModalArqueo() {
    const branch = Store.getBranch(this.cajaBranch);
    const s = Store.getRegisterSummary(this.cajaBranch);
    const denoms = [20000, 10000, 2000, 1000, 500, 200, 100];

    this.showModal(`
      <div class="modal-header">
        <h3 class="modal-title">Arqueo · ${escapeHTML(branch.shortName)}</h3>
        <button type="button" class="icon-btn" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <form id="formArqueo">
        <div class="summary-box">
          <div class="summary-line">
            <span>Inicial</span>
            <span class="mono">${formatARS(s.openingCash)}</span>
          </div>
          <div class="summary-line">
            <span>Ventas efectivo</span>
            <span class="mono" style="color:var(--color-success);">+${formatARS(s.cashIn)}</span>
          </div>
          <div class="summary-line">
            <span>Egresos efectivo</span>
            <span class="mono" style="color:var(--color-danger);">-${formatARS(s.cashOut)}</span>
          </div>
          <div class="summary-line total">
            <span>Efectivo esperado</span>
            <span class="mono">${formatARS(s.expectedCash)}</span>
          </div>
        </div>

        <details style="margin-bottom:12px;">
          <summary style="cursor:pointer;font-size:0.84rem;font-weight:600;color:var(--color-primary);padding:4px 0;">
            Contar billetes
          </summary>
          <div class="bills-grid">
            ${denoms.map(d => `
              <div class="bill-row">
                <span class="bill-denom">$${d.toLocaleString('es-AR')}</span>
                <input type="number" class="bill-input" data-denom="${d}" min="0" value="0" aria-label="Billetes de ${d}" />
              </div>
            `).join('')}
          </div>
        </details>

        <div class="form-group">
          <label for="countedCashInput" class="form-label">Efectivo contado ($)</label>
          <input type="number" id="countedCashInput" class="form-control mono" min="0" value="${s.expectedCash}" required />
        </div>

        <div class="summary-box" style="margin-top:8px;">
          <div class="summary-line total" style="border-top:none;margin-top:0;padding-top:0;">
            <span>Diferencia</span>
            <span id="arqueoDiffVal" class="badge badge-success mono">$ 0 · Exacto</span>
          </div>
        </div>

        <div class="form-group">
          <label for="arqueoNotes" class="form-label">Nota (opcional)</label>
          <input type="text" id="arqueoNotes" class="form-control" placeholder="Observaciones..." />
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
          <button type="submit" class="btn btn-primary">Cerrar Caja</button>
        </div>
      </form>
    `);

    const countedInp = document.getElementById('countedCashInput');
    const diffEl = document.getElementById('arqueoDiffVal');

    const updateDiff = () => {
      const counted = Number(countedInp.value) || 0;
      const diff = counted - s.expectedCash;
      if (diff === 0) {
        diffEl.className = 'badge badge-success mono';
        diffEl.textContent = '$ 0 · Exacto';
      } else if (diff > 0) {
        diffEl.className = 'badge badge-warning mono';
        diffEl.textContent = `+${formatARS(diff)} · Sobrante`;
      } else {
        diffEl.className = 'badge badge-danger mono';
        diffEl.textContent = `${formatARS(diff)} · Faltante`;
      }
    };

    document.querySelectorAll('.bill-input').forEach(inp => {
      inp.addEventListener('input', () => {
        let total = 0;
        document.querySelectorAll('.bill-input').forEach(b => {
          total += (Number(b.getAttribute('data-denom')) || 0) * (Number(b.value) || 0);
        });
        countedInp.value = total;
        updateDiff();
      });
    });

    countedInp.addEventListener('input', updateDiff);
    updateDiff();

    document.getElementById('formArqueo').addEventListener('submit', async (e) => {
      e.preventDefault();
      const counted = Number(countedInp.value) || 0;
      const notes = document.getElementById('arqueoNotes').value.trim();
      const btn = e.target.querySelector('[type="submit"]');
      btn.disabled = true;

      try {
        const closure = await Store.closeRegister(this.cajaBranch, counted, notes);
        this.closeModal();
        this.showToast('Caja cerrada', 'success');
        this.openModalClosureDetail(closure);
        this.renderCajaView();
      } catch (err) {
        btn.disabled = false;
        this.handleApiError(err);
      }
    });
  },

  /* ========================================================================
     VISTA 2B: PLANILLA MENSUAL (RÉPLICA AUTOMÁTICA DE EXCEL)
     ======================================================================== */
  renderPlanillaView() {
    const todayStr = Store.getTodayStr();
    if (!this.planillaMonth) this.planillaMonth = todayStr.slice(0, 7);

    const [yearNum, monthNum] = this.planillaMonth.split('-').map(Number);
    const monthNames = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const monthLabel = `${monthNames[monthNum - 1]} ${yearNum}`;
    const daysInMonth = new Date(yearNum, monthNum, 0).getDate();

    const activeBranch = this.user.role === 'owner' ? this.planillaBranch : this.user.branchId;
    const branchMovs = Store.state.movements.filter(m =>
      m.type === 'ingreso' &&
      m.date && m.date.startsWith(this.planillaMonth) &&
      (activeBranch === 'all' || m.branchId === activeBranch)
    );

    const cols = [
      { key: 'credito', label: 'TARJ.CRED.', isShip: false },
      { key: 'debito', label: 'DEBITO', isShip: false },
      { key: 'gocuotas', label: 'GO CUOTAS', isShip: false },
      { key: 'envio_tran', label: 'ENVIO TRAN', isShip: true },
      { key: 'transferencia', label: 'TRANSFEREN', isShip: false },
      { key: 'efectivo', label: 'EFECTIVO', isShip: false },
      { key: 'modo', label: 'MODO', isShip: false },
      { key: 'pagina', label: 'PAGINA', isShip: false },
      { key: 'envio_pag', label: 'PAG ENVIOS', isShip: true },
      { key: 'mercadopago', label: 'M.PAGO', isShip: false },
      { key: 'envio_mp', label: 'MP ENVIOS', isShip: true }
    ];

    const byDate = {};
    branchMovs.forEach(m => {
      if (!byDate[m.date]) byDate[m.date] = [];
      byDate[m.date].push(m);
    });

    const totals = {};
    cols.forEach(c => { totals[c.key] = 0; });
    totals.rowTotal = 0;
    let totalSalesOnly = 0;
    let totalShipOnly = 0;
    let activeDaysCount = 0;

    const rows = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${yearNum}-${String(monthNum).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dObj = new Date(yearNum, monthNum - 1, day);
      const dow = dObj.getDay();
      const dayMovs = byDate[dateStr] || [];

      // Igual que en el Excel real: saltear domingos sin movimientos
      if (dow === 0 && dayMovs.length === 0) continue;
      if (!this.planillaShowEmpty && dayMovs.length === 0) continue;

      const vals = {};
      cols.forEach(c => { vals[c.key] = 0; });

      dayMovs.forEach(m => {
        const amt = Number(m.amount) || 0;
        const ship = Number(m.shippingAmount) || 0;
        const pm = m.paymentMethod;

        if (vals[pm] !== undefined) {
          vals[pm] += amt;
        }
        if (ship > 0) {
          if (pm === 'transferencia') vals.envio_tran += ship;
          else if (pm === 'pagina') vals.envio_pag += ship;
          else if (pm === 'mercadopago') vals.envio_mp += ship;
        }
      });

      const rowTotal = cols.reduce((acc, c) => acc + vals[c.key], 0);
      if (dayMovs.length > 0) activeDaysCount += 1;

      cols.forEach(c => {
        totals[c.key] += vals[c.key];
        if (c.isShip) totalShipOnly += vals[c.key];
        else totalSalesOnly += vals[c.key];
      });
      totals.rowTotal += rowTotal;

      rows.push({
        dateStr,
        dayName: dayNames[dow],
        dayNum: day,
        vals,
        rowTotal,
        movs: dayMovs,
        isToday: dateStr === todayStr
      });
    }

    const fmtCell = (n) => (n > 0 ? Math.round(n).toLocaleString('es-AR') : '—');
    const branchLabel = activeBranch === 'all' ? 'Todas las sedes' : Store.getBranch(activeBranch).shortName;

    const main = document.getElementById('mainContent');
    main.innerHTML = `
      <div class="page-container">
        <div class="page-header">
          <h1 class="page-title">Planilla · ${escapeHTML(branchLabel)}</h1>
          <div class="filter-bar">
            <div class="planilla-month-nav">
              <button type="button" id="btnPrevMonth" class="icon-btn" aria-label="Mes anterior">‹</button>
              <span class="planilla-month-label">${escapeHTML(monthLabel)}</span>
              <button type="button" id="btnNextMonth" class="icon-btn" aria-label="Mes siguiente">›</button>
            </div>

            <div class="segmented" role="group" aria-label="Días">
              <button type="button" class="${this.planillaShowEmpty ? 'active' : ''}" data-pshow="all">Mes</button>
              <button type="button" class="${!this.planillaShowEmpty ? 'active' : ''}" data-pshow="active">Con ventas</button>
            </div>

            <button type="button" id="btnExportPlanilla" class="btn btn-secondary btn-sm">
              ${ICONS.download} Excel
            </button>
          </div>
        </div>

        ${this.user.role === 'owner' ? `
          <div class="planilla-tabs" role="tablist" aria-label="Sucursales">
            ${AMSTERDAM_CONFIG.branches.map(b => `
              <button type="button" class="planilla-tab ${activeBranch === b.id ? 'active' : ''}" data-pbranch="${b.id}">
                ${escapeHTML(b.shortName)}
              </button>
            `).join('')}
            <button type="button" class="planilla-tab ${activeBranch === 'all' ? 'active' : ''}" data-pbranch="all">
              Todas
            </button>
          </div>
        ` : ''}

        <section class="kpi-grid">
          <div class="kpi-card highlight">
            <div class="kpi-label">Total del mes</div>
            <div class="kpi-value">${formatARS(totals.rowTotal)}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Ventas</div>
            <div class="kpi-value" style="color:var(--color-success);">${formatARS(totalSalesOnly)}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Envíos cobrados</div>
            <div class="kpi-value" style="color:var(--color-info);">${formatARS(totalShipOnly)}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Días con ventas</div>
            <div class="kpi-value">${activeDaysCount}</div>
          </div>
        </section>

        <section class="card" style="padding:0;overflow:hidden;">
          <div class="planilla-wrap">
            <table class="planilla-table">
              <thead>
                <tr>
                  <th class="col-day">DIA</th>
                  <th class="col-num">N°</th>
                  ${cols.map(c => `<th>${c.label}</th>`).join('')}
                  <th class="col-total">TOTAL</th>
                </tr>
              </thead>
              <tbody>
                ${rows.length === 0 ? `
                  <tr><td colspan="${cols.length + 3}" style="text-align:center;padding:28px;font-family:var(--font-sans);color:var(--color-text-muted);">Sin ventas registradas en ${escapeHTML(monthLabel)}.</td></tr>
                ` : rows.map(r => `
                  <tr class="${r.isToday ? 'is-today' : ''} ${r.movs.length > 0 ? 'has-sales' : ''}" ${r.movs.length > 0 ? `data-pday="${r.dateStr}" title="Ver ventas del ${r.dayName} ${r.dayNum}"` : ''}>
                    <td class="col-day">${r.dayName}</td>
                    <td class="col-num">${r.dayNum}</td>
                    ${cols.map(c => {
                      const v = r.vals[c.key];
                      const cls = [c.isShip ? 'col-ship' : '', v === 0 ? 'cell-empty' : ''].filter(Boolean).join(' ');
                      return `<td class="${cls}">${fmtCell(v)}</td>`;
                    }).join('')}
                    <td class="col-total ${r.rowTotal === 0 ? 'cell-empty' : ''}">${fmtCell(r.rowTotal)}</td>
                  </tr>
                `).join('')}
              </tbody>
              <tfoot>
                <tr>
                  <td class="col-day">TOTAL</td>
                  <td class="col-num">${activeDaysCount}d</td>
                  ${cols.map(c => `<td>${fmtCell(totals[c.key])}</td>`).join('')}
                  <td class="col-total">${formatARS(totals.rowTotal)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      </div>
    `;

    const shiftMonth = (delta) => {
      const d = new Date(yearNum, monthNum - 1 + delta, 1);
      this.planillaMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      this.renderPlanillaView();
    };

    document.getElementById('btnPrevMonth').addEventListener('click', () => shiftMonth(-1));
    document.getElementById('btnNextMonth').addEventListener('click', () => shiftMonth(1));

    document.querySelectorAll('[data-pshow]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.planillaShowEmpty = btn.getAttribute('data-pshow') === 'all';
        this.renderPlanillaView();
      });
    });

    document.querySelectorAll('[data-pbranch]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.planillaBranch = btn.getAttribute('data-pbranch');
        this.renderPlanillaView();
      });
    });

    document.querySelectorAll('[data-pday]').forEach(tr => {
      tr.addEventListener('click', () => {
        const dStr = tr.getAttribute('data-pday');
        const row = rows.find(x => x.dateStr === dStr);
        if (row) this.openModalPlanillaDay(row);
      });
    });

    document.getElementById('btnExportPlanilla').addEventListener('click', () => {
      this.exportPlanillaCSV(rows, cols, totals, monthLabel, branchLabel);
    });
  },

  openModalPlanillaDay(row) {
    this.showModal(`
      <div class="modal-header">
        <h3 class="modal-title">${escapeHTML(row.dayName)} ${row.dayNum} · ${formatARS(row.rowTotal)}</h3>
        <button type="button" class="icon-btn" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <div class="movement-list" style="max-height:55vh;overflow-y:auto;">
        ${row.movs.map(m => {
          const pay = Store.getPayment(m.paymentMethod);
          return `
            <div class="movement-item" style="padding:9px 11px;">
              <div class="movement-info">
                <div class="movement-title">
                  ${m.quantity > 1 ? `${m.quantity}× ` : ''}${escapeHTML(m.productName)}
                </div>
                <div class="movement-meta">
                  <span>${escapeHTML(m.time)}</span>
                  <span class="badge badge-neutral" style="padding:1px 7px;font-size:0.7rem;">${escapeHTML(pay.label)}</span>
                  ${m.shippingAmount > 0 ? `<span class="badge badge-primary" style="padding:1px 7px;font-size:0.7rem;">Envío ${formatARS(m.shippingAmount)}</span>` : ''}
                  <span>${escapeHTML(m.user)}</span>
                </div>
              </div>
              <div class="movement-amount ingreso">
                ${formatARS((Number(m.amount) || 0) + (Number(m.shippingAmount) || 0))}
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-primary" data-close-modal>Cerrar</button>
      </div>
    `);
  },

  exportPlanillaCSV(rows, cols, totals, monthLabel, branchLabel) {
    const sep = ';';
    const header = ['DIA', 'N°', ...cols.map(c => c.label), 'TOTAL'];
    const lines = [
      [`PLANILLA ${monthLabel.toUpperCase()} - ${branchLabel.toUpperCase()}`].join(sep),
      header.join(sep),
      ...rows.map(r => [
        r.dayName,
        r.dayNum,
        ...cols.map(c => r.vals[c.key] || ''),
        r.rowTotal || ''
      ].join(sep)),
      ['TOTAL MES', '', ...cols.map(c => totals[c.key] || 0), totals.rowTotal || 0].join(sep)
    ];

    const csv = '\uFEFF' + lines.join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `planilla_${this.planillaMonth}_${branchLabel.toLowerCase().replace(/\s+/g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.showToast('Planilla Excel descargada', 'success');
  },

  /* ========================================================================
     VISTA 3: ARQUEOS
     ======================================================================== */
  renderArqueosView() {
    const closures = Store.state.closures.filter(c => {
      if (this.user.role === 'cashier') return c.branchId === this.user.branchId;
      if (this.arqueosBranch !== 'all') return c.branchId === this.arqueosBranch;
      return true;
    });

    const main = document.getElementById('mainContent');
    main.innerHTML = `
      <div class="page-container">
        <div class="page-header">
          <h1 class="page-title">Arqueos</h1>
          ${this.user.role === 'owner' ? `
            <div class="filter-bar">
              <select id="arqueosBranchSelect" class="filter-select" aria-label="Sucursal">
                <option value="all" ${this.arqueosBranch === 'all' ? 'selected' : ''}>Todas</option>
                ${AMSTERDAM_CONFIG.branches.map(b => `
                  <option value="${b.id}" ${this.arqueosBranch === b.id ? 'selected' : ''}>${escapeHTML(b.shortName)}</option>
                `).join('')}
              </select>
            </div>
          ` : ''}
        </div>

        <section class="card" style="padding:8px 0;">
          ${closures.length === 0 ? `
            <div class="empty-state">Sin arqueos cerrados.</div>
          ` : `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Sucursal</th>
                    <th>Cajero</th>
                    <th>Ventas</th>
                    <th>Contado</th>
                    <th>Diferencia</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${closures.map(c => {
                    const br = Store.getBranch(c.branchId);
                    const diffBadge = c.difference === 0
                      ? `<span class="badge badge-success mono">$ 0</span>`
                      : (c.difference > 0
                        ? `<span class="badge badge-warning mono">+${formatARS(c.difference)}</span>`
                        : `<span class="badge badge-danger mono">${formatARS(c.difference)}</span>`);
                    return `
                      <tr>
                        <td class="mono" style="white-space:nowrap;">${formatDateShort(c.date)} <span style="color:var(--color-text-muted);font-size:0.75rem;">${escapeHTML(c.closedAt)}</span></td>
                        <td><strong>${escapeHTML(br ? br.shortName : c.branchId)}</strong></td>
                        <td>${escapeHTML(c.user)}</td>
                        <td class="mono" style="font-weight:600;">${formatARS(c.totalSales)}</td>
                        <td class="mono">${formatARS(c.countedCash)}</td>
                        <td>${diffBadge}</td>
                        <td>
                          <button type="button" class="btn btn-ghost btn-sm" data-view-closure="${c.id}">Ver</button>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `}
        </section>
      </div>
    `;

    const sel = document.getElementById('arqueosBranchSelect');
    if (sel) {
      sel.addEventListener('change', (e) => {
        this.arqueosBranch = e.target.value;
        this.renderArqueosView();
      });
    }

    document.querySelectorAll('[data-view-closure]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cl = Store.state.closures.find(x => String(x.id) === btn.getAttribute('data-view-closure'));
        if (cl) this.openModalClosureDetail(cl);
      });
    });
  },

  openModalClosureDetail(c) {
    const br = Store.getBranch(c.branchId);
    const diffText = c.difference === 0 ? '$ 0' : `${c.difference > 0 ? '+' : ''}${formatARS(c.difference)}`;

    this.showModal(`
      <div class="modal-header">
        <h3 class="modal-title">${escapeHTML(br ? br.shortName : c.branchId)} · ${formatDateShort(c.date)}</h3>
        <button type="button" class="icon-btn" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <div style="font-size:0.84rem;color:var(--color-text-muted);margin-bottom:10px;">
        ${escapeHTML(c.closedAt)} · ${escapeHTML(c.user)}
      </div>

      <div class="summary-box">
        <div class="summary-line"><span>Inicial</span><span class="mono">${formatARS(c.openingCash)}</span></div>
        <div class="summary-line"><span>Ventas efectivo</span><span class="mono">${formatARS(c.cashIn)}</span></div>
        <div class="summary-line"><span>Egresos efectivo</span><span class="mono">${formatARS(c.cashOut)}</span></div>
        <div class="summary-line total"><span>Esperado</span><span class="mono">${formatARS(c.expectedCash)}</span></div>
        <div class="summary-line"><span>Contado</span><span class="mono" style="font-weight:700;">${formatARS(c.countedCash)}</span></div>
        <div class="summary-line"><span>Diferencia</span><span class="mono" style="font-weight:700;">${diffText}</span></div>
      </div>

      <div class="summary-box">
        <div class="summary-line"><span>Ventas totales</span><span class="mono" style="font-weight:700;color:var(--color-success);">${formatARS(c.totalSales)}</span></div>
        <div class="summary-line"><span>Egresos totales</span><span class="mono" style="color:var(--color-danger);">${formatARS(c.totalExpenses)}</span></div>
        <div class="summary-line total"><span>Neto</span><span class="mono">${formatARS(c.netResult)}</span></div>
      </div>

      ${c.notes ? `<p style="font-size:0.84rem;color:var(--color-text-secondary);margin:8px 0 0;">${escapeHTML(c.notes)}</p>` : ''}

      <div class="modal-footer">
        <button type="button" id="btnCopyWhatsApp" class="btn btn-secondary">
          ${ICONS.copy} WhatsApp
        </button>
        <button type="button" class="btn btn-primary" data-close-modal>Cerrar</button>
      </div>
    `);

    document.getElementById('btnCopyWhatsApp').addEventListener('click', () => {
      const msg = [
        `*AMSTERDAM · CIERRE DE CAJA*`,
        `${br ? br.name : c.branchId} · ${formatDateFull(c.date)} (${c.closedAt})`,
        `Responsable: ${c.user}`,
        `Ventas: ${formatARS(c.totalSales)} | Egresos: ${formatARS(c.totalExpenses)}`,
        `Efectivo esperado: ${formatARS(c.expectedCash)}`,
        `Efectivo contado: ${formatARS(c.countedCash)}`,
        `Diferencia: ${diffText}`,
        c.notes ? `Nota: ${c.notes}` : ''
      ].filter(Boolean).join('\n');

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).then(() => {
          this.showToast('Copiado para WhatsApp', 'success');
        });
      }
    });
  },

  /* ========================================================================
     VISTA 4: CATÁLOGO
     ======================================================================== */
  renderCatalogoView() {
    const soldMap = {};
    Store.state.movements.filter(m => m.type === 'ingreso').forEach(m => {
      if (!m.productId) return;
      if (!soldMap[m.productId]) soldMap[m.productId] = { qty: 0, total: 0 };
      soldMap[m.productId].qty += (Number(m.quantity) || 1);
      soldMap[m.productId].total += m.amount;
    });

    const filtered = Store.state.products.filter(p => {
      if (this.catalogCategory !== 'all' && p.category !== this.catalogCategory) return false;
      if (this.catalogSearch.trim() && !p.name.toLowerCase().includes(this.catalogSearch.trim().toLowerCase())) return false;
      return true;
    });

    const main = document.getElementById('mainContent');
    main.innerHTML = `
      <div class="page-container">
        <div class="page-header">
          <h1 class="page-title">Catálogo</h1>
          <div class="filter-bar">
            <select id="catFilterSelect" class="filter-select" aria-label="Categoría">
              <option value="all" ${this.catalogCategory === 'all' ? 'selected' : ''}>Todas</option>
              ${AMSTERDAM_CONFIG.productCategories.map(cat => `
                <option value="${escapeHTML(cat)}" ${this.catalogCategory === cat ? 'selected' : ''}>${escapeHTML(cat)}</option>
              `).join('')}
            </select>
            <input type="search" id="catSearchInput" class="filter-select" placeholder="Buscar..." value="${escapeHTML(this.catalogSearch)}" style="width:155px;" />
            <button type="button" id="btnAddProduct" class="btn btn-primary btn-sm">${ICONS.plus} Nuevo</button>
          </div>
        </div>

        <section class="card" style="padding:8px 0;">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Unid.</th>
                  <th>Total</th>
                  ${this.user.role === 'owner' ? '<th></th>' : ''}
                </tr>
              </thead>
              <tbody>
                ${filtered.map(p => {
                  const st = soldMap[p.id] || { qty: 0, total: 0 };
                  return `
                    <tr>
                      <td><strong>${escapeHTML(p.name)}</strong></td>
                      <td><span class="badge badge-neutral">${escapeHTML(p.category)}</span></td>
                      <td class="mono" style="font-weight:700;">${formatARS(p.price)}</td>
                      <td class="mono">${st.qty}</td>
                      <td class="mono">${formatARS(st.total)}</td>
                      ${this.user.role === 'owner' ? `
                        <td><button type="button" class="btn btn-ghost btn-sm" data-edit-price="${p.id}">Editar</button></td>
                      ` : ''}
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;

    document.getElementById('catFilterSelect').addEventListener('change', (e) => {
      this.catalogCategory = e.target.value;
      this.renderCatalogoView();
    });

    document.getElementById('catSearchInput').addEventListener('input', (e) => {
      this.catalogSearch = e.target.value;
      this.renderCatalogoView();
      const inp = document.getElementById('catSearchInput');
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });

    document.getElementById('btnAddProduct').addEventListener('click', () => this.openModalAddProduct());

    document.querySelectorAll('[data-edit-price]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pid = btn.getAttribute('data-edit-price');
        const prod = Store.state.products.find(x => String(x.id) === pid);
        if (!prod) return;
        const val = prompt(`Nuevo precio para "${prod.name}":`, prod.price);
        if (val !== null && Number(val) > 0) {
          try {
            await Store.updateProductPrice(prod.id, Number(val));
            this.showToast('Precio actualizado', 'success');
            this.renderCatalogoView();
          } catch (err) {
            this.handleApiError(err);
          }
        }
      });
    });
  },

  openModalAddProduct() {
    this.showModal(`
      <div class="modal-header">
        <h3 class="modal-title">Nuevo Producto</h3>
        <button type="button" class="icon-btn" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <form id="formNewProduct">
        <div class="form-group">
          <label for="newProdName" class="form-label">Nombre</label>
          <input type="text" id="newProdName" class="form-control" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="newProdCat" class="form-label">Categoría</label>
            <select id="newProdCat" class="form-control">
              ${AMSTERDAM_CONFIG.productCategories.map(c => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label for="newProdPrice" class="form-label">Precio ($)</label>
            <input type="number" id="newProdPrice" class="form-control mono" min="1" required />
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar</button>
        </div>
      </form>
    `);

    document.getElementById('newProdName').focus();

    document.getElementById('formNewProduct').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('newProdName').value.trim();
      const category = document.getElementById('newProdCat').value;
      const price = Number(document.getElementById('newProdPrice').value) || 0;
      if (!name || price <= 0) return;

      const btn = e.target.querySelector('[type="submit"]');
      btn.disabled = true;
      try {
        await Store.addProduct({ name, category, price });
        this.closeModal();
        this.showToast('Producto agregado', 'success');
        this.renderCatalogoView();
      } catch (err) {
        btn.disabled = false;
        this.handleApiError(err);
      }
    });
  },

  /* ========================================================================
     VISTA 5: USUARIOS (SOLO DUEÑO)
     ======================================================================== */
  renderUsuariosView() {
    const users = Store.state.users || [];
    const main = document.getElementById('mainContent');
    main.innerHTML = `
      <div class="page-container">
        <div class="page-header">
          <h1 class="page-title">Usuarios</h1>
          <div class="filter-bar">
            <button type="button" id="btnNewUser" class="btn btn-primary btn-sm">${ICONS.plus} Nuevo</button>
          </div>
        </div>

        <section class="card" style="padding:8px 0;">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Usuario</th>
                  <th>Rol / Sucursal</th>
                  <th>Estado</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${users.map(u => {
                  const brLabel = u.role === 'owner' ? 'Dueño (Todas)' : Store.getBranch(u.branchId).shortName;
                  return `
                    <tr>
                      <td><strong>${escapeHTML(u.name)}</strong></td>
                      <td class="mono">${escapeHTML(u.username)}</td>
                      <td><span class="badge ${u.role === 'owner' ? 'badge-primary' : 'badge-neutral'}">${escapeHTML(brLabel)}</span></td>
                      <td>
                        <span class="badge ${u.active ? 'badge-success' : 'badge-danger'}">
                          ${u.active ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td>
                        <button type="button" class="btn btn-ghost btn-sm" data-edit-user="${u.id}">Editar</button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;

    document.getElementById('btnNewUser').addEventListener('click', () => this.openModalUser(null));
    document.querySelectorAll('[data-edit-user]').forEach(btn => {
      btn.addEventListener('click', () => {
        const u = users.find(x => String(x.id) === btn.getAttribute('data-edit-user'));
        if (u) this.openModalUser(u);
      });
    });
  },

  openModalUser(editUser) {
    const isEdit = !!editUser;
    const roleVal = editUser ? editUser.role : 'cashier';
    const branchVal = editUser?.branchId || AMSTERDAM_CONFIG.branches[0]?.id || 'tucuman';

    this.showModal(`
      <div class="modal-header">
        <h3 class="modal-title">${isEdit ? 'Editar Usuario' : 'Nuevo Usuario'}</h3>
        <button type="button" class="icon-btn" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <form id="formUser" autocomplete="off">
        <div class="form-row">
          <div class="form-group">
            <label for="uName" class="form-label">Nombre</label>
            <input type="text" id="uName" class="form-control" value="${escapeHTML(editUser?.name || '')}" required />
          </div>
          <div class="form-group">
            <label for="uUsername" class="form-label">Usuario</label>
            <input type="text" id="uUsername" class="form-control mono" value="${escapeHTML(editUser?.username || '')}" ${isEdit ? 'disabled' : 'required'} placeholder="ej: maria_tuc" />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="uRole" class="form-label">Rol</label>
            <select id="uRole" class="form-control">
              <option value="cashier" ${roleVal === 'cashier' ? 'selected' : ''}>Cajero / Recepcionista</option>
              <option value="owner" ${roleVal === 'owner' ? 'selected' : ''}>Dueño</option>
            </select>
          </div>
          <div class="form-group" id="uBranchWrap" ${roleVal === 'owner' ? 'style="display:none;"' : ''}>
            <label for="uBranch" class="form-label">Sucursal</label>
            <select id="uBranch" class="form-control">
              ${AMSTERDAM_CONFIG.branches.map(b => `
                <option value="${b.id}" ${branchVal === b.id ? 'selected' : ''}>${escapeHTML(b.shortName)}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="uPassword" class="form-label">${isEdit ? 'Nueva contraseña (opcional)' : 'Contraseña'}</label>
            <input type="password" id="uPassword" class="form-control" ${isEdit ? '' : 'required'} minlength="4" placeholder="${isEdit ? 'Dejar vacío para no cambiar' : 'Mín. 4 caracteres'}" />
          </div>
          ${isEdit ? `
            <div class="form-group">
              <label for="uActive" class="form-label">Estado</label>
              <select id="uActive" class="form-control">
                <option value="1" ${editUser.active ? 'selected' : ''}>Activo</option>
                <option value="0" ${!editUser.active ? 'selected' : ''}>Inactivo</option>
              </select>
            </div>
          ` : ''}
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-close-modal>Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar</button>
        </div>
      </form>
    `);

    const selRole = document.getElementById('uRole');
    const brWrap = document.getElementById('uBranchWrap');
    selRole.addEventListener('change', () => {
      brWrap.style.display = selRole.value === 'owner' ? 'none' : '';
    });

    document.getElementById('formUser').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = e.target.querySelector('[type="submit"]');
      btn.disabled = true;

      const payload = {
        name: document.getElementById('uName').value.trim(),
        role: selRole.value,
        branchId: selRole.value === 'owner' ? null : document.getElementById('uBranch').value,
        password: document.getElementById('uPassword').value
      };

      try {
        if (isEdit) {
          payload.id = editUser.id;
          payload.active = document.getElementById('uActive').value === '1';
          await Store.updateUser(payload);
          this.showToast('Usuario actualizado', 'success');
        } else {
          payload.username = document.getElementById('uUsername').value.trim().toLowerCase();
          await Store.createUser(payload);
          this.showToast('Usuario creado', 'success');
        }
        this.closeModal();
        this.renderUsuariosView();
      } catch (err) {
        btn.disabled = false;
        this.handleApiError(err);
      }
    });
  },

  /* ========================================================================
     CSV & TOASTS
     ======================================================================== */
  exportMovementsCSV(movs) {
    const header = ['Fecha', 'Hora', 'Sucursal', 'Tipo', 'Concepto', 'Categoria', 'Cantidad', 'Medio', 'Monto', 'Usuario', 'Nota'];
    const rows = movs.map(m => {
      const br = Store.getBranch(m.branchId);
      const pay = Store.getPayment(m.paymentMethod);
      return [
        m.date,
        m.time,
        br ? br.name : m.branchId,
        m.type,
        `"${(m.productName || '').replace(/"/g, '""')}"`,
        `"${(m.category || '').replace(/"/g, '""')}"`,
        m.quantity || 1,
        pay.label,
        m.type === 'egreso' ? -m.amount : m.amount,
        m.user,
        `"${(m.note || '').replace(/"/g, '""')}"`
      ].join(',');
    });

    const csv = '\uFEFF' + [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `amsterdam_caja_${Store.getTodayStr()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.showToast('CSV descargado', 'success');
  },

  showToast(message, type = 'default') {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 200ms ease';
      setTimeout(() => el.remove(), 220);
    }, 2500);
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
