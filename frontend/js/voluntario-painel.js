document.addEventListener('DOMContentLoaded', async () => {
  const voluntario = exigirLoginVoluntario();
  if (!voluntario) return;

  const listaChamadas = document.getElementById('lista-chamadas');
  const listaEsperando = document.getElementById('lista-esperando');
  const listaMinhas = document.getElementById('lista-minhas');

  function renderizarChamadas(chamadas) {
    if (chamadas.length === 0) {
      listaChamadas.innerHTML = '<p class="vazio-lista">Nenhuma chamada aguardando no momento.</p>';
      return;
    }

    listaChamadas.innerHTML = chamadas.map((c) => `
      <div class="item-chamada">
        <div>
          <strong>${escaparHtml(c.usuario_nome)}</strong>
          <span>${c.tipo === 'urgente' ? 'Chamada urgente' : 'Chamada'} - quer falar por voz</span>
        </div>
        <a href="${LINK_LIGACAO_MEET}" target="_blank" rel="noopener">Entrar na sala</a>
      </div>
    `).join('');
  }

  function renderizarLista(container, chats, tipo) {
    if (chats.length === 0) {
      container.innerHTML = tipo === 'esperando'
        ? '<p class="vazio-lista">Nenhuma conversa esperando no momento.</p>'
        : '<p class="vazio-lista">Você ainda não assumiu nenhuma conversa.</p>';
      return;
    }

    container.innerHTML = `<div class="lista-chats">${chats.map((c) => {
      const preview = c.ultima_mensagem ? c.ultima_mensagem.slice(0, 60) : 'Sem mensagens ainda';
      const botao = tipo === 'esperando'
        ? `<button class="btn-mini escuro btn-assumir" data-id="${c.id}">Assumir</button>`
        : `<a href="voluntario-chat.html?id=${c.id}" class="btn-mini escuro">Continuar</a>`;
      return `
        <div class="item-chat">
          <div class="info-chat">
            <strong>${escaparHtml(c.usuario_nome)}</strong>
            <p>${escaparHtml(preview)}</p>
          </div>
          ${botao}
        </div>
      `;
    }).join('')}</div>`;
  }

  async function carregarListas() {
    try {
      const [chamadas, esperando, minhas] = await Promise.all([
        buscarChamadasRecentes(),
        buscarChatsEsperando(),
        buscarMeusChats(voluntario.id),
      ]);

      renderizarChamadas(chamadas);
      renderizarLista(listaEsperando, esperando, 'esperando');
      renderizarLista(listaMinhas, minhas, 'minhas');

      document.querySelectorAll('.btn-assumir').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const chatId = btn.dataset.id;
          const { ok, dados } = await assumirChat(chatId, voluntario.id);
          if (!ok) {
            alert(dados.erro || 'Não foi possível assumir essa conversa.');
            carregarListas();
            return;
          }
          window.location.href = `voluntario-chat.html?id=${chatId}`;
        });
      });
    } catch (err) {
      listaChamadas.innerHTML = '<p class="vazio-lista">Não foi possível conectar ao servidor.</p>';
      listaEsperando.innerHTML = '';
      listaMinhas.innerHTML = '';
    }
  }

  carregarListas();
  setInterval(carregarListas, 8000);
});
