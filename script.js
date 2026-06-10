/* =====================================================
   Capanza.ps — الجافاسكريبت الرئيسي
   Premium Arabic Football E-Commerce
   ===================================================== */

'use strict';

/* ===== بيانات المنتجات ===== */
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'قميص ريال مدريد الرسمي 2024',
    club: 'ريال مدريد',
    category: 'قمصان',
    price: 189,
    oldPrice: 249,
    discount: 24,
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&q=80',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80'
    ],
    rating: 4.9,
    reviews: 238,
    stock: 15,
    sizes: ['S','M','L','XL','XXL'],
    colors: ['#FFFFFF','#F5F5F5','#1A1A2E'],
    badge: 'الأكثر مبيعاً',
    badgeType: 'best',
    description: 'القميص الرسمي لنادي ريال مدريد موسم 2024/2025. مصنوع من أقمشة عالية الجودة لضمان الراحة والأداء المتميز. يحمل شعار النادي المطرز بدقة عالية.',
    featured: true,
    isNew: false
  },
  {
    id: 2,
    name: 'قميص برشلونة التراثي كلاسيك',
    club: 'برشلونة',
    category: 'قمصان',
    price: 175,
    oldPrice: 220,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80',
      'https://images.unsplash.com/photo-1624880357913-a8539238245b?w=500&q=80'
    ],
    rating: 4.7,
    reviews: 184,
    stock: 8,
    sizes: ['S','M','L','XL'],
    colors: ['#A50044','#004D98'],
    badge: 'وصل حديثاً',
    badgeType: 'new',
    description: 'قميص برشلونة الكلاسيكي الأيقوني بألوانه المميزة الحمراء والزرقاء. جودة استثنائية وتصميم لا يُنسى يُعبّر عن فخر النادي.',
    featured: true,
    isNew: true
  },
  {
    id: 3,
    name: 'قميص أرسنال الموسم الجديد',
    club: 'أرسنال',
    category: 'قمصان',
    price: 165,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80',
      'https://images.unsplash.com/photo-1530259152377-3a014e1092f1?w=500&q=80',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80'
    ],
    rating: 4.6,
    reviews: 97,
    stock: 20,
    sizes: ['S','M','L','XL','XXL'],
    colors: ['#EF0107','#9C824A'],
    badge: 'وصل حديثاً',
    badgeType: 'new',
    description: 'قميص نادي أرسنال الإنجليزي للموسم الجديد. تصميم أنيق بالألوان الحمراء الكلاسيكية مع تفاصيل عصرية راقية.',
    featured: false,
    isNew: true
  },
  {
    id: 4,
    name: 'قميص مانشستر سيتي الأزرق',
    club: 'مانشستر سيتي',
    category: 'قمصان',
    price: 195,
    oldPrice: 240,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&q=80',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&q=80'
    ],
    rating: 4.8,
    reviews: 156,
    stock: 12,
    sizes: ['S','M','L','XL'],
    colors: ['#6CABDD','#1C2C5B'],
    badge: 'خصم',
    badgeType: 'sale',
    description: 'القميص الرسمي لبطل الدوري الإنجليزي مانشستر سيتي. اللون الأزرق الأيقوني بتصميم عصري وأقمشة تقنية متطورة.',
    featured: true,
    isNew: false
  },
  {
    id: 5,
    name: 'قميص ليفربول الأحمر 2024',
    club: 'ليفربول',
    category: 'قمصان',
    price: 180,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1530259152377-3a014e1092f1?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1530259152377-3a014e1092f1?w=500&q=80',
      'https://images.unsplash.com/photo-1624880357913-a8539238245b?w=500&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80'
    ],
    rating: 4.8,
    reviews: 203,
    stock: 18,
    sizes: ['S','M','L','XL','XXL'],
    colors: ['#C8102E','#00B2A9'],
    badge: null,
    badgeType: null,
    description: 'قميص نادي ليفربول الأيقوني بلونه الأحمر المميز. رمز الفخر والإنجاز لأنسبور وعشاق الريدز حول العالم.',
    featured: true,
    isNew: false
  },
  {
    id: 6,
    name: 'طقم تدريب نايك برو',
    club: 'عام',
    category: 'ملابس تدريب',
    price: 220,
    oldPrice: 280,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1556906781-9a412961a28c?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1556906781-9a412961a28c?w=500&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80'
    ],
    rating: 4.5,
    reviews: 89,
    stock: 25,
    sizes: ['S','M','L','XL','XXL'],
    colors: ['#000000','#FFFFFF','#22C55E'],
    badge: 'خصم',
    badgeType: 'sale',
    description: 'طقم تدريب احترافي مصنوع من أقمشة تقنية تمتص العرق وتتيح حرية الحركة الكاملة. مثالي للتمارين المكثفة.',
    featured: false,
    isNew: false
  },
  {
    id: 7,
    name: 'كرة فوتبول ريال مدريد',
    club: 'ريال مدريد',
    category: 'إكسسوارات',
    price: 85,
    oldPrice: 110,
    discount: 23,
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=80',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500&q=80',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80'
    ],
    rating: 4.6,
    reviews: 124,
    stock: 30,
    sizes: ['مقاس 5'],
    colors: ['#FFFFFF'],
    badge: 'خصم',
    badgeType: 'sale',
    description: 'كرة كرة قدم رسمية بشعار ريال مدريد. مصنوعة من الجلد الصناعي عالي الجودة للاستخدام على الملاعب الطبيعية والصناعية.',
    featured: false,
    isNew: false
  },
  {
    id: 8,
    name: 'شال برشلونة المشجع الرسمي',
    club: 'برشلونة',
    category: 'بضائع المشجعين',
    price: 45,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80',
      'https://images.unsplash.com/photo-1624880357913-a8539238245b?w=500&q=80',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&q=80'
    ],
    rating: 4.4,
    reviews: 67,
    stock: 50,
    sizes: ['موحد'],
    colors: ['#A50044','#004D98'],
    badge: null,
    badgeType: null,
    description: 'شال رسمي لمشجعي برشلونة. مصنوع من الصوف الدافئ بألوان النادي المميزة. هدية مثالية لكل عاشق للكرة.',
    featured: false,
    isNew: true
  },
  {
    id: 9,
    name: 'حذاء تدريب أديداس X',
    club: 'عام',
    category: 'إكسسوارات',
    price: 350,
    oldPrice: 420,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
      'https://images.unsplash.com/photo-1556906781-9a412961a28c?w=500&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80'
    ],
    rating: 4.9,
    reviews: 312,
    stock: 6,
    sizes: ['39','40','41','42','43','44','45'],
    colors: ['#000000','#FFFFFF','#3B82F6'],
    badge: 'محدود',
    badgeType: 'limited',
    description: 'حذاء كرة قدم أديداس X للتدريب المكثف. نعل مقاوم للانزلاق وجزء علوي من القماش التقني لأقصى أداء على الملعب.',
    featured: true,
    isNew: false
  },
  {
    id: 10,
    name: 'قبعة ليفربول الكلاسيك',
    club: 'ليفربول',
    category: 'بضائع المشجعين',
    price: 55,
    oldPrice: 70,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1624880357913-a8539238245b?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1624880357913-a8539238245b?w=500&q=80',
      'https://images.unsplash.com/photo-1530259152377-3a014e1092f1?w=500&q=80',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=80'
    ],
    rating: 4.3,
    reviews: 78,
    stock: 35,
    sizes: ['موحد'],
    colors: ['#C8102E','#00B2A9','#000000'],
    badge: 'خصم',
    badgeType: 'sale',
    description: 'قبعة مشجعي ليفربول الكلاسيكية بشعار النادي المطرز. قماش قطني عالي الجودة ومريح للاستخدام اليومي.',
    featured: false,
    isNew: false
  },
  {
    id: 11,
    name: 'تيشيرت مانشستر سيتي ستريتوير',
    club: 'مانشستر سيتي',
    category: 'ملابس تدريب',
    price: 120,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80',
      'https://images.unsplash.com/photo-1556906781-9a412961a28c?w=500&q=80',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80'
    ],
    rating: 4.5,
    reviews: 93,
    stock: 22,
    sizes: ['S','M','L','XL','XXL'],
    colors: ['#6CABDD','#FFFFFF','#000000'],
    badge: 'وصل حديثاً',
    badgeType: 'new',
    description: 'تيشيرت ستريتوير عصري بأسلوب ملابس الشوارع الرياضية. يحمل شعار مانشستر سيتي بتصميم جرافيك حديث.',
    featured: false,
    isNew: true
  },
  {
    id: 12,
    name: 'سكارف أرسنال القانونجرز',
    club: 'أرسنال',
    category: 'بضائع المشجعين',
    price: 40,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80',
      'https://images.unsplash.com/photo-1530259152377-3a014e1092f1?w=500&q=80'
    ],
    rating: 4.2,
    reviews: 45,
    stock: 40,
    sizes: ['موحد'],
    colors: ['#EF0107','#9C824A'],
    badge: null,
    badgeType: null,
    description: 'وشاح نادي أرسنال "القانونجرز" الرسمي. قماش ناعم ومريح للتشجيع في الملاعب وفي الطقس البارد.',
    featured: false,
    isNew: false
  }
];

