// ====================================
// Kanarya Store — Cart Logic
// ====================================

const Cart = {
  items: [],

  // Load from localStorage
  load() {
    try {
      const saved = localStorage.getItem('kanarya_cart');
      this.items = saved ? JSON.parse(saved) : [];
      this.items = this.items.map(item => {
        const product = PRODUCTS.find(p => p.id === item.id);
        if (product) {
          return {
            ...item,
            name: product.name,
            nameEn: product.nameEn,
            price: product.price,
            image: item.image || product.images[0]
          };
        }
        return item;
      });
    } catch {
      this.items = [];
    }
    this.save();
    this.updateUI();
  },

  // Save to localStorage
  save() {
    localStorage.setItem('kanarya_cart', JSON.stringify(this.items));
  },

  // Add item
  add(product, size = '', qty = 1) {
    const key = `${product.id}-${size}`;
    const existing = this.items.find(i => i.key === key);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 99);
    } else {
      this.items.push({
        key,
        id: product.id,
        name: product.name,
        nameEn: product.nameEn,
        price: product.price,
        image: product.images[0],
        size,
        qty
      });
    }
    this.save();
    this.updateUI();
    this.showDrawer();
    const nameToShow = getCurrentLang() === 'en' ? (product.nameEn || product.name) : product.name;
    showToast(t('cart.added').replace('{name}', nameToShow));
  },

  // Remove item
  remove(key) {
    this.items = this.items.filter(i => i.key !== key);
    this.save();
    this.updateUI();
    this.renderDrawer();
  },

  // Update quantity
  updateQty(key, delta) {
    const item = this.items.find(i => i.key === key);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    this.save();
    this.updateUI();
    this.renderDrawer();
  },

  // Clear all
  clear() {
    this.items = [];
    this.save();
    this.updateUI();
    this.renderDrawer();
  },

  // Get total count
  count() {
    return this.items.reduce((s, i) => s + i.qty, 0);
  },

  // Get total price
  total() {
    return this.items.reduce((s, i) => s + i.price * i.qty, 0);
  },

  // Update badge & totals in UI
  updateUI() {
    const count = this.count();
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(b => {
      if (count > 0) {
        b.textContent = count;
        b.style.display = 'flex';
      } else {
        b.style.display = 'none';
      }
    });
    // Update cart page total if on cart page
    const totalEl = document.getElementById('cart-total');
    if (totalEl) totalEl.textContent = formatPrice(this.total());
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.textContent = this.count();
  },

  // Show cart drawer
  showDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer && overlay) {
      this.renderDrawer();
      drawer.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  },

  // Hide cart drawer
  hideDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer && overlay) {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  },

  // Render drawer contents
  renderDrawer() {
    const container = document.getElementById('cart-items');
    if (!container) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🛒</div>
          <p>${t('cart.empty')}</p>
          <a href="products.html" class="btn btn-outline" style="margin-top:8px">${t('cart.shop.now')}</a>
        </div>`;
    } else {
      const lang = document.body.classList.contains('lang-en') ? 'en' : 'ar';
      container.innerHTML = this.items.map(item => `
        <div class="cart-item" data-key="${item.key}">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='images/placeholder.jpg'">
          <div class="cart-item-details">
            <div class="cart-item-name">${lang === 'en' ? (item.nameEn || item.name) : item.name}</div>
            <div class="cart-item-size">${item.size ? t('cart.size') + item.size : ''}</div>
            <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
            <div class="cart-qty">
              <button class="qty-btn" onclick="Cart.updateQty('${item.key}',-1)">−</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" onclick="Cart.updateQty('${item.key}',1)">+</button>
            </div>
          </div>
          <button class="cart-item-del" onclick="Cart.remove('${item.key}')">🗑️</button>
        </div>`).join('');
    }

    // Update footer total
    const footerTotal = document.getElementById('drawer-total');
    if (footerTotal) footerTotal.textContent = formatPrice(this.total());
  }
};

// ── Helpers ───────────────────────────────────
function formatPrice(num) {
  const lang = getCurrentLang();
  const currency = t('currency');
  const value = Number(num || 0);
  return lang === 'en'
    ? `${value.toLocaleString('en-US')} ${currency}`
    : `${value.toLocaleString('ar-EG')} ${currency}`;
}

function showToast(msg, type = 'success') {
  const wrap = document.getElementById('toast-wrap');
  if (!wrap) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '✅' : '❌'}</span>
    <span class="toast-msg">${msg}</span>`;
  wrap.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.4s ease forwards';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// ── Scroll Reveal ─────────────────────────────
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
}

// ── Navbar scroll effect ───────────────────────
function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── Hamburger menu ─────────────────────────────
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    menu.classList.toggle('open');
  });
  // Close on link click
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      menu.classList.remove('open');
    });
  });
}

// ── Language Toggle ────────────────────────────
function initLang() {
  const btn = document.getElementById('lang-btn');
  if (!btn) return;
  const saved = localStorage.getItem('kanarya_lang') || 'ar';
  setLang(saved, false); // silent = don't fire custom event on first load
  btn.addEventListener('click', () => {
    const current = document.body.classList.contains('lang-en') ? 'en' : 'ar';
    setLang(current === 'ar' ? 'en' : 'ar', true);
  });
}

function setLang(lang, fireEvent = true) {
  localStorage.setItem('kanarya_lang', lang);
  if (lang === 'en') {
    document.body.classList.add('lang-en');
    document.documentElement.setAttribute('lang', 'en');
    document.documentElement.setAttribute('dir', 'ltr');
  } else {
    document.body.classList.remove('lang-en');
    document.documentElement.setAttribute('lang', 'ar');
    document.documentElement.setAttribute('dir', 'rtl');
  }
  // Apply all data-i18n translations
  if (typeof applyTranslations === 'function') applyTranslations();
  if (typeof Cart !== 'undefined' && typeof Cart.renderDrawer === 'function') {
    Cart.renderDrawer();
  }
  // Fire event so pages can re-render dynamic content
  if (fireEvent) {
    document.dispatchEvent(new CustomEvent('langChanged', { detail: { lang } }));
  }
}

// ── Loading Screen ─────────────────────────────
function initLoading() {
  const screen = document.getElementById('loading-screen');
  if (!screen) return;
  setTimeout(() => {
    screen.classList.add('hide');
    setTimeout(() => screen.remove(), 700);
  }, 1400);
}

// ── Cart Drawer init ───────────────────────────
function initCartDrawer() {
  const cartBtn = document.getElementById('cart-btn');
  const closeBtn = document.getElementById('cart-close');
  const overlay = document.getElementById('cart-overlay');

  if (cartBtn) cartBtn.addEventListener('click', () => {
    Cart.renderDrawer();
    Cart.showDrawer();
  });
  if (closeBtn) closeBtn.addEventListener('click', () => Cart.hideDrawer());
  if (overlay) overlay.addEventListener('click', () => Cart.hideDrawer());
}

// ── Init all on page load ──────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLoading();
  initNavbar();
  initHamburger();
  initLang();
  Cart.load();
  initCartDrawer();
  initScrollReveal();
});
