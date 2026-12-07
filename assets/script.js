/* Hôtel de Toulouse – navigation (menu mobile et sous-menus accessibles) */
(function () {
  'use strict';

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (!toggle || !nav) return;

  function closeSubmenus(except) {
    nav.querySelectorAll('.menu-parent.is-open').forEach(function (item) {
      if (item === except) return;
      item.classList.remove('is-open');
      var link = item.querySelector(':scope > a');
      if (link) link.setAttribute('aria-expanded', 'false');
    });
  }

  function closeMenu() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Ouvrir le menu');
    closeSubmenus();
  }

  // Bouton « burger » (mobile)
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    if (!open) closeSubmenus();
  });

  // Sous-menus : ouverture au clic / clavier
  nav.querySelectorAll('.menu-parent > a').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var item = link.parentElement;
      var open = !item.classList.contains('is-open');
      closeSubmenus(item);
      item.classList.toggle('is-open', open);
      link.setAttribute('aria-expanded', String(open));
    });
  });

  // Fermeture avec Échap
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (nav.classList.contains('is-open')) {
      closeMenu();
      toggle.focus();
    } else {
      closeSubmenus();
    }
  });

  // Fermeture au clic en dehors de la navigation
  document.addEventListener('click', function (event) {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) {
      closeSubmenus();
      if (nav.classList.contains('is-open')) closeMenu();
    }
  });
})();
