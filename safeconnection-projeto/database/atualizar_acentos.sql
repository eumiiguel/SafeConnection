-- =============================================================
-- Corrige acentos nos textos que JÁ estão gravados no seu banco.
-- Rode uma vez no MySQL Workbench. Não apaga nada, só atualiza texto.
-- =============================================================

USE safeconnection;

UPDATE profissionais
SET nome = 'Dr. João Andrade',
    bio = 'Médico psiquiatra com mais de 10 anos de experiência no cuidado da saúde mental de adolescentes e adultos.'
WHERE email = 'joao.andrade@safeconnection.com';

UPDATE profissionais
SET bio = 'Psicóloga clínica com mais de 8 anos de experiência em atendimento individual de adolescentes e adultos, promovendo saúde emocional e bem-estar.'
WHERE email = 'ana.martins@safeconnection.com';