/* ===== إعداد LocalStorage ===== */
function initData() {
  if (!localStorage.getItem('capanza_products')) {
    localStorage.setItem('capanza_products', JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem('capanza_cart')) {
    localStorage.setItem('capanza_cart', JSON.stringify([]));
  }
  if (!localStorage.getItem('capanza_wishlist')) {
    localStorage.setItem('capanza_wishlist', JSON.stringify([]));
  }
  if (!localStorage.getItem('capanza_recent')) {
    localStorage.setItem('capanza_recent', JSON.stringify([]));
  }
}

function getProducts()  { return JSON.parse(localStorage.getItem('capanza_products') || '[]'); }
function getCart()      { return JSON.parse(localStorage.getItem('capanza_cart') || '[]'); }
function getWishlist()  { return JSON.parse(localStorage.getItem('capanza_wishlist') || '[]'); }
function getRecent()    { return JSON.parse(localStorage.getItem('capanza_recent') || '[]'); }

function saveProducts(p)  { localStorage.setItem('capanza_products', JSON.stringify(p)); }
function saveCart(c)      { localStorage.setItem('capanza_cart', JSON.stringify(c)); }
function saveWishlist(w)  { localStorage.setItem('capanza_wishlist', JSON.stringify(w)); }
function saveRecent(r)    { localStorage.setItem('capanza_recent', JSON.stringify(r)); }

/* ===== الكارت ===== */
function addToCart(productId, size, color, qty = 1) {
  const products = getProducts();
  const product  = products.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(i => i.productId === productId && i.size === size && i.color === color);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ productId, size, color, qty, addedAt: Date.now() });
  }
  saveCart(cart);
  updateCartCount();
  showToast(`✅ تمت إضافة "${product.name}" إلى السلة`);
}

function removeFromCart(productId, size, color) {
  let cart = getCart();
  cart = cart.filter(i => !(i.productId === productId && i.size === size && i.color === color));
  saveCart(cart);
  updateCartCount();
}

function updateCartQty(productId, size, color, delta) {
  const cart = getCart();
  const item = cart.find(i => i.productId === productId && i.size === size && i.color === color);
  if (item) {
    item.qty = Math.max(1, item.qty + delta);
    saveCart(cart);
  }
}

function getCartTotal() {
  const products = getProducts();
  const cart = getCart();
  return cart.reduce((total, item) => {
    const p = products.find(p => p.id === item.productId);
    return total + (p ? p.price * item.qty : 0);
  }, 0);
}

function getCartCount() {
  return getCart().reduce((n, i) => n + i.qty, 0);
}

function updateCartCount() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.classList.toggle('visible', count > 0);
  });
}

