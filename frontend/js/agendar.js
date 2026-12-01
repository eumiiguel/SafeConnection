document.addEventListener('DOMContentLoaded', async () => {
  const usuario = exigirLogin();
  if (!usuario) return;

  const params = new URLSearchParams(window.location.search);
  const profissionalId = params.get('id');
  const container = document.getElementById('conteudo-agendar');

  if (!profissionalId) {
    container.innerHTML = '<p>Profissional não especificado.</p>';
    return;
  }

  const DIAS_SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

  let profissional;
  let horarios;

  try {
    profissional = await buscarProfissional(profissionalId);
    horarios = await buscarHorarios(profissionalId);
  } catch (err) {
    container.innerHTML = '<p>Não foi possível conectar ao servidor. O backend está rodando?</p>';
    return;
  }

  if (profissional.erro) {
    container.innerHTML = `<p>${profissional.erro}</p>`;
    return;
  }

  if (horarios.length === 0) {
    container.innerHTML = `
      <h1>Agendar consulta</h1>
      <p class="subtitulo">${profissional.nome}</p>
      <p style="margin-top:16px;">Nenhum horário disponível no momento. Tente novamente mais tarde.</p>
    `;
    return;
  }

  const datasUnicas = [...new Set(horarios.map((h) => h.data))];
  let dataSelecionada = datasUnicas[0];
  let horarioSelecionado = null;

  function formatarChipData(dataISO) {
    const [ano, mes, dia] = dataISO.split('-').map(Number);
    const dataObj = new Date(ano, mes - 1, dia);
    return { diaSemana: DIAS_SEMANA[dataObj.getDay()], diaNumero: dia };
  }

  function renderizarPasso2() {
    const horariosDoDia = horarios.filter((h) => h.data === dataSelecionada);

    container.innerHTML = `
      <div class="progresso-passos">
        <div class="passo ativo">1</div>
        <div class="linha"></div>
        <div class="passo ativo">2</div>
        <div class="linha"></div>
        <div class="passo">3</div>
      </div>
      <h1 style="color:var(--azul-escuro); font-size:20px; margin-bottom:4px;">Agendar consulta</h1>
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:20px;">
        ${avatarHtml(profissional, 44)}
        <p class="subtitulo" style="margin:0;">${profissional.nome} - Escolha a data e o horário</p>
      </div>

      <div class="lista-datas" id="lista-datas">
        ${datasUnicas.map((d) => {
          const { diaSemana, diaNumero } = formatarChipData(d);
          const selecionado = d === dataSelecionada ? 'selecionado' : '';
          return `<div class="chip-data ${selecionado}" data-data="${d}">
            <span class="dia-semana">${diaSemana}</span>
            <span class="dia-numero">${diaNumero}</span>
          </div>`;
        }).join('')}
      </div>

      <div class="grade-horarios" id="grade-horarios">
        ${horariosDoDia.map((h) => {
          const selecionado = horarioSelecionado === h.id ? 'selecionado' : '';
          return `<div class="chip-horario ${selecionado}" data-id="${h.id}">${h.horario.slice(0, 5)}</div>`;
        }).join('')}
      </div>

      <p class="mensagem-erro" id="mensagem-erro"></p>
      <button class="btn-bloco btn-escuro" id="btn-confirmar-horario">Confirmar agendamento</button>
    `;

    instalarFallbackDeFotos(container);

    document.querySelectorAll('.chip-data').forEach((chip) => {
      chip.addEventListener('click', () => {
        dataSelecionada = chip.dataset.data;
        horarioSelecionado = null;
        renderizarPasso2();
      });
    });

    document.querySelectorAll('.chip-horario').forEach((chip) => {
      chip.addEventListener('click', () => {
        horarioSelecionado = Number(chip.dataset.id);
        document.querySelectorAll('.chip-horario').forEach((c) => c.classList.remove('selecionado'));
        chip.classList.add('selecionado');
      });
    });

    document.getElementById('btn-confirmar-horario').addEventListener('click', async () => {
      const erroEl = document.getElementById('mensagem-erro');
      erroEl.style.display = 'none';

      if (!horarioSelecionado) {
        erroEl.textContent = 'Escolha um horário antes de confirmar.';
        erroEl.style.display = 'block';
        return;
      }

      const { ok, dados } = await criarConsulta({
        usuario_id: usuario.id,
        profissional_id: profissionalId,
        horario_id: horarioSelecionado,
      });

      if (!ok) {
        erroEl.textContent = dados.erro || 'Não foi possível agendar. Tente outro horário.';
        erroEl.style.display = 'block';
        return;
      }

      renderizarConfirmacao(dados);
    });
  }

  function renderizarConfirmacao(consulta) {
    const { diaSemana, diaNumero } = formatarChipData(consulta.data);

    container.innerHTML = `
      <div class="tela-confirmacao">
        <div class="icone-sucesso">
          <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/></svg>
        </div>
        <h1>Consulta agendada!</h1>
        <p class="subtitulo">Sua consulta foi marcada com sucesso.</p>

        <div class="resumo-consulta">
          <p><strong>${profissional.nome}</strong></p>
          <p>${diaSemana}, dia ${diaNumero} às ${consulta.horario.slice(0, 5)}</p>
          <p>Atendimento ${profissional.modalidade}</p>
        </div>

        <a href="minhas-consultas.html" class="btn-bloco btn-escuro" style="display:block; text-decoration:none; box-sizing:border-box;">Ver minhas consultas</a>
        <a href="menu.html" class="link-menor">Voltar para o início</a>
      </div>
    `;
  }

  renderizarPasso2();
});
