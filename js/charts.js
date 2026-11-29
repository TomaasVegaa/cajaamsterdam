/* ==========================================================================
   Amsterdam Love Store — Gráficos Interactivos (Chart.js)
   ========================================================================== */

const DashboardCharts = {
  instances: {},

  destroyAll() {
    Object.values(this.instances).forEach(ch => {
      if (ch && typeof ch.destroy === 'function') ch.destroy();
    });
    this.instances = {};
  },

  renderAll({ movements, selectedBranch }) {
    if (typeof Chart === 'undefined') return;
    this.destroyAll();

    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#475569';

    this.renderDailyTrend(movements);
    this.renderPaymentMix(movements);
    this.renderBranchComparison(movements, selectedBranch);
    this.renderCategoryMix(movements);
  },

  renderDailyTrend(movements) {
    const canvas = document.getElementById('chartDailyTrend');
    if (!canvas) return;

    // Last 7 days labels
    const days = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      days.push(iso);
    }

    const ingresos = days.map(day =>
      movements
        .filter(m => m.date === day && m.type === 'ingreso')
        .reduce((acc, m) => acc + m.amount, 0)
    );

    const egresos = days.map(day =>
      movements
        .filter(m => m.date === day && m.type === 'egreso')
        .reduce((acc, m) => acc + m.amount, 0)
    );

    this.instances.daily = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: days.map(formatDateShort),
        datasets: [
          {
            label: 'Ingresos',
            data: ingresos,
            backgroundColor: 'rgba(159, 18, 57, 0.86)',
            borderRadius: 6,
            maxBarThickness: 28
          },
          {
            label: 'Egresos',
            data: egresos,
            backgroundColor: 'rgba(217, 119, 6, 0.78)',
            borderRadius: 6,
            maxBarThickness: 28
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', align: 'end', labels: { boxWidth: 12, usePointStyle: true } },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${formatARS(ctx.raw)}`
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            grid: { color: '#F1F5F9' },
            ticks: {
              callback: (v) => v >= 1000 ? `$${Math.round(v / 1000)}k` : `$${v}`
            }
          }
        }
      }
    });
  },

  renderPaymentMix(movements) {
    const canvas = document.getElementById('chartPaymentMix');
    if (!canvas) return;

    const sales = movements.filter(m => m.type === 'ingreso');
    const totals = AMSTERDAM_CONFIG.paymentMethods.map(pm =>
      sales.filter(m => m.paymentMethod === pm.id).reduce((acc, m) => acc + m.amount, 0)
    );

    this.instances.payment = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: AMSTERDAM_CONFIG.paymentMethods.map(pm => pm.label),
        datasets: [{
          data: totals,
          backgroundColor: AMSTERDAM_CONFIG.paymentMethods.map(pm => pm.color),
          borderWidth: 2,
          borderColor: '#FFFFFF',
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '64%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 11, padding: 12, usePointStyle: true, font: { size: 11 } }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const sum = ctx.dataset.data.reduce((a, b) => a + b, 0) || 1;
                const pct = Math.round((ctx.raw / sum) * 100);
                return `${ctx.label}: ${formatARS(ctx.raw)} (${pct}%)`;
              }
            }
          }
        }
      }
    });
  },

  renderBranchComparison(movements) {
    const canvas = document.getElementById('chartBranches');
    if (!canvas) return;

    const sales = movements.filter(m => m.type === 'ingreso');
    const labels = AMSTERDAM_CONFIG.branches.map(b => b.shortName);
    const data = AMSTERDAM_CONFIG.branches.map(b =>
      sales.filter(m => m.branchId === b.id).reduce((acc, m) => acc + m.amount, 0)
    );

    this.instances.branches = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Ventas',
          data,
          backgroundColor: AMSTERDAM_CONFIG.branches.map(b => b.color),
          borderRadius: 6,
          maxBarThickness: 26
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => `Ventas: ${formatARS(ctx.raw)}`
            }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            grid: { color: '#F1F5F9' },
            ticks: {
              callback: (v) => v >= 1000 ? `$${Math.round(v / 1000)}k` : `$${v}`
            }
          },
          y: { grid: { display: false } }
        }
      }
    });
  },

  renderCategoryMix(movements) {
    const canvas = document.getElementById('chartCategories');
    if (!canvas) return;

    const sales = movements.filter(m => m.type === 'ingreso');
    const catMap = {};
    AMSTERDAM_CONFIG.productCategories.forEach(c => { catMap[c] = 0; });
    sales.forEach(m => {
      const cat = m.category || 'Otros';
      catMap[cat] = (catMap[cat] || 0) + m.amount;
    });

    const entries = Object.entries(catMap).sort((a, b) => b[1] - a[1]);

    this.instances.categories = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: entries.map(e => e[0]),
        datasets: [{
          label: 'Recaudación',
          data: entries.map(e => e[1]),
          backgroundColor: ['#9F1239', '#BE123C', '#E11D48', '#D97706', '#1D4ED8', '#047857'],
          borderRadius: 6,
          maxBarThickness: 28
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => `Ventas: ${formatARS(ctx.raw)}`
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 11 } } },
          y: {
            beginAtZero: true,
            grid: { color: '#F1F5F9' },
            ticks: {
              callback: (v) => v >= 1000 ? `$${Math.round(v / 1000)}k` : `$${v}`
            }
          }
        }
      }
    });
  }
};
