document.addEventListener('DOMContentLoaded', async () => {
  const usuario = exigirLogin();
  if (!usuario) return;

  function mostrar(elemento, texto) {
    elemento.textContent = texto;
    elemento.style.display = texto ? 'block' : 'none';
  }

  const nomeEl = document.getElementById('conta-nome');
  const emailEl = document.getElementById('conta-email');
  const avatarEl = document.getElementById('avatar-conta');
  const campoNome = document.getElementById('dados-nome');
  const campoNascimento = document.getElementById('dados-nascimento');

  try {
    const { ok, dados } = await buscarUsuario(usuario.id);
    if (!ok) {
      mostrar(emailEl, dados.erro || 'Não foi possível carregar seus dados.');
      return;
    }
    nomeEl.textContent = dados.nome;
    emailEl.textContent = `${dados.email} - conta criada em ${dados.criado_em}`;
    avatarEl.textContent = dados.nome.trim()[0].toUpperCase();
    campoNome.value = dados.nome;
    campoNascimento.value = dados.data_nascimento;
  } catch (err) {
    emailEl.textContent = 'Não foi possível conectar ao servidor. O backend está rodando?';
  }

  // ---- salvar dados ----
  document.getElementById('form-dados').addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const erro = document.getElementById('erro-dados');
    const sucesso = document.getElementById('sucesso-dados');
    mostrar(erro, '');
    mostrar(sucesso, '');

    const { ok, dados } = await atualizarUsuario(usuario.id, {
      nome: campoNome.value,
      data_nascimento: campoNascimento.value,
    });

    if (!ok) {
      mostrar(erro, dados.erro || 'Não foi possível salvar.');
      return;
    }

    // atualiza o nome guardado no navegador (usado na saudação e na navbar)
    localStorage.setItem('safeconnection_usuario', JSON.stringify({ ...usuario, nome: dados.nome }));
    nomeEl.textContent = dados.nome;
    avatarEl.textContent = dados.nome.trim()[0].toUpperCase();
    const nomeNavbar = document.getElementById('nome-usuario-navbar');
    if (nomeNavbar) nomeNavbar.textContent = dados.nome.split(' ')[0];
    mostrar(sucesso, 'Dados atualizados com sucesso!');
  });

  // ---- alterar senha ----
  document.getElementById('form-senha').addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const erro = document.getElementById('erro-senha');
    const sucesso = document.getElementById('sucesso-senha');
    mostrar(erro, '');
    mostrar(sucesso, '');

    const nova = document.getElementById('senha-nova').value;
    if (nova !== document.getElementById('senha-confirmar').value) {
      mostrar(erro, 'As senhas não coincidem.');
      return;
    }

    const { ok, dados } = await alterarSenha(usuario.id, {
      senha_atual: document.getElementById('senha-atual').value,
      nova_senha: nova,
    });

    if (!ok) {
      mostrar(erro, dados.erro || 'Não foi possível alterar a senha.');
      return;
    }

    evento.target.reset();
    mostrar(sucesso, 'Senha alterada com sucesso!');
  });

  // ---- excluir conta ----
  document.getElementById('form-excluir').addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const erro = document.getElementById('erro-excluir');
    mostrar(erro, '');

    if (!confirm('Última confirmação: excluir sua conta e todos os seus dados para sempre?')) return;

    const { ok, dados } = await excluirConta(usuario.id, document.getElementById('excluir-senha').value);

    if (!ok) {
      mostrar(erro, dados.erro || 'Não foi possível excluir a conta.');
      return;
    }

    localStorage.removeItem('safeconnection_usuario');
    sessionStorage.removeItem('safeconnection_chat_id');
    alert('Sua conta foi excluída. Cuide-se, e volte quando precisar.');
    window.location.href = 'index.html';
  });
});
