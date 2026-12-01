function exigirLoginVoluntario() {
  const dadosSalvos = localStorage.getItem('safeconnection_voluntario');
  if (!dadosSalvos) {
    window.location.href = 'voluntario-login.html';
    return null;
  }
  return JSON.parse(dadosSalvos);
}

document.addEventListener('DOMContentLoaded', () => {
  const voluntario = exigirLoginVoluntario();
  if (!voluntario) return;

  const nomeEl = document.getElementById('nome-voluntario-navbar');
  if (nomeEl) nomeEl.textContent = voluntario.nome_social;

  const btnSair = document.getElementById('btn-sair-voluntario');
  if (btnSair) {
    btnSair.addEventListener('click', () => {
      localStorage.removeItem('safeconnection_voluntario');
      window.location.href = 'voluntario-login.html';
    });
  }
});
