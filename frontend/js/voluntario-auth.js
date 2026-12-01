document.addEventListener('DOMContentLoaded', () => {
  const formLogin = document.getElementById('form-login-voluntario');
  const formCadastro = document.getElementById('form-cadastro-voluntario');

  if (formLogin) {
    formLogin.addEventListener('submit', async (evento) => {
      evento.preventDefault();
      const erroEl = document.getElementById('mensagem-erro');
      erroEl.style.display = 'none';

      const email = document.getElementById('email').value;
      const senha = document.getElementById('senha').value;

      try {
        const { ok, dados } = await loginVoluntario({ email, senha });

        if (!ok) {
          erroEl.textContent = dados.erro || 'Não foi possível entrar.';
          erroEl.style.display = 'block';
          return;
        }

        localStorage.setItem('safeconnection_voluntario', JSON.stringify(dados));
        window.location.href = 'voluntario-painel.html';
      } catch (err) {
        erroEl.textContent = 'Não foi possível conectar ao servidor. O backend está rodando?';
        erroEl.style.display = 'block';
      }
    });
  }

  if (formCadastro) {
    formCadastro.addEventListener('submit', async (evento) => {
      evento.preventDefault();
      const erroEl = document.getElementById('mensagem-erro');
      const sucessoEl = document.getElementById('mensagem-sucesso');
      erroEl.style.display = 'none';
      sucessoEl.style.display = 'none';

      const nome_social = document.getElementById('nome_social').value;
      const email = document.getElementById('email').value;
      const telefone = document.getElementById('telefone').value;
      const nascimento = document.getElementById('nascimento').value;
      const senha = document.getElementById('senha').value;
      const confirmarSenha = document.getElementById('confirmar-senha').value;

      if (senha !== confirmarSenha) {
        erroEl.textContent = 'As senhas não coincidem.';
        erroEl.style.display = 'block';
        return;
      }

      try {
        const { ok, dados } = await cadastrarVoluntario({
          nome_social, email, senha, telefone, data_nascimento: nascimento || null,
        });

        if (!ok) {
          erroEl.textContent = dados.erro || 'Não foi possível enviar o cadastro.';
          erroEl.style.display = 'block';
          return;
        }

        sucessoEl.style.display = 'block';
        setTimeout(() => { window.location.href = 'voluntario-login.html'; }, 2000);
      } catch (err) {
        erroEl.textContent = 'Não foi possível conectar ao servidor. O backend está rodando?';
        erroEl.style.display = 'block';
      }
    });
  }
});
