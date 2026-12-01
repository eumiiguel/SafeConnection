const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../config/db');
const { gerarToken, bloqueado, registrarFalha, limparFalhas } = require('../sessao');

// Códigos de recuperação ficam em memória (somem se o servidor reiniciar). Validade: 10 minutos.
const codigosRecuperacao = new Map();

// MODO DEMO: sem serviço de e-mail, o código aparece no terminal do servidor E na resposta da API,
// para a apresentação funcionar. Para desligar, coloque MODO_DEMO_CODIGO=false no .env
// (aí o código só aparece no terminal, como se fosse o "e-mail").
const MODO_DEMO_CODIGO = process.env.MODO_DEMO_CODIGO !== 'false';

router.post('/cadastro', async (req, res) => {
  const { nome, email, senha, data_nascimento } = req.body;

  if (!nome || !email || !senha || !data_nascimento) {
    return res.status(400).json({ erro: 'Preencha todos os campos.' });
  }

  try {
    const senha_hash = await bcrypt.hash(senha, 10);
    const [result] = await db.query(
      'INSERT INTO usuarios (nome, email, senha_hash, data_nascimento) VALUES (?, ?, ?, ?)',
      [nome, email, senha_hash, data_nascimento]
    );

    await db.query(
      "INSERT INTO notificacoes (usuario_id, origem, titulo, mensagem) VALUES (?, 'sistema', ?, ?)",
      [result.insertId, 'Seja bem-vindo!', 'Seja bem-vindo ao SafeConnection! Estamos aqui por você, sempre que precisar.']
    );

    res.status(201).json({ id: result.insertId, nome, email });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: 'Esse e-mail já está cadastrado.' });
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
    const chave = `usuario:${email.toLowerCase()}`;
    if (bloqueado(chave)) {
      return res.status(429).json({ erro: 'Muitas tentativas. Aguarde alguns minutos e tente de novo.' });
    }

        const [rows] = await db.query(
      'SELECT id, nome, email, senha_hash FROM usuarios WHERE email = ?',
      [email]
    );

    if (rows.length === 0) {
      registrarFalha(chave);
      return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
    }

    const usuario = rows[0];
    const senhaCorreta = await bcrypt.compare(senha, usuario.senha_hash);

    if (!senhaCorreta) {
      registrarFalha(chave);
      return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
    }

    limparFalhas(chave);
    res.json({ id: usuario.id, nome: usuario.nome, email: usuario.email, token: gerarToken('usuario', usuario.id) });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.post('/recuperar/solicitar', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ erro: 'Digite seu e-mail.' });
  }

  try {
    const [rows] = await db.query('SELECT id FROM usuarios WHERE email = ?', [email]);
    const resposta = { ok: true };

    if (rows.length > 0) {
      const codigo = String(Math.floor(1000 + Math.random() * 9000));
      codigosRecuperacao.set(email.toLowerCase(), { codigo, expira: Date.now() + 10 * 60 * 1000, tentativas: 0 });
      console.log(`[Recuperação de senha] Código para ${email}: ${codigo}`);
      if (MODO_DEMO_CODIGO) resposta.codigo_demo = codigo;
    }

    // a resposta é a mesma exista o e-mail ou não (não revela quem tem conta)
    res.json(resposta);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.post('/recuperar/confirmar', async (req, res) => {
  const { email, codigo, nova_senha } = req.body;

  if (!email || !codigo || !nova_senha) {
    return res.status(400).json({ erro: 'Preencha o código e a nova senha.' });
  }
  if (nova_senha.length < 6) {
    return res.status(400).json({ erro: 'A nova senha precisa ter pelo menos 6 caracteres.' });
  }

  const chave = email.toLowerCase();
  const registro = codigosRecuperacao.get(chave);

  if (!registro || Date.now() > registro.expira) {
    codigosRecuperacao.delete(chave);
    return res.status(400).json({ erro: 'Código inválido ou expirado. Peça um novo código.' });
  }

  registro.tentativas += 1;
  if (registro.tentativas > 5) {
    codigosRecuperacao.delete(chave);
    return res.status(429).json({ erro: 'Muitas tentativas. Peça um novo código.' });
  }

  if (registro.codigo !== String(codigo).trim()) {
    return res.status(400).json({ erro: 'Código incorreto.' });
  }

  try {
    const novoHash = await bcrypt.hash(nova_senha, 10);
    await db.query('UPDATE usuarios SET senha_hash = ? WHERE email = ?', [novoHash, email]);
    codigosRecuperacao.delete(chave);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
