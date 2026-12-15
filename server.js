require('dotenv').config();

const app = require('./src/app');
const prisma = require('./src/config/database');

const PORT = process.env.PORT || 8080;

// Iniciar o servidor
const iniciarServidor = async () => {
    try {
        await prisma.$connect();

        console.log('Banco de dados conectado com sucesso!');

        app.listen(PORT, () => {
            console.log('===================================');
            console.log('       API UNIFECAF FLIX');
            console.log('===================================');
            console.log(`Servidor: http://localhost:${PORT}`);
            console.log('Status: ONLINE');
            console.log('===================================');
        });

    } catch (error) {
        console.error('Erro ao iniciar o servidor:', error);

        await prisma.$disconnect();

        process.exit(1);
    }
};

iniciarServidor();