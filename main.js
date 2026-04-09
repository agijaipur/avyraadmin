import './style.css';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

// ===== DATA STORE =====
const store = {
  products: [
    { id: 1, name: 'Avyra Noir Eau de Parfum', sku: 'AVY-NR-001', category: 'Fragrance', price: 285, stock: 142, status: 'Active', emoji: '🖤' },
    { id: 2, name: 'Lumière Gold Bracelet', sku: 'AVY-LG-002', category: 'Jewelry', price: 1250, stock: 38, status: 'Active', emoji: '✨' },
    { id: 3, name: 'Velvet Rose Clutch', sku: 'AVY-VR-003', category: 'Bags', price: 890, stock: 67, status: 'Active', emoji: '👛' },
    { id: 4, name: 'Silk Noir Scarf', sku: 'AVY-SN-004', category: 'Accessories', price: 320, stock: 15, status: 'Low Stock', emoji: '🧣' },
    { id: 5, name: 'Crystal Elegance Watch', sku: 'AVY-CE-005', category: 'Watches', price: 2450, stock: 22, status: 'Active', emoji: '⌚' },
    { id: 6, name: 'Opulence Leather Belt', sku: 'AVY-OL-006', category: 'Accessories', price: 175, stock: 89, status: 'Active', emoji: '🪶' },
    { id: 7, name: 'Midnight Sapphire Ring', sku: 'AVY-MS-007', category: 'Jewelry', price: 3200, stock: 8, status: 'Low Stock', emoji: '💎' },
    { id: 8, name: 'Avyra Heritage Sunglasses', sku: 'AVY-HS-008', category: 'Eyewear', price: 420, stock: 0, status: 'Out of Stock', emoji: '🕶️' },
    { id: 9, name: 'Cashmere Ivory Throw', sku: 'AVY-CI-009', category: 'Home', price: 650, stock: 44, status: 'Active', emoji: '🛋️' },
    { id: 10, name: 'Gold Leaf Candle Set', sku: 'AVY-GL-010', category: 'Home', price: 195, stock: 120, status: 'Active', emoji: '🕯️' },
  ],

  orders: [
    { id: 'ORD-2401', customer: 'Sophia Laurent', email: 'sophia@email.com', items: [{ name: 'Lumière Gold Bracelet', qty: 1, price: 1250, emoji: '✨' }, { name: 'Velvet Rose Clutch', qty: 1, price: 890, emoji: '👛' }], total: 2140, status: 'Delivered', date: '2026-04-08', payment: 'Paid', address: '12 Avenue Montaigne, Paris' },
    { id: 'ORD-2402', customer: 'James Chen', email: 'james.c@email.com', items: [{ name: 'Crystal Elegance Watch', qty: 1, price: 2450, emoji: '⌚' }], total: 2450, status: 'Shipped', date: '2026-04-08', payment: 'Paid', address: '88 Nathan Road, Hong Kong' },
    { id: 'ORD-2403', customer: 'Aria Montgomery', email: 'aria@email.com', items: [{ name: 'Avyra Noir Eau de Parfum', qty: 2, price: 570, emoji: '🖤' }, { name: 'Silk Noir Scarf', qty: 1, price: 320, emoji: '🧣' }], total: 890, status: 'Processing', date: '2026-04-07', payment: 'Paid', address: '5th Avenue, New York' },
    { id: 'ORD-2404', customer: 'Viktor Petrov', email: 'viktor@email.com', items: [{ name: 'Midnight Sapphire Ring', qty: 1, price: 3200, emoji: '💎' }], total: 3200, status: 'Pending', date: '2026-04-07', payment: 'Pending', address: 'Tverskaya St, Moscow' },
    { id: 'ORD-2405', customer: 'Elena Rossi', email: 'elena@email.com', items: [{ name: 'Gold Leaf Candle Set', qty: 3, price: 585, emoji: '🕯️' }, { name: 'Cashmere Ivory Throw', qty: 1, price: 650, emoji: '🛋️' }], total: 1235, status: 'Delivered', date: '2026-04-06', payment: 'Paid', address: 'Via Montenapoleone, Milan' },
    { id: 'ORD-2406', customer: 'Mia Park', email: 'mia.p@email.com', items: [{ name: 'Opulence Leather Belt', qty: 1, price: 175, emoji: '🪶' }], total: 175, status: 'Cancelled', date: '2026-04-06', payment: 'Refunded', address: 'Gangnam-gu, Seoul' },
    { id: 'ORD-2407', customer: 'Lucas Dubois', email: 'lucas@email.com', items: [{ name: 'Avyra Heritage Sunglasses', qty: 1, price: 420, emoji: '🕶️' }, { name: 'Avyra Noir Eau de Parfum', qty: 1, price: 285, emoji: '🖤' }], total: 705, status: 'Processing', date: '2026-04-05', payment: 'Paid', address: 'Regent Street, London' },
    { id: 'ORD-2408', customer: 'Aisha Al-Rashid', email: 'aisha@email.com', items: [{ name: 'Lumière Gold Bracelet', qty: 2, price: 2500, emoji: '✨' }], total: 2500, status: 'Shipped', date: '2026-04-05', payment: 'Paid', address: 'Downtown Dubai, UAE' },
  ],

  staff: [
    { id: 1, name: 'Arjun Khanna', initials: 'AK', role: 'Super Admin', email: 'arjun@avyra.com', status: 'Active', lastActive: '2 min ago', permissions: ['All'] },
    { id: 2, name: 'Sophia Laurent', initials: 'SL', role: 'Sales Manager', email: 'sophia@avyra.com', status: 'Active', lastActive: '15 min ago', permissions: ['Orders', 'Products', 'Reports'] },
    { id: 3, name: 'Marco Vitale', initials: 'MV', role: 'Inventory Manager', email: 'marco@avyra.com', status: 'Active', lastActive: '1 hour ago', permissions: ['Products', 'Reports'] },
    { id: 4, name: 'Yuki Tanaka', initials: 'YT', role: 'Customer Support', email: 'yuki@avyra.com', status: 'Active', lastActive: '30 min ago', permissions: ['Orders'] },
    { id: 5, name: 'Priya Sharma', initials: 'PS', role: 'Marketing Lead', email: 'priya@avyra.com', status: 'Away', lastActive: '3 hours ago', permissions: ['Reports', 'Products'] },
    { id: 6, name: 'Oliver Brooks', initials: 'OB', role: 'Data Analyst', email: 'oliver@avyra.com', status: 'Inactive', lastActive: '2 days ago', permissions: ['Reports'] },
  ],

  notifications: [
    { id: 1, type: 'warning', icon: '⚠️', title: 'Low Stock Alert', desc: 'Silk Noir Scarf has only 15 units left', time: '5 min ago' },
    { id: 2, type: 'success', icon: '✅', title: 'Order Delivered', desc: 'ORD-2401 was delivered to Sophia Laurent', time: '12 min ago' },
    { id: 3, type: 'info', icon: '📊', title: 'Weekly Report Ready', desc: 'Your weekly sales report is ready to download', time: '1 hour ago' },
    { id: 4, type: 'alert', icon: '🔥', title: 'Sales Spike Detected', desc: 'Lumière Gold Bracelet sales up 340% today', time: '2 hours ago' },
    { id: 5, type: 'success', icon: '💳', title: 'Payment Received', desc: '$2,450 from James Chen for ORD-2402', time: '3 hours ago' },
    { id: 6, type: 'warning', icon: '📦', title: 'Out of Stock', desc: 'Avyra Heritage Sunglasses is out of stock', time: '5 hours ago' },
  ],

  activityLogs: [
    { user: 'Sophia Laurent', initials: 'SL', action: 'updated order status', target: 'ORD-2402 → Shipped', time: '15 min ago' },
    { user: 'Marco Vitale', initials: 'MV', action: 'added new product', target: 'Avyra Noir Limited Edition', time: '1 hour ago' },
    { user: 'Arjun Khanna', initials: 'AK', action: 'generated report', target: 'Q1 2026 Sales Summary', time: '2 hours ago' },
    { user: 'Yuki Tanaka', initials: 'YT', action: 'resolved customer inquiry', target: 'Ticket #4892', time: '3 hours ago' },
    { user: 'Priya Sharma', initials: 'PS', action: 'launched campaign', target: 'Spring Collection 2026', time: '5 hours ago' },
  ]
};

