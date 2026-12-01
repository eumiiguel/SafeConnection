-- =============================================================
-- SafeConnection - PREPARAR PARA A DEMONSTRAÇÃO
--
-- Rode este arquivo inteiro no MySQL Workbench (raio amarelo).
-- Pode rodar quantas vezes quiser: ele NÃO duplica nada.
--
-- Gera horarios para os proximos 150 dias (cerca de 5 meses) a partir de HOJE, sempre que voce rodar.
-- Se a apresentacao for em dezembro e voce rodar isso agora, ja cobre a data com folga -
-- nao precisa rodar de novo depois, a nao ser que queira renovar por precaucao.
--
-- O que ele faz:
--   1) Garante os 2 profissionais de exemplo (Dra. Ana Martins e Dr. João Andrade)
--   2) Liga cada um às suas especialidades
--   3) Apaga horários livres que já passaram e cria horários para os próximos 150 dias
--   4) Mostra no final o que ficou no banco (para você conferir)
-- =============================================================

USE safeconnection;

-- 1) Profissionais (se o e-mail já existir, não faz nada)
INSERT IGNORE INTO profissionais
  (nome, email, senha_hash, tipo, registro_profissional, bio, modalidade, duracao_sessao_min, nota_media, total_avaliacoes)
VALUES
  ('Dra. Ana Martins', 'ana.martins@safeconnection.com', 'TROCAR_DEPOIS_LOGIN_PROFISSIONAL', 'psicologo', 'CRP 06/123456',
   'Psicóloga clínica com mais de 8 anos de experiência em atendimento individual de adolescentes e adultos, promovendo saúde emocional e bem-estar.',
   'online', 50, 4.0, 130),
  ('Dr. João Andrade', 'joao.andrade@safeconnection.com', 'TROCAR_DEPOIS_LOGIN_PROFISSIONAL', 'psiquiatra', 'CRM 123456',
   'Médico psiquiatra com mais de 10 anos de experiência no cuidado da saúde mental de adolescentes e adultos.',
   'online', 50, 5.0, 120);

-- 2) Especialidades e ligações
INSERT IGNORE INTO especialidades (nome) VALUES
  ('Ansiedade'), ('Depressão'), ('Autoestima'), ('Relacionamentos'), ('Transtornos do Humor');

INSERT IGNORE INTO profissional_especialidade (profissional_id, especialidade_id)
SELECT p.id, e.id
FROM profissionais p
JOIN especialidades e
  ON (p.email = 'ana.martins@safeconnection.com' AND e.nome IN ('Ansiedade', 'Depressão', 'Autoestima', 'Relacionamentos'))
  OR (p.email = 'joao.andrade@safeconnection.com' AND e.nome IN ('Ansiedade', 'Depressão', 'Transtornos do Humor', 'Relacionamentos'));

-- 3) Horários: remove os livres que já venceram e cria os próximos 150 dias
SET SQL_SAFE_UPDATES = 0;
DELETE FROM horarios_disponiveis WHERE ocupado = FALSE AND data < CURDATE();
SET SQL_SAFE_UPDATES = 1;

