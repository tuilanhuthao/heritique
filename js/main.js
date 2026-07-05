/* ═══════════════════════════════════════════
   HERITIQUE — Interactions & Animations
   ═══════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger);

// ─── Lenis Smooth Scroll ───
const lenis = new Lenis({
  duration: 1.4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// ─── Preloader ───
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
    initHeroAnimations();
  }, 2000);
});

// ─── Hero Entrance ───
function initHeroAnimations() {
  gsap.to('.reveal-up', {
    opacity: 1,
    y: 0,
    duration: 1.2,
    stagger: 0.15,
    ease: 'power3.out',
    delay: 0.2,
  });
}

// ─── Header Scroll Behavior ───
const header = document.getElementById('header');
let lastScroll = 0;

ScrollTrigger.create({
  start: 'top -80',
  onUpdate: (self) => {
    header.classList.toggle('scrolled', self.scroll() > 80);

    const currentScroll = self.scroll();
    if (currentScroll > lastScroll && currentScroll > 300) {
      header.classList.add('hidden');
    } else {
      header.classList.remove('hidden');
    }
    lastScroll = currentScroll;
  },
});

// ─── Scroll Reveal Animations ───
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

revealElements.forEach((el) => {
  if (el.closest('.hero')) return;

  const isLeft = el.classList.contains('reveal-left');
  const isRight = el.classList.contains('reveal-right');

  gsap.to(el, {
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    x: isLeft || isRight ? 0 : undefined,
    y: !isLeft && !isRight ? 0 : undefined,
    duration: 1,
    ease: 'power3.out',
  });
});

// ─── Parallax Images ───
document.querySelectorAll('.parallax-img').forEach((img) => {
  const speed = parseFloat(img.dataset.speed) || 0.1;
  const wrap = img.closest('.parallax-wrap');

  gsap.to(img, {
    scrollTrigger: {
      trigger: wrap,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
    y: `${speed * 100}%`,
    ease: 'none',
  });
});

// ─── Counter Animation ───
document.querySelectorAll('.stat-num').forEach((el) => {
  const target = parseInt(el.dataset.count, 10);

  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      gsap.to(el, {
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        ease: 'power2.out',
      });
    },
  });
});

// ─── Custom Cursor ───
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');

if (cursor && follower && window.matchMedia('(hover: hover)').matches) {
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  gsap.ticker.add(() => {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
  });

  document.querySelectorAll('a, button, .product-card, .order-option').forEach((el) => {
    el.addEventListener('mouseenter', () => follower.classList.add('hover'));
    el.addEventListener('mouseleave', () => follower.classList.remove('hover'));
  });
}

// ─── Magnetic Buttons ───
document.querySelectorAll('.magnetic').forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power2.out' });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
  });
});

// ─── Mobile Menu ───
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

navToggle.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';

  if (menuOpen) {
    gsap.from('.mobile-link', {
      y: 80,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power3.out',
      delay: 0.1,
    });
  }
});

document.querySelectorAll('.mobile-link').forEach((link) => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ─── Order Modal ───
const orderModal = document.getElementById('order');
const orderDialog = orderModal?.querySelector('.order-dialog');
const openOrderButtons = document.querySelectorAll('[data-open-order]');
const closeOrderButtons = document.querySelectorAll('[data-close-order]');

function openOrderModal() {
  if (!orderModal) return;
  orderModal.classList.add('open');
  orderModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('order-open');

  if (typeof lenis !== 'undefined') lenis.stop();

  gsap.fromTo('.order-dialog',
    { opacity: 0, y: 34, scale: 0.97 },
    { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out' }
  );
}

function closeOrderModal() {
  if (!orderModal) return;

  gsap.to('.order-dialog', {
    opacity: 0,
    y: 24,
    scale: 0.98,
    duration: 0.28,
    ease: 'power2.in',
    onComplete: () => {
      orderModal.classList.remove('open');
      orderModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('order-open');
      if (typeof lenis !== 'undefined') lenis.start();
    },
  });
}

openOrderButtons.forEach((button) => {
  button.addEventListener('click', (e) => {
    e.preventDefault();

    menuOpen = false;
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';

    openOrderModal();
  });
});

closeOrderButtons.forEach((button) => {
  button.addEventListener('click', closeOrderModal);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && orderModal?.classList.contains('open')) {
    closeOrderModal();
  }
});

// ─── Smooth Anchor Links ───
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    if (anchor.matches('[data-open-order]') || anchor.getAttribute('href') === '#order') return;

    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      lenis.scrollTo(target, { offset: -80, duration: 1.5 });
    }
  });
});

// ─── Active Nav Link ───
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

sections.forEach((section) => {
  ScrollTrigger.create({
    trigger: section,
    start: 'top 40%',
    end: 'bottom 40%',
    onEnter: () => setActiveLink(section.id),
    onEnterBack: () => setActiveLink(section.id),
  });
});

function setActiveLink(id) {
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
  });
}

// ─── Product Card Hover Tilt ───
document.querySelectorAll('.product-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: x * 4,
      rotateX: -y * 4,
      transformPerspective: 800,
      duration: 0.4,
      ease: 'power2.out',
    });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power2.out' });
  });
});


// ─── Frontend-only Order Form ───
const orderForm = document.getElementById('orderForm');
const orderOptions = document.querySelectorAll('.order-option');
const orderQuantity = document.getElementById('orderQuantity');
const summaryProduct = document.getElementById('summaryProduct');
const summaryTotal = document.getElementById('summaryTotal');
const orderStatus = document.getElementById('orderStatus');
const orderPreview = document.getElementById('orderPreview');
const previewProduct = document.getElementById('previewProduct');
const previewTotal = document.getElementById('previewTotal');
const previewDelivery = document.getElementById('previewDelivery');
const previewName = document.getElementById('previewName');
const previewPhone = document.getElementById('previewPhone');
const previewAddress = document.getElementById('previewAddress');
const previewNote = document.getElementById('previewNote');

function formatVND(value) {
  return new Intl.NumberFormat('vi-VN').format(value) + ' VND';
}

function getSelectedPricing(selected) {
  const min = parseInt(selected?.dataset.priceMin || selected?.dataset.price || '0', 10) || 0;
  const max = parseInt(selected?.dataset.priceMax || selected?.dataset.priceMin || selected?.dataset.price || '0', 10) || min;

  return { min, max };
}

function formatPriceRange(min, max, quantity = 1) {
  const totalMin = min * quantity;
  const totalMax = max * quantity;

  if (totalMin === totalMax) {
    return formatVND(totalMin);
  }

  return `${formatVND(totalMin)} – ${formatVND(totalMax)}`;
}

function getOrderValues() {
  if (!orderForm) return null;

  const selected = orderForm.querySelector('input[name="product"]:checked');
  const quantity = Math.max(1, parseInt(orderQuantity.value, 10) || 1);
  const { min, max } = getSelectedPricing(selected);
  const formData = new FormData(orderForm);

  return {
    product: selected?.value || 'Heritage Box (Standard)',
    quantity,
    total: formatPriceRange(min, max, quantity),
    delivery: formData.get('delivery') || 'As soon as possible',
    name: (formData.get('name') || '').trim(),
    phone: (formData.get('phone') || '').trim(),
    address: (formData.get('address') || '').trim(),
    note: (formData.get('note') || '').trim(),
  };
}

function updateOrderSummary() {
  if (!orderForm) return;
  const values = getOrderValues();
  if (!values) return;

  summaryProduct.textContent = `${values.product} × ${values.quantity}`;
  summaryTotal.textContent = values.total;
}

function fillOrderPreview() {
  const values = getOrderValues();
  if (!values || !orderPreview) return;
  const fallback = 'Not provided';

  previewProduct.textContent = `${values.product} × ${values.quantity}`;
  previewTotal.textContent = values.total;
  previewDelivery.textContent = values.delivery;
  previewName.textContent = values.name || fallback;
  previewPhone.textContent = values.phone || fallback;
  previewAddress.textContent = values.address || fallback;
  previewNote.textContent = values.note || fallback;

  orderPreview.hidden = false;
  orderStatus.textContent = 'Order preview is ready. Please review your selected box and contact details below.';

  gsap.fromTo(orderPreview,
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
  );

  orderPreview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

orderOptions.forEach((option) => {
  option.addEventListener('click', () => {
    orderOptions.forEach((item) => item.classList.remove('active'));
    option.classList.add('active');
    const radio = option.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
    if (orderPreview) orderPreview.hidden = true;
    if (orderStatus) orderStatus.textContent = '';
    updateOrderSummary();
  });
});

if (orderQuantity) {
  orderQuantity.addEventListener('input', () => {
    updateOrderSummary();
    if (orderPreview) orderPreview.hidden = true;
    if (orderStatus) orderStatus.textContent = '';
  });
}

document.querySelectorAll('[data-order-product]').forEach((button) => {
  button.addEventListener('click', () => {
    const productName = button.dataset.orderProduct;
    const targetRadio = Array.from(orderForm?.querySelectorAll('input[name="product"]') || [])
      .find((radio) => radio.value === productName);

    if (targetRadio) {
      targetRadio.checked = true;
      targetRadio.closest('.order-option')?.click();
    }

    openOrderModal();
  });
});

if (orderModal && orderDialog) {
  orderModal.addEventListener('wheel', (e) => {
    if (!orderModal.classList.contains('open')) return;

    e.preventDefault();
    orderDialog.scrollTop += e.deltaY;
  }, { passive: false });
}

if (orderForm) {
  orderForm.addEventListener('input', (e) => {
    if (e.target.matches('input, textarea, select')) {
      updateOrderSummary();
      if (orderPreview) orderPreview.hidden = true;
      if (orderStatus) orderStatus.textContent = '';
    }
  });

  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    updateOrderSummary();
    fillOrderPreview();
    gsap.fromTo(orderStatus, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
  });

  updateOrderSummary();
}
