const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../config/db');
const { exigir, ehDono } = require('../sessao');

router.get('/', exigir('admin'), async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, nome, email, criado_em FROM usuarios');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.get('/:id', exigir('usuario'), async (req, res) => {
  if (!ehDono(req, res, 'usuario', req.params.id)) return;

  try {
    const [rows] = await db.query(
      "SELECT id, nome, email, DATE_FORMAT(data_nascimento, '%Y-%m-%d') AS data_nascimento, DATE_FORMAT(criado_em, '%d/%m/%Y') AS criado_em FROM usuarios WHERE id = ?",
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado.' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.put('/:id', exigir('usuario'), async (req, res) => {
  if (!ehDono(req, res, 'usuario', req.params.id)) return;

  const { nome, data_nascimento } = req.body;

  if (!nome || !nome.trim() || !data_nascimento) {
    return res.status(400).json({ erro: 'Preencha nome e data de nascimento.' });
  }

  try {
    await db.query('UPDATE usuarios SET nome = ?, data_nascimento = ? WHERE id = ?', [nome.trim(), data_nascimento, req.params.id]);
    res.json({ ok: true, nome: nome.trim() });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.put('/:id/senha', exigir('usuario'), async (req, res) => {
  if (!ehDono(req, res, 'usuario', req.params.id)) return;

  const { senha_atual, nova_senha } = req.body;

  if (!senha_atual || !nova_senha) {
    return res.status(400).json({ erro: 'Preencha a senha atual e a nova senha.' });
  }
  if (nova_senha.length < 6) {
    return res.status(400).json({ erro: 'A nova senha precisa ter pelo menos 6 caracteres.' });
  }

  try {
    const [rows] = await db.query('SELECT senha_hash FROM usuarios WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado.' });
    }

    const confere = await bcrypt.compare(senha_atual, rows[0].senha_hash);
    if (!confere) {
      return res.status(401).json({ erro: 'A senha atual está incorreta.' });
    }

    const novoHash = await bcrypt.hash(nova_senha, 10);
    await db.query('UPDATE usuarios SET senha_hash = ? WHERE id = ?', [novoHash, req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Exclui a conta e tudo ligado a ela (chats, consultas, lembretes, notificações) - direito do usuário (LGPD)
router.delete('/:id', exigir('usuario'), async (req, res) => {
  if (!ehDono(req, res, 'usuario', req.params.id)) return;

  const { senha } = req.body || {};

  if (!senha) {
    return res.status(400).json({ erro: 'Digite sua senha para confirmar a exclusão.' });
  }

  try {
    const [rows] = await db.query('SELECT senha_hash FROM usuarios WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ erro: 'Usuário não encontrado.' });
    }

    const confere = await bcrypt.compare(senha, rows[0].senha_hash);
    if (!confere) {
      return res.status(401).json({ erro: 'Senha incorreta.' });
    }

    // libera os horários das consultas que ainda estavam agendadas
    await db.query(
      "UPDATE horarios_disponiveis h JOIN consultas c ON c.horario_id = h.id SET h.ocupado = FALSE WHERE c.usuario_id = ? AND c.status = 'agendada'",
      [req.params.id]
    );
    await db.query('DELETE FROM usuarios WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
