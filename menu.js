(() => {
  const button = document.querySelector('.menu-btn');
  const header = button.closest('header');
  function toggle(open) {
    header.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close' : 'Menu';
  }
  button.addEventListener('click', () => toggle(!header.classList.contains('open')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('open')) {
      toggle(false);
      button.focus();
    }
  });
})();
