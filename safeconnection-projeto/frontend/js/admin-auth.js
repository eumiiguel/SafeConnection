document.addEventListener('DOMContentLoaded', () => {
  const formLogin = document.getElementById('form-login-admin');
  const formCadastro = document.getElementById('form-cadastro-admin');

  if (formLogin) {
    formLogin.addEventListener('submit', async (evento) => {
      evento.preventDefault();
      const erroEl = document.getElementById('mensagem-erro');
      erroEl.style.display = 'none';

      const email = document.getElementById('email').value;
      const senha = document.getElementById('senha').value;

      try {
        const { ok, dados } = await loginAdmin({ email, senha });

        if (!ok) {
          erroEl.textContent = dados.erro || 'Não foi possível entrar.';
          erroEl.style.display = 'block';
          return;
        }

        localStorage.setItem('safeconnection_admin', JSON.stringify(dados));
        window.location.href = 'admin.html';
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
      const senha = document.getElementById('senha').value;
      const confirmarSenha = document.getElementById('confirmar-senha').value;

      if (senha !== confirmarSenha) {
        erroEl.textContent = 'As senhas não coincidem.';
        erroEl.style.display = 'block';
        return;
      }

      try {
        const { ok, dados } = await cadastrarAdmin({
          nome, email, senha, codigo_admin: document.getElementById('codigo-admin').value,
        });

        if (!ok) {
          erroEl.textContent = dados.erro || 'Não foi possível criar a conta.';
          erroEl.style.display = 'block';
          return;
        }

        sucessoEl.style.display = 'block';
        setTimeout(() => { window.location.href = 'admin-login.html'; }, 1500);
      } catch (err) {
        erroEl.textContent = 'Não foi possível conectar ao servidor. O backend está rodando?';
        erroEl.style.display = 'block';
      }
    });
  }
});
