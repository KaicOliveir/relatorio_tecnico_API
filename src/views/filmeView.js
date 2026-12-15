// Formatar os dados de um filme
const formatarFilme = (filme) => {
    return {
        id: filme.id,
        nome: filme.nome,
        sinopse: filme.sinopse,
        duracao: filme.duracao.toISOString().slice(11, 19),
        data_lancamento: filme.data_lancamento
            .toISOString().slice(0, 10),
        data_relancamento: filme.data_relancamento
            ? filme.data_relancamento.toISOString().slice(0, 10)
            : null,
        foto_capa: filme.foto_capa,
        valor_unitario: filme.valor_unitario.toFixed(2)
    };
};

// Resposta de sucesso
const sucesso = (res, dados) => {
    const filmes = Array.isArray(dados)
        ? dados.map(formatarFilme)
        : [formatarFilme(dados)];

    return res.status(200).json({
        status: true,
        status_code: 200,
        quantidade: filmes.length,
        filmes: filmes
    });
};

// Resposta de erro
const erro = (res, statusCode, mensagem) => {
    return res.status(statusCode).json({
        status: false,
        status_code: statusCode,
        mensagem: mensagem
    });
};

module.exports = {
    sucesso,
    erro
};