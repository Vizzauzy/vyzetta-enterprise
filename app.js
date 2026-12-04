/* ============================================================
   VYZETTA COFFEE & SPACE — App JS (Rewritten)
   ============================================================ */

const $ = s => document.querySelector(s);
const money = n => 'Rp' + n.toLocaleString('id-ID');

/* ===== MENU DATA ===== */
const menu = [
  { id: 'latte',     name: 'Slow Morning Latte',  cat: 'coffee', price: 28000, desc: 'Espresso dan susu yang lembut. Teman cerita yang sederhana.',       image: 'latte',   tag: 'SIGNATURE' },
  { id: 'aren',      name: 'Kopi Susu Senja',      cat: 'coffee', price: 25000, desc: 'Espresso, susu, dan gula aren dengan rasa yang akrab.',             image: 'iced',    tag: 'COFFEE' },
  { id: 'matcha',    name: 'Cloud Matcha',          cat: 'non',    price: 30000, desc: 'Matcha dan susu creamy untuk jeda yang lebih tenang.',              image: 'matcha',  tag: 'NON-COFFEE' },
  { id: 'choco',     name: 'Velvet Chocolate',      cat: 'non',    price: 28000, desc: 'Cokelat dan susu, untuk kamu yang ingin selain kopi.',              image: 'choco',   tag: 'NON-COFFEE' },
  { id: 'croissant', name: 'Butter Croissant',      cat: 'bites',  price: 22000, desc: 'Pastry berlapis dengan rasa mentega. Pas disandingkan kopi.',       image: 'pastry',  tag: 'LITTLE BITES' },
  { id: 'together',  name: 'The Together Set',      cat: 'bites',  price: 85000, desc: 'Dua latte dan dua croissant. Satu alasan untuk duduk lebih lama.', image: 'table',   tag: 'FOR TWO' }
];

let category = 'all';
let basket = {};

// Restore basket from session
try {
  const saved = JSON.parse(sessionStorage.getItem('vyzetta-basket') || '{}');
  for (const x of menu) {
    if (Number.isInteger(saved[x.id]) && saved[x.id] > 0 && saved[x.id] <= 99) {
      basket[x.id] = saved[x.id];
    }
  }
} catch {}

/* ===== NAVBAR ===== */
// Scroll shadow
const header = $('#main-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// Active nav link highlight
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section, .hero');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      current = section.id || '';
    }
  });
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === '#' + current);
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

// Hamburger menu
const hamburger = $('#hamburger');
const mobileMenu = $('#mobile-menu');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open', isOpen);
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  hamburger.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Mobile auth buttons
$('#mobile-login')?.addEventListener('click', () => {
  hamburger.click();
  if (typeof account === 'function' && account()) {
    $('#profile').showModal();
  } else {
    openAuth('login');
  }
});
$('#mobile-register')?.addEventListener('click', () => {
  hamburger.click();
  openAuth('register');
});

/* ===== RATING DATA (demo) ===== */
// Generate demo ratings for each menu item
const menuRatings = {};
menu.forEach(item => {
  const baseRating = 3.8 + Math.random() * 1.2; // 3.8 - 5.0
  const count = Math.floor(15 + Math.random() * 35); // 15-50
  menuRatings[item.id] = {
    avg: Math.round(baseRating * 10) / 10,
    count: count
  };
});

function starsHTML(rating, maxStars = 5) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.3;
  let html = '';
  for (let i = 0; i < full; i++) html += '★';
  if (half && full < maxStars) html += '★';
  for (let i = full + (half ? 1 : 0); i < maxStars; i++) html += '☆';
  return html;
}

/* ===== RENDER MENU ===== */
function renderMenu() {
  const query = $('#search').value.toLowerCase();
  const items = menu.filter(x =>
    (category === 'all' || x.cat === category) &&
    x.name.toLowerCase().includes(query)
  );

  $('#menu-grid').innerHTML = items.map(x => {
    const rating = menuRatings[x.id];
    return `<article class="menu-card">
      <div class="product-photo photo-${x.image}">
        <img src="assets/coffee/${x.image}.jpg" alt="Foto referensi ${x.name}" loading="lazy">
        <span class="product-tag">${x.tag}</span>
        <small>FOTO REFERENSI</small>
      </div>
      <div class="card-body">
        <div class="product-head">
          <h3>${x.name}</h3>
          <span>${money(x.price)}</span>
        </div>
        <p>${x.desc}</p>
        <div class="card-rating">
          <span class="stars">${starsHTML(rating.avg)}</span>
          <span class="rating-num">${rating.avg}</span>
          <span class="rating-count">(${rating.count})</span>
        </div>
        <div class="menu-card-actions">
          <button class="detail-button" data-detail="${x.id}" aria-label="Detail ${x.name}">Lihat detail</button>
          <button class="add" data-add="${x.id}" aria-label="Tambah ${x.name}">
            <span>Tambahkan</span>
            <b aria-hidden="true">+</b>
          </button>
        </div>
      </div>
    </article>`;
  }).join('');

  $('#empty').hidden = !!items.length;
  $('#menu-count').textContent = `${items.length} menu ditemukan`;

  document.querySelectorAll('[data-detail]').forEach(b =>
    b.onclick = () => showDetail(b.dataset.detail)
  );
  document.querySelectorAll('[data-add]').forEach(b =>
    b.onclick = () => addItem(b.dataset.add)
  );
}