// ===== CHART INSTANCES =====
let revenueChart = null;
let salesChart = null;
let reportRevenueChart = null;
let reportCategoryChart = null;

// ===== CURRENT PAGE =====
let currentPage = 'dashboard';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initAuth();
});

// ===== AUTH =====
const CORRECT_PASSWORD = 'Admin123';

function initAuth() {
  const authScreen = document.getElementById('auth-screen');
  const authForm = document.getElementById('auth-form');
  const authInput = document.getElementById('auth-password');
  const authError = document.getElementById('auth-error');
  const authSubmit = document.getElementById('auth-submit');
  const toggleBtn = document.getElementById('auth-toggle-vis');
  const eyeOpen = document.getElementById('eye-open');
  const eyeClosed = document.getElementById('eye-closed');

  // Focus password input on load (with delay for animation)
  setTimeout(() => authInput?.focus(), 900);

  // Toggle password visibility
  toggleBtn?.addEventListener('click', () => {
    const isPassword = authInput.type === 'password';
    authInput.type = isPassword ? 'text' : 'password';
    eyeOpen.style.display = isPassword ? 'block' : 'none';
    eyeClosed.style.display = isPassword ? 'none' : 'block';
  });

  // Form submit
  authForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const password = authInput.value;

    if (!password) {
      authError.textContent = 'Please enter the passcode';
      authInput.classList.add('error');
      setTimeout(() => authInput.classList.remove('error'), 600);
      return;
    }

    // Show loading
    authSubmit.classList.add('loading');
    authError.textContent = '';

    setTimeout(() => {
      if (password === CORRECT_PASSWORD) {
        // Success — transition to dashboard
        authScreen.classList.add('leaving');
        setTimeout(() => {
          authScreen.style.display = 'none';
          document.getElementById('app').style.display = 'flex';
          initDashboard();
        }, 600);
      } else {
        // Wrong password
        authSubmit.classList.remove('loading');
        authError.textContent = 'Incorrect passcode. Please try again.';
        authInput.classList.add('error');
        authInput.value = '';
        authInput.focus();
        setTimeout(() => authInput.classList.remove('error'), 600);
      }
    }, 800);
  });

  // Clear error styling on input
  authInput?.addEventListener('input', () => {
    authError.textContent = '';
    authInput.classList.remove('error');
  });

  // Enter key handling
  authInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      authForm.dispatchEvent(new Event('submit'));
    }
  });
}

function initDashboard() {
  initNavigation();
  initNotifications();
  initModals();
  initSearch();
  renderPage('dashboard');
}

// ===== NAVIGATION =====
function initNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const page = item.dataset.page;
      if (page && page !== currentPage) {
        navigateTo(page);
      }
    });
  });

  // Sidebar toggle for mobile
  const toggle = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  if (toggle) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }
}

function navigateTo(page) {
  // Update active nav
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navItem = document.querySelector(`[data-page="${page}"]`);
  if (navItem) navItem.classList.add('active');

  currentPage = page;
  renderPage(page);
}

// ===== RENDER PAGES =====
function renderPage(page) {
  const content = document.getElementById('page-content');
  
  // Destroy existing charts
  destroyCharts();
  
  // Show skeleton loading
  content.innerHTML = renderSkeleton();
  content.className = 'page-content';
  
  // Simulate data loading
  setTimeout(() => {
    switch (page) {
      case 'dashboard': content.innerHTML = renderDashboard(); break;
      case 'products': content.innerHTML = renderProducts(); break;
      case 'orders': content.innerHTML = renderOrders(); break;
      case 'staff': content.innerHTML = renderStaff(); break;
      case 'reports': content.innerHTML = renderReports(); break;
    }
    content.className = 'page-content page-enter';
    
    // Init page-specific functionality after rendering
    setTimeout(() => {
      switch (page) {
        case 'dashboard': initDashboardCharts(); initDashboardInteractions(); break;
        case 'products': initProductInteractions(); break;
        case 'orders': initOrderInteractions(); break;
        case 'staff': initStaffInteractions(); break;
        case 'reports': initReportCharts(); initReportInteractions(); break;
      }
      animateCounters();
    }, 50);
  }, 600);
}

function renderSkeleton() {
  return `
    <div style="padding: 0;">
      <div class="skeleton skeleton-title" style="width:200px;height:28px;margin-bottom:8px;"></div>
      <div class="skeleton skeleton-text" style="width:300px;height:14px;margin-bottom:28px;"></div>
      <div class="kpi-grid">
        <div class="skeleton skeleton-card"></div>
        <div class="skeleton skeleton-card"></div>
        <div class="skeleton skeleton-card"></div>
        <div class="skeleton skeleton-card"></div>
      </div>
      <div class="charts-grid" style="margin-top:28px;">
        <div class="skeleton" style="height:340px;border-radius:14px;"></div>
        <div class="skeleton" style="height:340px;border-radius:14px;"></div>
      </div>
    </div>
  `;
}

