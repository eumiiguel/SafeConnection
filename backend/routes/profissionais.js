const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Se o profissional não tem foto cadastrada, usa um avatar ilustrado que vem junto com o site
// (pasta frontend/assets/profissionais). Funciona sem internet.
// Para usar uma foto real: coloque o arquivo nessa pasta e rode
//   UPDATE profissionais SET foto_url = 'assets/profissionais/ana.jpg' WHERE email = '...';
const AVATARES = {
  feminino: ['assets/profissionais/mulher-1.svg', 'assets/profissionais/mulher-2.svg'],
  masculino: ['assets/profissionais/homem-1.svg', 'assets/profissionais/homem-2.svg'],
};

function comFoto(profissional) {
  if (profissional.foto_url) return profissional;
  const feminino = /^dra[. ]/i.test(profissional.nome);
  const lista = feminino ? AVATARES.feminino : AVATARES.masculino;
  const indice = feminino ? (profissional.id - 1) % lista.length : profissional.id % lista.length;
  return { ...profissional, foto_url: lista[indice] };
}

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.id, p.nome, p.tipo, p.registro_profissional, p.modalidade,
             p.duracao_sessao_min, p.nota_media, p.total_avaliacoes, p.foto_url,
             GROUP_CONCAT(e.nome SEPARATOR ', ') AS especialidades
      FROM profissionais p
      LEFT JOIN profissional_especialidade pe ON pe.profissional_id = p.id
      LEFT JOIN especialidades e ON e.id = pe.especialidade_id
      WHERE p.ativo = TRUE
      GROUP BY p.id
      ORDER BY p.nota_media DESC
    `);
    res.json(rows.map(comFoto));
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.id, p.nome, p.tipo, p.registro_profissional, p.bio, p.modalidade,
             p.duracao_sessao_min, p.nota_media, p.total_avaliacoes, p.foto_url,
             GROUP_CONCAT(e.nome SEPARATOR ', ') AS especialidades
      FROM profissionais p
      LEFT JOIN profissional_especialidade pe ON pe.profissional_id = p.id
      LEFT JOIN especialidades e ON e.id = pe.especialidade_id
      WHERE p.id = ?
      GROUP BY p.id
    `, [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({ erro: 'Profissional não encontrado.' });
    }
    res.json(comFoto(rows[0]));
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
