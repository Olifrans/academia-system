const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb+srv://fransoliveira_db_user:P5btQwwBEtp0FSaq@cluster0.ecovftp.mongodb.net/academia_db?retryWrites=true&w=majority';

async function testarConexao() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Conectado com sucesso!');
        await mongoose.connection.close();
        console.log('✅ Conexão fechada');
    } catch (error) {
        console.error('❌ Erro:', error.message);
    }
}

testarConexao();