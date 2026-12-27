(() => {
  const button = document.querySelector('.copy-address');
  const status = document.querySelector('.copy-status');
  if (!button || !navigator.clipboard) return;
  const address = 'Av. do Cursino, 2995, Vila Moraes, São Paulo - SP';
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = 'Endereço copiado.';
    } catch {
      status.textContent = `Para copiar, selecione: ${address}`;
    }
  });
})();
