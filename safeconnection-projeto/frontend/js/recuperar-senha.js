document.addEventListener('DOMContentLoaded', () => {
  const passo1 = document.getElementById('passo-1');
  const passo2 = document.getElementById('passo-2');
  const caixaDemo = document.getElementById('caixa-demo');
  let emailUsado = '';

  function mostrar(elemento, texto) {
    elemento.textContent = texto;
    elemento.style.display = texto ? 'block' : 'none';
  }

  async function pedirCodigo() {
    const { ok, dados } = await solicitarCodigoSenha(emailUsado);
    if (!ok) return { ok, dados };

    if (dados.codigo_demo) {
      // MODO DEMO: sem serviço de e-mail, mostramos o código na tela
      caixaDemo.style.display = 'block';
      caixaDemo.innerHTML = `Modo demonstração: seu código é <strong>${dados.codigo_demo}</strong><br><small>Em produção ele seria enviado por e-mail.</small>`;
    } else {
      caixaDemo.style.display = 'none';
    }
    return { ok, dados };
  }

  document.getElementById('form-solicitar').addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const erro = document.getElementById('erro-passo-1');
    mostrar(erro, '');
    emailUsado = document.getElementById('rec-email').value.trim();

    try {
      const { ok, dados } = await pedirCodigo();
      if (!ok) {
        mostrar(erro, dados.erro || 'Não foi possível enviar o código.');
        return;
      }
      passo1.style.display = 'none';
      passo2.style.display = 'block';
    } catch (err) {
      mostrar(erro, 'Não foi possível conectar ao servidor. O backend está rodando?');
    }
  });

  document.getElementById('reenviar-codigo').addEventListener('click', async (evento) => {
    evento.preventDefault();
    try {
      await pedirCodigo();
      mostrar(document.getElementById('sucesso-passo-2'), 'Enviamos um novo código.');
    } catch (err) {
      mostrar(document.getElementById('erro-passo-2'), 'Não foi possível conectar ao servidor.');
    }
  });

  document.getElementById('form-confirmar').addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const erro = document.getElementById('erro-passo-2');
    const sucesso = document.getElementById('sucesso-passo-2');
    mostrar(erro, '');
    mostrar(sucesso, '');

    const senha = document.getElementById('rec-senha').value;
    if (senha !== document.getElementById('rec-senha2').value) {
      mostrar(erro, 'As senhas não coincidem.');
      return;
    }

    try {
      const { ok, dados } = await confirmarNovaSenha({
        email: emailUsado,
        codigo: document.getElementById('rec-codigo').value.trim(),
        nova_senha: senha,
      });

      if (!ok) {
        mostrar(erro, dados.erro || 'Não foi possível redefinir a senha.');
        return;
      }

      mostrar(sucesso, 'Senha redefinida com sucesso! Redirecionando para o login...');
      setTimeout(() => { window.location.href = 'login.html'; }, 2000);
    } catch (err) {
      mostrar(erro, 'Não foi possível conectar ao servidor. O backend está rodando?');
    }
  });
});