$('#search').oninput = renderMenu;

document.querySelectorAll('[data-filter]').forEach(b =>
  b.onclick = () => {
    category = b.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(x => {
      x.classList.toggle('selected', x === b);
      x.setAttribute('aria-pressed', String(x === b));
    });
    renderMenu();
  }
);

/* ===== CART ===== */
function quote() {
  const subtotal = menu.reduce((n, x) => n + x.price * (basket[x.id] || 0), 0);
  const tier = typeof account === 'function' ? account()?.tier : 'Starter';
  const discount = tier === 'Elite'
    ? Math.min(Math.floor(subtotal * 0.05), 20000)
    : tier === 'Plus'
      ? Math.min(Math.floor(subtotal * 0.03), 10000)
      : 0;
  return { subtotal, discount, total: subtotal - discount };
}

function updateCart() {
  try { sessionStorage.setItem('vyzetta-basket', JSON.stringify(basket)); } catch {}

  const items = menu.filter(x => basket[x.id]);
  const totalCount = Object.values(basket).reduce((a, b) => a + b, 0);

  // Update badge
  const badge = $('#cart-count');
  badge.textContent = totalCount;
  badge.setAttribute('data-zero', totalCount === 0 ? 'true' : 'false');

  // Cart items
  $('#cart-items').innerHTML = items.length
    ? items.map(x => `<div class="cart-row">
        <div>
          <b>${x.name}</b>
          <small>${money(x.price)} / item</small>
        </div>
        <div class="quantity">
          <button data-minus="${x.id}" aria-label="Kurangi ${x.name}">−</button>
          <span>${basket[x.id]}</span>
          <button data-plus="${x.id}" aria-label="Tambah ${x.name}">+</button>
        </div>
      </div>`).join('')
    : '<p class="empty">Keranjangmu masih kosong. Yuk, pilih sesuatu dari menu.</p>';

  // Summary
  const q = quote();
  $('#cart-summary').innerHTML = items.length
    ? `<div class="bill">
        <div>Subtotal <span>${money(q.subtotal)}</span></div>
        <div>Diskon member <span>−${money(q.discount)}</span></div>
        <strong>Total simulasi <span>${money(q.total)}</span></strong>
      </div>`
    : '';

  // ★ FIX: Enable/disable checkout button properly
  const checkoutBtn = $('#checkout');
  checkoutBtn.disabled = !items.length;

  // Re-bind quantity buttons
  document.querySelectorAll('[data-minus]').forEach(b =>
    b.onclick = () => {
      basket[b.dataset.minus]--;
      if (!basket[b.dataset.minus]) delete basket[b.dataset.minus];
      updateCart();
    }
  );
  document.querySelectorAll('[data-plus]').forEach(b =>
    b.onclick = () => addItem(b.dataset.plus)
  );
}

// Open cart
$('#cart-open').onclick = () => {
  $('#order-result').textContent = '';
  updateCart();
  $('#cart').showModal();
};

// ★ FIX: Checkout handler — properly check basket and don't prevent click
$('#checkout').onclick = () => {
  const hasItems = Object.keys(basket).length > 0;
  if (!hasItems) return;

  const q = quote();
  $('#order-result').textContent =
    `Pesanan demo VYC-${Date.now().toString(36).toUpperCase()} dibuat, total ${money(q.total)}. Tidak ada pembayaran atau pengiriman pesanan ke kafe.`;
  basket = {};
  updateCart();
};

// Close dialogs
document.querySelectorAll('.close').forEach(b =>
  b.onclick = () => b.closest('dialog').close()
);

/* ===== RESERVATION ===== */
function localDate() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

let selectedSpot = 'ngobrol';

document.querySelectorAll('.reserve-open').forEach(b =>
  b.onclick = () => {
    $('#reservation-form').reset();
    $('#reserve-spot').value = selectedSpot;
    $('#reservation-form').hidden = false;
    $('#reservation-result').textContent = '';
    $('#reservation-error').textContent = '';
    $('#date').min = localDate();
    $('#reservation').showModal();
  }
);

