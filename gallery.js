(() => {
  const gallery = document.querySelector('.gallery');
  const thumbs = [...gallery.querySelectorAll('.thumbs a')];
  const photo = gallery.querySelector('.main-shot img');
  const links = gallery.querySelectorAll('.main-shot, .expand');
  const label = gallery.querySelector('.label');
  const counter = gallery.querySelector('.counter');
  let current = 0;

  function show(index) {
    thumbs[current].removeAttribute('aria-current');
    current = (index + thumbs.length) % thumbs.length;
    const thumb = thumbs[current];
    thumb.setAttribute('aria-current', 'true');
    photo.src = thumb.href;
    photo.alt = thumb.querySelector('img').alt;
    links.forEach(link => { link.href = thumb.href; });
    label.textContent = thumb.dataset.title;
    counter.textContent = String(current + 1).padStart(2, '0') + ' / ' + thumbs.length;
  }

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      show(index);
      if (photo.getBoundingClientRect().top < document.querySelector('header').offsetHeight) {
        photo.scrollIntoView({ block: 'center' });
      }
    });
  });
  gallery.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1));
    if (event.target.closest('.thumbs')) thumbs[current].focus({ preventScroll: true });
  });
  gallery.querySelector('.paging').hidden = false;
})();