// ===== DASHBOARD =====
function renderDashboard() {
  return `
    <div class="page-header">
      <div class="page-title-group">
        <h1 class="page-title">Dashboard</h1>
        <p class="page-subtitle">Welcome back, Arjun. Here's what's happening today.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" id="dash-filter-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
          Filters
        </button>
        <button class="btn btn-primary" id="dash-export-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Export
        </button>
      </div>
    </div>

    <!-- Smart Alerts -->
    <div class="smart-alerts">
      <div class="smart-alert warning">
        <span class="smart-alert-icon">⚠️</span>
        <div class="smart-alert-content">
          <div class="smart-alert-title">Low Stock Alert: 2 products need restocking</div>
          <div class="smart-alert-desc">Silk Noir Scarf (15 units), Midnight Sapphire Ring (8 units)</div>
        </div>
        <span class="smart-alert-action" onclick="navigateTo('products')">View Products →</span>
      </div>
      <div class="smart-alert success">
        <span class="smart-alert-icon">🔥</span>
        <div class="smart-alert-content">
          <div class="smart-alert-title">Sales Spike: Lumière Gold Bracelet up 340% today</div>
          <div class="smart-alert-desc">Consider increasing stock allocation for this item</div>
        </div>
        <span class="smart-alert-action" onclick="navigateTo('reports')">View Report →</span>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-header">
          <div class="kpi-icon gold">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
          </div>
          <div class="kpi-trend up">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>
            +24.5%
          </div>
        </div>
        <div class="kpi-value" data-count="284590" data-prefix="$" data-decimals="0">$0</div>
        <div class="kpi-label">Total Revenue</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-header">
          <div class="kpi-icon blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          </div>
          <div class="kpi-trend up">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>
            +12.3%
          </div>
        </div>
        <div class="kpi-value" data-count="1847" data-prefix="" data-decimals="0">0</div>
        <div class="kpi-label">Total Orders</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-header">
          <div class="kpi-icon green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
          </div>
          <div class="kpi-trend up">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>
            +8.7%
          </div>
        </div>
        <div class="kpi-value" data-count="12463" data-prefix="" data-decimals="0">0</div>
        <div class="kpi-label">Total Customers</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-header">
          <div class="kpi-icon purple">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <div class="kpi-trend down">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/></svg>
            -2.1%
          </div>
        </div>
        <div class="kpi-value" data-count="3.84" data-prefix="" data-suffix="%" data-decimals="2">0%</div>
        <div class="kpi-label">Conversion Rate</div>
      </div>
    </div>

    <!-- Charts -->
    <div class="charts-grid">
      <div class="chart-card">
        <div class="chart-header">
          <h3 class="chart-title">Revenue Trend</h3>
          <div class="chart-tabs">
            <button class="chart-tab active" data-range="7d">7D</button>
            <button class="chart-tab" data-range="30d">30D</button>
            <button class="chart-tab" data-range="90d">90D</button>
            <button class="chart-tab" data-range="1y">1Y</button>
          </div>
        </div>
        <div class="chart-container">
          <canvas id="revenue-chart"></canvas>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-header">
          <h3 class="chart-title">Sales by Category</h3>
        </div>
        <div class="chart-container">
          <canvas id="sales-chart"></canvas>
        </div>
      </div>
    </div>

    <!-- Bottom Grid -->
    <div class="bottom-grid">
      <div class="card">
        <div class="chart-header">
          <h3 class="chart-title">Recent Activity</h3>
          <button class="btn btn-ghost btn-sm">View All</button>
        </div>
        <div class="activity-feed">
          <div class="activity-item">
            <div class="activity-dot gold"></div>
            <div class="activity-content">
              <div class="activity-text"><strong>New order</strong> #ORD-2404 placed by Viktor Petrov — $3,200</div>
              <div class="activity-time">5 minutes ago</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-dot green"></div>
            <div class="activity-content">
              <div class="activity-text"><strong>Order delivered</strong> #ORD-2401 to Sophia Laurent</div>
              <div class="activity-time">12 minutes ago</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-dot blue"></div>
            <div class="activity-content">
              <div class="activity-text"><strong>Payment received</strong> $2,450 from James Chen</div>
              <div class="activity-time">25 minutes ago</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-dot red"></div>
            <div class="activity-content">
              <div class="activity-text"><strong>Low stock alert</strong> — Silk Noir Scarf (15 units remaining)</div>
              <div class="activity-time">1 hour ago</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-dot gold"></div>
            <div class="activity-content">
              <div class="activity-text"><strong>New customer</strong> registered — Aisha Al-Rashid</div>
              <div class="activity-time">2 hours ago</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="chart-header">
          <h3 class="chart-title">Top Products</h3>
          <button class="btn btn-ghost btn-sm">View All</button>
        </div>
        <div class="top-products-list">
          ${store.products.slice(0, 5).map((p, i) => `
            <div class="top-product-item">
              <div class="top-product-img">${p.emoji}</div>
              <div class="top-product-info">
                <div class="top-product-name">${p.name}</div>
                <div class="top-product-category">${p.category}</div>
              </div>
              <div class="top-product-stats">
                <div class="top-product-revenue">$${(p.price * (50 - i * 8)).toLocaleString()}</div>
                <div class="top-product-sold">${50 - i * 8} sold</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function initDashboardCharts() {
  // Revenue Chart
  const revenueCtx = document.getElementById('revenue-chart');
  if (revenueCtx) {
    const gradient = revenueCtx.getContext('2d').createLinearGradient(0, 0, 0, 280);
    gradient.addColorStop(0, 'rgba(201, 168, 76, 0.15)');
    gradient.addColorStop(1, 'rgba(201, 168, 76, 0)');

    revenueChart = new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Revenue',
          data: [32400, 41200, 38900, 52100, 47800, 61200, 58400],
          borderColor: '#C9A84C',
          backgroundColor: gradient,
          borderWidth: 2.5,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#C9A84C',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBorderWidth: 3,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1A1917',
            titleColor: '#fff',
            bodyColor: '#D6D3CF',
            padding: 12,
            cornerRadius: 10,
            displayColors: false,
            callbacks: {
              label: (ctx) => `$${ctx.parsed.y.toLocaleString()}`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#9A958E', font: { size: 12, family: 'Inter' } },
            border: { display: false }
          },
          y: {
            grid: { color: 'rgba(0,0,0,0.04)', drawBorder: false },
            ticks: {
              color: '#9A958E',
              font: { size: 12, family: 'Inter' },
              callback: (val) => '$' + (val / 1000).toFixed(0) + 'k'
            },
            border: { display: false }
          }
        },
        interaction: { intersect: false, mode: 'index' },
        animation: {
          duration: 1200,
          easing: 'easeOutQuart'
        }
      }
    });
  }

  // Sales Chart (Bar)
  const salesCtx = document.getElementById('sales-chart');
  if (salesCtx) {
    salesChart = new Chart(salesCtx, {
      type: 'doughnut',
      data: {
        labels: ['Jewelry', 'Fragrance', 'Bags', 'Accessories', 'Watches', 'Home'],
        datasets: [{
          data: [35, 22, 15, 12, 9, 7],
          backgroundColor: [
            '#C9A84C',
            '#8B7332',
            '#DDC36E',
            '#B08E30',
            '#6B5828',
            '#ECDAA0'
          ],
          borderWidth: 0,
          hoverOffset: 8,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 16,
              font: { size: 12, family: 'Inter' },
              color: '#7C776F',
              usePointStyle: true,
              pointStyle: 'circle'
            }
          },
          tooltip: {
            backgroundColor: '#1A1917',
            titleColor: '#fff',
            bodyColor: '#D6D3CF',
            padding: 12,
            cornerRadius: 10,
            callbacks: {
              label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%`
            }
          }
        },
        animation: {
          duration: 1200,
          easing: 'easeOutQuart',
          animateRotate: true
        }
      }
    });
  }

  // Chart tab switching
  document.querySelectorAll('.chart-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const dataMap = {
        '7d': [32400, 41200, 38900, 52100, 47800, 61200, 58400],
        '30d': [124000, 138000, 142000, 155000, 148000, 167000, 172000, 165000],
        '90d': [420000, 455000, 478000, 510000, 498000, 532000],
        '1y': [1200000, 1350000, 1420000, 1580000, 1650000, 1780000, 1920000, 2050000, 2180000, 2340000, 2450000, 2590000]
      };
      const labelMap = {
        '7d': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        '30d': ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
        '90d': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        '1y': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      };

      const range = tab.dataset.range;
      if (revenueChart) {
        revenueChart.data.labels = labelMap[range] || labelMap['7d'];
        revenueChart.data.datasets[0].data = dataMap[range] || dataMap['7d'];
        revenueChart.update('active');
      }
    });
  });
}

function initDashboardInteractions() {
  const exportBtn = document.getElementById('dash-export-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => showToast('success', 'Dashboard report exported successfully'));
  }
}

// ===== PRODUCTS PAGE =====
function renderProducts() {
  const categories = [...new Set(store.products.map(p => p.category))];
  return `
    <div class="page-header">
      <div class="page-title-group">
        <h1 class="page-title">Products</h1>
        <p class="page-subtitle">Manage your luxury product catalog</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" id="add-product-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Product
        </button>
      </div>
    </div>

    <div class="filters-bar">
      <div class="filter-group">
        <input type="text" class="filter-input" id="product-search" placeholder="Search products...">
      </div>
      <div class="filter-group">
        <select class="filter-select" id="product-category-filter">
          <option value="">All Categories</option>
          ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
        </select>
      </div>
      <div class="filter-group">
        <select class="filter-select" id="product-status-filter">
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
      </div>
    </div>

    <div class="table-container">
      <table class="data-table" id="products-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="products-tbody">
          ${renderProductRows(store.products)}
        </tbody>
      </table>
    </div>

    <div class="pagination">
      <div class="pagination-info">Showing ${store.products.length} of ${store.products.length} products</div>
      <div class="pagination-controls">
        <button class="pagination-btn active">1</button>
        <button class="pagination-btn">2</button>
        <button class="pagination-btn">3</button>
      </div>
    </div>
  `;
}

function renderProductRows(products) {
  return products.map(p => {
    const stockPct = Math.min(100, (p.stock / 150) * 100);
    const stockClass = stockPct > 50 ? 'high' : stockPct > 20 ? 'medium' : 'low';
    const statusBadge = p.status === 'Active' ? 'badge-success' : p.status === 'Low Stock' ? 'badge-warning' : 'badge-danger';
    return `
      <tr data-product-id="${p.id}">
        <td>
          <div class="table-product-cell">
            <div class="table-product-img">${p.emoji}</div>
            <div>
              <div class="table-product-name">${p.name}</div>
              <div class="table-product-sku">${p.sku}</div>
            </div>
          </div>
        </td>
        <td>${p.sku}</td>
        <td><span class="badge badge-gold">${p.category}</span></td>
        <td style="font-weight:600;font-family:var(--font-display);">$${p.price.toLocaleString()}</td>
        <td>
          <div style="display:flex;align-items:center;gap:10px;">
            <span>${p.stock}</span>
            <div class="stock-bar">
              <div class="stock-fill ${stockClass}" style="width:${stockPct}%"></div>
            </div>
          </div>
        </td>
        <td><span class="badge ${statusBadge}">${p.status}</span></td>
        <td>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-ghost btn-sm edit-product-btn" data-id="${p.id}" title="Edit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:15px;height:15px;"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="btn btn-ghost btn-sm delete-product-btn" data-id="${p.id}" title="Delete" style="color:var(--red-500);">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:15px;height:15px;"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function initProductInteractions() {
  // Add product
  const addBtn = document.getElementById('add-product-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => openProductModal());
  }

  // Edit product
  document.querySelectorAll('.edit-product-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const product = store.products.find(p => p.id === id);
      if (product) openProductModal(product);
    });
  });

  // Delete product
  document.querySelectorAll('.delete-product-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      store.products = store.products.filter(p => p.id !== id);
      renderPage('products');
      showToast('success', 'Product removed successfully');
    });
  });

  // Search & Filter
  const searchInput = document.getElementById('product-search');
  const categoryFilter = document.getElementById('product-category-filter');
  const statusFilter = document.getElementById('product-status-filter');

  const filterProducts = () => {
    const search = searchInput?.value.toLowerCase() || '';
    const category = categoryFilter?.value || '';
    const status = statusFilter?.value || '';

    const filtered = store.products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search) || p.sku.toLowerCase().includes(search);
      const matchCategory = !category || p.category === category;
      const matchStatus = !status || p.status === status;
      return matchSearch && matchCategory && matchStatus;
    });

    const tbody = document.getElementById('products-tbody');
    if (tbody) {
      tbody.innerHTML = renderProductRows(filtered);
      // Re-bind edit/delete
      document.querySelectorAll('.edit-product-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const product = store.products.find(p => p.id === parseInt(btn.dataset.id));
          if (product) openProductModal(product);
        });
      });
      document.querySelectorAll('.delete-product-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          store.products = store.products.filter(p => p.id !== parseInt(btn.dataset.id));
          renderPage('products');
          showToast('success', 'Product removed successfully');
        });
      });
    }
  };

  searchInput?.addEventListener('input', filterProducts);
  categoryFilter?.addEventListener('change', filterProducts);
  statusFilter?.addEventListener('change', filterProducts);
}

