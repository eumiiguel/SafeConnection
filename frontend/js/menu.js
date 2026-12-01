document.addEventListener('DOMContentLoaded', () => {
  const dadosSalvos = localStorage.getItem('safeconnection_usuario');
  if (!dadosSalvos) return;

  const usuario = JSON.parse(dadosSalvos);
  const primeiroNome = usuario.nome ? usuario.nome.split(' ')[0] : 'visitante';

  const elSaudacao = document.getElementById('saudacao-nome');
  if (elSaudacao) elSaudacao.textContent = `Olá, ${primeiroNome}!`;

  const btnLigacao = document.getElementById('btn-iniciar-ligacao');
  if (btnLigacao) {
    btnLigacao.addEventListener('click', async () => {
      try {
        await registrarChamada(usuario.id);
      } catch (err) {
        // mesmo se o registro falhar, ainda abre a chamada
      }
      window.open(LINK_LIGACAO_MEET, '_blank');
    });
  }
});
