document.addEventListener('DOMContentLoaded', async () => {
  const usuario = exigirLogin();
  if (!usuario) return;

  const container = document.getElementById('lista-lembretes');
  const form = document.getElementById('form-lembrete');
  const campoTitulo = document.getElementById('titulo');
  const campoFrequencia = document.getElementById('frequencia');

  async function carregarLembretes() {
    try {
      const lembretes = await buscarLembretes(usuario.id);

      if (lembretes.length === 0) {
        container.innerHTML = '<p class="vazio-lista">Nenhum lembrete ainda.</p>';
        return;
      }

      container.innerHTML = lembretes.map((l) => `
        <div class="item-lembrete" data-id="${l.id}">
          <div>
            <strong>${escaparHtml(l.titulo)}</strong>
            <span>${escaparHtml(l.frequencia || '')}</span>
          </div>
          <button class="btn-remover" data-id="${l.id}">Remover</button>
        </div>
      `).join('');

      document.querySelectorAll('.btn-remover').forEach((btn) => {
        btn.addEventListener('click', async () => {
          await removerLembrete(btn.dataset.id);
          carregarLembretes();
        });
      });
    } catch (err) {
      container.innerHTML = '<p class="vazio-lista">Não foi possível conectar ao servidor.</p>';
    }
  }

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const titulo = campoTitulo.value.trim();
    if (!titulo) return;

    const { ok } = await criarLembrete({
      usuario_id: usuario.id,
      titulo,
      frequencia: campoFrequencia.value,
    });

    if (ok) {
      campoTitulo.value = '';
      carregarLembretes();
    }
  });

  carregarLembretes();
});
