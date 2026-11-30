// IMTC Yuvajanasakhyam – Main JS

/* Navbar scroll + mobile toggle */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
  const icon = navToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-times');
});

navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const icon = navToggle?.querySelector('i');
    if (icon) { icon.classList.add('fa-bars'); icon.classList.remove('fa-times'); }
  });
});

/* Filter tabs (projects + gallery) */
function initFilter(itemSelector, btnSelector) {
  const btns = document.querySelectorAll(btnSelector);
  const items = document.querySelectorAll(itemSelector);
  if (!btns.length || !items.length) return;
  btns.forEach(btn => btn.addEventListener('click', () => {
    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    items.forEach(item => item.classList.toggle('hidden', f !== 'all' && item.dataset.category !== f));
  }));
}
initFilter('.project-card', '.filter-btn[data-filter]');
initFilter('.gallery-item', '.filter-btn[data-filter]');

/* Progress bar animation */
const bar = document.querySelector('.progress-bar-fill');
if (bar) {
  const target = bar.style.width; bar.style.width = '0%';
  new IntersectionObserver(([e]) => { if (e.isIntersecting) bar.style.width = target; }, { threshold: 0.3 })
    .observe(bar);
}

/* Donation amount selector */
document.querySelectorAll('.amount-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.amount-card').forEach(c => c.classList.remove('highlight'));
    card.classList.add('highlight');
  });
});

/* Contact form AJAX */
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  const orig = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…'; btn.disabled = true;
  try {
    const res = await fetch(contactForm.action, { method: 'POST', body: new FormData(contactForm), headers: { Accept: 'application/json' } });
    if (res.ok) {
      contactForm.reset();
      document.getElementById('formSuccess').style.display = 'block';
      btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
    } else { btn.innerHTML = orig; btn.disabled = false; alert('Something went wrong. Please try again.'); }
  } catch { btn.innerHTML = orig; btn.disabled = false; alert('Network error. Please try again.'); }
});

/* Scroll reveal */
document.querySelectorAll('.card,.event-item,.event-full-card,.team-card,.value-card,.impact-card,.gallery-item,.program-entry').forEach(el => {
  el.style.opacity = '0'; el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  new IntersectionObserver(([e], obs) => {
    if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; obs.unobserve(el); }
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }).observe(el);
});

/* Programs / Works sliding tabs */
const tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
const tabSliderTrack = document.getElementById('tabSliderTrack');
const tabSliderWrap = document.querySelector('.tab-slider-wrap');

function countUp(el) {
  const target = +el.dataset.target, start = performance.now(), dur = 1500;
  const fmt = n => n.toLocaleString('en-IN');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = fmt(target); return; }
  (function step(now) {
    const t = Math.min((now - start) / dur, 1), eased = 1 - Math.pow(1 - t, 3);
    el.textContent = fmt(Math.round(target * eased));
    if (t < 1) requestAnimationFrame(step);
  })(start);
}

function updateSliderHeight(tabId) {
  const panel = document.getElementById(tabId);
  if (tabSliderWrap && panel) {
    tabSliderWrap.style.height = panel.offsetHeight + 'px';
  }
}

function showTab(btn) {
  if (!btn) return;
  const tabId = btn.dataset.tab;
  const isWorks = (tabId === 'works');

  tabBtns.forEach(b => {
    const active = (b === btn);
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  if (tabSliderTrack) {
    tabSliderTrack.style.transform = isWorks ? 'translateX(-50%)' : 'translateX(0)';
  }

  updateSliderHeight(tabId);

  if (isWorks) {
    document.querySelectorAll('#works .count-up').forEach(countUp);
  }
}

tabBtns.forEach(btn => btn.addEventListener('click', () => showTab(btn)));

// Initialize height on load and resize
window.addEventListener('load', () => updateSliderHeight('programs'));
window.addEventListener('resize', () => {
  const activeBtn = document.querySelector('.tab-btn.active');
  if (activeBtn) updateSliderHeight(activeBtn.dataset.tab);
});

/* Touch swipe gesture on slider wrap for fluid swipe experience */
let touchX = null, touchY = null;
if (tabSliderWrap) {
  tabSliderWrap.addEventListener('touchstart', e => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });

  tabSliderWrap.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    touchX = touchY = null;

    // Minimum swipe distance 45px, more horizontal than vertical
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.2) return;

    const list = [...tabBtns];
    const currentIndex = list.findIndex(b => b.classList.contains('active'));
    // Swiping left (dx < 0) moves to next tab; swiping right (dx > 0) moves to previous
    const nextIndex = currentIndex + (dx < 0 ? 1 : -1);
    if (nextIndex >= 0 && nextIndex < list.length) {
      showTab(list[nextIndex]);
      const bar = document.querySelector('.tab-bar');
      if (bar && bar.getBoundingClientRect().top < 0) {
        bar.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, { passive: true });
}
