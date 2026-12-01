const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { exigir, ehDono, idDe } = require('../sessao');

router.get('/usuario/:usuarioId', exigir('usuario'), async (req, res) => {
  if (!ehDono(req, res, 'usuario', req.params.usuarioId)) return;

  try {
    const [rows] = await db.query(
      'SELECT id, titulo, descricao, frequencia, criado_em FROM lembretes WHERE usuario_id = ? AND ativo = TRUE ORDER BY criado_em DESC',
      [req.params.usuarioId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.post('/', exigir('usuario'), async (req, res) => {
  const { titulo, descricao, frequencia } = req.body;
  const usuario_id = idDe(req, 'usuario', req.body.usuario_id);

  if (!usuario_id || !titulo) {
    return res.status(400).json({ erro: 'usuario_id e título são obrigatórios.' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO lembretes (usuario_id, titulo, descricao, frequencia) VALUES (?, ?, ?, ?)',
      [usuario_id, titulo, descricao || null, frequencia || null]
    );
    res.status(201).json({ id: result.insertId, titulo, descricao, frequencia });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.delete('/:id', exigir('usuario'), async (req, res) => {
  try {
    const dono = idDe(req, 'usuario', null);
    if (dono) {
      await db.query('UPDATE lembretes SET ativo = FALSE WHERE id = ? AND usuario_id = ?', [req.params.id, dono]);
    } else {
      await db.query('UPDATE lembretes SET ativo = FALSE WHERE id = ?', [req.params.id]);
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