/* ===== الويشلست ===== */
function toggleWishlist(productId) {
  let wishlist = getWishlist();
  const idx = wishlist.indexOf(productId);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast('💔 تمت الإزالة من المفضلة');
  } else {
    wishlist.push(productId);
    showToast('❤️ تمت الإضافة إلى المفضلة');
  }
  saveWishlist(wishlist);
  return wishlist.includes(productId);
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

/* ===== المشاهدة الأخيرة ===== */
function addToRecent(productId) {
  let recent = getRecent();
  recent = recent.filter(id => id !== productId);
  recent.unshift(productId);
  recent = recent.slice(0, 6);
  saveRecent(recent);
}

/* ===== إشعار Toast ===== */
function showToast(msg, type = 'success') {
  const container = document.querySelector('.toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '🛒' : type === 'error' ? '❌' : 'ℹ️'}</span>
    <span class="toast-msg">${msg}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('exit');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* ===== بناء بطاقة المنتج ===== */
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function createProductCard(product, index = 0) {
  const inWishlist = isInWishlist(product.id);
  const stockStatus = product.stock === 0 ? 'out-stock' : product.stock <= 5 ? 'low-stock' : 'in-stock';
  const stockLabel  = product.stock === 0 ? 'نفد المخزون' : product.stock <= 5 ? `${product.stock} قطع متبقية` : 'متوفر';

  const badgeHTML = product.badge
    ? `<span class="badge badge-${product.badgeType}">${product.badge}</span>`
    : '';

  const discountHTML = product.discount > 0
    ? `<span class="price-old">${product.oldPrice}₪</span>
       <span class="price-discount">-${product.discount}%</span>`
    : '';

  return `
    <div class="product-card reveal reveal-delay-${(index % 4) + 1}" data-id="${product.id}">
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-badges">${badgeHTML}</div>
        <div class="product-actions">
          <button class="product-action-btn wishlist-btn ${inWishlist ? 'wishlist-active' : ''}"
                  onclick="handleWishlist(${product.id}, this)" title="المفضلة">
            ${inWishlist ? '❤️' : '🤍'}
          </button>
          <a href="product.html?id=${product.id}" class="product-action-btn" title="عرض المنتج">👁️</a>
        </div>
      </div>
      <div class="product-info">
        <div class="product-club">${product.club}</div>
        <a href="product.html?id=${product.id}">
          <h3 class="product-name">${product.name}</h3>
        </a>
        <div class="product-rating">
          <span class="stars">${renderStars(product.rating)}</span>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-prices">
          <span class="price-current">${product.price}₪</span>
          ${discountHTML}
        </div>
        <div class="product-stock">
          <span class="stock-dot ${stockStatus}"></span>${stockLabel}
        </div>
        <button class="product-add-btn" onclick="quickAddToCart(${product.id})"
                ${product.stock === 0 ? 'disabled' : ''}>
          🛒 ${product.stock === 0 ? 'نفد المخزون' : 'أضف للسلة'}
        </button>
      </div>
    </div>`;
}

function quickAddToCart(productId) {
  const product = getProducts().find(p => p.id === productId);
  if (!product || product.stock === 0) return;
  const size  = product.sizes[0] || 'موحد';
  const color = product.colors[0] || '#FFFFFF';
  addToCart(productId, size, color, 1);
}

function handleWishlist(productId, btn) {
  const active = toggleWishlist(productId);
  btn.classList.toggle('wishlist-active', active);
  btn.innerHTML = active ? '❤️' : '🤍';
}

/* ===== شاشة التحميل ===== */
function initLoadingScreen() {
  const screen = document.getElementById('loading-screen');
  if (!screen) return;
  setTimeout(() => screen.classList.add('hidden'), 1800);
}

/* ===== شريط التنقل ===== */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
    document.querySelector('.back-to-top')?.classList.toggle('visible', window.scrollY > 400);
  });

  // تفعيل الرابط النشط
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // القائمة للموبايل
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      const spans = toggle.querySelectorAll('span');
      spans[0].style.transform = mobileNav.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : '';
      spans[1].style.opacity   = mobileNav.classList.contains('open') ? '0' : '1';
      spans[2].style.transform = mobileNav.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : '';
    });
  }

  // البحث Overlay
  const searchBtn     = document.querySelector('.nav-search-btn');
  const searchOverlay = document.querySelector('.search-overlay');
  const searchClose   = document.querySelector('.search-close');
  const searchInput   = document.querySelector('.search-overlay input');

  if (searchBtn && searchOverlay) {
    searchBtn.addEventListener('click', () => {
      searchOverlay.classList.add('open');
      setTimeout(() => searchInput?.focus(), 200);
    });
    searchClose?.addEventListener('click', () => searchOverlay.classList.remove('open'));
    searchOverlay.addEventListener('click', e => {
      if (e.target === searchOverlay) searchOverlay.classList.remove('open');
    });

    searchInput?.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const q = searchInput.value.trim();
        if (q) window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
      }
    });
  }
}

/* ===== Reveal on Scroll ===== */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ===== زر أعلى الصفحة ===== */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ===== واتساب ===== */
function initWhatsApp() {
  const btn = document.querySelector('.whatsapp-float');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.open('https://wa.me/970599000000?text=مرحباً، أريد الاستفسار عن منتجاتكم', '_blank');
  });
}

/* =================================================
   صفحة الرئيسية
   ================================================= */