INSERT INTO horarios_disponiveis (profissional_id, data, horario, ocupado)
SELECT p.id, d.data, h.horario, FALSE
FROM profissionais p
CROSS JOIN (
  SELECT CURDATE() + INTERVAL n.n DAY AS data
  FROM (
    SELECT 1 AS n UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10 UNION SELECT 11 UNION SELECT 12 UNION SELECT 13 UNION SELECT 14 UNION SELECT 15 UNION SELECT 16 UNION SELECT 17 UNION SELECT 18 UNION SELECT 19 UNION SELECT 20 UNION SELECT 21 UNION SELECT 22 UNION SELECT 23 UNION SELECT 24 UNION SELECT 25 UNION SELECT 26 UNION SELECT 27 UNION SELECT 28 UNION SELECT 29 UNION SELECT 30 UNION SELECT 31 UNION SELECT 32 UNION SELECT 33 UNION SELECT 34 UNION SELECT 35 UNION SELECT 36 UNION SELECT 37 UNION SELECT 38 UNION SELECT 39 UNION SELECT 40 UNION SELECT 41 UNION SELECT 42 UNION SELECT 43 UNION SELECT 44 UNION SELECT 45 UNION SELECT 46 UNION SELECT 47 UNION SELECT 48 UNION SELECT 49 UNION SELECT 50 UNION SELECT 51 UNION SELECT 52 UNION SELECT 53 UNION SELECT 54 UNION SELECT 55 UNION SELECT 56 UNION SELECT 57 UNION SELECT 58 UNION SELECT 59 UNION SELECT 60 UNION SELECT 61 UNION SELECT 62 UNION SELECT 63 UNION SELECT 64 UNION SELECT 65 UNION SELECT 66 UNION SELECT 67 UNION SELECT 68 UNION SELECT 69 UNION SELECT 70 UNION SELECT 71 UNION SELECT 72 UNION SELECT 73 UNION SELECT 74 UNION SELECT 75 UNION SELECT 76 UNION SELECT 77 UNION SELECT 78 UNION SELECT 79 UNION SELECT 80 UNION SELECT 81 UNION SELECT 82 UNION SELECT 83 UNION SELECT 84 UNION SELECT 85 UNION SELECT 86 UNION SELECT 87 UNION SELECT 88 UNION SELECT 89 UNION SELECT 90 UNION SELECT 91 UNION SELECT 92 UNION SELECT 93 UNION SELECT 94 UNION SELECT 95 UNION SELECT 96 UNION SELECT 97 UNION SELECT 98 UNION SELECT 99 UNION SELECT 100 UNION SELECT 101 UNION SELECT 102 UNION SELECT 103 UNION SELECT 104 UNION SELECT 105 UNION SELECT 106 UNION SELECT 107 UNION SELECT 108 UNION SELECT 109 UNION SELECT 110 UNION SELECT 111 UNION SELECT 112 UNION SELECT 113 UNION SELECT 114 UNION SELECT 115 UNION SELECT 116 UNION SELECT 117 UNION SELECT 118 UNION SELECT 119 UNION SELECT 120 UNION SELECT 121 UNION SELECT 122 UNION SELECT 123 UNION SELECT 124 UNION SELECT 125 UNION SELECT 126 UNION SELECT 127 UNION SELECT 128 UNION SELECT 129 UNION SELECT 130 UNION SELECT 131 UNION SELECT 132 UNION SELECT 133 UNION SELECT 134 UNION SELECT 135 UNION SELECT 136 UNION SELECT 137 UNION SELECT 138 UNION SELECT 139 UNION SELECT 140 UNION SELECT 141 UNION SELECT 142 UNION SELECT 143 UNION SELECT 144 UNION SELECT 145 UNION SELECT 146 UNION SELECT 147 UNION SELECT 148 UNION SELECT 149 UNION SELECT 150
  ) n
) d
CROSS JOIN (
  SELECT '10:00:00' AS horario
  UNION SELECT '13:00:00'
  UNION SELECT '16:00:00'
  UNION SELECT '17:30:00'
) h
WHERE p.ativo = TRUE
  AND NOT EXISTS (
    SELECT 1 FROM horarios_disponiveis x
    WHERE x.profissional_id = p.id AND x.data = d.data AND x.horario = h.horario
  );

-- 4) Conferência (os resultados aparecem nas abas de baixo do Workbench)
SELECT DATABASE() AS banco_em_uso;
SELECT id, nome, email, ativo FROM profissionais;
SELECT p.nome, COUNT(*) AS horarios_livres_futuros
FROM horarios_disponiveis h
JOIN profissionais p ON p.id = h.profissional_id
WHERE h.ocupado = FALSE AND h.data >= CURDATE()
GROUP BY p.nome;
