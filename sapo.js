/* ================================================
   sapo.js — Animaciones e interactividad
   Folleto LGBT Colombia (móvil)
   Conectado a: index.html
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────────
     1. FADE-IN AL HACER SCROLL
     Observa todos los elementos con clase .fi
     y les agrega .vis cuando entran en pantalla
  ────────────────────────────────────────────── */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        fadeObserver.unobserve(entry.target); // solo una vez
      }
    });
  }, { threshold: 0.12 });

  // Aplica delay escalonado a cada elemento para efecto cascada
  document.querySelectorAll('.fi').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 80 + 'ms';
    fadeObserver.observe(el);
  });


  /* ──────────────────────────────────────────────
     2. TIMELINE — ANIMACIÓN LATERAL ESCALONADA
     Cada ítem aparece con un retraso progresivo
  ────────────────────────────────────────────── */
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const items = entry.target.querySelectorAll('.tl-item');
        items.forEach((item, i) => {
          setTimeout(() => item.classList.add('vis'), i * 160);
        });
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.timeline').forEach((tl) => {
    timelineObserver.observe(tl);
  });


  /* ──────────────────────────────────────────────
     3. BOTÓN VOLVER ARRIBA
     Aparece cuando el usuario baja 300px
  ────────────────────────────────────────────── */
  const backBtn = document.getElementById('back');

  if (backBtn) {
    window.addEventListener('scroll', () => {
      backBtn.classList.toggle('show', window.scrollY > 300);
    });

    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* ──────────────────────────────────────────────
     4. EFECTO PRESS EN CARDS (táctil)
     Feedback visual al tocar una card en móvil
  ────────────────────────────────────────────── */
  document.querySelectorAll('.card, .chall, .conc, .artist').forEach((card) => {
    card.addEventListener('touchstart', () => {
      card.style.transform = 'scale(0.98)';
      card.style.transition = 'transform 0.15s ease';
    }, { passive: true });

    card.addEventListener('touchend', () => {
      card.style.transform = 'scale(1)';
    }, { passive: true });
  });

});