function initHomePage() {
  if (!document.querySelector('.hero')) return;

  const products = getProducts();

  // الفئات
  const catGrid = document.getElementById('categories-grid');
  if (catGrid) {
    const categories = [
      { icon: '👕', name: 'قمصان الأندية', key: 'قمصان' },
      { icon: '🏋️', name: 'ملابس التدريب', key: 'ملابس تدريب' },
      { icon: '🧣', name: 'بضائع المشجعين', key: 'بضائع المشجعين' },
      { icon: '⚽', name: 'الإكسسوارات', key: 'إكسسوارات' }
    ];
    catGrid.innerHTML = categories.map(cat => {
      const count = products.filter(p => p.category === cat.key).length;
      return `
        <div class="category-card reveal" onclick="window.location.href='shop.html?cat=${encodeURIComponent(cat.key)}'">
          <div class="category-icon">${cat.icon}</div>
          <div class="category-name">${cat.name}</div>
          <div class="category-count">${count} منتج</div>
        </div>`;
    }).join('');
  }

  // المنتجات المميزة
  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    const featured = products.filter(p => p.featured).slice(0, 4);
    featuredGrid.innerHTML = featured.map((p, i) => createProductCard(p, i)).join('');
  }

  // الأكثر مبيعاً
  const bestGrid = document.getElementById('bestsellers-grid');
  if (bestGrid) {
    const best = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4);
    bestGrid.innerHTML = best.map((p, i) => createProductCard(p, i)).join('');
  }

  // وصل حديثاً
  const newGrid = document.getElementById('new-arrivals-grid');
  if (newGrid) {
    const newArr = products.filter(p => p.isNew).slice(0, 4);
    newGrid.innerHTML = newArr.map((p, i) => createProductCard(p, i)).join('');
  }

  // عداد الأبطال
  animateHeroCounters();

  // النشرة البريدية
  const nlForm = document.querySelector('.newsletter-form');
  if (nlForm) {
    nlForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = nlForm.querySelector('input[type="email"]').value;
      if (email) {
        showToast('✅ تم اشتراكك في النشرة البريدية!');
        nlForm.reset();
      }
    });
  }

  setTimeout(initReveal, 100);
}

function animateHeroCounters() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.count);
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      counter.textContent = Math.floor(current).toLocaleString('ar-EG') + (counter.dataset.suffix || '');
    }, 16);
  });
}

/* =================================================
   صفحة المتجر
   ================================================= */
function initShopPage() {
  const shopMain = document.getElementById('shop-products');
  if (!shopMain) return;

  const params     = new URLSearchParams(window.location.search);
  let searchQuery  = params.get('q') || '';
  let activeClub   = params.get('club') || 'الكل';
  let activeCat    = params.get('cat') || 'الكل';
  let sortOrder    = 'popular';

  // تعبئة الفلاتر
  const shopSearchInput = document.getElementById('shop-search-input');
  if (shopSearchInput && searchQuery) shopSearchInput.value = searchQuery;

  function renderShop() {
    let products = getProducts();

    if (searchQuery) {
      products = products.filter(p =>
        p.name.includes(searchQuery) ||
        p.club.includes(searchQuery) ||
        p.category.includes(searchQuery)
      );
    }
    if (activeClub !== 'الكل') {
      products = products.filter(p => p.club === activeClub);
    }
    if (activeCat !== 'الكل') {
      products = products.filter(p => p.category === activeCat);
    }

    switch (sortOrder) {
      case 'price-asc':  products.sort((a,b) => a.price - b.price); break;
      case 'price-desc': products.sort((a,b) => b.price - a.price); break;
      case 'rating':     products.sort((a,b) => b.rating - a.rating); break;
      case 'newest':     products.sort((a,b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case 'popular':    products.sort((a,b) => b.reviews - a.reviews); break;
    }

    const countEl = document.getElementById('shop-count');
    if (countEl) countEl.textContent = `${products.length} منتج`;

    if (products.length === 0) {
      shopMain.innerHTML = `
        <div class="empty-cart" style="padding:60px 20px; text-align:center;">
          <div style="font-size:4rem;margin-bottom:16px;">🔍</div>
          <h3>لم يتم العثور على منتجات</h3>
          <p style="color:var(--white-50);margin-top:8px;">جرّب تغيير كلمة البحث أو الفلاتر</p>
        </div>`;
    } else {
      shopMain.innerHTML = products.map((p, i) => createProductCard(p, i)).join('');
    }
    setTimeout(initReveal, 50);
  }

  // فلاتر الأندية
  document.querySelectorAll('.club-filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.club-filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeClub = chip.dataset.club;
      renderShop();
    });
    if (chip.dataset.club === activeClub) chip.classList.add('active');
  });

  // فلاتر الفئات
  document.querySelectorAll('.cat-filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.cat-filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeCat = chip.dataset.cat;
      renderShop();
    });
    if (chip.dataset.cat === activeCat) chip.classList.add('active');
  });

  // الترتيب
  const sortSel = document.getElementById('sort-select');
  if (sortSel) {
    sortSel.addEventListener('change', () => {
      sortOrder = sortSel.value;
      renderShop();
    });
  }

  // البحث
  let searchTimer;
  if (shopSearchInput) {
    shopSearchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        searchQuery = shopSearchInput.value.trim();
        renderShop();
      }, 300);
    });
  }

  renderShop();
}

/* =================================================
   صفحة المنتج
   ================================================= */
