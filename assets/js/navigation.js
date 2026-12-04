const menu = document.querySelector('#mobile-menu');
const toggle = document.querySelector('.menu-toggle');
const mobileViewport = window.matchMedia('(max-width: 767px)');

if (typeof menu.showModal === 'function') {
  toggle.hidden = false;

  toggle.addEventListener('click', () => {
    menu.showModal();
    toggle.setAttribute('aria-expanded', 'true');
  });

  menu.addEventListener('close', () => {
    toggle.setAttribute('aria-expanded', 'false');
  });

  menu.addEventListener('click', (event) => {
    if (event.target === menu || event.target.closest('a')) {
      menu.close();
    }
  });

  mobileViewport.addEventListener('change', (event) => {
    if (!event.matches && menu.open) {
      menu.close();
    }
  });
}