function openProductModal(product = null) {
  const overlay = document.getElementById('product-modal-overlay');
  const title = document.getElementById('product-modal-title');
  const body = document.getElementById('product-modal-body');

  title.textContent = product ? 'Edit Product' : 'Add Product';
  body.innerHTML = `
    <form id="product-form">
      <div class="form-group">
        <label class="form-label">Product Name</label>
        <input type="text" class="form-input" id="pf-name" value="${product?.name || ''}" required placeholder="Enter product name" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Price ($)</label>
          <input type="number" class="form-input" id="pf-price" value="${product?.price || ''}" required placeholder="0.00" />
        </div>
        <div class="form-group">
          <label class="form-label">Stock Quantity</label>
          <input type="number" class="form-input" id="pf-stock" value="${product?.stock ?? ''}" required placeholder="0" />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Category</label>
          <select class="form-select" id="pf-category">
            <option value="Fragrance" ${product?.category === 'Fragrance' ? 'selected' : ''}>Fragrance</option>
            <option value="Jewelry" ${product?.category === 'Jewelry' ? 'selected' : ''}>Jewelry</option>
            <option value="Bags" ${product?.category === 'Bags' ? 'selected' : ''}>Bags</option>
            <option value="Accessories" ${product?.category === 'Accessories' ? 'selected' : ''}>Accessories</option>
            <option value="Watches" ${product?.category === 'Watches' ? 'selected' : ''}>Watches</option>
            <option value="Eyewear" ${product?.category === 'Eyewear' ? 'selected' : ''}>Eyewear</option>
            <option value="Home" ${product?.category === 'Home' ? 'selected' : ''}>Home</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">SKU</label>
          <input type="text" class="form-input" id="pf-sku" value="${product?.sku || ''}" placeholder="AVY-XX-000" />
        </div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" id="pf-cancel">Cancel</button>
        <button type="submit" class="btn btn-primary">${product ? 'Update Product' : 'Add Product'}</button>
      </div>
    </form>
  `;

  overlay.classList.add('open');

  document.getElementById('pf-cancel').addEventListener('click', () => {
    overlay.classList.remove('open');
  });

  document.getElementById('product-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('pf-name').value;
    const price = parseFloat(document.getElementById('pf-price').value);
    const stock = parseInt(document.getElementById('pf-stock').value);
    const category = document.getElementById('pf-category').value;
    const sku = document.getElementById('pf-sku').value;

    if (product) {
      // Edit
      const idx = store.products.findIndex(p => p.id === product.id);
      if (idx !== -1) {
        store.products[idx] = { ...store.products[idx], name, price, stock, category, sku, status: stock === 0 ? 'Out of Stock' : stock < 20 ? 'Low Stock' : 'Active' };
      }
      showToast('success', `"${name}" updated successfully`);
    } else {
      // Add
      const newProduct = {
        id: Math.max(...store.products.map(p => p.id)) + 1,
        name, sku: sku || `AVY-${Date.now()}`, category, price, stock,
        status: stock === 0 ? 'Out of Stock' : stock < 20 ? 'Low Stock' : 'Active',
        emoji: '🏷️'
      };
      store.products.push(newProduct);
      showToast('success', `"${name}" added to catalog`);
    }

    overlay.classList.remove('open');
    renderPage('products');
  });
}

