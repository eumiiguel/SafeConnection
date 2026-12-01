function exigirLoginAdmin() {
  const dadosSalvos = localStorage.getItem('safeconnection_admin');
  if (!dadosSalvos) {
    window.location.href = 'admin-login.html';
    return null;
  }
  return JSON.parse(dadosSalvos);
}

document.addEventListener('DOMContentLoaded', () => {
  const admin = exigirLoginAdmin();
  if (!admin) return;

  const nomeEl = document.getElementById('nome-admin-navbar');
  if (nomeEl) nomeEl.textContent = admin.nome;

  const btnSair = document.getElementById('btn-sair-admin');
  if (btnSair) {
    btnSair.addEventListener('click', () => {
      localStorage.removeItem('safeconnection_admin');
      window.location.href = 'admin-login.html';
    });
  }
});
