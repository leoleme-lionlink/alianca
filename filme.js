(() => {
  const dialog = document.getElementById('filme');
  const video = dialog.querySelector('video');
  const link = document.getElementById('ver-filme');
  link.addEventListener('click', e => {
    if (!dialog.showModal || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    dialog.showModal();
    if (!video.hasAttribute('src')) video.src = link.href;
    video.play().catch(() => { /* O controle nativo continua disponível. */ });
  });
  dialog.addEventListener('close', () => {
    video.pause();
    video.currentTime = 0;
    link.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
  });
})();