// ===== ORDERS PAGE =====
function renderOrders() {
  return `
    <div class="page-header">
      <div class="page-title-group">
        <h1 class="page-title">Orders</h1>
        <p class="page-subtitle">Track and manage customer orders</p>
      </div>
    </div>

    <div class="filters-bar">
      <div class="filter-group">
        <input type="text" class="filter-input" id="order-search" placeholder="Search orders...">
      </div>
      <div class="filter-group">
        <select class="filter-select" id="order-status-filter">
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>
      <div class="filter-group">
        <select class="filter-select" id="order-payment-filter">
          <option value="">All Payments</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Refunded">Refunded</option>
        </select>
      </div>
    </div>

    <div class="table-container">
      <table class="data-table" id="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
            <th>Payment</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="orders-tbody">
          ${renderOrderRows(store.orders)}
        </tbody>
      </table>
    </div>

    <div class="pagination">
      <div class="pagination-info">Showing ${store.orders.length} of ${store.orders.length} orders</div>
      <div class="pagination-controls">
        <button class="pagination-btn active">1</button>
        <button class="pagination-btn">2</button>
      </div>
    </div>
  `;
}

function renderOrderRows(orders) {
  const statusBadgeMap = {
    'Pending': 'badge-warning',
    'Processing': 'badge-info',
    'Shipped': 'badge-gold',
    'Delivered': 'badge-success',
    'Cancelled': 'badge-danger'
  };
  const paymentBadgeMap = {
    'Paid': 'badge-success',
    'Pending': 'badge-warning',
    'Refunded': 'badge-danger'
  };

  return orders.map(o => `
    <tr class="order-row" data-order-id="${o.id}" style="cursor:pointer;">
      <td style="font-weight:600;color:var(--neutral-800);">${o.id}</td>
      <td>
        <div>
          <div style="font-weight:500;color:var(--neutral-800);">${o.customer}</div>
          <div style="font-size:11px;color:var(--neutral-400);">${o.email}</div>
        </div>
      </td>
      <td>${o.items.length} item${o.items.length > 1 ? 's' : ''}</td>
      <td style="font-weight:700;font-family:var(--font-display);">$${o.total.toLocaleString()}</td>
      <td><span class="badge ${statusBadgeMap[o.status]}">${o.status}</span></td>
      <td><span class="badge ${paymentBadgeMap[o.payment]}">${o.payment}</span></td>
      <td style="color:var(--neutral-400);">${o.date}</td>
      <td>
        <button class="btn btn-ghost btn-sm view-order-btn" data-id="${o.id}" title="View Details">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:15px;height:15px;"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </td>
    </tr>
  `).join('');
}

function initOrderInteractions() {
  // View order detail
  const bindOrderClicks = () => {
    document.querySelectorAll('.view-order-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const order = store.orders.find(o => o.id === btn.dataset.id);
        if (order) openOrderDetail(order);
      });
    });

    document.querySelectorAll('.order-row').forEach(row => {
      row.addEventListener('click', () => {
        const order = store.orders.find(o => o.id === row.dataset.orderId);
        if (order) openOrderDetail(order);
      });
    });
  };

  bindOrderClicks();

  // Search & Filter
  const searchInput = document.getElementById('order-search');
  const statusFilter = document.getElementById('order-status-filter');
  const paymentFilter = document.getElementById('order-payment-filter');

  const filterOrders = () => {
    const search = searchInput?.value.toLowerCase() || '';
    const status = statusFilter?.value || '';
    const payment = paymentFilter?.value || '';

    const filtered = store.orders.filter(o => {
      const matchSearch = o.id.toLowerCase().includes(search) || o.customer.toLowerCase().includes(search);
      const matchStatus = !status || o.status === status;
      const matchPayment = !payment || o.payment === payment;
      return matchSearch && matchStatus && matchPayment;
    });

    const tbody = document.getElementById('orders-tbody');
    if (tbody) {
      tbody.innerHTML = renderOrderRows(filtered);
      bindOrderClicks();
    }
  };

  searchInput?.addEventListener('input', filterOrders);
  statusFilter?.addEventListener('change', filterOrders);
  paymentFilter?.addEventListener('change', filterOrders);
}

