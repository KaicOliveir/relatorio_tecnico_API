const filmeModel = require('../models/filmeModel');
const filmeView = require('../views/filmeView');

// GET - Listar todos os filmes
const listarFilmes = async (req, res) => {
    try {
        const filmes = await filmeModel.listarFilmes();

        return filmeView.sucesso(res, filmes);

    } catch (error) {
        console.error(error);

        return filmeView.erro(
            res,
            500,
            'Erro interno ao listar os filmes.'
        );
    }
};

// GET - Buscar filme pelo ID
const buscarFilmePorId = async (req, res) => {
    try {
        const parametro = req.params.id;
        const id = Number(parametro);

        // Validar o ID informado
        if (
            !/^\d+$/.test(parametro) ||
            !Number.isInteger(id) ||
            id <= 0 ||
            id > 2147483647
        ) {
            return filmeView.erro(
                res,
                400,
                'O ID deve ser um número inteiro positivo válido.'
            );
        }

        const filme = await filmeModel.buscarFilmePorId(id);

        // Verificar se o filme existe
        if (!filme) {
            return filmeView.erro(
                res,
                404,
                'Filme não encontrado.'
            );
        }

        return filmeView.sucesso(res, filme);

    } catch (error) {
        console.error(error);

        return filmeView.erro(
            res,
            500,
            'Erro interno ao buscar o filme.'
        );
    }
};

// GET - Filtrar filmes por nome ou sinopse
const filtrarFilmes = async (req, res) => {
    try {
        const nome = req.query.nome;

        // Validar o parâmetro de pesquisa
        if (
            typeof nome !== 'string' ||
            nome.trim() === '' ||
            nome.trim().length > 150
        ) {
            return filmeView.erro(
                res,
                400,
                'Informe um termo de pesquisa válido de até 150 caracteres.'
            );
        }

        const filmes = await filmeModel.filtrarFilmes(
            nome.trim()
        );

        return filmeView.sucesso(res, filmes);

    } catch (error) {
        console.error(error);

        return filmeView.erro(
            res,
            500,
            'Erro interno ao filtrar os filmes.'
        );
    }
};

module.exports = {
    listarFilmes,
    buscarFilmePorId,
    filtrarFilmes
};