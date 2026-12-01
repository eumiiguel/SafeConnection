const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { exigir, ehDono, idDe } = require('../sessao');

router.get('/horarios/:profissionalId', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, DATE_FORMAT(data, '%Y-%m-%d') AS data, horario FROM horarios_disponiveis
       WHERE profissional_id = ? AND ocupado = FALSE AND data >= CURDATE()
       ORDER BY data ASC, horario ASC`,
      [req.params.profissionalId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.post('/', exigir('usuario'), async (req, res) => {
  const { profissional_id, horario_id } = req.body;
  const usuario_id = idDe(req, 'usuario', req.body.usuario_id);

  if (!usuario_id || !profissional_id || !horario_id) {
    return res.status(400).json({ erro: 'Dados incompletos para agendar.' });
  }

  const conexao = await db.getConnection();

  try {
    await conexao.beginTransaction();

    const [horarios] = await conexao.query(
      "SELECT DATE_FORMAT(data, '%Y-%m-%d') AS data, horario, ocupado FROM horarios_disponiveis WHERE id = ? FOR UPDATE",
      [horario_id]
    );

    if (horarios.length === 0) {
      await conexao.rollback();
      return res.status(404).json({ erro: 'Horário não encontrado.' });
    }

    if (horarios[0].ocupado) {
      await conexao.rollback();
      return res.status(409).json({ erro: 'Esse horário acabou de ser ocupado. Escolha outro.' });
    }

    const { data, horario } = horarios[0];
    const dataHora = `${data} ${horario}`;

    const [resultConsulta] = await conexao.query(
      'INSERT INTO consultas (usuario_id, profissional_id, horario_id, data_hora, status) VALUES (?, ?, ?, ?, ?)',
      [usuario_id, profissional_id, horario_id, dataHora, 'agendada']
    );

    await conexao.query('UPDATE horarios_disponiveis SET ocupado = TRUE WHERE id = ?', [horario_id]);

    await conexao.query(
      "INSERT INTO notificacoes (usuario_id, origem, titulo, mensagem) VALUES (?, 'consulta', ?, ?)",
      [usuario_id, 'Sua consulta foi marcada com sucesso!', `Consulta agendada para ${data} às ${horario.slice(0, 5)}.`]
    );

    await conexao.commit();

    res.status(201).json({ id: resultConsulta.insertId, data, horario });
  } catch (err) {
    await conexao.rollback();
    res.status(500).json({ erro: err.message });
  } finally {
    conexao.release();
  }
});

// Consultas de um usuário (Minhas consultas)
router.get('/usuario/:usuarioId', exigir('usuario'), async (req, res) => {
  if (!ehDono(req, res, 'usuario', req.params.usuarioId)) return;

  try {
    const [rows] = await db.query(
      `SELECT c.id, c.status, c.profissional_id, c.avaliacao_nota, c.avaliacao_comentario,
              DATE_FORMAT(c.data_hora, '%Y-%m-%d') AS data, DATE_FORMAT(c.data_hora, '%H:%i') AS hora,
              p.nome AS profissional_nome, p.tipo AS profissional_tipo, p.modalidade
       FROM consultas c
       JOIN profissionais p ON p.id = c.profissional_id
       WHERE c.usuario_id = ?
       ORDER BY c.data_hora DESC`,
      [req.params.usuarioId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Cancelar: só consultas ainda agendadas, e só do próprio usuário. O horário volta a ficar livre.
router.patch('/:id/cancelar', exigir('usuario'), async (req, res) => {
  const usuario_id = idDe(req, 'usuario', req.body.usuario_id);
  if (!usuario_id) {
    return res.status(400).json({ erro: 'usuario_id é obrigatório.' });
  }

  const conexao = await db.getConnection();
  try {
    await conexao.beginTransaction();

    const [rows] = await conexao.query(
      'SELECT id, horario_id, status FROM consultas WHERE id = ? AND usuario_id = ? FOR UPDATE',
      [req.params.id, usuario_id]
    );

    if (rows.length === 0) {
      await conexao.rollback();
      return res.status(404).json({ erro: 'Consulta não encontrada.' });
    }
    if (rows[0].status !== 'agendada') {
      await conexao.rollback();
      return res.status(409).json({ erro: 'Só é possível cancelar consultas que estão agendadas.' });
    }

    await conexao.query("UPDATE consultas SET status = 'cancelada' WHERE id = ?", [req.params.id]);
    if (rows[0].horario_id) {
      await conexao.query('UPDATE horarios_disponiveis SET ocupado = FALSE WHERE id = ?', [rows[0].horario_id]);
    }
    await conexao.query(
      "INSERT INTO notificacoes (usuario_id, origem, titulo, mensagem) VALUES (?, 'consulta', ?, ?)",
      [usuario_id, 'Consulta cancelada', 'Sua consulta foi cancelada. Quando quiser, é só agendar um novo horário.']
    );

    await conexao.commit();
    res.json({ ok: true });
  } catch (err) {
    await conexao.rollback();
    res.status(500).json({ erro: err.message });
  } finally {
    conexao.release();
  }
});

// Avaliar: só consultas realizadas, uma única vez. Atualiza a nota média do profissional.
router.patch('/:id/avaliar', exigir('usuario'), async (req, res) => {
  const { nota, comentario } = req.body;
  const usuario_id = idDe(req, 'usuario', req.body.usuario_id);
  const notaNumero = Number(nota);

  if (!usuario_id || !Number.isInteger(notaNumero) || notaNumero < 1 || notaNumero > 5) {
    return res.status(400).json({ erro: 'Escolha uma nota de 1 a 5.' });
  }

  const conexao = await db.getConnection();
  try {
    await conexao.beginTransaction();

    const [rows] = await conexao.query(
      'SELECT status, avaliacao_nota, profissional_id FROM consultas WHERE id = ? AND usuario_id = ? FOR UPDATE',
      [req.params.id, usuario_id]
    );

    if (rows.length === 0) {
      await conexao.rollback();
      return res.status(404).json({ erro: 'Consulta não encontrada.' });
    }
    if (rows[0].status !== 'realizada') {
      await conexao.rollback();
      return res.status(409).json({ erro: 'Você só pode avaliar consultas já realizadas.' });
    }
    if (rows[0].avaliacao_nota !== null) {
      await conexao.rollback();
      return res.status(409).json({ erro: 'Essa consulta já foi avaliada.' });
    }

    await conexao.query(
      'UPDATE consultas SET avaliacao_nota = ?, avaliacao_comentario = ? WHERE id = ?',
      [notaNumero, (comentario || '').trim() || null, req.params.id]
    );
    await conexao.query(
      `UPDATE profissionais
       SET nota_media = ROUND((nota_media * total_avaliacoes + ?) / (total_avaliacoes + 1), 1),
           total_avaliacoes = total_avaliacoes + 1
       WHERE id = ?`,
      [notaNumero, rows[0].profissional_id]
    );

    await conexao.commit();
    res.json({ ok: true });
  } catch (err) {
    await conexao.rollback();
    res.status(500).json({ erro: err.message });
  } finally {
    conexao.release();
  }
});

// --- usados pelo painel de admin ---
router.get('/agendadas', exigir('admin'), async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT c.id, DATE_FORMAT(c.data_hora, '%d/%m/%Y') AS data, DATE_FORMAT(c.data_hora, '%H:%i') AS hora,
              u.nome AS usuario_nome, p.nome AS profissional_nome
       FROM consultas c
       JOIN usuarios u ON u.id = c.usuario_id
       JOIN profissionais p ON p.id = c.profissional_id
       WHERE c.status = 'agendada'
       ORDER BY c.data_hora ASC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.patch('/:id/realizada', exigir('admin'), async (req, res) => {
  try {
    const [resultado] = await db.query("UPDATE consultas SET status = 'realizada' WHERE id = ? AND status = 'agendada'", [req.params.id]);
    if (resultado.affectedRows === 0) {
      return res.status(409).json({ erro: 'Essa consulta não está mais agendada.' });
    }
    const [[consulta]] = await db.query('SELECT usuario_id FROM consultas WHERE id = ?', [req.params.id]);
    await db.query(
      "INSERT INTO notificacoes (usuario_id, origem, titulo, mensagem) VALUES (?, 'consulta', ?, ?)",
      [consulta.usuario_id, 'Como foi sua consulta?', 'Sua consulta foi concluída. Avalie o atendimento em "Minhas consultas".']
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
