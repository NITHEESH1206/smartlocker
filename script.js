/* VENDZE — mobile menu + smooth scroll on anchor clicks */
(function(){
  'use strict';

  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const nav = document.getElementById('nav');

  burger?.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Smooth scroll for any in-page anchor
  function smoothScrollTo(targetY, duration){
    const startY = window.scrollY;
    const diff = targetY - startY;
    const start = performance.now();

    function easeInOutCubic(t){
      return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;
    }

    function step(now){
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      window.scrollTo(0, startY + diff * easeInOutCubic(t));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();

      // Close mobile menu first
      burger?.classList.remove('open');
      mobileMenu?.classList.remove('open');

      const navHeight = nav?.offsetHeight || 0;
      const targetY = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;
      smoothScrollTo(targetY, 900);
    });
  });
})();
