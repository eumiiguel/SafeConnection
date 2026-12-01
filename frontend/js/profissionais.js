document.addEventListener('DOMContentLoaded', async () => {
  const usuario = exigirLogin();
  if (!usuario) return;

  const container = document.getElementById('lista-profissionais');

  try {
    const profissionais = await buscarProfissionais();

    if (profissionais.length === 0) {
      container.innerHTML = '<p>Nenhum profissional disponível no momento.</p>';
      return;
    }

    container.innerHTML = profissionais.map((p) => {
      const tipoLegivel = p.tipo === 'psicologo' ? 'Psicóloga(o)' : 'Psiquiatra';
      return `
        <div class="card-profissional">
          ${avatarHtml(p, 64)}
          <div class="info">
            <h3>${p.nome}</h3>
            <p class="registro">${tipoLegivel} - ${p.registro_profissional}</p>
            <p class="estrelas">&#9733; ${Number(p.nota_media).toFixed(1)} (${p.total_avaliacoes})</p>
            <div class="acoes">
              <a href="profissional-detalhe.html?id=${p.id}" class="btn-mini outline">Ver perfil</a>
              <a href="profissional-detalhe.html?id=${p.id}" class="btn-mini escuro">Agendar</a>
            </div>
          </div>
        </div>
      `;
    }).join('');
    instalarFallbackDeFotos(container);
  } catch (err) {
    container.innerHTML = '<p>Não foi possível conectar ao servidor. O backend está rodando?</p>';
  }
});