function openOrderDetail(order) {
  const panel = document.getElementById('order-detail-panel');
  const overlay = document.getElementById('order-detail-overlay');
  const body = document.getElementById('order-detail-body');
  const title = document.getElementById('order-detail-title');

  title.textContent = `Order ${order.id}`;

  const statusSteps = ['Pending', 'Processing', 'Shipped', 'Delivered'];
  const currentIdx = statusSteps.indexOf(order.status);

  body.innerHTML = `
    <div class="order-section">
      <div class="order-section-title">Customer Information</div>
      <div class="order-detail-row"><span class="order-detail-label">Name</span><span class="order-detail-value">${order.customer}</span></div>
      <div class="order-detail-row"><span class="order-detail-label">Email</span><span class="order-detail-value">${order.email}</span></div>
      <div class="order-detail-row"><span class="order-detail-label">Address</span><span class="order-detail-value">${order.address}</span></div>
    </div>

    <div class="order-section">
      <div class="order-section-title">Items Ordered</div>
      <div class="order-items-list">
        ${order.items.map(item => `
          <div class="order-item-card">
            <div class="order-item-icon">${item.emoji}</div>
            <div class="order-item-info">
              <div class="order-item-name">${item.name}</div>
              <div class="order-item-qty">Qty: ${item.qty}</div>
            </div>
            <div class="order-item-price">$${item.price.toLocaleString()}</div>
          </div>
        `).join('')}
      </div>
      <div class="order-detail-row" style="margin-top:12px;border-top:2px solid var(--neutral-150);padding-top:12px;">
        <span class="order-detail-label" style="font-weight:600;color:var(--neutral-700);">Total</span>
        <span class="order-detail-value" style="font-size:18px;font-family:var(--font-display);color:var(--gold-600);">$${order.total.toLocaleString()}</span>
      </div>
    </div>

    <div class="order-section">
      <div class="order-section-title">Order Status</div>
      ${order.status !== 'Cancelled' ? `
        <div class="order-status-timeline">
          ${statusSteps.map((step, idx) => `
            <div class="timeline-step">
              <div class="timeline-dot ${idx < currentIdx ? 'completed' : idx === currentIdx ? 'current' : ''}"></div>
              <div>
                <div class="timeline-label">${step}</div>
                <div class="timeline-date">${idx <= currentIdx ? 'Apr ' + (8 - idx) + ', 2026' : '—'}</div>
              </div>
            </div>
          `).join('')}
        </div>
      ` : '<span class="badge badge-danger">Order Cancelled</span>'}
    </div>

    ${order.status !== 'Delivered' && order.status !== 'Cancelled' ? `
      <div class="order-section">
        <div class="order-section-title">Update Status</div>
        <select class="form-select" id="order-status-update" style="margin-bottom:12px;">
          ${statusSteps.map(s => `<option value="${s}" ${s === order.status ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
        <button class="btn btn-primary" id="update-order-status-btn" style="width:100%;">Update Status</button>
      </div>
    ` : ''}
  `;

  panel.classList.add('open');
  overlay.classList.add('open');

  // Bind close
  const closePanel = () => {
    panel.classList.remove('open');
    overlay.classList.remove('open');
  };

  document.getElementById('order-detail-close').onclick = closePanel;
  overlay.onclick = closePanel;

  // Status update
  const updateBtn = document.getElementById('update-order-status-btn');
  if (updateBtn) {
    updateBtn.addEventListener('click', () => {
      const newStatus = document.getElementById('order-status-update').value;
      const idx = store.orders.findIndex(o => o.id === order.id);
      if (idx !== -1) {
        store.orders[idx].status = newStatus;
        showToast('success', `Order ${order.id} status updated to ${newStatus}`);
        closePanel();
        renderPage('orders');
      }
    });
  }
}

// ===== STAFF PAGE =====
function renderStaff() {
  return `
    <div class="page-header">
      <div class="page-title-group">
        <h1 class="page-title">Staff</h1>
        <p class="page-subtitle">Manage team members and permissions</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" id="add-staff-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Member
        </button>
      </div>
    </div>

    <div class="staff-grid">
      ${store.staff.map(s => {
        const statusColors = { 'Active': 'badge-success', 'Away': 'badge-warning', 'Inactive': 'badge-neutral' };
        return `
          <div class="staff-card" data-staff-id="${s.id}">
            <div class="staff-avatar">${s.initials}</div>
            <div class="staff-name">${s.name}</div>
            <div class="staff-role">${s.role}</div>
            <span class="badge ${statusColors[s.status]}" style="margin-bottom:12px;">${s.status}</span>
            <div class="staff-meta">
              <span>📧 ${s.email}</span>
            </div>
            <div class="staff-meta">
              <span>🕐 ${s.lastActive}</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:14px;justify-content:center;">
              ${s.permissions.map(p => `<span class="badge badge-gold" style="font-size:10px;">${p}</span>`).join('')}
            </div>
            <div class="staff-actions">
              <button class="btn btn-secondary btn-sm edit-staff-btn" data-id="${s.id}">Edit</button>
              <button class="btn btn-ghost btn-sm remove-staff-btn" data-id="${s.id}" style="color:var(--red-500);">Remove</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <!-- Activity Logs -->
    <div class="card" style="margin-top:28px;">
      <div class="chart-header">
        <h3 class="chart-title">Activity Logs</h3>
        <button class="btn btn-ghost btn-sm">View All</button>
      </div>
      ${store.activityLogs.map(log => `
        <div class="log-entry">
          <div class="log-avatar">${log.initials}</div>
          <div class="log-text"><strong>${log.user}</strong> ${log.action} — ${log.target}</div>
          <div class="log-time">${log.time}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function initStaffInteractions() {
  const addBtn = document.getElementById('add-staff-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => openStaffModal());
  }

  document.querySelectorAll('.edit-staff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const s = store.staff.find(x => x.id === parseInt(btn.dataset.id));
      if (s) openStaffModal(s);
    });
  });

  document.querySelectorAll('.remove-staff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      if (id === 1) {
        showToast('error', 'Cannot remove Super Admin');
        return;
      }
      store.staff = store.staff.filter(s => s.id !== id);
      renderPage('staff');
      showToast('success', 'Team member removed');
    });
  });
}

