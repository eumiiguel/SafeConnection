document.addEventListener('DOMContentLoaded', () => {
  const aviso = document.getElementById('aviso-idioma');
  const itens = document.querySelectorAll('.item-idioma');

  itens.forEach((item) => {
    item.addEventListener('click', () => {
      // só o português existe por enquanto
      if (item.dataset.idioma === 'pt') {
        aviso.style.display = 'none';
        return;
      }
      aviso.style.display = 'block';
    });
  });
});
