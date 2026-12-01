function exigirLogin() {
  const dadosSalvos = localStorage.getItem('safeconnection_usuario');
  if (!dadosSalvos) {
    window.location.href = 'login.html';
    return null;
  }
  return JSON.parse(dadosSalvos);
}

document.addEventListener('DOMContentLoaded', () => {
  const usuario = exigirLogin();
  if (!usuario) return;

  const primeiroNome = usuario.nome ? usuario.nome.split(' ')[0] : 'visitante';

  const nomeNavbar = document.getElementById('nome-usuario-navbar');
  if (nomeNavbar) {
    nomeNavbar.textContent = primeiroNome;
    nomeNavbar.classList.add('nome-clicavel');
    nomeNavbar.title = 'Minha conta';
    nomeNavbar.addEventListener('click', () => { window.location.href = 'conta.html'; });
  }

  const btnSair = document.getElementById('btn-sair');
  if (btnSair) {
    btnSair.addEventListener('click', () => {
      localStorage.removeItem('safeconnection_usuario');
      sessionStorage.removeItem('safeconnection_chat_id');
      window.location.href = 'login.html';
    });
  }
});
