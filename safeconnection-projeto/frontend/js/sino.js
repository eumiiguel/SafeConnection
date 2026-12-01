document.addEventListener('DOMContentLoaded', async () => {
  const dadosSalvos = localStorage.getItem('safeconnection_usuario');
  if (!dadosSalvos) return;

  const usuario = JSON.parse(dadosSalvos);
  const contadorEl = document.getElementById('contador-sino');
  if (!contadorEl) return;

  try {
    const { total } = await contarNotificacoesNaoLidas(usuario.id);
    if (total > 0) {
      contadorEl.textContent = total > 9 ? '9+' : total;
      contadorEl.style.display = 'flex';
    }
  } catch (err) {
    // silencioso
  }
});
