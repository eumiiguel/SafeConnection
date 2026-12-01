document.addEventListener('DOMContentLoaded', async () => {
  const usuario = exigirLogin();
  if (!usuario) return;

  const container = document.getElementById('lista-notificacoes');

  try {
    const notificacoes = await buscarNotificacoes(usuario.id);

    if (notificacoes.length === 0) {
      container.innerHTML = '<p class="vazio-lista">Nenhuma notificação ainda.</p>';
    } else {
      container.innerHTML = notificacoes.map((n) => `
        <div class="item-notificacao ${n.lida ? 'lida' : ''}">
          <strong>${n.titulo}</strong>
          <p>${n.mensagem || ''}</p>
        </div>
      `).join('');
    }

    await marcarTodasNotificacoesLidas(usuario.id);
  } catch (err) {
    container.innerHTML = '<p class="vazio-lista">Não foi possível conectar ao servidor.</p>';
  }
});
