const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { exigir, ehDono, idDe } = require('../sessao');

router.get('/usuario/:usuarioId', exigir('usuario'), async (req, res) => {
  if (!ehDono(req, res, 'usuario', req.params.usuarioId)) return;

  try {
    const [rows] = await db.query(
      'SELECT id, origem, titulo, mensagem, lida, criada_em FROM notificacoes WHERE usuario_id = ? ORDER BY criada_em DESC LIMIT 30',
      [req.params.usuarioId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.get('/usuario/:usuarioId/nao-lidas', exigir('usuario'), async (req, res) => {
  if (!ehDono(req, res, 'usuario', req.params.usuarioId)) return;

  try {
    const [[{ total }]] = await db.query(
      'SELECT COUNT(*) AS total FROM notificacoes WHERE usuario_id = ? AND lida = FALSE',
      [req.params.usuarioId]
    );
    res.json({ total });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.patch('/:id/lida', exigir('usuario'), async (req, res) => {
  try {
    const dono = idDe(req, 'usuario', null);
    if (dono) {
      await db.query('UPDATE notificacoes SET lida = TRUE WHERE id = ? AND usuario_id = ?', [req.params.id, dono]);
    } else {
      await db.query('UPDATE notificacoes SET lida = TRUE WHERE id = ?', [req.params.id]);
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.patch('/usuario/:usuarioId/marcar-todas', exigir('usuario'), async (req, res) => {
  if (!ehDono(req, res, 'usuario', req.params.usuarioId)) return;

  try {
    await db.query('UPDATE notificacoes SET lida = TRUE WHERE usuario_id = ?', [req.params.usuarioId]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
