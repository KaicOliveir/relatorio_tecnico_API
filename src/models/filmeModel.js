const prisma = require('../config/database');

// Listar todos os filmes
const listarFilmes = async () => {
    return await prisma.tbl_filme.findMany({
        orderBy: {
            id: 'asc'
        }
    });
};

// Buscar filme pelo ID
const buscarFilmePorId = async (id) => {
    return await prisma.tbl_filme.findUnique({
        where: {
            id: id
        }
    });
};

// Filtrar filmes por nome ou sinopse
const filtrarFilmes = async (nome) => {
    return await prisma.tbl_filme.findMany({
        where: {
            OR: [
                {
                    nome: {
                        contains: nome
                    }
                },
                {
                    sinopse: {
                        contains: nome
                    }
                }
            ]
        },
        orderBy: {
            id: 'asc'
        }
    });
};

module.exports = {
    listarFilmes,
    buscarFilmePorId,
    filtrarFilmes
};