function initProductPage() {
  const productDetail = document.getElementById('product-detail');
  if (!productDetail) return;

  const params    = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'));
  const products  = getProducts();
  const product   = products.find(p => p.id === productId);

  if (!product) {
    productDetail.innerHTML = `
      <div style="text-align:center;padding:80px 20px;">
        <div style="font-size:4rem;margin-bottom:16px;">❌</div>
        <h2>المنتج غير موجود</h2>
        <a href="shop.html" class="btn btn-primary" style="margin-top:20px;">العودة للمتجر</a>
      </div>`;
    return;
  }

  addToRecent(productId);

  let selectedSize  = product.sizes[0];
  let selectedColor = product.colors[0];
  let qty = 1;

  // SEO العنوان
  document.title = `${product.name} | Capanza.ps`;

  const discountHTML = product.discount > 0
    ? `<span class="detail-price-old">${product.oldPrice}₪</span>
       <span class="detail-price-discount">-${product.discount}%</span>`
    : '';

  const sizesHTML = product.sizes.map(s =>
    `<button class="size-btn ${s === selectedSize ? 'active' : ''}"
             onclick="selectSize('${s}', this)">${s}</button>`
  ).join('');

  const colorsHTML = product.colors.map(c =>
    `<button class="color-btn ${c === selectedColor ? 'active' : ''}"
             style="background:${c};border-color:${c === selectedColor ? '#fff' : 'transparent'}"
             onclick="selectColor('${c}', this)"></button>`
  ).join('');

  const imagesHTML = product.images.map((img, i) =>
    `<div class="gallery-thumb ${i === 0 ? 'active' : ''}" onclick="switchImage('${img}', this)">
       <img src="${img}" alt="${product.name}">
     </div>`
  ).join('');

  productDetail.innerHTML = `
    <div class="product-layout">
      <div class="gallery-section">
        <div class="gallery-main" id="gallery-main">
          <img src="${product.image}" alt="${product.name}" id="main-img">
        </div>
        <div class="gallery-thumbs">${imagesHTML}</div>
      </div>
      <div class="product-info-section">
        <div class="product-detail-club">${product.club} · ${product.category}</div>
        <h1 class="product-detail-name">${product.name}</h1>
        <div class="product-detail-rating">
          <span class="stars">${renderStars(product.rating)}</span>
          <span style="color:var(--white-80);font-size:0.9rem;">${product.rating}</span>
          <span style="color:var(--white-50);font-size:0.85rem;">(${product.reviews} تقييم)</span>
          <span class="stock-dot ${product.stock > 0 ? 'in-stock' : 'out-stock'}" style="margin-right:8px;"></span>
          <span style="font-size:0.85rem;color:var(--white-50);">${product.stock > 0 ? 'متوفر في المخزون' : 'نفد المخزون'}</span>
        </div>
        <div class="product-detail-price">
          <span class="detail-price-current">${product.price}₪</span>
          ${discountHTML}
        </div>
        <p class="product-detail-desc">${product.description}</p>

        <div class="option-label">المقاس: <span id="selected-size-label" style="color:var(--green)">${selectedSize}</span></div>
        <div class="size-options">${sizesHTML}</div>

        <div class="option-label">اللون:</div>
        <div class="color-options">${colorsHTML}</div>

        <div class="option-label">الكمية:</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(-1)">−</button>
          <span class="qty-value" id="qty-display">1</span>
          <button class="qty-btn" onclick="changeQty(1)">+</button>
        </div>

        <div class="product-detail-actions">
          <button class="btn btn-primary btn-lg" onclick="addToCartFromPage(${product.id})">
            🛒 أضف إلى السلة
          </button>
          <a class="btn btn-whatsapp btn-lg" href="${buildWhatsAppLink(product, selectedSize, qty)}"
             id="wa-link" target="_blank">
            📱 اطلب عبر واتساب
          </a>
        </div>

        <div class="product-features">
          <div class="feature-item"><span class="feature-icon">🚚</span> شحن مجاني للطلبات فوق ₪299</div>
          <div class="feature-item"><span class="feature-icon">↩️</span> إمكانية الإرجاع خلال 14 يوم</div>
          <div class="feature-item"><span class="feature-icon">🔒</span> دفع آمن ومشفر</div>
          <div class="feature-item"><span class="feature-icon">✅</span> منتج أصلي مضمون</div>
        </div>
      </div>
    </div>`;

  // المنتجات المرتبطة
  const relatedGrid = document.getElementById('related-grid');
  if (relatedGrid) {
    const related = products
      .filter(p => p.id !== productId && (p.club === product.club || p.category === product.category))
      .slice(0, 4);
    relatedGrid.innerHTML = related.map((p, i) => createProductCard(p, i)).join('');
  }

  // Store references for functions
  window._currentProduct = product;
  window._selectedSize   = selectedSize;
  window._selectedColor  = selectedColor;
  window._qty            = qty;

  setTimeout(initReveal, 100);
}

