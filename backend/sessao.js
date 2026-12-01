// =============================================================
// Sessões e permissões do SafeConnection
//
// Quando a pessoa entra (login), o servidor entrega um "token" assinado.
// O site manda esse token em toda chamada, e o servidor confere:
//   - se o token é verdadeiro (assinatura) e não venceu (12 horas)
//   - se o tipo de conta pode fazer aquilo (paciente, voluntário ou admin)
//   - se a pessoa é dona do dado (um paciente não lê a conversa de outro)
//
// Chave de segurança: AUTENTICACAO=false no .env desliga as verificações
// (o site volta a funcionar sem exigir login na API).
// =============================================================

const crypto = require('crypto');
const db = require('./config/db');

const SEGREDO = process.env.SEGREDO_TOKEN || 'segredo-de-desenvolvimento-troque-no-env';
const ATIVA = process.env.AUTENTICACAO !== 'false';
const DURACAO_MS = 12 * 60 * 60 * 1000;
const TIPOS = ['usuario', 'voluntario', 'admin'];

function assinar(payload) {
  return crypto.createHmac('sha256', SEGREDO).update(payload).digest('base64url');
}

function gerarToken(tipo, id) {
  const payload = Buffer.from(JSON.stringify({ tipo, id, exp: Date.now() + DURACAO_MS })).toString('base64url');
  return `${payload}.${assinar(payload)}`;
}

function lerToken(token) {
  if (!token || typeof token !== 'string') return null;
  const partes = token.split('.');
  if (partes.length !== 2) return null;

  const [payload, assinatura] = partes;
  const recebida = Buffer.from(assinatura);
  const esperada = Buffer.from(assinar(payload));
  if (recebida.length !== esperada.length || !crypto.timingSafeEqual(recebida, esperada)) return null;

  try {
    const dados = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!dados.exp || Date.now() > dados.exp) return null;
    return { tipo: dados.tipo, id: dados.id };
  } catch (erro) {
    return null;
  }
}

// Lê os tokens enviados pelo site e guarda em req.sessoes
function identificar(req, res, next) {
  req.sessoes = {};
  for (const tipo of TIPOS) {
    const sessao = lerToken(req.headers && req.headers[`x-token-${tipo}`]);
    if (sessao && sessao.tipo === tipo) req.sessoes[tipo] = sessao;
  }
  return next();
}

// Uso: router.get('/x', exigir('admin'), (req, res) => ...)
function exigir(...tipos) {
  return (req, res, next) => {
    if (!ATIVA) return next();
    if (req.sessoes && tipos.some((tipo) => req.sessoes[tipo])) return next();
    return res.status(401).json({ erro: 'Sessão inválida ou expirada. Entre novamente.', sessao: false });
  };
}

// Com autenticação ligada, o id vem do TOKEN (não dá para se passar por outra pessoa)
function idDe(req, tipo, valorSemAutenticacao) {
  if (ATIVA && req.sessoes && req.sessoes[tipo]) return req.sessoes[tipo].id;
  return valorSemAutenticacao;
}

// A pessoa logada precisa ser a dona daquele id
function ehDono(req, res, tipo, idEsperado) {
  if (!ATIVA) return true;
  const sessao = req.sessoes && req.sessoes[tipo];
  if (sessao && String(sessao.id) === String(idEsperado)) return true;
  res.status(403).json({ erro: 'Acesso negado.' });
  return false;
}

// quem: 'usuario' (o paciente da conversa), 'voluntario' (quem assumiu) ou 'ambos'
async function podeAcessarChat(req, res, chatId, quem) {
  if (!ATIVA) return true;

  const [rows] = await db.query('SELECT usuario_id, voluntario_id FROM chats WHERE id = ?', [chatId]);
  if (rows.length === 0) {
    res.status(404).json({ erro: 'Conversa não encontrada.' });
    return false;
  }

  const usuario = req.sessoes.usuario;
  const voluntario = req.sessoes.voluntario;
  if ((quem === 'usuario' || quem === 'ambos') && usuario && rows[0].usuario_id === usuario.id) return true;
  if ((quem === 'voluntario' || quem === 'ambos') && voluntario && rows[0].voluntario_id === voluntario.id) return true;

  res.status(403).json({ erro: 'Acesso negado.' });
  return false;
}

// Limite de tentativas de login erradas (8 a cada 10 minutos por conta)
const falhas = new Map();
const MAX_FALHAS = 8;
const JANELA_MS = 10 * 60 * 1000;

function bloqueado(chave) {
  const registro = falhas.get(chave);
  if (!registro) return false;
  if (Date.now() > registro.ate) {
    falhas.delete(chave);
    return false;
  }
  return registro.n >= MAX_FALHAS;
}

function registrarFalha(chave) {
  const registro = falhas.get(chave);
  if (!registro || Date.now() > registro.ate) {
    falhas.set(chave, { n: 1, ate: Date.now() + JANELA_MS });
  } else {
    registro.n += 1;
  }
}

function limparFalhas(chave) {
  falhas.delete(chave);
}

module.exports = {
  ATIVA,
  gerarToken,
  lerToken,
  identificar,
  exigir,
  idDe,
  ehDono,
  podeAcessarChat,
  bloqueado,
  registrarFalha,
  limparFalhas,
  _assinar: assinar,
};
