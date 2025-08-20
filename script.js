// Remove no-js class
document.documentElement.classList.remove('no-js');

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  // Close on link click (mobile)
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (menu.classList.contains('open')) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  }));
}

// Smooth scroll with header offset
const header = document.querySelector('.site-header');
const headerOffset = () => header ? header.getBoundingClientRect().height : 0;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const id = this.getAttribute('href').slice(1);
    const target = document.getElementById(id) || document.querySelector(`[name="${id}"]`);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset();
      window.scrollTo({ top, behavior: 'smooth' });
      history.replaceState(null, '', `#${id}`);
    }
  });
});

// Reveal on scroll
const revealEls = document.querySelectorAll('[data-animate]');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { rootMargin: '0px 0px -10% 0px' });
revealEls.forEach(el => io.observe(el));

// Back-to-top button
const toTop = document.querySelector('.to-top');
function onScroll() {
  if (window.scrollY > 600) {
    toTop.classList.add('show');
  } else {
    toTop.classList.remove('show');
  }
}
window.addEventListener('scroll', onScroll);
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Demo form handling
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  // Very basic validation
  if (!data.name || !data.email || !data.message) {
    status.hidden = false;
    status.textContent = 'Please fill in all fields.';
    status.style.color = '#ef4444';
    return;
  }
  status.hidden = false;
  status.textContent = `Thanks, ${data.name}! Your message has been received (demo).`;
  status.style.color = '#16a34a';
  form.reset();
});
