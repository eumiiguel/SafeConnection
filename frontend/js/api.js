// Endereco base da API - se ajusta sozinho ao endereco usado pra abrir o site
// (funciona em localhost, no IP da rede local, ou futuramente num dominio de producao)
const API_URL = `${window.location.protocol}//${window.location.hostname}:3000/api`;

// Link fixo da sala do Google Meet
const LINK_LIGACAO_MEET = 'https://meet.google.com/atr-hjuh-uup';

// ---------- sessão: o token de quem está logado vai junto em toda chamada à API ----------
const _fetchOriginal = window.fetch.bind(window);
let _redirecionando = false;

function tokenSalvo(chave) {
  try {
    const dados = JSON.parse(localStorage.getItem(chave) || 'null');
    return dados && dados.token ? dados.token : null;
  } catch (erro) {
    return null;
  }
}

// Qual login pedir de novo, conforme a página em que a pessoa está
function alvoDeLogin() {
  const arquivo = window.location.pathname.split('/').pop();
  if (arquivo.startsWith('admin')) return { chave: 'safeconnection_admin', pagina: 'admin-login.html' };
  if (arquivo.startsWith('voluntario')) return { chave: 'safeconnection_voluntario', pagina: 'voluntario-login.html' };
  return { chave: 'safeconnection_usuario', pagina: 'login.html' };
}

function sessaoExpirada() {
  if (_redirecionando) return;
  const { chave, pagina } = alvoDeLogin();
  localStorage.removeItem(chave);
  sessionStorage.removeItem('safeconnection_chat_id');
  if (!window.location.pathname.endsWith(pagina)) {
    _redirecionando = true;
    window.location.href = pagina;
  }
}

window.fetch = async function (url, opcoes = {}) {
  if (typeof url !== 'string' || !url.startsWith(API_URL)) {
    return _fetchOriginal(url, opcoes);
  }

  const cabecalhos = { ...(opcoes.headers || {}) };
  [['usuario', 'safeconnection_usuario'], ['voluntario', 'safeconnection_voluntario'], ['admin', 'safeconnection_admin']]
    .forEach(([tipo, chave]) => {
      const token = tokenSalvo(chave);
      if (token) cabecalhos[`x-token-${tipo}`] = token;
    });

  const resposta = await _fetchOriginal(url, { ...opcoes, headers: cabecalhos });

  if (resposta.status === 401) {
    // só desloga quando o servidor diz que a SESSÃO é inválida (senha errada em formulário não desloga)
    const corpo = await resposta.clone().json().catch(() => null);
    if (corpo && corpo.sessao === false) sessaoExpirada();
  }
  return resposta;
};

async function buscarEspecialidades() {
  const resposta = await fetch(`${API_URL}/especialidades`);
  return resposta.json();
}

async function cadastrarUsuario(dados) {
  const resposta = await fetch(`${API_URL}/auth/cadastro`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function loginUsuario(dados) {
  const resposta = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function buscarProfissionais() {
  const resposta = await fetch(`${API_URL}/profissionais`);
  return resposta.json();
}

async function buscarProfissional(id) {
  const resposta = await fetch(`${API_URL}/profissionais/${id}`);
  return resposta.json();
}

async function iniciarChat(usuarioId) {
  const resposta = await fetch(`${API_URL}/chats`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario_id: usuarioId }),
  });
  return resposta.json();
}

async function buscarMensagensChat(chatId) {
  const resposta = await fetch(`${API_URL}/chats/${chatId}/mensagens`);
  return resposta.json();
}

async function enviarMensagemChat(chatId, conteudo) {
  const resposta = await fetch(`${API_URL}/chats/${chatId}/mensagens`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ conteudo }),
  });
  return resposta.json();
}

async function conectarVoluntarioSimulado(chatId) {
  const resposta = await fetch(`${API_URL}/chats/${chatId}/conectar-voluntario`, { method: 'POST' });
  return resposta.json();
}

async function encerrarChat(chatId) {
  const resposta = await fetch(`${API_URL}/chats/${chatId}/encerrar`, { method: 'POST' });
  return resposta.json();
}

async function criarConsulta(dados) {
  const resposta = await fetch(`${API_URL}/consultas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function buscarHorarios(profissionalId) {
  const resposta = await fetch(`${API_URL}/consultas/horarios/${profissionalId}`);
  return resposta.json();
}

async function cadastrarVoluntario(dados) {
  const resposta = await fetch(`${API_URL}/voluntarios/cadastro`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function loginVoluntario(dados) {
  const resposta = await fetch(`${API_URL}/voluntarios/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function buscarChatsEsperando() {
  const resposta = await fetch(`${API_URL}/voluntarios/chats/esperando`);
  return resposta.json();
}

async function buscarMeusChats(voluntarioId) {
  const resposta = await fetch(`${API_URL}/voluntarios/chats/meus/${voluntarioId}`);
  return resposta.json();
}

async function assumirChat(chatId, voluntarioId) {
  const resposta = await fetch(`${API_URL}/voluntarios/chats/${chatId}/assumir`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ voluntario_id: voluntarioId }),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function enviarMensagemVoluntario(chatId, conteudo) {
  const resposta = await fetch(`${API_URL}/voluntarios/chats/${chatId}/mensagens`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ conteudo }),
  });
  return resposta.json();
}

