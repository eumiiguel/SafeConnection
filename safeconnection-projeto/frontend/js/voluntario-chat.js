document.addEventListener('DOMContentLoaded', async () => {
  const voluntario = exigirLoginVoluntario();
  if (!voluntario) return;

  const params = new URLSearchParams(window.location.search);
  const chatId = params.get('id');
  const containerMensagens = document.getElementById('chat-mensagens');
  const tituloEl = document.getElementById('chat-titulo');
  const form = document.getElementById('form-chat');
  const campo = document.getElementById('campo-mensagem');

  if (!chatId) {
    tituloEl.textContent = 'Conversa não encontrada';
    return;
  }

  let mensagensRenderizadas = 0;

  function adicionarBolha(remetenteTipo, texto) {
    const estilo = remetenteTipo === 'voluntario' ? 'usuario' : 'bot';
    const bolha = document.createElement('div');
    bolha.className = `bolha bolha-${estilo}`;
    bolha.textContent = texto;
    containerMensagens.appendChild(bolha);
    containerMensagens.scrollTop = containerMensagens.scrollHeight;
  }

  async function carregarMensagens() {
    try {
      const mensagens = await buscarMensagensChat(chatId);
      mensagens.slice(mensagensRenderizadas).forEach((m) => adicionarBolha(m.remetente_tipo, m.conteudo));
      mensagensRenderizadas = mensagens.length;
    } catch (err) {
      // silencioso
    }
  }

  const statusEl = document.getElementById('chat-status-voluntario');
  const btnEncerrar = document.getElementById('btn-encerrar');

  function travarConversa() {
    campo.disabled = true;
    form.querySelector('button').disabled = true;
    campo.placeholder = 'Atendimento encerrado';
    btnEncerrar.style.display = 'none';
    statusEl.textContent = 'atendimento encerrado';
  }

  btnEncerrar.addEventListener('click', async () => {
    if (!confirm('Encerrar este atendimento? A pessoa será avisada.')) return;
    const { ok, dados } = await encerrarChatVoluntario(chatId, voluntario.id);
    if (!ok) {
      alert(dados.erro || 'Não foi possível encerrar.');
      return;
    }
    await carregarMensagens();
    travarConversa();
  });

  tituloEl.textContent = 'Atendendo conversa';
  await carregarMensagens();
  try {
    const { status } = await buscarStatusChat(chatId);
    if (status === 'encerrado') travarConversa();
  } catch (err) {
    // silencioso
  }
  setInterval(carregarMensagens, 4000);

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const texto = campo.value.trim();
    if (!texto) return;

    adicionarBolha('voluntario', texto);
    mensagensRenderizadas += 1;
    campo.value = '';

    try {
      await enviarMensagemVoluntario(chatId, texto);
    } catch (err) {
      adicionarBolha('bot', 'Não foi possível enviar. Verifique se o servidor está rodando.');
      mensagensRenderizadas += 1;
    }
  });
});
