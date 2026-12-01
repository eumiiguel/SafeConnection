const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../config/db');
const { exigir, idDe, ehDono, podeAcessarChat, gerarToken, bloqueado, registrarFalha, limparFalhas } = require('../sessao');

router.post('/cadastro', async (req, res) => {
  const { nome_social, email, senha, telefone, data_nascimento } = req.body;

  if (!nome_social || !email || !senha) {
    return res.status(400).json({ erro: 'Preencha nome, e-mail e senha.' });
  }

  try {
    const senha_hash = await bcrypt.hash(senha, 10);
    const [result] = await db.query(
      'INSERT INTO voluntarios (nome_social, email, senha_hash, telefone, data_nascimento) VALUES (?, ?, ?, ?, ?)',
      [nome_social, email, senha_hash, telefone || null, data_nascimento || null]
    );
    res.status(201).json({ id: result.insertId, nome_social, email });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: 'Esse e-mail já está cadastrado como voluntário.' });
    }
    res.status(500).json({ erro: err.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: 'Preencha e-mail e senha.' });
  }

  try {
    const chave = `voluntario:${email.toLowerCase()}`;
    if (bloqueado(chave)) {
      return res.status(429).json({ erro: 'Muitas tentativas. Aguarde alguns minutos e tente de novo.' });
    }

        const [rows] = await db.query(
      'SELECT id, nome_social, email, senha_hash, status_aprovacao FROM voluntarios WHERE email = ?',
      [email]
    );

    if (rows.length === 0) {
      registrarFalha(chave);
      return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
    }

    const voluntario = rows[0];
    const senhaCorreta = await bcrypt.compare(senha, voluntario.senha_hash);

    if (!senhaCorreta) {
      registrarFalha(chave);
      return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
    }

    if (voluntario.status_aprovacao !== 'aprovado') {
      return res.status(403).json({ erro: 'Seu cadastro ainda está em análise. Aguarde a aprovação para entrar.' });
    }

    limparFalhas(chave);
    res.json({ id: voluntario.id, nome_social: voluntario.nome_social, email: voluntario.email, token: gerarToken('voluntario', voluntario.id) });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.get('/chats/esperando', exigir('voluntario'), async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT c.id, c.status, c.iniciado_em, u.nome AS usuario_nome,
        (SELECT conteudo FROM mensagens m WHERE m.chat_id = c.id ORDER BY m.enviado_em DESC LIMIT 1) AS ultima_mensagem
      FROM chats c
      JOIN usuarios u ON u.id = c.usuario_id
      WHERE c.voluntario_id IS NULL AND c.status IN ('bot_atendendo', 'aguardando_voluntario')
      ORDER BY c.iniciado_em ASC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.get('/chats/meus/:voluntarioId', exigir('voluntario'), async (req, res) => {
  if (!ehDono(req, res, 'voluntario', req.params.voluntarioId)) return;

  try {
    const [rows] = await db.query(`
      SELECT c.id, c.status, c.iniciado_em, u.nome AS usuario_nome,
        (SELECT conteudo FROM mensagens m WHERE m.chat_id = c.id ORDER BY m.enviado_em DESC LIMIT 1) AS ultima_mensagem
      FROM chats c
      JOIN usuarios u ON u.id = c.usuario_id
      WHERE c.voluntario_id = ? AND c.status = 'com_voluntario'
      ORDER BY c.iniciado_em DESC
    `, [req.params.voluntarioId]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.post('/chats/:id/assumir', exigir('voluntario'), async (req, res) => {
  const voluntario_id = idDe(req, 'voluntario', req.body.voluntario_id);

  if (!voluntario_id) {
    return res.status(400).json({ erro: 'voluntario_id é obrigatório.' });
  }

  try {
    const [result] = await db.query(
      "UPDATE chats SET voluntario_id = ?, status = 'com_voluntario' WHERE id = ? AND voluntario_id IS NULL",
      [voluntario_id, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(409).json({ erro: 'Esse chat já foi assumido por outro voluntário.' });
    }

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.post('/chats/:id/mensagens', exigir('voluntario'), async (req, res) => {
  const { conteudo } = req.body;

  if (!conteudo) {
    return res.status(400).json({ erro: 'Mensagem vazia.' });
  }

  try {
    if (!(await podeAcessarChat(req, res, req.params.id, 'voluntario'))) return;

    const [result] = await db.query(
      "INSERT INTO mensagens (chat_id, remetente_tipo, conteudo) VALUES (?, 'voluntario', ?)",
      [req.params.id, conteudo]
    );
    res.status(201).json({ id: result.insertId, remetente_tipo: 'voluntario', conteudo });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.post('/chats/:id/encerrar', exigir('voluntario'), async (req, res) => {
  const voluntario_id = idDe(req, 'voluntario', req.body.voluntario_id);

  if (!voluntario_id) {
    return res.status(400).json({ erro: 'voluntario_id é obrigatório.' });
  }

  try {
    const [resultado] = await db.query(
      "UPDATE chats SET status = 'encerrado', encerrado_em = NOW() WHERE id = ? AND voluntario_id = ? AND status = 'com_voluntario'",
      [req.params.id, voluntario_id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Conversa não encontrada ou já encerrada.' });
    }

    await db.query(
      "INSERT INTO mensagens (chat_id, remetente_tipo, conteudo) VALUES (?, 'voluntario', ?)",
      [req.params.id, 'Vou encerrar nosso atendimento por aqui. Cuide-se, e volte sempre que precisar: estamos aqui 24 horas.']
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.get('/pendentes', exigir('admin'), async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, nome_social, email, telefone, cidade_estado, profissao, criado_em FROM voluntarios WHERE status_aprovacao = ? ORDER BY criado_em ASC',
      ['pendente']
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.patch('/:id/status', exigir('admin'), async (req, res) => {
  const { status } = req.body;

  if (!['aprovado', 'reprovado'].includes(status)) {
    return res.status(400).json({ erro: "status deve ser 'aprovado' ou 'reprovado'." });
  }

  try {
    await db.query('UPDATE voluntarios SET status_aprovacao = ? WHERE id = ?', [status, req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
