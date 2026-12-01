document.addEventListener('DOMContentLoaded', () => {
  const formLogin = document.getElementById('form-login');
  const formCadastro = document.getElementById('form-cadastro');

  if (formLogin) {
    formLogin.addEventListener('submit', async (evento) => {
      evento.preventDefault();
      const erroEl = document.getElementById('mensagem-erro');
      erroEl.style.display = 'none';

      const email = document.getElementById('email').value;
      const senha = document.getElementById('senha').value;

      try {
        const { ok, dados } = await loginUsuario({ email, senha });

        if (!ok) {
          erroEl.textContent = dados.erro || 'Não foi possível entrar.';
          erroEl.style.display = 'block';
          return;
        }

        localStorage.setItem('safeconnection_usuario', JSON.stringify(dados));
        window.location.href = 'menu.html';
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

      const nome = document.getElementById('nome').value;
      const email = document.getElementById('email').value;
      const nascimento = document.getElementById('nascimento').value;
      const senha = document.getElementById('senha').value;
      const confirmarSenha = document.getElementById('confirmar-senha').value;

      if (senha !== confirmarSenha) {
        erroEl.textContent = 'As senhas não coincidem.';
        erroEl.style.display = 'block';
        return;
      }

      try {
        const { ok, dados } = await cadastrarUsuario({
          nome, email, senha, data_nascimento: nascimento,
        });

        if (!ok) {
          erroEl.textContent = dados.erro || 'Não foi possível criar a conta.';
          erroEl.style.display = 'block';
          return;
        }

        sucessoEl.style.display = 'block';
        setTimeout(() => { window.location.href = 'login.html'; }, 1500);
      } catch (err) {
        erroEl.textContent = 'Não foi possível conectar ao servidor. O backend está rodando?';
        erroEl.style.display = 'block';
      }
    });
  }
});
