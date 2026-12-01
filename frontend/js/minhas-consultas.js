document.addEventListener('DOMContentLoaded', async () => {
  const usuario = exigirLogin();
  if (!usuario) return;

  const container = document.getElementById('lista-consultas');
  const ROTULOS = { agendada: 'Agendada', realizada: 'Realizada', cancelada: 'Cancelada' };

  function estrelas(nota) {
    return '&#9733;'.repeat(nota) + '&#9734;'.repeat(5 - nota);
  }

  function cartao(c) {
    const tipo = c.profissional_tipo === 'psicologo' ? 'Psicólogo(a)' : 'Psiquiatra';
    let acoes = '';
    let extra = '';

    if (c.status === 'agendada') {
      acoes = `
        <a class="btn-mini escuro" href="${LINK_LIGACAO_MEET}" target="_blank" rel="noopener">Entrar na sala</a>
        <button class="btn-mini outline btn-cancelar" data-id="${c.id}">Cancelar</button>`;
    } else if (c.status === 'realizada' && c.avaliacao_nota === null) {
      acoes = `<button class="btn-mini escuro btn-avaliar" data-id="${c.id}">Avaliar consulta</button>`;
    } else if (c.status === 'realizada') {
      extra = `<p class="nota-dada"><span class="estrelas">${estrelas(c.avaliacao_nota)}</span> ${c.avaliacao_comentario ? escaparHtml(c.avaliacao_comentario) : 'Obrigado pela avaliação!'}</p>`;
    }

    return `
      <div class="cartao-consulta" data-id="${c.id}">
        <div class="cartao-consulta-topo">
          <div>
            <strong>${escaparHtml(c.profissional_nome)}</strong>
            <p class="registro">${tipo} - atendimento ${escaparHtml(c.modalidade)}</p>
            <p class="data-consulta">${formatarDataConsulta(c.data, c.hora)}</p>
          </div>
          <span class="chip-status status-${c.status}">${ROTULOS[c.status] || c.status}</span>
        </div>
        ${extra}
        <div class="acoes">${acoes}</div>
        <div class="espaco-avaliacao"></div>
      </div>`;
  }

  function abrirAvaliacao(cartaoEl, consultaId) {
    const espaco = cartaoEl.querySelector('.espaco-avaliacao');
    let notaEscolhida = 0;

    espaco.innerHTML = `
      <div class="form-avaliacao">
        <p>Como foi sua consulta?</p>
        <div class="estrelas-avaliacao">
          ${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-nota="${n}" aria-label="${n} estrelas">&#9733;</button>`).join('')}
        </div>
        <textarea placeholder="Deixe um comentário (opcional)" maxlength="300"></textarea>
        <p class="mensagem-erro"></p>
        <button type="button" class="btn-mini escuro btn-enviar-avaliacao">Enviar avaliação</button>
      </div>`;

    const botoes = espaco.querySelectorAll('.estrelas-avaliacao button');
    botoes.forEach((b) => b.addEventListener('click', () => {
      notaEscolhida = Number(b.dataset.nota);
      botoes.forEach((x) => x.classList.toggle('ativa', Number(x.dataset.nota) <= notaEscolhida));
    }));

    espaco.querySelector('.btn-enviar-avaliacao').addEventListener('click', async () => {
      const erroEl = espaco.querySelector('.mensagem-erro');
      erroEl.style.display = 'none';

      if (!notaEscolhida) {
        erroEl.textContent = 'Escolha de 1 a 5 estrelas.';
        erroEl.style.display = 'block';
        return;
      }

      const { ok, dados } = await avaliarConsulta(consultaId, {
        usuario_id: usuario.id,
        nota: notaEscolhida,
        comentario: espaco.querySelector('textarea').value,
      });

      if (!ok) {
        erroEl.textContent = dados.erro || 'Não foi possível enviar a avaliação.';
        erroEl.style.display = 'block';
        return;
      }
      carregar();
    });
  }

  async function carregar() {
    try {
      const consultas = await buscarConsultasUsuario(usuario.id);

      if (consultas.length === 0) {
        container.innerHTML = `
          <p class="vazio-lista">Você ainda não tem consultas.</p>
          <a href="profissionais.html" class="btn-mini escuro">Agendar uma consulta</a>`;
        return;
      }

      const proximas = consultas.filter((c) => c.status === 'agendada').reverse();
      const historico = consultas.filter((c) => c.status !== 'agendada');

      container.innerHTML = `
        <h2 class="secao-titulo">Próximas</h2>
        ${proximas.length ? proximas.map(cartao).join('') : '<p class="vazio-lista">Nenhuma consulta agendada.</p>'}
        <h2 class="secao-titulo">Histórico</h2>
        ${historico.length ? historico.map(cartao).join('') : '<p class="vazio-lista">Nada por aqui ainda.</p>'}`;

      container.querySelectorAll('.btn-cancelar').forEach((btn) => btn.addEventListener('click', async () => {
        if (!confirm('Tem certeza que deseja cancelar essa consulta?')) return;
        const { ok, dados } = await cancelarConsulta(btn.dataset.id, usuario.id);
        if (!ok) {
          alert(dados.erro || 'Não foi possível cancelar.');
          return;
        }
        carregar();
      }));

      container.querySelectorAll('.btn-avaliar').forEach((btn) => btn.addEventListener('click', () => {
        abrirAvaliacao(btn.closest('.cartao-consulta'), btn.dataset.id);
        btn.style.display = 'none';
      }));
    } catch (err) {
      container.innerHTML = '<p class="vazio-lista">Não foi possível conectar ao servidor. O backend está rodando?</p>';
    }
  }

  carregar();
});
