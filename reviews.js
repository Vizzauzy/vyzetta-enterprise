/* ============================================================
   VYZETTA COFFEE & SPACE — Reviews / Rating System
   ============================================================ */

(function () {
  'use strict';

  /* ===== DEMO REVIEW DATA ===== */
  const demoReviews = [
    { name: 'Rani S.',   rating: 5, menuId: 'latte',     text: 'Slow Morning Latte ini beneran bikin pagi jadi lebih tenang. Susunya lembut banget, pas buat ngobrol santai.',      date: '2026-11-28' },
    { name: 'Dimas A.',  rating: 4, menuId: 'aren',      text: 'Kopi Susu Senja enak! Gula arennya pas, nggak terlalu manis. Cocok buat sore-sore.',                                date: '2026-11-27' },
    { name: 'Lina P.',   rating: 5, menuId: 'matcha',    text: 'Cloud Matcha favorite banget! Creamy dan matchanya berasa. Mau balik lagi pasti.',                                   date: '2026-11-26' },
    { name: 'Bayu R.',   rating: 5, menuId: 'together',  text: 'The Together Set worth it banget buat berdua. Dua latte dan croissant, langsung bikin betah.',                       date: '2026-11-25' },
    { name: 'Sari M.',   rating: 4, menuId: 'choco',     text: 'Velvet Chocolate-nya rich dan creamy. Buat yang nggak minum kopi, ini pilihan terbaik.',                              date: '2026-11-24' },
    { name: 'Andi K.',   rating: 5, menuId: 'latte',     text: 'Tempatnya cozy, kopinya enak. Lattenya smooth banget. Bakal jadi langganan nih.',                                    date: '2026-11-23' },
    { name: 'Maya D.',   rating: 4, menuId: 'croissant', text: 'Butter Croissant-nya flaky dan buttery. Mantap banget paired sama kopi senja.',                                      date: '2026-11-22' },
    { name: 'Fajar L.',  rating: 5, menuId: 'matcha',    text: 'Matcha terbaik yang pernah gue coba di Jakarta. Nggak pahit, nggak kemanisan. Perfect.',                              date: '2026-11-21' },
    { name: 'Tina W.',   rating: 3, menuId: 'aren',      text: 'Kopi arennya lumayan enak. Cuma porsinya agak kecil sih. Tapi overall oke lah.',                                     date: '2026-11-20' },
    { name: 'Rizki H.',  rating: 5, menuId: 'together',  text: 'Dateng sama pacar, pesen Together Set. Suasananya romantic, makanannya enak. 10/10.',                                 date: '2026-11-19' },
    { name: 'Dewi N.',   rating: 4, menuId: 'latte',     text: 'Lattenya creamy, tempatnya asik buat nugas. WiFi kenceng lagi. Recommended!',                                        date: '2026-11-18' },
    { name: 'Galih P.',  rating: 5, menuId: 'choco',     text: 'Velvet Chocolate + Butter Croissant = combo sempurna. Harus coba!',                                                  date: '2026-11-17' },
    { name: 'Nita F.',   rating: 4, menuId: 'matcha',    text: 'Cloud Matcha-nya beneran cloud-like. Lembut dan refreshing. Suka banget!',                                           date: '2026-11-16' },
    { name: 'Oscar T.',  rating: 5, menuId: 'aren',      text: 'Ini gue bilang kopi susu aren terenak se-prototype. Hahaha. Semoga beneran buka ya!',                                date: '2026-11-15' },
    { name: 'Putri A.',  rating: 4, menuId: 'croissant', text: 'Croissant-nya crispy di luar, lembut di dalam. Classic tapi well-executed.',                                          date: '2026-11-14' },
    { name: 'Budi S.',   rating: 5, menuId: 'latte',     text: 'Slow Morning Latte beneran bikin slow down. Aromanya harum, rasanya smooth.',                                        date: '2026-11-13' },
    { name: 'Clara J.',  rating: 3, menuId: 'choco',     text: 'Cokelatnya enak tapi agak terlalu manis buat selera gue. Mungkin bisa less sugar.',                                  date: '2026-11-12' },
    { name: 'Hendra M.', rating: 5, menuId: 'together',  text: 'Perfect buat double date! Porsinya pas, harganya worth it. Suasananya juga mendukung.',                              date: '2026-11-11' },
    { name: 'Intan R.',  rating: 4, menuId: 'matcha',    text: 'Matcha latte paling creamy yang pernah aku coba. Grade matchanya premium banget.',                                    date: '2026-11-10' },
    { name: 'Kevin L.',  rating: 5, menuId: 'aren',      text: 'Gula aren dari mana nih? Enak banget! Kopi + aren = match made in heaven.',                                          date: '2026-11-09' },
    { name: 'Lisa Q.',   rating: 4, menuId: 'latte',     text: 'Lattenya standar tinggi. Art-nya juga bagus. Barista-nya friendly.',                                                 date: '2026-11-08' },
    { name: 'Mira K.',   rating: 5, menuId: 'croissant', text: 'Croissant paling enak! Butter-nya premium. Langsung pesen dua.',                                                     date: '2026-11-07' },
    { name: 'Nando B.',  rating: 4, menuId: 'choco',     text: 'Dark chocolate vibes. Rich dan satisfying. Pas buat rainy day.',                                                     date: '2026-11-06' },
    { name: 'Olivia S.', rating: 5, menuId: 'together',  text: 'Datang sama bestie, pesen Together Set. Quality time yang well-spent!',                                              date: '2026-11-05' }
  ];

  // Load user reviews from session
  let userReviews = [];
  try {
    userReviews = JSON.parse(sessionStorage.getItem('vyzetta-reviews') || '[]');
  } catch {}

  function getAllReviews() {
    return [...demoReviews, ...userReviews];
  }

  /* ===== RENDER FUNCTIONS ===== */

  function getMenuName(id) {
    const item = menu.find(x => x.id === id);
    return item ? item.name : 'Menu';
  }

  function starsStr(rating) {
    let s = '';
    for (let i = 0; i < 5; i++) s += i < rating ? '★' : '☆';
    return s;
  }

  function formatDate(dateStr) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const d = new Date(dateStr);
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  }

  function calcStats() {
    const all = getAllReviews();
    if (!all.length) return { avg: 0, total: 0, distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };

    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;
    all.forEach(r => {
      sum += r.rating;
      dist[r.rating] = (dist[r.rating] || 0) + 1;
    });

    return {
      avg: Math.round((sum / all.length) * 10) / 10,
      total: all.length,
      distribution: dist
    };
  }

  function renderReviewsSummary() {
    const stats = calcStats();
    const avgStars = $('#avg-stars');
    const avgScore = $('#avg-score');
    const totalReviews = $('#total-reviews');
    const ratingBars = $('#rating-bars');

    if (!avgStars || !avgScore || !totalReviews || !ratingBars) return;

    avgScore.textContent = stats.avg.toFixed(1);
    avgStars.textContent = starsStr(Math.round(stats.avg));
    avgStars.setAttribute('aria-label', `Rating ${stats.avg} dari 5`);
    totalReviews.textContent = `${stats.total} ulasan`;

    let barsHTML = '';
    for (let i = 5; i >= 1; i--) {
      const count = stats.distribution[i] || 0;
      const pct = stats.total ? Math.round((count / stats.total) * 100) : 0;
      barsHTML += `<div class="rating-bar-row">
        <span class="bar-label">${i}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        <span class="bar-count">${count}</span>
      </div>`;
    }
    ratingBars.innerHTML = barsHTML;
  }

  function renderReviewsList() {
    const list = $('#reviews-list');
    if (!list) return;

    const all = getAllReviews().slice(0, 9); // Show max 9

    list.innerHTML = all.map(r => `
      <div class="review-card">
        <div class="review-header">
          <div class="review-avatar">${r.name.charAt(0)}</div>
          <div class="review-meta">
            <div class="review-name">${r.name}</div>
            <div class="review-date">${formatDate(r.date)}</div>
          </div>
        </div>
        <div class="review-stars">${starsStr(r.rating)}</div>
        ${r.menuId ? `<span class="review-menu-tag">${getMenuName(r.menuId)}</span>` : ''}
        <p class="review-text">${r.text}</p>
      </div>
    `).join('');
  }

  function populateMenuSelect() {
    const select = $('#review-menu');
    if (!select) return;
    select.innerHTML = '<option value="">Pilih menu...</option>';
    menu.forEach(item => {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = item.name;
      select.appendChild(opt);
    });
  }

  /* ===== STAR PICKER ===== */
  let selectedRating = 0;

  document.querySelectorAll('.star-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      const val = parseInt(btn.dataset.star);
      document.querySelectorAll('.star-btn').forEach(b => {
        b.classList.toggle('active', parseInt(b.dataset.star) <= val);
      });
    });

    btn.addEventListener('click', () => {
      selectedRating = parseInt(btn.dataset.star);
      document.querySelectorAll('.star-btn').forEach(b => {
        b.classList.toggle('active', parseInt(b.dataset.star) <= selectedRating);
      });
    });
  });

  // Reset stars on mouse leave
  const starPicker = $('#star-picker');
  if (starPicker) {
    starPicker.addEventListener('mouseleave', () => {
      document.querySelectorAll('.star-btn').forEach(b => {
        b.classList.toggle('active', parseInt(b.dataset.star) <= selectedRating);
      });
    });
  }

  /* ===== SUBMIT REVIEW ===== */
  const reviewForm = $('#review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const error = $('#review-error');
      const text = $('#review-text').value.trim();
      const menuId = $('#review-menu').value;

      if (selectedRating === 0) {
        error.textContent = 'Pilih rating bintang dulu ya.';
        return;
      }
      if (text.length < 10) {
        error.textContent = 'Ulasan minimal 10 karakter.';
        return;
      }

      error.textContent = '';

      // Get user name
      let userName = 'Pengguna';
      if (typeof account === 'function' && account()) {
        userName = account().name;
      }

      const newReview = {
        name: userName,
        rating: selectedRating,
        menuId: menuId || null,
        text: text,
        date: new Date().toISOString().split('T')[0]
      };

      userReviews.unshift(newReview);
      try {
        sessionStorage.setItem('vyzetta-reviews', JSON.stringify(userReviews));
      } catch {}

      // Reset form
      reviewForm.reset();
      selectedRating = 0;
      document.querySelectorAll('.star-btn').forEach(b => b.classList.remove('active'));

      // Re-render
      renderReviewsSummary();
      renderReviewsList();

      if (typeof toast === 'function') {
        toast('Ulasan berhasil dikirim! Terima kasih ☕');
      }
    });
  }

  /* ===== INIT ===== */
  populateMenuSelect();
  renderReviewsSummary();
  renderReviewsList();

})();