function openStaffModal(staff = null) {
  const overlay = document.getElementById('staff-modal-overlay');
  const title = document.getElementById('staff-modal-title');
  const body = document.getElementById('staff-modal-body');

  title.textContent = staff ? 'Edit Staff Member' : 'Add Staff Member';
  body.innerHTML = `
    <form id="staff-form">
      <div class="form-group">
        <label class="form-label">Full Name</label>
        <input type="text" class="form-input" id="sf-name" value="${staff?.name || ''}" required placeholder="Enter full name" />
      </div>
      <div class="form-group">
        <label class="form-label">Email</label>
        <input type="email" class="form-input" id="sf-email" value="${staff?.email || ''}" required placeholder="email@avyra.com" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Role</label>
          <select class="form-select" id="sf-role">
            <option value="Sales Manager" ${staff?.role === 'Sales Manager' ? 'selected' : ''}>Sales Manager</option>
            <option value="Inventory Manager" ${staff?.role === 'Inventory Manager' ? 'selected' : ''}>Inventory Manager</option>
            <option value="Customer Support" ${staff?.role === 'Customer Support' ? 'selected' : ''}>Customer Support</option>
            <option value="Marketing Lead" ${staff?.role === 'Marketing Lead' ? 'selected' : ''}>Marketing Lead</option>
            <option value="Data Analyst" ${staff?.role === 'Data Analyst' ? 'selected' : ''}>Data Analyst</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select class="form-select" id="sf-status">
            <option value="Active" ${staff?.status === 'Active' ? 'selected' : ''}>Active</option>
            <option value="Away" ${staff?.status === 'Away' ? 'selected' : ''}>Away</option>
            <option value="Inactive" ${staff?.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Permissions</label>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${['Orders', 'Products', 'Reports', 'Staff'].map(perm => `
            <label style="display:flex;align-items:center;gap:5px;font-size:13px;cursor:pointer;">
              <input type="checkbox" value="${perm}" class="sf-perm" ${staff?.permissions.includes(perm) || staff?.permissions.includes('All') ? 'checked' : ''} />
              ${perm}
            </label>
          `).join('')}
        </div>
      </div>
      <div class="form-actions">
        <button type="button" class="btn btn-secondary" id="sf-cancel">Cancel</button>
        <button type="submit" class="btn btn-primary">${staff ? 'Update Member' : 'Add Member'}</button>
      </div>
    </form>
  `;

  overlay.classList.add('open');

  document.getElementById('sf-cancel').addEventListener('click', () => {
    overlay.classList.remove('open');
  });

  document.getElementById('staff-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sf-name').value;
    const email = document.getElementById('sf-email').value;
    const role = document.getElementById('sf-role').value;
    const status = document.getElementById('sf-status').value;
    const perms = [...document.querySelectorAll('.sf-perm:checked')].map(c => c.value);

    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    if (staff) {
      const idx = store.staff.findIndex(s => s.id === staff.id);
      if (idx !== -1) {
        store.staff[idx] = { ...store.staff[idx], name, email, role, status, permissions: perms, initials };
      }
      showToast('success', `${name} updated successfully`);
    } else {
      store.staff.push({
        id: Math.max(...store.staff.map(s => s.id)) + 1,
        name, initials, role, email, status, lastActive: 'Just now', permissions: perms
      });
      showToast('success', `${name} added to team`);
    }

    overlay.classList.remove('open');
    renderPage('staff');
  });
}

// ===== REPORTS PAGE =====
function renderReports() {
  return `
    <div class="page-header">
      <div class="page-title-group">
        <h1 class="page-title">Sales Reports</h1>
        <p class="page-subtitle">Advanced analytics and business insights</p>
      </div>
      <div class="page-actions">
        <select class="filter-select" id="report-period">
          <option value="7d">Last 7 Days</option>
          <option value="30d" selected>Last 30 Days</option>
          <option value="90d">Last 90 Days</option>
          <option value="1y">This Year</option>
        </select>
      </div>
    </div>

    <div class="export-section">
      <button class="btn btn-secondary" id="export-pdf-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        Export PDF
      </button>
      <button class="btn btn-secondary" id="export-csv-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Export CSV
      </button>
      <button class="btn btn-primary" id="auto-report-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
        Auto Generate Report
      </button>
    </div>

    <div class="report-stats-grid">
      <div class="report-stat-card">
        <div class="report-stat-label">Total Revenue</div>
        <div class="report-stat-value" data-count="284590" data-prefix="$" data-decimals="0">$0</div>
        <div class="report-stat-change positive">↑ 24.5% vs last period</div>
      </div>
      <div class="report-stat-card">
        <div class="report-stat-label">Average Order Value</div>
        <div class="report-stat-value" data-count="1524" data-prefix="$" data-decimals="0">$0</div>
        <div class="report-stat-change positive">↑ 8.2% vs last period</div>
      </div>
      <div class="report-stat-card">
        <div class="report-stat-label">Return Rate</div>
        <div class="report-stat-value" data-count="2.3" data-prefix="" data-suffix="%" data-decimals="1">0%</div>
        <div class="report-stat-change negative">↑ 0.4% vs last period</div>
      </div>
    </div>

    <div class="charts-grid">
      <div class="chart-card">
        <div class="chart-header">
          <h3 class="chart-title">Revenue Comparison</h3>
        </div>
        <div class="chart-container">
          <canvas id="report-revenue-chart"></canvas>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-header">
          <h3 class="chart-title">Sales by Category</h3>
        </div>
        <div class="chart-container">
          <canvas id="report-category-chart"></canvas>
        </div>
      </div>
    </div>

    <!-- Performance Table -->
    <div class="card" style="margin-top:20px;">
      <div class="chart-header">
        <h3 class="chart-title">Product Performance</h3>
      </div>
      <div class="table-container" style="border:none;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Units Sold</th>
              <th>Revenue</th>
              <th>Avg. Rating</th>
              <th>Growth</th>
            </tr>
          </thead>
          <tbody>
            ${store.products.slice(0, 6).map((p, i) => {
              const sold = 50 - i * 6;
              const rev = p.price * sold;
              const growth = (25 - i * 7);
              return `
                <tr>
                  <td>
                    <div class="table-product-cell">
                      <div class="table-product-img">${p.emoji}</div>
                      <div class="table-product-name">${p.name}</div>
                    </div>
                  </td>
                  <td>${sold}</td>
                  <td style="font-weight:600;font-family:var(--font-display);">$${rev.toLocaleString()}</td>
                  <td>⭐ ${(4.8 - i * 0.15).toFixed(1)}</td>
                  <td><span class="badge ${growth > 0 ? 'badge-success' : 'badge-danger'}">${growth > 0 ? '+' : ''}${growth}%</span></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function initReportCharts() {
  // Revenue Comparison Chart
  const revCtx = document.getElementById('report-revenue-chart');
  if (revCtx) {
    const gradient1 = revCtx.getContext('2d').createLinearGradient(0, 0, 0, 280);
    gradient1.addColorStop(0, 'rgba(201, 168, 76, 0.12)');
    gradient1.addColorStop(1, 'rgba(201, 168, 76, 0)');

    reportRevenueChart = new Chart(revCtx, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'This Year',
            data: [42000, 48000, 52000, 61000, 57000, 68000],
            backgroundColor: '#C9A84C',
            borderRadius: 6,
            borderSkipped: false,
            barPercentage: 0.6,
            categoryPercentage: 0.7,
          },
          {
            label: 'Last Year',
            data: [35000, 39000, 44000, 47000, 51000, 54000],
            backgroundColor: '#ECDAA0',
            borderRadius: 6,
            borderSkipped: false,
            barPercentage: 0.6,
            categoryPercentage: 0.7,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: {
              font: { size: 12, family: 'Inter' },
              color: '#7C776F',
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 16
            }
          },
          tooltip: {
            backgroundColor: '#1A1917',
            titleColor: '#fff',
            bodyColor: '#D6D3CF',
            padding: 12,
            cornerRadius: 10,
            callbacks: {
              label: (ctx) => ` ${ctx.dataset.label}: $${ctx.parsed.y.toLocaleString()}`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#9A958E', font: { size: 12, family: 'Inter' } },
            border: { display: false }
          },
          y: {
            grid: { color: 'rgba(0,0,0,0.04)', drawBorder: false },
            ticks: {
              color: '#9A958E',
              font: { size: 12, family: 'Inter' },
              callback: (val) => '$' + (val / 1000).toFixed(0) + 'k'
            },
            border: { display: false }
          }
        },
        animation: { duration: 1200, easing: 'easeOutQuart' }
      }
    });
  }

  // Category Pie Chart
  const catCtx = document.getElementById('report-category-chart');
  if (catCtx) {
    reportCategoryChart = new Chart(catCtx, {
      type: 'polarArea',
      data: {
        labels: ['Jewelry', 'Fragrance', 'Bags', 'Watches', 'Accessories', 'Home'],
        datasets: [{
          data: [92000, 56000, 38000, 28000, 21000, 15000],
          backgroundColor: [
            'rgba(201, 168, 76, 0.7)',
            'rgba(139, 115, 50, 0.7)',
            'rgba(221, 195, 110, 0.7)',
            'rgba(176, 142, 48, 0.7)',
            'rgba(107, 88, 40, 0.7)',
            'rgba(236, 218, 160, 0.7)'
          ],
          borderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: { size: 11, family: 'Inter' },
              color: '#7C776F',
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 12
            }
          },
          tooltip: {
            backgroundColor: '#1A1917',
            titleColor: '#fff',
            bodyColor: '#D6D3CF',
            padding: 12,
            cornerRadius: 10,
            callbacks: {
              label: (ctx) => ` ${ctx.label}: $${ctx.parsed.r.toLocaleString()}`
            }
          }
        },
        scales: {
          r: {
            ticks: { display: false },
            grid: { color: 'rgba(0,0,0,0.04)' }
          }
        },
        animation: { duration: 1200, easing: 'easeOutQuart' }
      }
    });
  }
}