async function buscarVoluntariosPendentes() {
  const resposta = await fetch(`${API_URL}/voluntarios/pendentes`);
  return resposta.json();
}

async function atualizarStatusVoluntario(id, status) {
  const resposta = await fetch(`${API_URL}/voluntarios/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function registrarChamada(usuarioId) {
  const resposta = await fetch(`${API_URL}/chamadas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario_id: usuarioId, tipo: 'normal' }),
  });
  return resposta.json();
}

async function buscarChamadasRecentes() {
  const resposta = await fetch(`${API_URL}/chamadas/recentes`);
  return resposta.json();
}

async function buscarLembretes(usuarioId) {
  const resposta = await fetch(`${API_URL}/lembretes/usuario/${usuarioId}`);
  return resposta.json();
}

async function criarLembrete(dados) {
  const resposta = await fetch(`${API_URL}/lembretes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function removerLembrete(id) {
  const resposta = await fetch(`${API_URL}/lembretes/${id}`, { method: 'DELETE' });
  return resposta.json();
}

async function buscarNotificacoes(usuarioId) {
  const resposta = await fetch(`${API_URL}/notificacoes/usuario/${usuarioId}`);
  return resposta.json();
}

async function contarNotificacoesNaoLidas(usuarioId) {
  const resposta = await fetch(`${API_URL}/notificacoes/usuario/${usuarioId}/nao-lidas`);
  return resposta.json();
}

async function marcarTodasNotificacoesLidas(usuarioId) {
  const resposta = await fetch(`${API_URL}/notificacoes/usuario/${usuarioId}/marcar-todas`, { method: 'PATCH' });
  return resposta.json();
}

async function cadastrarAdmin(dados) {
  const resposta = await fetch(`${API_URL}/admin/cadastro`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function loginAdmin(dados) {
  const resposta = await fetch(`${API_URL}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

// ---------- conta do usuário ----------
async function buscarUsuario(id) {
  const resposta = await fetch(`${API_URL}/usuarios/${id}`);
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function atualizarUsuario(id, dados) {
  const resposta = await fetch(`${API_URL}/usuarios/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function alterarSenha(id, dados) {
  const resposta = await fetch(`${API_URL}/usuarios/${id}/senha`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function excluirConta(id, senha) {
  const resposta = await fetch(`${API_URL}/usuarios/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ senha }),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

// ---------- recuperar senha ----------
async function solicitarCodigoSenha(email) {
  const resposta = await fetch(`${API_URL}/auth/recuperar/solicitar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function confirmarNovaSenha(dados) {
  const resposta = await fetch(`${API_URL}/auth/recuperar/confirmar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

// ---------- minhas consultas ----------
async function buscarConsultasUsuario(usuarioId) {
  const resposta = await fetch(`${API_URL}/consultas/usuario/${usuarioId}`);
  return resposta.json();
}

async function cancelarConsulta(id, usuarioId) {
  const resposta = await fetch(`${API_URL}/consultas/${id}/cancelar`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario_id: usuarioId }),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

async function avaliarConsulta(id, dados) {
  const resposta = await fetch(`${API_URL}/consultas/${id}/avaliar`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

// ---------- admin: consultas ----------
async function buscarConsultasAgendadas() {
  const resposta = await fetch(`${API_URL}/consultas/agendadas`);
  return resposta.json();
}

async function marcarConsultaRealizada(id) {
  const resposta = await fetch(`${API_URL}/consultas/${id}/realizada`, { method: 'PATCH' });
  return { ok: resposta.ok, dados: await resposta.json() };
}

// ---------- chat: status e encerramento pelo voluntário ----------
async function buscarStatusChat(chatId) {
  const resposta = await fetch(`${API_URL}/chats/${chatId}/status`);
  return resposta.json();
}

async function encerrarChatVoluntario(chatId, voluntarioId) {
  const resposta = await fetch(`${API_URL}/voluntarios/chats/${chatId}/encerrar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ voluntario_id: voluntarioId }),
  });
  return { ok: resposta.ok, dados: await resposta.json() };
}

// Protege textos digitados por pessoas antes de colocá-los na tela (evita injeção de HTML)
function escaparHtml(texto) {
  return String(texto === null || texto === undefined ? '' : texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
