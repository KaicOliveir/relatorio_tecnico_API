const express = require('express');

const filmeController = require(
    '../controllers/filmeController'
);

const router = express.Router();

// Listar todos os filmes
router.get(
    '/filme',
    filmeController.listarFilmes
);

// Buscar filme pelo ID
router.get(
    '/filme/:id',
    filmeController.buscarFilmePorId
);

// Filtrar filmes por nome ou sinopse
router.get(
    '/filtro/filme',
    filmeController.filtrarFilmes
);

module.exports = router;