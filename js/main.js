(function () {
  'use strict';
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const header = document.querySelector('.header');

  function setIcon(open) {
    const icon = hamburger.querySelector('i');
    icon.classList.toggle('fa-times', open);
    icon.classList.toggle('fa-bars', !open);
  }
  hamburger.addEventListener('click', () => setIcon(navMenu.classList.toggle('active')));
  document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => { navMenu.classList.remove('active'); setIcon(false); }));

  // Header shadow + back to top
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 20 ? '0 5px 20px rgba(0,0,0,0.08)' : '0 2px 15px rgba(0,0,0,0.05)';
    if (backTop) backTop.classList.toggle('show', window.scrollY > 600);
  });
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
      { category: 'knit', title: 'Premium Knit Tee', desc: 'Soft combed cotton, 180 GSM.', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format' },
      { category: 'knit', title: 'Knit Polo Shirt', desc: 'Pique knit, breathable finish.', img: 'https://images.unsplash.com/photo-1625910513413-5fc45e89f4b4?w=600&auto=format' },
      { category: 'knit', title: 'Ribbed Knit Top', desc: 'Stretch rib knit for comfort.', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format' },
      { category: 'knit', title: 'Knit Lounge Set', desc: 'Cozy French terry knit.', img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format' },
      { category: 'knit', title: 'Jersey Knit Dress', desc: 'Flowy jersey with soft drape.', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format' },
      { category: 'knit', title: 'Knit Cardigan', desc: 'Fine gauge knit, button front.', img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&auto=format' },
      { category: 'knit', title: 'Knit Leggings', desc: '4-way stretch performance knit.', img: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&auto=format' },
      { category: 'knit', title: 'Knit Baby Romper', desc: 'Organic cotton, gentle on skin.', img: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&auto=format' },
      { category: 'knit', title: 'Knit Activewear', desc: 'Moisture-wicking technical knit.', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&auto=format' },
      { category: 'woven', title: 'Classic Woven Shirt', desc: 'Poplin weave, crisp finish.', img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format' },
      { category: 'woven', title: 'Woven Chino Pants', desc: 'Durable twill weave.', img: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&auto=format' },
      { category: 'woven', title: 'Woven Denim Jacket', desc: 'Rigid denim, timeless style.', img: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format' },
      { category: 'woven', title: 'Woven Blazer', desc: 'Tailored woven construction.', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format' },
      { category: 'woven', title: 'Woven Midi Skirt', desc: 'A-line woven fabric.', img: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&auto=format' },
      { category: 'woven', title: 'Woven Cargo Pants', desc: 'Utility woven with pockets.', img: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&auto=format' },
      { category: 'woven', title: 'Woven Summer Dress', desc: 'Lightweight woven cotton.', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format' },
      { category: 'woven', title: 'Woven Formal Trousers', desc: 'Poly-wool blend weave.', img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format' },
      { category: 'woven', title: 'Woven Overshirt', desc: 'Brushed woven flannel feel.', img: 'https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?w=600&auto=format' },
      { category: 'sweater', title: 'Crew Neck Sweater', desc: 'Warm wool blend knit.', img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&auto=format' },
      { category: 'sweater', title: 'V-Neck Pullover', desc: 'Classic V-neck sweater.', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format' },
      { category: 'sweater', title: 'Cable Knit Sweater', desc: 'Textured cable knit pattern.', img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format' },
      { category: 'sweater', title: 'Turtleneck Sweater', desc: 'Ribbed turtleneck, cozy fit.', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format' },
      { category: 'sweater', title: 'Cardigan Sweater', desc: 'Button-front knit cardigan.', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format' },
      { category: 'sweater', title: 'Chunky Knit Sweater', desc: 'Oversized chunky knit.', img: 'https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?w=600&auto=format' },
      { category: 'sweater', title: 'Fair Isle Sweater', desc: 'Traditional patterned knit.', img: 'https://images.unsplash.com/photo-1625910513413-5fc45e89f4b4?w=600&auto=format' },
      { category: 'sweater', title: 'Cropped Sweater', desc: 'Trendy cropped silhouette.', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format' },
      { category: 'sweater', title: 'Sweater Vest', desc: 'Sleeveless knit layering piece.', img: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&auto=format' }
    ];
    function render(filter) {
      productGrid.innerHTML = '';
      (filter === 'all' ? products : products.filter(p => p.category === filter)).forEach((p, i) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = (i * 0.04) + 's';
        card.innerHTML = '<div class="product-img" style="background-image:url(\'' + p.img + '\')"></div>' +
          '<div class="product-info"><h4>' + p.title + '</h4><p>' + p.desc + '</p><span class="product-tag">' + p.category + '</span></div>';
        productGrid.appendChild(card);
      });
    }
    filterButtons.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn'); if (!btn) return;
      filterButtons.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    });
    render('all');
  }

  // ---------- CONTACT FORM (opens visitor's email app) ----------
  const form = document.getElementById('inquiryForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const subject = 'Sourcing inquiry from ' + (d.get('name') || '');
      const body = [
        'Name: ' + d.get('name'),
        'Company: ' + (d.get('company') || '-'),
        'Email: ' + d.get('email'),
        'Product interest: ' + d.get('product'),
        '',
        d.get('message')
      ].join('\n');
      window.location.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      const msg = document.getElementById('formMsg');
      if (msg) msg.textContent = 'Thank you! Your email app should open with your inquiry ready to send.';
    });
  }
})();
