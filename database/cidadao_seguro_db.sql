CREATE DATABASE cidadao_seguro;

USE cidadao_seguro;

-- 1. Criação da Tabela Cidadao
CREATE TABLE cidadao (
    id_cidadao INT AUTO_INCREMENT,
    nome VARCHAR(255) NOT NULL,
    cpf VARCHAR(14) NOT NULL,
    email VARCHAR(255),
    telefone VARCHAR(20),
    endereco VARCHAR(255),
    data_nascimento DATE,
    CONSTRAINT PK_Cidadao PRIMARY KEY (id_cidadao)
);

-- 2. Criação da Tabela Agente
CREATE TABLE agente (
    id_agente INT AUTO_INCREMENT,
    nome VARCHAR(255) NOT NULL,
    cpf VARCHAR(14) NOT NULL,
    email VARCHAR(255),
    telefone VARCHAR(20),
    matricula VARCHAR(50) NOT NULL,
    -- O tipo ENUM define os únicos textos aceitos na coluna
    cargo ENUM('Policial', 'Guardas', 'Bombeiros'),
    turno VARCHAR(50),
    CONSTRAINT PK_Agente PRIMARY KEY (id_agente)
);

-- 3. Criação da Tabela Bairro
CREATE TABLE bairro (
    id_bairro INT AUTO_INCREMENT,
    nome_bairro VARCHAR(150) NOT NULL,
    zona VARCHAR(50),
    populacao_estimada INT,
    observacoes TEXT,
    CONSTRAINT PK_Bairro PRIMARY KEY (id_bairro),
    -- Exemplo de validação da Zona na tabela Bairro
    CONSTRAINT CHK_Bairro_Zona CHECK (zona IN ('Norte', 'Sul', 'Leste', 'Oeste', 'Central'))

);

-- 4. Criação da Tabela Ocorrencia (Central de Relacionamentos)
CREATE TABLE ocorrencia (
    id_ocorrencia INT AUTO_INCREMENT,
    id_cidadao INT NOT NULL,
    id_agente INT NOT NULL,
    id_bairro INT NOT NULL,
    tipo_ocorrencia VARCHAR(150) NOT NULL,
    descricao TEXT,
    data_hora DATETIME NOT NULL,
    status VARCHAR(50),
    CONSTRAINT PK_Ocorrencia PRIMARY KEY (id_ocorrencia),
    CONSTRAINT FK_Ocorrencia_Cidadao FOREIGN KEY (id_cidadao) REFERENCES Cidadao(id_cidadao),
    CONSTRAINT FK_Ocorrencia_Agente FOREIGN KEY (id_agente) REFERENCES Agente(id_agente),
    CONSTRAINT FK_Ocorrencia_Bairro FOREIGN KEY (id_bairro) REFERENCES Bairro(id_bairro),
    CONSTRAINT CHK_Status CHECK (status IN ('Aberta', 'Em atendimento', 'Encerrada'))

);
