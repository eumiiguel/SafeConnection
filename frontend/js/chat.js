document.addEventListener('DOMContentLoaded', async () => {
  const usuario = exigirLogin();
  if (!usuario) return;

  const containerMensagens = document.getElementById('chat-mensagens');
  const form = document.getElementById('form-chat');
  const campo = document.getElementById('campo-mensagem');
  const statusEl = document.getElementById('chat-status');

  let chatId = sessionStorage.getItem('safeconnection_chat_id');

  // ids de mensagens que já estão na tela (evita mensagem duplicada quando a tela busca novidades)
  const idsNaTela = new Set();
  // enquanto a pessoa envia / o "digitando" aparece, a busca automática fica em pausa
  let ocupado = false;

  function rolarParaBaixo() {
    containerMensagens.scrollTop = containerMensagens.scrollHeight;
  }

  function adicionarBolha(remetente, texto, id) {
    if (id !== undefined && id !== null) idsNaTela.add(id);
    const bolha = document.createElement('div');
    bolha.className = `bolha bolha-${remetente}`;
    bolha.textContent = texto;
    containerMensagens.appendChild(bolha);
    rolarParaBaixo();
    return bolha;
  }

  function esperar(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // mostra "digitando..." por um tempo proporcional ao tamanho da resposta e depois a resposta
  async function responderComoDigitando(remetente, texto, id) {
    const digitando = document.createElement('div');
    digitando.className = 'bolha bolha-digitando';
    digitando.innerHTML = '<span></span><span></span><span></span>';
    containerMensagens.appendChild(digitando);
    rolarParaBaixo();

    await esperar(Math.min(2600, 700 + texto.length * 14));

    digitando.remove();
    adicionarBolha(remetente, texto, id);
  }

  function desativarFormulario() {
    campo.disabled = true;
    form.querySelector('button').disabled = true;
    campo.placeholder = 'Atendimento encerrado';
  }

  function conectarComVoluntario() {
    adicionarBolha('bot', 'Estamos conectando você o mais rápido possível...');

    setTimeout(async () => {
      try {
        ocupado = true;
        const dados = await conectarVoluntarioSimulado(chatId);
        idsNaTela.add(dados.id);
        await responderComoDigitando(dados.remetente_tipo, dados.conteudo, dados.id);
        if (statusEl) statusEl.textContent = 'com um voluntário';
      } catch (err) {
        adicionarBolha('bot', 'Não foi possível conectar agora. Tente novamente em instantes.');
      } finally {
        ocupado = false;
      }
    }, 8000);
  }

  function renderizarOpcoes() {
    const box = document.createElement('div');
    box.className = 'opcoes-atendimento';
    box.innerHTML = `
      <button type="button" class="opcao-primaria" data-acao="conectar">Conectar com um voluntário</button>
      <button type="button" class="opcao-secundaria" data-acao="reiniciar">Reiniciar atendimento</button>
      <button type="button" class="opcao-secundaria" data-acao="encerrar">Encerrar atendimento</button>
    `;
    containerMensagens.appendChild(box);
    rolarParaBaixo();

    box.querySelector('[data-acao="conectar"]').addEventListener('click', () => {
      box.remove();
      conectarComVoluntario();
    });

    box.querySelector('[data-acao="reiniciar"]').addEventListener('click', () => {
      sessionStorage.removeItem('safeconnection_chat_id');
      window.location.reload();
    });

    box.querySelector('[data-acao="encerrar"]').addEventListener('click', async () => {
      box.remove();
      try {
        await encerrarChat(chatId);
      } catch (err) {
        // segue mesmo assim
      }
      adicionarBolha('bot', 'Atendimento encerrado. Se precisar, estamos aqui 24 horas. Cuide-se!');
      if (statusEl) statusEl.textContent = 'encerrado';
      desativarFormulario();
    });
  }

  async function verificarMensagensNovas() {
    if (ocupado) return;
    try {
      const mensagens = await buscarMensagensChat(chatId);
      mensagens
        .filter((m) => !idsNaTela.has(m.id))
        .forEach((m) => adicionarBolha(m.remetente_tipo, m.conteudo, m.id));

      const temVoluntario = mensagens.some((m) => m.remetente_tipo === 'voluntario');
      if (statusEl && temVoluntario) statusEl.textContent = 'com um voluntário';

      const { status } = await buscarStatusChat(chatId);
      if (status === 'encerrado') {
        if (statusEl) statusEl.textContent = 'encerrado';
        desativarFormulario();
      }
    } catch (err) {
      // silencioso
    }
  }

  try {
    if (!chatId) {
      const dados = await iniciarChat(usuario.id);
      chatId = dados.chat_id;
      sessionStorage.setItem('safeconnection_chat_id', chatId);
      adicionarBolha('bot', dados.mensagem_inicial.conteudo, dados.mensagem_inicial.id);
    } else {
      await verificarMensagensNovas();
    }
  } catch (err) {
    adicionarBolha('bot', 'Não foi possível conectar ao servidor. O backend está rodando?');
  }

  setInterval(verificarMensagensNovas, 4000);

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const texto = campo.value.trim();
    if (!texto || ocupado) return;

    adicionarBolha('usuario', texto);
    campo.value = '';
    ocupado = true;

    try {
      const resposta = await enviarMensagemChat(chatId, texto);
      if (resposta.usuario_msg_id) idsNaTela.add(resposta.usuario_msg_id);

      if (resposta && resposta.erro) {
        adicionarBolha('bot', 'Não foi possível enviar. Tente novamente.');
      } else if (resposta && !resposta.semResposta) {
        idsNaTela.add(resposta.id);
        await responderComoDigitando(resposta.remetente_tipo || 'bot', resposta.conteudo, resposta.id);

        if (resposta.mostrarOpcoes) {
          renderizarOpcoes();
        }

        if (resposta.iniciarConexao) {
          conectarComVoluntario();
        }
      }
    } catch (err) {
      adicionarBolha('bot', 'Não foi possível enviar. Verifique se o servidor está rodando.');
    } finally {
      ocupado = false;
      campo.focus();
    }
  });
});
