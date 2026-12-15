const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const filmeRoutes = require('./routes/filmeRoutes');

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rota inicial
app.get('/', (req, res) => {
    res.status(200).json({
        projeto: 'UniFECAF Flix',
        mensagem: 'API de filmes funcionando!',
        versao: '1.0.0'
    });
});

// Rotas da API
app.use(
    '/v1/controle-filmes',
    filmeRoutes
);

// Tratamento de rotas inexistentes
app.use((req, res) => {
    res.status(404).json({
        status: false,
        status_code: 404,
        mensagem: 'Rota não encontrada.'
    });
});

module.exports = app;