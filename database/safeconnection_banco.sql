-- =============================================================
-- SafeConnection - Script de criação do banco de dados
-- =============================================================

CREATE DATABASE IF NOT EXISTS safeconnection
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE safeconnection;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  data_nascimento DATE NOT NULL,
  idioma_preferido VARCHAR(20) DEFAULT 'pt-BR',
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS voluntarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome_social VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  telefone VARCHAR(20),
  data_nascimento DATE,
  cidade_estado VARCHAR(150),
  profissao VARCHAR(150),
  formacao_academica VARCHAR(150),
  tem_formacao_psicologia BOOLEAN DEFAULT FALSE,
  tem_treinamento_apoio BOOLEAN DEFAULT FALSE,
  tem_experiencia_voluntariado BOOLEAN DEFAULT FALSE,
  tempo_experiencia TEXT,
  motivo_voluntariado TEXT,
  disponibilidade_dias VARCHAR(100),
  disponibilidade_turnos VARCHAR(100),
  atende_chat BOOLEAN DEFAULT TRUE,
  atende_ligacao BOOLEAN DEFAULT TRUE,
  status_aprovacao ENUM('pendente','aprovado','reprovado') DEFAULT 'pendente',
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS profissionais (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  tipo ENUM('psicologo','psiquiatra') NOT NULL,
  registro_profissional VARCHAR(50) NOT NULL,
  bio TEXT,
  foto_url VARCHAR(255),
  modalidade ENUM('online','presencial','ambos') DEFAULT 'online',
  duracao_sessao_min INT DEFAULT 50,
  nota_media DECIMAL(2,1) DEFAULT 0.0,
  total_avaliacoes INT DEFAULT 0,
  ativo BOOLEAN DEFAULT TRUE,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS especialidades (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS profissional_especialidade (
  profissional_id INT NOT NULL,
  especialidade_id INT NOT NULL,
  PRIMARY KEY (profissional_id, especialidade_id),
  FOREIGN KEY (profissional_id) REFERENCES profissionais(id) ON DELETE CASCADE,
  FOREIGN KEY (especialidade_id) REFERENCES especialidades(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS horarios_disponiveis (
  id INT AUTO_INCREMENT PRIMARY KEY,
  profissional_id INT NOT NULL,
  data DATE NOT NULL,
  horario TIME NOT NULL,
  ocupado BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (profissional_id) REFERENCES profissionais(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS consultas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  profissional_id INT NOT NULL,
  horario_id INT,
  data_hora DATETIME NOT NULL,
  status ENUM('agendada','realizada','cancelada') DEFAULT 'agendada',
  avaliacao_nota TINYINT,
  avaliacao_comentario TEXT,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  FOREIGN KEY (profissional_id) REFERENCES profissionais(id) ON DELETE CASCADE,
  FOREIGN KEY (horario_id) REFERENCES horarios_disponiveis(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS chats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  voluntario_id INT,
  status ENUM('bot_atendendo','aguardando_voluntario','com_voluntario','encerrado') DEFAULT 'bot_atendendo',
  iniciado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  encerrado_em DATETIME,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  FOREIGN KEY (voluntario_id) REFERENCES voluntarios(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS mensagens (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chat_id INT NOT NULL,
  remetente_tipo ENUM('usuario','bot','voluntario') NOT NULL,
  conteudo TEXT NOT NULL,
  enviado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS chamadas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  voluntario_id INT,
  tipo ENUM('normal','urgente') DEFAULT 'normal',
  iniciada_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  duracao_seg INT,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  FOREIGN KEY (voluntario_id) REFERENCES voluntarios(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS lembretes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  titulo VARCHAR(150) NOT NULL,
  descricao VARCHAR(255),
  frequencia VARCHAR(50),
  ativo BOOLEAN DEFAULT TRUE,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS notificacoes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  origem ENUM('sistema','bot','consulta','voluntario') DEFAULT 'sistema',
  titulo VARCHAR(150) NOT NULL,
  mensagem VARCHAR(255),
  lida BOOLEAN DEFAULT FALSE,
  criada_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS administradores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT IGNORE INTO especialidades (nome) VALUES
  ('Ansiedade'), ('Depressão'), ('Autoestima'), ('Relacionamentos'), ('Transtornos do Humor');
