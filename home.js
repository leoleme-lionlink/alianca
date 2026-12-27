(() => {
  const cover = document.querySelector('.cover');
  const photos = [...cover.querySelectorAll('img')];
  const tools = cover.querySelector('.gallery-tools');
  const current = document.getElementById('indice');
  const description = document.getElementById('legenda');
  let index = 0;
  function move(by) {
    index = (index + by + photos.length) % photos.length;
    photos.forEach((img, i) => { img.hidden = i !== index; });
    current.textContent = String(index + 1).padStart(2, '0');
    description.textContent = `Foto ${index + 1} de ${photos.length}. ${photos[index].alt}`;
    tools.style.setProperty('--slide', `${index * 100}%`);
  }
  tools.hidden = false;
  document.getElementById('anterior').addEventListener('click', () => move(-1));
  document.getElementById('proxima').addEventListener('click', () => move(1));
  cover.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      move(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  let touch;
  cover.addEventListener('pointerdown', e => {
    if (e.isPrimary && !e.target.closest('button')) touch = e;
  });
  cover.addEventListener('pointercancel', () => { touch = null; });
  cover.addEventListener('pointerup', e => {
    if (!touch || e.pointerId !== touch.pointerId) return;
    const dx = e.clientX - touch.clientX;
    const dy = e.clientY - touch.clientY;
    if (Math.abs(dx) > Math.max(46, Math.abs(dy) * 1.6)) move(dx < 0 ? 1 : -1);
    touch = null;
  });
})();
