const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { exigir, idDe } = require('../sessao');

router.post('/', exigir('usuario'), async (req, res) => {
  const { tipo } = req.body;
  const usuario_id = idDe(req, 'usuario', req.body.usuario_id);

  if (!usuario_id) {
    return res.status(400).json({ erro: 'usuario_id é obrigatório.' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO chamadas (usuario_id, tipo) VALUES (?, ?)',
      [usuario_id, tipo === 'urgente' ? 'urgente' : 'normal']
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.get('/recentes', exigir('voluntario'), async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT c.id, c.tipo, c.iniciada_em, u.nome AS usuario_nome
      FROM chamadas c
      JOIN usuarios u ON u.id = c.usuario_id
      WHERE c.iniciada_em >= (NOW() - INTERVAL 5 MINUTE)
      ORDER BY c.iniciada_em DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
