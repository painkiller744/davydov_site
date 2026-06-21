/* =============================================
   ДАВЫДОВ АНДРЕЙ ДМИТРИЕВИЧ — Portfolio
   JavaScript
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Header scroll shrink ── */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('header--scrolled', window.scrollY > 50);
  });

  /* ── Section reveal on scroll ── */
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('reveal--visible');
        revealObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  reveals.forEach(el => revealObs.observe(el));

  /* ── Staggered card animations ── */
  const cards = document.querySelectorAll('.card, .service, .testimonial');
  const cardObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = (parseInt(e.target.dataset.stagger || 0)) * 100;
        setTimeout(() => {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }, delay);
        cardObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.05 });

  cards.forEach((card, i) => {
    card.dataset.stagger = i % 6;
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)';
    cardObs.observe(card);
  });

  /* ── Contact form ── */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = '✓ Сообщение отправлено!';
      btn.style.background = '#4caf50';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 3000);
    });
  }

  /* ── Smooth active nav highlight ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.header__nav-link');
  const navObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.style.color = '');
        const active = document.querySelector(`.header__nav-link[href="#${e.target.id}"]`);
        if (active) active.style.color = 'var(--clr-text)';
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => navObs.observe(s));

});
