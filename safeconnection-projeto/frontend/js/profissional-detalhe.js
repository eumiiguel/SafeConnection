document.addEventListener('DOMContentLoaded', async () => {
  const usuario = exigirLogin();
  if (!usuario) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const container = document.getElementById('detalhe-profissional');

  if (!id) {
    container.innerHTML = '<p>Profissional não especificado.</p>';
    return;
  }

  try {
    const p = await buscarProfissional(id);

    if (p.erro) {
      container.innerHTML = `<p>${p.erro}</p>`;
      return;
    }

    const tipoLegivel = p.tipo === 'psicologo' ? 'Psicóloga(o)' : 'Psiquiatra';
    const especialidades = (p.especialidades || '').split(',').map((e) => e.trim()).filter(Boolean);

    container.innerHTML = `
      <div style="display:flex; justify-content:center; margin-bottom:12px;">${avatarHtml(p, 96)}</div>
      <h1 style="color:var(--azul-escuro); font-size:20px;">${p.nome}</h1>
      <p class="subtitulo">${tipoLegivel}</p>
      <p style="font-size:14px; color:#444; text-align:left; margin:16px 0;">${p.bio || ''}</p>
      <div class="tags-especialidades">
        ${especialidades.map((e) => `<span class="tag">${e}</span>`).join('')}
      </div>
      <p style="font-size:13px; color:#6b6b6b; margin-top:12px;">Atendimento: ${p.modalidade} - ${p.duracao_sessao_min} min</p>
      <button class="btn-bloco btn-escuro" style="margin-top:20px;" id="btn-agendar">Agendar consulta</button>
    `;

    instalarFallbackDeFotos(container);

    document.getElementById('btn-agendar').addEventListener('click', () => {
      window.location.href = `agendar.html?id=${id}`;
    });
  } catch (err) {
    container.innerHTML = '<p>Não foi possível carregar esse profissional. O backend está rodando?</p>';
  }
});
