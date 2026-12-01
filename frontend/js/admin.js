document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('lista-pendentes');

  async function carregarPendentes() {
    try {
      const pendentes = await buscarVoluntariosPendentes();

      if (pendentes.length === 0) {
        container.innerHTML = '<p class="vazio-lista">Nenhum voluntário esperando aprovação no momento.</p>';
        return;
      }

      container.innerHTML = pendentes.map((v) => `
        <div class="item-pendente" data-id="${v.id}">
          <strong>${escaparHtml(v.nome_social)}</strong>
          <p>${escaparHtml(v.email)}</p>
          <p>${escaparHtml(v.telefone || 'Sem telefone informado')}</p>
          <p>${escaparHtml(v.cidade_estado || '')}</p>
          <div class="acoes-pendente">
            <button class="btn-aprovar" data-id="${v.id}" data-status="aprovado">Aprovar</button>
            <button class="btn-reprovar" data-id="${v.id}" data-status="reprovado">Reprovar</button>
          </div>
        </div>
      `).join('');

      document.querySelectorAll('.btn-aprovar, .btn-reprovar').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const { ok, dados } = await atualizarStatusVoluntario(btn.dataset.id, btn.dataset.status);
          if (!ok) {
            alert(dados.erro || 'Não foi possível atualizar.');
            return;
          }
          carregarPendentes();
        });
      });
    } catch (err) {
      container.innerHTML = '<p class="vazio-lista">Não foi possível conectar ao servidor.</p>';
    }
  }

  const containerConsultas = document.getElementById('lista-consultas-admin');

  async function carregarConsultas() {
    try {
      const consultas = await buscarConsultasAgendadas();

      if (consultas.length === 0) {
        containerConsultas.innerHTML = '<p class="vazio-lista">Nenhuma consulta agendada no momento.</p>';
        return;
      }

      containerConsultas.innerHTML = consultas.map((c) => `
        <div class="item-consulta-admin">
          <div>
            <strong>${escaparHtml(c.usuario_nome)} com ${escaparHtml(c.profissional_nome)}</strong>
            <span>${c.data} às ${c.hora}</span>
          </div>
          <button class="btn-mini escuro btn-realizada" data-id="${c.id}">Marcar como realizada</button>
        </div>
      `).join('');

      document.querySelectorAll('.btn-realizada').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const { ok, dados } = await marcarConsultaRealizada(btn.dataset.id);
          if (!ok) {
            alert(dados.erro || 'Não foi possível atualizar.');
          }
          carregarConsultas();
        });
      });
    } catch (err) {
      containerConsultas.innerHTML = '<p class="vazio-lista">Não foi possível conectar ao servidor.</p>';
    }
  }

  carregarPendentes();
  carregarConsultas();
});
