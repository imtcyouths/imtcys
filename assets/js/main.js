// IMTCP Yavajanasakhyam – Main JS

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
