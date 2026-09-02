/*DROP SCHEMA bdalmoxarifado;*/
CREATE SCHEMA IF NOT EXISTS bdalmoxarifado;
USE bdalmoxarifado;

CREATE TABLE IF NOT EXISTS Alunos (
    id VARCHAR(36) PRIMARY KEY DEFAULT(UUID()),
    nome VARCHAR(255) NOT NULL,
    matricula INT NOT NULL,
    
    created_at DATETIME NOT NULL DEFAULT(NOW()),
    updated_at DATETIME ON UPDATE NOW() DEFAULT(NOW()),
    deleted_at DATETIME
);

CREATE TABLE IF NOT EXISTS Equipamentos (
    id VARCHAR(36) PRIMARY KEY DEFAULT(UUID()),
    nome VARCHAR(255) NOT NULL,
    numPatrimonio INT NOT NULL,
    statusEquipamento ENUM("Disponível", "Emprestado", "Manutenção") NOT NULL,
    qDiasEmprestimo INT,
    
    created_at DATETIME NOT NULL DEFAULT(NOW()),
    updated_at DATETIME ON UPDATE NOW() DEFAULT(NOW()),
    deleted_at DATETIME
);

CREATE TABLE IF NOT EXISTS Emprestimos (
    id VARCHAR(36) PRIMARY KEY DEFAULT(UUID()),
    idAluno VARCHAR(36) DEFAULT(UUID()) NOT NULL,
    idEquipamento VARCHAR(36) DEFAULT(UUID()) NOT NULL,
    dataRetirada DATE NOT NULL,
    dataLimite DATE NOT NULL,
    dataDevolucao DATE NOT NULL,
    
    created_at DATETIME NOT NULL DEFAULT(NOW()),
    updated_at DATETIME ON UPDATE NOW() DEFAULT(NOW()),
    deleted_at DATETIME,
    
    FOREIGN KEY (idAluno) REFERENCES Alunos(id) ON UPDATE CASCADE,
    FOREIGN KEY (idEquipamento) REFERENCES Equipamentos(id) ON UPDATE CASCADE
);

-- 5 Alunos
INSERT INTO Alunos (id, nome, matricula) VALUES
(UUID(), 'João Silva', 20240001),
(UUID(), 'Maria Oliveira', 20240002),
(UUID(), 'Pedro Santos', 20240003),
(UUID(), 'Ana Souza', 20240004),
(UUID(), 'Lucas Pereira', 20240005);


-- 5 Equipamentos
INSERT INTO Equipamentos 
(id, nome, numPatrimonio, statusEquipamento, qDiasEmprestimo) VALUES
(UUID(), 'Notebook Dell Inspiron', 10001, 'Disponível', 7),
(UUID(), 'Notebook Lenovo ThinkPad', 10002, 'Emprestado', 7),
(UUID(), 'Multímetro Digital', 10003, 'Disponível', 3),
(UUID(), 'Kit de Robótica Arduino', 10004, 'Manutenção', 5),
(UUID(), 'Kit de Robótica LEGO', 10005, 'Disponível', 5);


-- 5 Empréstimos
INSERT INTO Emprestimos 
(id, idAluno, idEquipamento, dataRetirada, dataLimite, dataDevolucao) 
VALUES
(
    UUID(),
    (SELECT id FROM Alunos WHERE matricula = 20240001),
    (SELECT id FROM Equipamentos WHERE numPatrimonio = 10001),
    '2026-08-18',
    '2026-08-25',
    '2026-08-24'
),
(
    UUID(),
    (SELECT id FROM Alunos WHERE matricula = 20240002),
    (SELECT id FROM Equipamentos WHERE numPatrimonio = 10002),
    '2026-08-20',
    '2026-08-27',
    '2026-08-24'
),
(
    UUID(),
    (SELECT id FROM Alunos WHERE matricula = 20240003),
    (SELECT id FROM Equipamentos WHERE numPatrimonio = 10003),
    '2026-08-21',
    '2026-08-24',
    '2026-08-23'
),
(
    UUID(),
    (SELECT id FROM Alunos WHERE matricula = 20240004),
    (SELECT id FROM Equipamentos WHERE numPatrimonio = 10004),
    '2026-08-19',
    '2026-08-24',
    '2026-08-24'
),
(
    UUID(),
    (SELECT id FROM Alunos WHERE matricula = 20240005),
    (SELECT id FROM Equipamentos WHERE numPatrimonio = 10005),
    '2026-08-22',
    '2026-08-27',
    '2026-08-26'
);


SELECT * FROM Alunos;
SELECT * FROM Equipamentos;
SELECT * FROM Emprestimos;