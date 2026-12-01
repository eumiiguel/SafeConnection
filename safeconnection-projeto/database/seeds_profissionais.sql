USE safeconnection;

INSERT INTO profissionais (nome, email, senha_hash, tipo, registro_profissional, bio, modalidade, duracao_sessao_min, nota_media, total_avaliacoes) VALUES
('Dra. Ana Martins', 'ana.martins@safeconnection.com', 'TROCAR_DEPOIS_LOGIN_PROFISSIONAL', 'psicologo', 'CRP 06/123456', 'Psicóloga clínica com mais de 8 anos de experiência em atendimento individual de adolescentes e adultos, promovendo saúde emocional e bem-estar.', 'online', 50, 4.0, 130),
('Dr. João Andrade', 'joao.andrade@safeconnection.com', 'TROCAR_DEPOIS_LOGIN_PROFISSIONAL', 'psiquiatra', 'CRM 123456', 'Médico psiquiatra com mais de 10 anos de experiência no cuidado da saúde mental de adolescentes e adultos.', 'online', 50, 5.0, 120);

INSERT INTO profissional_especialidade (profissional_id, especialidade_id)
SELECT p.id, e.id FROM profissionais p, especialidades e
WHERE (p.email = 'ana.martins@safeconnection.com' AND e.nome IN ('Ansiedade','Depressão','Autoestima','Relacionamentos'))
   OR (p.email = 'joao.andrade@safeconnection.com' AND e.nome IN ('Ansiedade','Depressão','Transtornos do Humor','Relacionamentos'));