$('#reservation-form').onsubmit = e => {
  e.preventDefault();
  const date = $('#date').value;
  const time = $('#time').value;
  if ($('#guest').value.trim().length < 2 || !date || !time || !Number.isFinite(new Date(date + 'T' + time).getTime()) || new Date(date + 'T' + time) <= new Date()) {
    $('#reservation-error').textContent = 'Isi nama dan pilih waktu yang belum lewat.';
    return;
  }
  $('#reservation-form').hidden = true;
  $('#reservation-result').textContent =
    `Draft reservasi untuk ${$('#guest').value.trim()}, ${$('#guests').value} orang pada ${date} pukul ${time}, suasana ${$('#reserve-spot').selectedOptions[0].textContent}, berhasil dibuat.${$('#notes').value.trim() ? ' Catatan: ' + $('#notes').value.trim() + '.' : ''} Ini hanya simulasi; meja belum dipesan dan tidak ada data yang dikirim.`;
};

/* ===== SPACE SPOT SELECTOR ===== */
const spotData = {
  ngobrol: {
    title: 'Cerita nggak harus buru-buru.',
    text: 'Konsep meja bersama untuk ngobrol, berbagi camilan, dan ketemu teman.',
    chips: ['Bareng teman', 'Sharing bites']
  },
  nugas: {
    title: 'Satu kopi. Banyak ide.',
    text: 'Konsep sudut untuk membaca, mengerjakan tugas, dan menyusun ide. Wi-Fi serta stopkontak belum dikonfirmasi.',
    chips: ['Fokus sendiri', 'Diskusi kecil']
  },
  santai: {
    title: 'Sendiri juga punya tempat.',
    text: 'Konsep sudut tenang untuk menikmati minuman, membuka buku, atau memberi diri sendiri waktu istirahat.',
    chips: ['Bawa buku', 'Nikmati jeda']
  }
};

document.querySelectorAll('[data-spot]').forEach(b =>
  b.onclick = () => {
    selectedSpot = b.dataset.spot;
    const d = spotData[selectedSpot];
    document.querySelectorAll('[data-spot]').forEach(x => {
      x.classList.toggle('selected', x === b);
      x.setAttribute('aria-pressed', String(x === b));
    });
    $('#spot-description').innerHTML =
      `<h3>${d.title}</h3><p>${d.text}</p>${d.chips.map(c => `<span class="spot-chip">${c}</span>`).join('')}`;
  }
);

/* ===== HELPERS ===== */
function addItem(id) {
  if ((basket[id] || 0) >= 99) {
    toast('Maksimal 99 item untuk simulasi.');
    return;
  }
  basket[id] = (basket[id] || 0) + 1;
  $('#order-result').textContent = '';
  updateCart();
  toast('Ditambahkan ke keranjang! ☕');
}

function showDetail(id) {
  const x = menu.find(item => item.id === id);
  const type = x.cat === 'coffee' ? 'Mengandung kopi' : x.cat === 'non' ? 'Non-coffee' : 'Camilan';
  const rating = menuRatings[x.id];

  $('#detail-content').innerHTML = `
    <img class="detail-image" src="assets/coffee/${x.image}.jpg" alt="Foto referensi ${x.name}">
    <div class="eyebrow">${x.tag}</div>
    <h2 id="detail-title">${x.name}</h2>
    <div class="detail-rating">
      <span class="stars">${starsHTML(rating.avg)}</span>
      <span>${rating.avg} (${rating.count} ulasan)</span>
    </div>
    <p>${x.desc}</p>
    <div class="detail-meta">
      <span>${type}</span>
      <span>${x.id === 'together' ? 'Paket untuk berdua' : 'Per porsi'}</span>
    </div>
    <strong class="detail-price">${money(x.price)}</strong>
    <p class="fine">Harga simulasi. Foto referensi; penyajian dan informasi bahan perlu dikonfirmasi saat kafe beroperasi.</p>
    <button class="btn-primary full" id="detail-add">Tambahkan ke keranjang</button>
  `;

  $('#detail-add').onclick = () => {
    addItem(id);
    $('#detail').close();
  };
  $('#detail').showModal();
}

// Set initial aria-pressed
document.querySelectorAll('[data-filter]').forEach(b =>
  b.setAttribute('aria-pressed', String(b.classList.contains('selected')))
);

// Initialize
renderMenu();
updateCart();

// Scroll animations
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries =>
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('reveal');
        observer.unobserve(e.target);
      }
    }), { threshold: 0.12 }
  );
  document.querySelectorAll('.section-heading, .space-copy, .tiers, .visit-info, .reviews-summary, .reviews-list, .write-review-box').forEach(e =>
    observer.observe(e)
  );
}
