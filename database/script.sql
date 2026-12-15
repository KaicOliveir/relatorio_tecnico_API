-- =============================================
-- PROJETO: UniFECAF Flix
-- Banco de dados: MySQL
-- Objetivo: Armazenamento do acervo de filmes
-- =============================================

CREATE DATABASE IF NOT EXISTS unifecaf_flix
DEFAULT CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE unifecaf_flix;

-- Criação da tabela de filmes

CREATE TABLE IF NOT EXISTS tbl_filme (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(150) NOT NULL,
    sinopse TEXT NOT NULL,
    duracao TIME NOT NULL,
    data_lancamento DATE NOT NULL,
    data_relancamento DATE,
    foto_capa VARCHAR(500),
    valor_unitario DECIMAL(10,2) NOT NULL,

    PRIMARY KEY (id)
);

-- Inserção dos filmes

INSERT INTO tbl_filme
(nome, sinopse, duracao, data_lancamento,
data_relancamento, foto_capa, valor_unitario)
VALUES

('Interestelar',
'Um grupo de astronautas viaja pelo espaço em busca de um novo lar para a humanidade.',
'02:49:00', '2014-11-06', NULL, NULL, 19.90),

('Oppenheimer',
'A história do físico responsável pelo desenvolvimento da bomba atômica.',
'03:00:00', '2023-07-20', NULL, NULL, 24.90),

('Matrix',
'Um programador descobre que a realidade em que vive é uma simulação criada por máquinas.',
'02:16:00', '1999-05-21', NULL, NULL, 14.90),

('Avatar',
'Um ex-fuzileiro embarca em uma missão no planeta Pandora.',
'02:42:00', '2009-12-18', NULL, NULL, 19.90),

('Titanic',
'Dois jovens de classes sociais diferentes se apaixonam durante uma viagem de navio.',
'03:14:00', '1998-01-16', NULL, NULL, 14.90),

('Batman: O Cavaleiro das Trevas',
'Batman enfrenta o Coringa para proteger Gotham City.',
'02:32:00', '2008-07-18', NULL, NULL, 19.90),

('Vingadores: Ultimato',
'Os heróis sobreviventes se unem para tentar reverter as ações de Thanos.',
'03:01:00', '2019-04-25', NULL, NULL, 24.90),

('Homem-Aranha: Sem Volta para Casa',
'Peter Parker enfrenta ameaças de diferentes universos.',
'02:28:00', '2021-12-16', NULL, NULL, 22.90),

('A Origem',
'Um especialista em invadir sonhos recebe a missão de implantar uma ideia.',
'02:28:00', '2010-08-06', NULL, NULL, 17.90),

('Gladiador',
'Um general romano busca justiça após ser traído pelo imperador.',
'02:35:00', '2000-05-19', NULL, NULL, 14.90),

('Jurassic Park',
'Cientistas visitam um parque habitado por dinossauros recriados geneticamente.',
'02:07:00', '1993-06-25', NULL, NULL, 12.90),

('Toy Story',
'Brinquedos ganham vida quando seus donos não estão por perto.',
'01:21:00', '1995-12-22', NULL, NULL, 12.90),

('Duna',
'Um jovem herdeiro enfrenta conflitos pelo controle de um planeta desértico.',
'02:35:00', '2021-10-21', NULL, NULL, 22.90),

('Gravidade',
'Dois astronautas lutam pela sobrevivência após um acidente no espaço.',
'01:31:00', '2013-10-11', NULL, NULL, 16.90),

('O Rei Leão',
'Um jovem leão precisa assumir seu destino como rei.',
'01:28:00', '1994-07-08', NULL, NULL, 12.90);

-- Consultar todos os filmes

SELECT * FROM tbl_filme;