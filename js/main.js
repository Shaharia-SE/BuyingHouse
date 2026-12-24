(function () {
  'use strict';
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const header = document.querySelector('.header');

  function setMenu(open) {
    if (open) navMenu.style.setProperty('--nav-top', Math.max(0, header.getBoundingClientRect().bottom) + 'px');
    navMenu.classList.toggle('active', open);
    document.body.classList.toggle('no-scroll', open);
    hamburger.setAttribute('aria-expanded', open);
    const icon = hamburger.querySelector('i');
    icon.classList.toggle('fa-times', open);
    icon.classList.toggle('fa-bars', !open);
  }
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
  document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => setMenu(false)));
  window.addEventListener('resize', () => { if (window.innerWidth > 900) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Header state + back to top
  const backTop = document.getElementById('backTop');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    if (backTop) backTop.classList.toggle('show', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Reveal on scroll
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(el => io.observe(el));
  } else { items.forEach(el => el.classList.add('in')); }

  // Footer year
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  // ---------- PRODUCTS (filter) ----------
  const productGrid = document.getElementById('productGrid');
  const filterButtons = document.getElementById('filterButtons');
  if (productGrid && filterButtons) {
    const products = [
      {"category": "padding", "title": "Hooded Parka", "desc": "Weather-ready parka with hood and flap pockets.", "imgs": ["images/products/padding-01.jpg"]},
      {"category": "padding", "title": "Light Grey Puffer Jacket", "desc": "Channel-quilted padded jacket with zip pockets.", "imgs": ["images/products/padding-02.jpg"]},
      {"category": "padding", "title": "Colour-Block Hooded Puffer", "desc": "Insulated hooded puffer with contrast panels.", "imgs": ["images/products/padding-03.jpg"]},
      {"category": "padding", "title": "Charcoal Puffer Jacket", "desc": "Lightweight down-style jacket, stand collar.", "imgs": ["images/products/padding-04.jpg"]},
      {"category": "padding", "title": "Olive Padded Jacket", "desc": "Smooth-finish padded jacket with zip pockets.", "imgs": ["images/products/padding-05.jpg"]},
      {"category": "padding", "title": "Lightweight Puffer Range", "desc": "Packable puffers in multiple colourways.", "imgs": ["images/products/padding-06.jpg"]},
      {"category": "padding", "title": "Green Quilted Puffer", "desc": "Horizontal-quilted padded jacket.", "imgs": ["images/products/padding-07.jpg"]},
      {"category": "padding", "title": "Quilted Jacket with Sherpa Collar", "desc": "Padded jacket with flap pockets and fleece collar.", "imgs": ["images/products/padding-08.jpg"]},
      {"category": "padding", "title": "Kids Quilted Hooded Jacket", "desc": "Diamond-quilted jacket with contrast trims.", "imgs": ["images/products/padding-09.jpg"]},
      {"category": "padding", "title": "Hooded Padded Jacket", "desc": "Warm hooded jacket with chest detailing.", "imgs": ["images/products/padding-10.jpg"]},
      {"category": "outdoor", "title": "Lightweight Short-Sleeve Jacket", "desc": "Stretch woven top with contrast zip.", "imgs": ["images/products/outdoor-01.jpg"]},
      {"category": "outdoor", "title": "Fleece Hoody Jacket", "desc": "Technical fleece with chest and hand pockets.", "imgs": ["images/products/outdoor-02.jpg"]},
      {"category": "outdoor", "title": "Outdoor Trekking Pants", "desc": "Durable pants with utility pockets.", "imgs": ["images/products/outdoor-03.jpg"]},
      {"category": "outdoor", "title": "Softshell Jacket", "desc": "Wind-resistant softshell with rib-knit hem.", "imgs": ["images/products/outdoor-04.jpg"]},
      {"category": "outdoor", "title": "Softshell Vest", "desc": "Sleeveless layer with zip pockets.", "imgs": ["images/products/outdoor-05.jpg"]},
      {"category": "outdoor", "title": "Lightweight Windbreaker", "desc": "Packable jacket with reflective detail.", "imgs": ["images/products/outdoor-06.jpg"]},
      {"category": "outdoor", "title": "Insulated Bomber Jacket", "desc": "Light-fill bomber with rib cuffs and hem.", "imgs": ["images/products/outdoor-07.jpg"]},
      {"category": "outdoor", "title": "Windshirt", "desc": "Ultralight colour-block wind jacket.", "imgs": ["images/products/outdoor-08.jpg"]},
      {"category": "outdoor", "title": "Women's Fleece Pullover", "desc": "Half-zip fleece with contrast panels.", "imgs": ["images/products/outdoor-09.jpg"]},
      {"category": "rain", "title": "Hooded Rain Jacket", "desc": "Waterproof shell with adjustable hood.", "imgs": ["images/products/rain-01.jpg", "images/products/rain-01-2.jpg"]},
      {"category": "rain", "title": "Colour-Block Rain Jacket", "desc": "Hooded rain jacket with zip pockets.", "imgs": ["images/products/rain-02.jpg"]},
      {"category": "rain", "title": "Sports Rain Jacket", "desc": "Water-resistant jacket with contrast sleeves.", "imgs": ["images/products/rain-03.jpg"]},
      {"category": "rain", "title": "Rain Pants", "desc": "Water-repellent over-trousers.", "imgs": ["images/products/rain-04.jpg"]},
      {"category": "snow", "title": "Kids Ski Jacket", "desc": "Hooded colour-block snow jacket.", "imgs": ["images/products/snow-01.jpg", "images/products/snow-01-2.jpg"]},
      {"category": "snow", "title": "Diagonal Block Ski Jacket", "desc": "Insulated hooded jacket with bold colour-blocking.", "imgs": ["images/products/snow-02.jpg"]},
      {"category": "snow", "title": "Check Hooded Jacket", "desc": "Padded hooded jacket in check print.", "imgs": ["images/products/snow-03.jpg"]},
      {"category": "snow", "title": "Snow Pants", "desc": "Insulated snow pants with zip pocket.", "imgs": ["images/products/snow-04.jpg"]},
      {"category": "snow", "title": "Performance Ski Jacket", "desc": "Technical ski jacket with hood and storm details.", "imgs": ["images/products/snow-05.jpg"]},
      {"category": "snow", "title": "Ski Bib Pants", "desc": "Bib-style ski pants with reinforced hems.", "imgs": ["images/products/snow-06.jpg"]},
      {"category": "snow", "title": "Women's Snow Pants", "desc": "Insulated cargo-style snow pants.", "imgs": ["images/products/snow-07.jpg"]},
      {"category": "swim", "title": "Gradient Stripe Swim Shorts", "desc": "Quick-dry swim shorts with drawcord waist.", "imgs": ["images/products/swim-01.jpg", "images/products/swim-01-2.jpg"]},
      {"category": "swim", "title": "Colour-Block Swim Shorts", "desc": "Two-tone swim shorts with back pocket.", "imgs": ["images/products/swim-02.jpg", "images/products/swim-02-2.jpg"]},
      {"category": "swim", "title": "Printed Swim Shorts", "desc": "All-over print swim shorts with drawcord.", "imgs": ["images/products/swim-03.jpg", "images/products/swim-03-2.jpg"]},
      {"category": "bags", "title": "Printed Backpack", "desc": "Spacious school backpack with front pocket.", "imgs": ["images/products/bags-01.jpg"]},
      {"category": "bags", "title": "Floral Backpack Set", "desc": "Backpack shown from multiple angles.", "imgs": ["images/products/bags-02.jpg"]},
      {"category": "bags", "title": "Floral Mini Handbag", "desc": "Structured handbag with chain strap.", "imgs": ["images/products/bags-03.jpg", "images/products/bags-03-2.jpg"]},
      {"category": "bags", "title": "Polka Dot Handbag", "desc": "Top-handle bag with scarf detail and strap.", "imgs": ["images/products/bags-04.jpg", "images/products/bags-04-2.jpg"]},
      {"category": "bags", "title": "Luggage & Travel Bags", "desc": "Trolley luggage and duffel range.", "imgs": ["images/products/bags-05.jpg"]}
    ];
    const labels = { padding: 'Padding & Down', outdoor: 'Outdoor Wear', rain: 'Rain Wear', snow: 'Snow & Ski', swim: 'Swim Shorts', bags: 'Bags' };
    // ---- lightbox ----
    const lb = document.createElement('div');
    lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Product details');
    lb.innerHTML = '<div class="lb-panel"><button class="lb-close" aria-label="Close"><i class="fas fa-times"></i></button>' +
      '<div class="lb-media"><button class="lb-nav lb-prev" aria-label="Previous product"><i class="fas fa-chevron-left"></i></button><img alt="">' +
      '<button class="lb-nav lb-next" aria-label="Next product"><i class="fas fa-chevron-right"></i></button><div class="lb-thumbs"></div></div>' +
      '<div class="lb-body"><span class="product-tag"></span><h3></h3><p></p><a class="btn" href="contact.html">Request a quote</a></div></div>';
    document.body.appendChild(lb);
    const q = (sel) => lb.querySelector(sel);
    let list = [], idx = 0, lastFocus = null;
    function show(i) {
      idx = (i + list.length) % list.length;
      const p = list[idx];
      q('.lb-media > img').src = p.imgs[0]; q('.lb-media > img').alt = p.title;
      q('h3').textContent = p.title; q('.lb-body p').textContent = p.desc; q('.lb-body .product-tag').textContent = labels[p.category];
      const th = q('.lb-thumbs'); th.innerHTML = '';
      if (p.imgs.length > 1) p.imgs.forEach((src, k) => {
        const b = document.createElement('button'); b.className = k ? '' : 'on'; b.setAttribute('aria-label', 'View ' + (k + 1));
        b.innerHTML = '<img src="' + src + '" alt="">';
        b.addEventListener('click', () => { q('.lb-media > img').src = src; th.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); });
        th.appendChild(b);
      });
    }
    function openLb(i) { lastFocus = document.activeElement; show(i); lb.classList.add('open'); document.body.classList.add('no-scroll'); q('.lb-close').focus(); }
    function closeLb() { lb.classList.remove('open'); document.body.classList.remove('no-scroll'); if (lastFocus) lastFocus.focus(); }
    q('.lb-close').addEventListener('click', closeLb);
    q('.lb-prev').addEventListener('click', () => show(idx - 1));
    q('.lb-next').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1);
    });
    let tx = null;
    lb.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 60) show(idx + (d < 0 ? 1 : -1)); tx = null; });

    function render(items) {
      productGrid.innerHTML = '';
      list = items;
      list.forEach((p, i) => {
        const card = document.createElement('div');
        card.className = 'product-card'; card.tabIndex = 0; card.setAttribute('role', 'button'); card.setAttribute('aria-label', 'View ' + p.title);
        card.style.animationDelay = Math.min(i, 12) * 0.04 + 's';
        const second = p.imgs[1] ? '<img class="alt" src="' + p.imgs[1] + '" alt="" loading="lazy" decoding="async">' : '';
        card.innerHTML = '<div class="product-img' + (second ? ' has-alt' : '') + '">' +
          '<img src="' + p.imgs[0] + '" alt="' + p.title + '" loading="lazy" decoding="async">' + second + '</div>' +
          '<div class="product-info"><h4>' + p.title + '</h4><p>' + p.desc + '</p><span class="product-tag">' + labels[p.category] + '</span></div>';
        card.addEventListener('click', () => openLb(i));
        card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(i); } });
        productGrid.appendChild(card);
      });
    }
    const rangeNote = document.getElementById('rangeNote');
    function setFilter(filter) {
      filterButtons.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
      rangeNote.hidden = true;
      render(filter === 'all' ? products : products.filter(p => p.category === filter));
    }
    filterButtons.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn'); if (!btn) return;
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      setFilter(btn.dataset.filter);
    });

    // ---- capability cards: products.html#<range> shows the photos of that range ----
    const isBottom = p => /\b(pants|shorts)\b/i.test(p.title);
    const ranges = {
      'jackets-outerwear': { name: 'Jackets & Outerwear', match: p => p.category !== 'bags' && !isBottom(p) },
      'woven-garments': { name: 'Woven Garments', match: isBottom },
      'knitwear': { name: 'Knitwear', text: 'Contact us with your knitwear requirements.' },
      'bags-accessories': { filter: 'bags' },
      'customized-sourcing': { name: 'Customized Apparel Sourcing', text: 'We source to your own designs. Here is our full portfolio for reference.', match: () => true },
      'international-trading': { name: 'International Trading Solutions', text: 'Here is the full product range we trade.', match: () => true }
    };
    function showRange(scroll) {
      const key = location.hash.slice(1);
      const range = Object.prototype.hasOwnProperty.call(ranges, key) ? ranges[key] : null;
      if (!range) { setFilter('all'); return; }
      if (range.filter) setFilter(range.filter);
      else {
        setFilter(null);
        render(range.match ? products.filter(range.match) : []);
        const name = document.createElement('strong'); name.textContent = range.name;
        const link = document.createElement('a');
        link.href = range.match ? '#products' : 'contact.html';
        link.textContent = range.match ? 'View all products' : 'Request a quote';
        rangeNote.replaceChildren(name, range.text ? ': ' + range.text + ' ' : ' ', link);
        rangeNote.hidden = false;
      }
      if (scroll) filterButtons.scrollIntoView({ block: 'start' });
    }
    window.addEventListener('hashchange', () => showRange(true));
    // the same card clicked twice does not change the hash
    document.querySelectorAll('a.service-card').forEach(a => a.addEventListener('click', () => { if (a.hash === location.hash) showRange(true); }));
    showRange(false);
    if (location.hash.slice(1) in ranges) window.addEventListener('load', () => showRange(true));
  }

  // ---------- CONTACT FORM (sent by FormSubmit to the address in data-to) ----------
  const form = document.getElementById('inquiryForm');
  if (form) {
    const msg = document.getElementById('formMsg');
    const btn = form.querySelector('button[type="submit"]');
    const btnText = btn.textContent;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (btn.disabled) return;
      const d = new FormData(form);
      const subject = 'Sourcing inquiry from ' + d.get('name');
      const fields = {
        Name: d.get('name'),
        Company: d.get('company') || '-',
        Email: d.get('email'),
        'Product interest': d.get('product'),
        Message: d.get('message')
      };
      btn.disabled = true;
      btn.textContent = 'Sending...';
      msg.textContent = '';
      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), 20000);
      try {
        const res = await fetch('https://formsubmit.co/ajax/' + form.dataset.to, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...fields, _replyto: fields.Email, _subject: subject, _template: 'table', _honey: d.get('_honey') }),
          signal: abort.signal
        });
        const result = await res.json();
        // FormSubmit can answer 200 with success "false", for example before the address is activated
        if (!res.ok || String(result.success) !== 'true') throw new Error(result.message || 'Not sent');
        form.reset();
        msg.textContent = 'Thank you! Your inquiry has been sent. We will get back to you soon.';
      } catch (err) {
        const body = Object.entries(fields).map(([k, v]) => k + ': ' + v).join('\n');
        const link = document.createElement('a');
        link.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        link.textContent = form.dataset.to;
        msg.replaceChildren('Sorry, we could not confirm that your inquiry was sent. Please email us at ', link, '.');
      } finally {
        clearTimeout(timer);
        btn.disabled = false;
        btn.textContent = btnText;
      }
    });
  }
})();
