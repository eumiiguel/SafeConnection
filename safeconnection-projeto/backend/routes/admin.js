const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../config/db');
const { gerarToken, bloqueado, registrarFalha, limparFalhas } = require('../sessao');

// Sem este código, qualquer pessoa poderia criar uma conta de administrador.
const CODIGO_ADMIN = process.env.CODIGO_ADMIN || 'safeconnection2026';

router.post('/cadastro', async (req, res) => {
  const { nome, email, senha, codigo_admin } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'Preencha nome, e-mail e senha.' });
  }
  if (codigo_admin !== CODIGO_ADMIN) {
    return res.status(403).json({ erro: 'Código de autorização inválido. Peça o código à equipe responsável.' });
  }

  try {
    const senha_hash = await bcrypt.hash(senha, 10);
    const [result] = await db.query(
      'INSERT INTO administradores (nome, email, senha_hash) VALUES (?, ?, ?)',
      [nome, email, senha_hash]
    );
    res.status(201).json({ id: result.insertId, nome, email });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: 'Esse e-mail já está cadastrado como admin.' });
    }
    if (err.code === 'ER_NO_SUCH_TABLE') {
      return res.status(500).json({ erro: 'A tabela administradores ainda não existe. Rode o database/migracao_admin.sql no MySQL Workbench primeiro.' });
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
    const chave = `admin:${email.toLowerCase()}`;
    if (bloqueado(chave)) {
      return res.status(429).json({ erro: 'Muitas tentativas. Aguarde alguns minutos e tente de novo.' });
    }

        const [rows] = await db.query(
      'SELECT id, nome, email, senha_hash FROM administradores WHERE email = ?',
      [email]
    );

    if (rows.length === 0) {
      registrarFalha(chave);
      return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
    }

    const admin = rows[0];
    const senhaCorreta = await bcrypt.compare(senha, admin.senha_hash);

    if (!senhaCorreta) {
      registrarFalha(chave);
      return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
    }

    limparFalhas(chave);
    res.json({ id: admin.id, nome: admin.nome, email: admin.email, token: gerarToken('admin', admin.id) });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