function switchImage(src, thumb) {
  document.getElementById('main-img').src = src;
  document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

function selectSize(size, btn) {
  window._selectedSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const label = document.getElementById('selected-size-label');
  if (label) label.textContent = size;
  updateWALink();
}

function selectColor(color, btn) {
  window._selectedColor = color;
  document.querySelectorAll('.color-btn').forEach(b => {
    b.style.borderColor = 'transparent'; b.classList.remove('active');
  });
  btn.style.borderColor = '#fff';
  btn.classList.add('active');
}

function changeQty(delta) {
  window._qty = Math.max(1, (window._qty || 1) + delta);
  const display = document.getElementById('qty-display');
  if (display) display.textContent = window._qty;
  updateWALink();
}

function updateWALink() {
  const p = window._currentProduct;
  if (!p) return;
  const link = document.getElementById('wa-link');
  if (link) link.href = buildWhatsAppLink(p, window._selectedSize || p.sizes[0], window._qty || 1);
}

function buildWhatsAppLink(product, size, qty) {
  const total = product.price * qty;
  const msg = encodeURIComponent(
    `مرحباً Capanza.ps! أريد طلب:\n` +
    `📦 المنتج: ${product.name}\n` +
    `📏 المقاس: ${size}\n` +
    `🔢 الكمية: ${qty}\n` +
    `💰 الإجمالي: ${total}₪\n\n` +
    `يرجى تأكيد توفر المنتج. شكراً!`
  );
  return `https://wa.me/970599000000?text=${msg}`;
}

function addToCartFromPage(productId) {
  const size  = window._selectedSize  || getProducts().find(p => p.id === productId)?.sizes[0];
  const color = window._selectedColor || getProducts().find(p => p.id === productId)?.colors[0];
  const qty   = window._qty || 1;
  addToCart(productId, size, color, qty);
}

/* =================================================
   صفحة السلة
   ================================================= */
function initCartPage() {
  const cartContent = document.getElementById('cart-content');
  if (!cartContent) return;
  renderCartPage();
}

function renderCartPage() {
  const cartContent = document.getElementById('cart-content');
  const cart = getCart();
  const products = getProducts();

  if (cart.length === 0) {
    cartContent.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <h2>سلة التسوق فارغة</h2>
        <p>لم تقم بإضافة أي منتجات بعد</p>
        <a href="shop.html" class="btn btn-primary">تصفح المنتجات</a>
      </div>`;
    return;
  }

  const subtotal  = getCartTotal();
  const shipping  = subtotal >= 299 ? 0 : 25;
  const total     = subtotal + shipping;

  const itemsHTML = cart.map(item => {
    const p = products.find(pr => pr.id === item.productId);
    if (!p) return '';
    const itemTotal = p.price * item.qty;
    return `
      <div class="cart-item" id="cart-item-${p.id}-${item.size}">
        <div class="cart-item-info">
          <div class="cart-item-img">
            <img src="${p.image}" alt="${p.name}">
          </div>
          <div>
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-meta">المقاس: ${item.size} | ${p.club}</div>
          </div>
        </div>
        <div class="cart-item-price">${p.price}₪</div>
        <div>
          <div class="cart-qty-ctrl">
            <button class="cart-qty-btn"
                    onclick="updateQty(${p.id},'${item.size}','${item.color}',-1)">−</button>
            <span class="cart-qty-num">${item.qty}</span>
            <button class="cart-qty-btn"
                    onclick="updateQty(${p.id},'${item.size}','${item.color}',1)">+</button>
          </div>
        </div>
        <div class="cart-item-total">${itemTotal}₪</div>
        <button class="cart-remove-btn"
                onclick="removeItem(${p.id},'${item.size}','${item.color}')">🗑️</button>
      </div>`;
  }).join('');

  const waMsg = encodeURIComponent(
    'مرحباً Capanza.ps! أريد إتمام طلبي:\n\n' +
    cart.map(item => {
      const p = products.find(pr => pr.id === item.productId);
      return p ? `• ${p.name} - مقاس ${item.size} × ${item.qty} = ${p.price * item.qty}₪` : '';
    }).filter(Boolean).join('\n') +
    `\n\n💰 الإجمالي: ${total}₪\n\nيرجى تأكيد الطلب. شكراً!`
  );

  cartContent.innerHTML = `
    <div class="cart-layout">
      <div>
        <div class="cart-items-wrap">
          <div class="cart-header-row">
            <span>المنتج</span>
            <span>السعر</span>
            <span>الكمية</span>
            <span>الإجمالي</span>
            <span></span>
          </div>
          ${itemsHTML}
        </div>
        <div style="display:flex;gap:12px;margin-top:20px;">
          <a href="shop.html" class="btn btn-outline">← متابعة التسوق</a>
          <button class="btn btn-outline" onclick="clearCart()" style="color:var(--red);border-color:var(--red)">
            🗑️ إفراغ السلة
          </button>
        </div>
      </div>

      <div class="cart-summary">
        <div class="cart-summary-title">ملخص الطلب</div>
        <div class="summary-row"><span>المجموع الفرعي</span><span>${subtotal}₪</span></div>
        <div class="summary-row">
          <span>رسوم الشحن</span>
          <span>${shipping === 0 ? '<span style="color:var(--green)">مجاني</span>' : shipping + '₪'}</span>
        </div>
        ${shipping > 0 ? `<div style="font-size:0.78rem;color:var(--white-50);padding:6px 0;">
          أضف ${299 - subtotal}₪ للحصول على شحن مجاني</div>` : ''}
        <div class="coupon-row">
          <input class="coupon-input" placeholder="كود الخصم" id="coupon-input">
          <button class="btn btn-outline btn-sm" onclick="applyCoupon()">تطبيق</button>
        </div>
        <div class="summary-total">
          <span class="label">الإجمالي</span>
          <span class="value">${total}₪</span>
        </div>
        <a class="btn btn-whatsapp btn-lg" style="width:100%;margin-top:16px;text-align:center;display:flex;align-items:center;justify-content:center;gap:8px;"
           href="https://wa.me/970599000000?text=${waMsg}" target="_blank">
          📱 إتمام الطلب عبر واتساب
        </a>
        <div style="text-align:center;margin-top:12px;color:var(--white-50);font-size:0.78rem;">
          🔒 دفع آمن ومشفر · التوصيل خلال 3-5 أيام
        </div>
      </div>
    </div>`;
}

function updateQty(productId, size, color, delta) {
  updateCartQty(productId, size, color, delta);
  updateCartCount();
  renderCartPage();
}

function removeItem(productId, size, color) {
  removeFromCart(productId, size, color);
  updateCartCount();
  renderCartPage();
}

function clearCart() {
  saveCart([]);
  updateCartCount();
  renderCartPage();
  showToast('🗑️ تم إفراغ السلة');
}

function applyCoupon() {
  const code = document.getElementById('coupon-input')?.value.trim().toUpperCase();
  const codes = { 'CAPANZA10': 10, 'FOOTBALL20': 20, 'WELCOME15': 15 };
  if (codes[code]) {
    showToast(`🎉 تم تطبيق خصم ${codes[code]}%!`);
  } else {
    showToast('❌ كود الخصم غير صالح', 'error');
  }
}

/* =================================================
   لوحة الإدارة
   ================================================= */
function initAdminPage() {
  const adminLayout = document.querySelector('.admin-layout');
  if (!adminLayout) return;

  // التنقل بين الصفحات
  document.querySelectorAll('.admin-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const target = item.dataset.page;
      document.querySelectorAll('.admin-nav-item').forEach(i => i.classList.remove('active'));
      document.querySelectorAll('.admin-page').forEach(p => p.classList.remove('active'));
      item.classList.add('active');
      document.getElementById('admin-' + target)?.classList.add('active');
    });
  });

  renderAdminStats();
  renderAdminProductsTable();
  initAdminForm();
}

function renderAdminStats() {
  const products = getProducts();
  const cart = getCart();

  const totalProducts = products.length;
  const totalValue    = products.reduce((s, p) => s + p.price, 0);
  const lowStock      = products.filter(p => p.stock <= 5).length;
  const wishlistCount = getWishlist().length;

  const statsEl = document.getElementById('admin-stats');
  if (!statsEl) return;
  statsEl.innerHTML = `
    <div class="admin-stat-card">
      <div class="admin-stat-val">${totalProducts}</div>
      <div class="admin-stat-label">إجمالي المنتجات</div>
      <div class="admin-stat-trend">↑ نشط</div>
    </div>
    <div class="admin-stat-card">
      <div class="admin-stat-val">${totalValue.toLocaleString('ar-EG')}₪</div>
      <div class="admin-stat-label">قيمة المخزون</div>
      <div class="admin-stat-trend">المجموع الكلي</div>
    </div>
    <div class="admin-stat-card">
      <div class="admin-stat-val">${lowStock}</div>
      <div class="admin-stat-label">منتجات منخفضة المخزون</div>
      <div class="admin-stat-trend" style="color:var(--yellow)">⚠ تحتاج مراجعة</div>
    </div>
    <div class="admin-stat-card">
      <div class="admin-stat-val">${wishlistCount}</div>
      <div class="admin-stat-label">في المفضلة</div>
      <div class="admin-stat-trend">❤️ عناصر محفوظة</div>
    </div>`;
}

function renderAdminProductsTable() {
  const tbody = document.getElementById('admin-products-tbody');
  if (!tbody) return;

  const products = getProducts();
  tbody.innerHTML = products.map(p => `
    <tr>
      <td><img src="${p.image}" alt="${p.name}" class="admin-product-thumb"></td>
      <td><strong>${p.name}</strong></td>
      <td>${p.club}</td>
      <td>${p.category}</td>
      <td style="color:var(--green)">${p.price}₪</td>
      <td>
        <span style="color:${p.stock > 5 ? 'var(--green)' : p.stock > 0 ? 'var(--yellow)' : 'var(--red)'}">
          ${p.stock}
        </span>
      </td>
      <td><span class="status-badge ${p.featured ? 'status-active' : 'status-inactive'}">${p.featured ? 'مميز' : 'عادي'}</span></td>
      <td>
        <div class="admin-action-btns">
          <button class="admin-edit-btn" onclick="editProduct(${p.id})">✏️ تعديل</button>
          <button class="admin-delete-btn" onclick="deleteProduct(${p.id})">🗑️ حذف</button>
        </div>
      </td>
    </tr>`).join('');
}

function initAdminForm() {
  const form = document.getElementById('admin-product-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const products = getProducts();
    const editId = parseInt(form.dataset.editId);

    const newProduct = {
      id:          editId || Date.now(),
      name:        form.querySelector('#f-name').value,
      club:        form.querySelector('#f-club').value,
      category:    form.querySelector('#f-category').value,
      price:       parseFloat(form.querySelector('#f-price').value),
      oldPrice:    parseFloat(form.querySelector('#f-old-price').value) || null,
      discount:    parseInt(form.querySelector('#f-discount').value) || 0,
      stock:       parseInt(form.querySelector('#f-stock').value),
      description: form.querySelector('#f-desc').value,
      sizes:       form.querySelector('#f-sizes').value.split(',').map(s => s.trim()),
      colors:      ['#FFFFFF'],
      image:       form.querySelector('#f-image').value || 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&q=80',
      images:      [form.querySelector('#f-image').value || 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&q=80'],
      rating:      4.5,
      reviews:     0,
      badge:       form.querySelector('#f-badge').value || null,
      badgeType:   'new',
      featured:    form.querySelector('#f-featured').checked,
      isNew:       true
    };

    if (editId) {
      const idx = products.findIndex(p => p.id === editId);
      if (idx > -1) products[idx] = newProduct;
      showToast('✅ تم تحديث المنتج بنجاح');
    } else {
      products.push(newProduct);
      showToast('✅ تم إضافة المنتج بنجاح');
    }

    saveProducts(products);
    form.reset();
    delete form.dataset.editId;
    document.getElementById('form-submit-btn').textContent = 'إضافة المنتج';
    renderAdminProductsTable();
    renderAdminStats();
  });
}

function editProduct(id) {
  const product = getProducts().find(p => p.id === id);
  if (!product) return;

  // الانتقال لصفحة الإضافة
  document.querySelectorAll('.admin-nav-item').forEach(i => i.classList.remove('active'));
  document.querySelectorAll('.admin-page').forEach(p => p.classList.remove('active'));
  document.querySelector('[data-page="add"]')?.classList.add('active');
  document.getElementById('admin-add')?.classList.add('active');

  const form = document.getElementById('admin-product-form');
  if (!form) return;

  form.querySelector('#f-name').value     = product.name;
  form.querySelector('#f-club').value     = product.club;
  form.querySelector('#f-category').value = product.category;
  form.querySelector('#f-price').value    = product.price;
  form.querySelector('#f-old-price').value= product.oldPrice || '';
  form.querySelector('#f-discount').value = product.discount || '';
  form.querySelector('#f-stock').value    = product.stock;
  form.querySelector('#f-desc').value     = product.description;
  form.querySelector('#f-sizes').value    = product.sizes.join(', ');
  form.querySelector('#f-image').value    = product.image;
  form.querySelector('#f-badge').value    = product.badge || '';
  form.querySelector('#f-featured').checked = product.featured;

  form.dataset.editId = id;
  document.getElementById('form-submit-btn').textContent = 'تحديث المنتج';
  showToast('📝 جاري تعديل المنتج');
}

function deleteProduct(id) {
  if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;
  let products = getProducts();
  products = products.filter(p => p.id !== id);
  saveProducts(products);
  renderAdminProductsTable();
  renderAdminStats();
  showToast('🗑️ تم حذف المنتج');
}

/* =================================================
   المساعد الذكي
   ================================================= */
const AI_RESPONSES = {
  'مرحبا':       'أهلاً وسهلاً! أنا مساعدك الذكي في Capanza.ps 🌟 يمكنني مساعدتك في اختيار القمصان والمقاسات وأي استفسار. كيف يمكنني مساعدتك؟',
  'مرحباً':      'أهلاً بك في Capanza.ps! 🎽 أنا هنا لمساعدتك. هل تبحث عن قميص نادي معين؟',
  'اهلا':        'أهلاً! سعيد بمساعدتك اليوم. هل تبحث عن قميص معين أو تريد عروضنا الحالية؟',
  'ريال مدريد':  'عندنا مجموعة رائعة من قمصان ريال مدريد! 👑 أحدثها قميص الموسم 2024 بسعر 189₪ فقط. هل تريد معرفة المقاسات المتوفرة؟',
  'برشلونة':     'عاشق البلوغرانا؟ 🔵🔴 لدينا قميص برشلونة الكلاسيكي بسعر 175₪. تصميم أيقوني لا يُنسى!',
  'ارسنال':      'يا القانونجرز! 🔴 قميص أرسنال الجديد بسعر 165₪. احجز قبل نفاد الكمية!',
  'مانشستر':     'أزرق ولا أحمر؟ 🔵 لدينا قميص مانشستر سيتي الأبطال بسعر 195₪ مع خصم 19%!',
  'ليفربول':     'أنيو 🔴 قميص الريدز الأيقوني بـ180₪. رمز التاريخ والبطولات!',
  'مقاس':        'للقمصان الرياضية، نوصي بأخذ مقاسك العادي. إذا أردت لبساً أفضح قليلاً فاختر مقاساً أكبر. المقاسات المتوفرة: S, M, L, XL, XXL',
  'سعر':         'أسعارنا تبدأ من 40₪ للإكسسوارات وتصل إلى 420₪ للأحذية. القمصان الرسمية من 165₪ إلى 195₪ 💰',
  'شحن':         'الشحن مجاني للطلبات فوق 299₪ 🚚 وبـ25₪ للطلبات الأقل. التوصيل خلال 3-5 أيام عمل في فلسطين.',
  'ارجاع':       'سياسة الإرجاع: 14 يوم من تاريخ الاستلام ✅ شرط أن يكون المنتج بحالته الأصلية وغير مستخدم.',
  'دفع':         'ندعم الدفع عبر واتساب 📱 ويمكنك الدفع كاش عند الاستلام أو حوالة مصرفية.',
  'عروض':        'عروضنا الحالية 🔥: قميص ريال مدريد خصم 24%، قميص مانشستر سيتي خصم 19%، طقم التدريب خصم 21%! استخدم كود CAPANZA10 لخصم إضافي 10%',
  'خصم':         'لدينا كودات خصم! 🎉 استخدم CAPANZA10 لخصم 10% أو FOOTBALL20 لخصم 20% على طلبك الأول!',
  'توصيل':       'نوصل لجميع مناطق فلسطين 🇵🇸 الضفة الغربية وغزة والقدس. مدة التوصيل 3-5 أيام عمل.',
  'default':     'شكراً على سؤالك! 😊 يمكنني مساعدتك في: اختيار المنتجات، معرفة المقاسات، الأسعار، والشحن. أو تصفح متجرنا مباشرة!'
};

function initAIChat() {
  const chatBtn    = document.querySelector('.ai-chat-btn');
  const chatWindow = document.querySelector('.ai-chat-window');
  const closeBtn   = document.querySelector('.ai-close-btn');
  const sendBtn    = document.querySelector('.ai-send-btn');
  const input      = document.querySelector('.ai-input');
  const messages   = document.querySelector('.ai-messages');

  if (!chatBtn || !chatWindow) return;

  chatBtn.addEventListener('click', () => {
    chatWindow.classList.toggle('open');
    if (chatWindow.classList.contains('open') && messages.children.length === 0) {
      addBotMessage('أهلاً! أنا مساعد Capanza.ps الذكي 🤖⚽\nكيف يمكنني مساعدتك اليوم؟');
    }
  });

  closeBtn?.addEventListener('click', () => chatWindow.classList.remove('open'));

  sendBtn?.addEventListener('click', sendMessage);
  input?.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

  document.querySelectorAll('.ai-quick-reply').forEach(btn => {
    btn.addEventListener('click', () => {
      input.value = btn.textContent;
      sendMessage();
    });
  });

  function sendMessage() {
    const text = input?.value.trim();
    if (!text) return;

    addUserMessage(text);
    input.value = '';

    // محاكاة التفكير
    const typing = document.createElement('div');
    typing.className = 'ai-msg bot';
    typing.innerHTML = '<span class="spinner"></span>';
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
      typing.remove();
      const response = getAIResponse(text);
      addBotMessage(response);
    }, 800 + Math.random() * 600);
  }

  function addBotMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'ai-msg bot';
    msg.innerHTML = `${text}<div class="ai-msg-time">${getCurrentTime()}</div>`;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  function addUserMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'ai-msg user';
    msg.innerHTML = `${text}<div class="ai-msg-time">${getCurrentTime()}</div>`;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  function getAIResponse(text) {
    const lower = text.toLowerCase();
    for (const [key, response] of Object.entries(AI_RESPONSES)) {
      if (lower.includes(key.toLowerCase())) return response;
    }
    // البحث عن منتج
    const products = getProducts();
    const found = products.find(p =>
      p.name.includes(text) || p.club.includes(text) || p.category.includes(text)
    );
    if (found) {
      return `وجدت لك: **${found.name}** بسعر ${found.price}₪ 🎽\n${found.description.substring(0,80)}...\nهل تريد إضافته للسلة؟`;
    }
    return AI_RESPONSES['default'];
  }

  function getCurrentTime() {
    return new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  }
}

/* ===== تهيئة صفحة التواصل ===== */
function initContactPage() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    showToast('✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً');
    form.reset();
  });
}

/* ===== تهيئة النشرة ===== */
function initNewsletter() {
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      showToast('🎉 تم الاشتراك في النشرة البريدية!');
      form.reset();
    });
  });
}

/* ===== تهيئة عامة ===== */
function init() {
  initData();
  initLoadingScreen();
  initNavbar();
  initBackToTop();
  initWhatsApp();
  initAIChat();
  updateCartCount();
  initReveal();

  // تشغيل حسب الصفحة
  initHomePage();
  initShopPage();
  initProductPage();
  initCartPage();
  initAdminPage();
  initContactPage();
  initNewsletter();
}

document.addEventListener('DOMContentLoaded', init);