function initReportInteractions() {
  document.getElementById('export-pdf-btn')?.addEventListener('click', () => {
    showToast('success', 'PDF report generated and downloaded');
  });
  document.getElementById('export-csv-btn')?.addEventListener('click', () => {
    showToast('success', 'CSV data exported successfully');
  });
  document.getElementById('auto-report-btn')?.addEventListener('click', () => {
    showToast('info', 'Auto-generating comprehensive report...');
    setTimeout(() => showToast('success', 'Report generated! Check your downloads.'), 2000);
  });
}

// ===== NOTIFICATIONS =====
function initNotifications() {
  const btn = document.getElementById('btn-notifications');
  const panel = document.getElementById('notification-panel');
  const overlay = document.getElementById('notification-overlay');
  const closeBtn = document.getElementById('notif-close');
  const body = document.getElementById('notif-body');

  const openNotifs = () => {
    body.innerHTML = store.notifications.map(n => `
      <div class="notif-item">
        <div class="notif-icon ${n.type}">${n.icon}</div>
        <div class="notif-content">
          <div class="notif-title">${n.title}</div>
          <div class="notif-desc">${n.desc}</div>
          <div class="notif-time">${n.time}</div>
        </div>
      </div>
    `).join('');

    panel.classList.add('open');
    overlay.classList.add('open');
  };

  const closeNotifs = () => {
    panel.classList.remove('open');
    overlay.classList.remove('open');
  };

  btn?.addEventListener('click', openNotifs);
  closeBtn?.addEventListener('click', closeNotifs);
  overlay?.addEventListener('click', closeNotifs);
}

// ===== MODALS INIT =====
function initModals() {
  // Product modal close
  document.getElementById('product-modal-close')?.addEventListener('click', () => {
    document.getElementById('product-modal-overlay').classList.remove('open');
  });
  document.getElementById('product-modal-overlay')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('open');
  });

  // Staff modal close
  document.getElementById('staff-modal-close')?.addEventListener('click', () => {
    document.getElementById('staff-modal-overlay').classList.remove('open');
  });
  document.getElementById('staff-modal-overlay')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('open');
  });
}

// ===== SEARCH =====
function initSearch() {
  const searchInput = document.getElementById('global-search');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const query = searchInput.value.toLowerCase().trim();
        if (query.includes('product') || query.includes('catalog')) navigateTo('products');
        else if (query.includes('order')) navigateTo('orders');
        else if (query.includes('staff') || query.includes('team')) navigateTo('staff');
        else if (query.includes('report') || query.includes('analytic')) navigateTo('reports');
        else showToast('info', `Search: "${searchInput.value}"`);
        searchInput.value = '';
      }
    });
  }

  // Keyboard shortcut
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      searchInput?.focus();
    }
    if (e.key === 'Escape') {
      // Close any open panels
      document.getElementById('notification-panel')?.classList.remove('open');
      document.getElementById('notification-overlay')?.classList.remove('open');
      document.getElementById('order-detail-panel')?.classList.remove('open');
      document.getElementById('order-detail-overlay')?.classList.remove('open');
      document.getElementById('product-modal-overlay')?.classList.remove('open');
      document.getElementById('staff-modal-overlay')?.classList.remove('open');
    }
  });
}

// ===== TOAST NOTIFICATIONS =====
function showToast(type, message) {
  const container = document.getElementById('toast-container');
  const icons = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-icon ${type}">${icons[type]}</div>
    <div class="toast-message">${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const decimals = parseInt(el.dataset.decimals) || 0;
    const duration = 1500;
    const start = performance.now();

    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quart
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = target * eased;

      if (target >= 1000 && decimals === 0) {
        el.textContent = prefix + Math.round(current).toLocaleString() + suffix;
      } else {
        el.textContent = prefix + current.toFixed(decimals) + suffix;
      }

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  });
}

// ===== DESTROY CHARTS =====
function destroyCharts() {
  if (revenueChart) { revenueChart.destroy(); revenueChart = null; }
  if (salesChart) { salesChart.destroy(); salesChart = null; }
  if (reportRevenueChart) { reportRevenueChart.destroy(); reportRevenueChart = null; }
  if (reportCategoryChart) { reportCategoryChart.destroy(); reportCategoryChart = null; }
}

// Make navigateTo globally accessible for inline handlers
window.navigateTo = navigateTo;
