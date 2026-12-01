const express = require('express');
const router = express.Router();
const db = require('../config/db');
const {
  PRIMEIRA_MENSAGEM,
  mensagemConexao,
  normalizar,
  querFalarComVoluntario,
  escolherResposta,
} = require('../respostas');
const { exigir, idDe, podeAcessarChat } = require('../sessao');

router.post('/', exigir('usuario'), async (req, res) => {
  const usuario_id = idDe(req, 'usuario', req.body.usuario_id);
  if (!usuario_id) {
    return res.status(400).json({ erro: 'usuario_id é obrigatório.' });
  }

  try {
    const [resultChat] = await db.query(
      'INSERT INTO chats (usuario_id, status) VALUES (?, ?)',
      [usuario_id, 'bot_atendendo']
    );
    const chatId = resultChat.insertId;

    const [resultMsg] = await db.query(
      'INSERT INTO mensagens (chat_id, remetente_tipo, conteudo) VALUES (?, ?, ?)',
      [chatId, 'bot', PRIMEIRA_MENSAGEM]
    );

    res.status(201).json({
      chat_id: chatId,
      mensagem_inicial: { id: resultMsg.insertId, remetente_tipo: 'bot', conteudo: PRIMEIRA_MENSAGEM },
    });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.get('/:id/mensagens', exigir('usuario', 'voluntario'), async (req, res) => {
  try {
    if (!(await podeAcessarChat(req, res, req.params.id, 'ambos'))) return;
    const [rows] = await db.query(
      'SELECT id, remetente_tipo, conteudo, enviado_em FROM mensagens WHERE chat_id = ? ORDER BY enviado_em ASC, id ASC',
      [req.params.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.get('/:id/status', exigir('usuario', 'voluntario'), async (req, res) => {
  try {
    if (!(await podeAcessarChat(req, res, req.params.id, 'ambos'))) return;
    const [rows] = await db.query('SELECT status FROM chats WHERE id = ?', [req.params.id]);
    res.json({ status: rows.length > 0 ? rows[0].status : 'nao_encontrado' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.post('/:id/mensagens', exigir('usuario'), async (req, res) => {
  const { conteudo } = req.body;
  const chatId = req.params.id;

  if (!conteudo || !conteudo.trim()) {
    return res.status(400).json({ erro: 'Mensagem vazia.' });
  }

  try {
    if (!(await podeAcessarChat(req, res, chatId, 'usuario'))) return;

    const [resultUsuario] = await db.query(
      'INSERT INTO mensagens (chat_id, remetente_tipo, conteudo) VALUES (?, ?, ?)',
      [chatId, 'usuario', conteudo]
    );
    const usuarioMsgId = resultUsuario.insertId;

    const [[chatAtual]] = await db.query('SELECT status FROM chats WHERE id = ?', [chatId]);

    if (chatAtual && chatAtual.status === 'encerrado') {
      return res.status(201).json({ semResposta: true, usuario_msg_id: usuarioMsgId });
    }

    const jaComVoluntario = Boolean(chatAtual) && chatAtual.status === 'com_voluntario';

    // A pessoa pode pedir um voluntário a qualquer momento, digitando isso no chat
    if (!jaComVoluntario && querFalarComVoluntario(normalizar(conteudo))) {
      const respostaPonte = 'Claro! Vou te conectar com um voluntário agora.';
      const [resultPonte] = await db.query(
        'INSERT INTO mensagens (chat_id, remetente_tipo, conteudo) VALUES (?, ?, ?)',
        [chatId, 'bot', respostaPonte]
      );
      return res.status(201).json({
        id: resultPonte.insertId,
        remetente_tipo: 'bot',
        conteudo: respostaPonte,
        iniciarConexao: true,
        usuario_msg_id: usuarioMsgId,
      });
    }

    const [[{ total }]] = await db.query(
      "SELECT COUNT(*) AS total FROM mensagens WHERE chat_id = ? AND remetente_tipo IN ('bot','voluntario')",
      [chatId]
    );

    const [[{ totalUsuario }]] = await db.query(
      "SELECT COUNT(*) AS totalUsuario FROM mensagens WHERE chat_id = ? AND remetente_tipo = 'usuario'",
      [chatId]
    );

    // últimas respostas dadas, para não repetir a mesma frase
    const [ultimas] = await db.query(
      "SELECT conteudo FROM mensagens WHERE chat_id = ? AND remetente_tipo IN ('bot','voluntario') ORDER BY id DESC LIMIT 6",
      [chatId]
    );

    const voz = jaComVoluntario ? 'voluntario' : 'bot';
    const { texto: resposta, risco } = escolherResposta(conteudo, {
      voz,
      indice: total,
      recentes: ultimas.map((u) => u.conteudo),
    });

    const [resultResposta] = await db.query(
      'INSERT INTO mensagens (chat_id, remetente_tipo, conteudo) VALUES (?, ?, ?)',
      [chatId, voz, resposta]
    );

    if (!jaComVoluntario) {
      await db.query(
        "UPDATE chats SET status = 'aguardando_voluntario' WHERE id = ? AND status = 'bot_atendendo'",
        [chatId]
      );
    }

    res.status(201).json({
      id: resultResposta.insertId,
      remetente_tipo: voz,
      conteudo: resposta,
      mostrarOpcoes: !jaComVoluntario && totalUsuario === 1 && !risco,
      usuario_msg_id: usuarioMsgId,
    });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.post('/:id/conectar-voluntario', exigir('usuario'), async (req, res) => {
  const chatId = req.params.id;
  const mensagem = mensagemConexao();

  try {
    if (!(await podeAcessarChat(req, res, chatId, 'usuario'))) return;

    const [result] = await db.query(
      "INSERT INTO mensagens (chat_id, remetente_tipo, conteudo) VALUES (?, 'voluntario', ?)",
      [chatId, mensagem]
    );
    await db.query("UPDATE chats SET status = 'com_voluntario' WHERE id = ?", [chatId]);
    res.status(201).json({ id: result.insertId, remetente_tipo: 'voluntario', conteudo: mensagem });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.post('/:id/encerrar', exigir('usuario'), async (req, res) => {
  try {
    if (!(await podeAcessarChat(req, res, req.params.id, 'usuario'))) return;
    await db.query("UPDATE chats SET status = 'encerrado', encerrado_em = NOW() WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
