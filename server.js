// const express = require('express');
// const cors = require('cors');
// const bodyParser = require('body-parser');
// const fs = require('fs');
// const path = require('path');

// const app = express();
// const PORT = 3000;

// // Middleware
// app.use(cors());
// app.use(bodyParser.json());
// app.use(express.static('public'));

// // Caminho do arquivo de dados
// const DATA_DIR = path.join(__dirname, 'data');
// const DATA_FILE = path.join(DATA_DIR, 'alunos.json');

// // Garantir que a pasta data existe
// try {
//     if (!fs.existsSync(DATA_DIR)) {
//         fs.mkdirSync(DATA_DIR);
//         console.log('📁 Pasta data criada com sucesso!');
//     }
// } catch (error) {
//     console.error('Erro ao criar pasta data:', error);
// }

// // Inicializar arquivo de dados se não existir
// try {
//     if (!fs.existsSync(DATA_FILE)) {
//         fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
//         console.log('📄 Arquivo alunos.json criado com sucesso!');
//     }
// } catch (error) {
//     console.error('Erro ao criar arquivo de dados:', error);
// }

// // Função para ler alunos
// function lerAlunos() {
//     try {
//         const data = fs.readFileSync(DATA_FILE, 'utf8');
//         return JSON.parse(data);
//     } catch (error) {
//         console.error('Erro ao ler alunos:', error);
//         return [];
//     }
// }

// // Função para escrever alunos
// function escreverAlunos(alunos) {
//     try {
//         fs.writeFileSync(DATA_FILE, JSON.stringify(alunos, null, 2));
//         return true;
//     } catch (error) {
//         console.error('Erro ao escrever alunos:', error);
//         return false;
//     }
// }

// // ROTAS DA API

// // Listar todos os alunos
// app.get('/api/alunos', (req, res) => {
//     try {
//         const alunos = lerAlunos();
//         res.json(alunos);
//     } catch (error) {
//         res.status(500).json({ error: 'Erro ao buscar alunos' });
//     }
// });

// // Buscar aluno por ID
// app.get('/api/alunos/:id', (req, res) => {
//     try {
//         const alunos = lerAlunos();
//         const aluno = alunos.find(a => a.id === parseInt(req.params.id));
        
//         if (aluno) {
//             res.json(aluno);
//         } else {
//             res.status(404).json({ error: 'Aluno não encontrado' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: 'Erro ao buscar aluno' });
//     }
// });

// // Criar novo aluno
// app.post('/api/alunos', (req, res) => {
//     try {
//         const alunos = lerAlunos();
//         const novoAluno = {
//             id: Date.now(),
//             nome: req.body.nome,
//             email: req.body.email,
//             telefone: req.body.telefone,
//             plano: req.body.plano,
//             dataInicio: new Date().toISOString().split('T')[0],
//             status: 'ativo',
//             pagamentoEmDia: true
//         };
        
//         alunos.push(novoAluno);
//         escreverAlunos(alunos);
//         res.status(201).json(novoAluno);
//     } catch (error) {
//         res.status(500).json({ error: 'Erro ao criar aluno' });
//     }
// });

// // Atualizar aluno
// app.put('/api/alunos/:id', (req, res) => {
//     try {
//         const alunos = lerAlunos();
//         const index = alunos.findIndex(a => a.id === parseInt(req.params.id));
        
//         if (index !== -1) {
//             alunos[index] = { ...alunos[index], ...req.body };
//             escreverAlunos(alunos);
//             res.json(alunos[index]);
//         } else {
//             res.status(404).json({ error: 'Aluno não encontrado' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: 'Erro ao atualizar aluno' });
//     }
// });

// // Deletar aluno
// app.delete('/api/alunos/:id', (req, res) => {
//     try {
//         let alunos = lerAlunos();
//         const tamanhoOriginal = alunos.length;
//         alunos = alunos.filter(a => a.id !== parseInt(req.params.id));
        
//         if (alunos.length < tamanhoOriginal) {
//             escreverAlunos(alunos);
//             res.json({ message: 'Aluno removido com sucesso' });
//         } else {
//             res.status(404).json({ error: 'Aluno não encontrado' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: 'Erro ao deletar aluno' });
//     }
// });

// // Atualizar status de pagamento
// app.patch('/api/alunos/:id/pagamento', (req, res) => {
//     try {
//         const alunos = lerAlunos();
//         const index = alunos.findIndex(a => a.id === parseInt(req.params.id));
        
//         if (index !== -1) {
//             alunos[index].pagamentoEmDia = req.body.pagamentoEmDia;
//             escreverAlunos(alunos);
//             res.json(alunos[index]);
//         } else {
//             res.status(404).json({ error: 'Aluno não encontrado' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: 'Erro ao atualizar pagamento' });
//     }
// });

// // Estatísticas
// app.get('/api/estatisticas', (req, res) => {
//     try {
//         const alunos = lerAlunos();
//         const ativos = alunos.filter(a => a.status === 'ativo').length;
//         const pagamentosEmDia = alunos.filter(a => a.pagamentoEmDia).length;
        
//         res.json({
//             totalAlunos: alunos.length,
//             ativos: ativos,
//             pagamentosEmDia: pagamentosEmDia,
//             inadimplentes: alunos.length - pagamentosEmDia,
//             planos: {
//                 basico: alunos.filter(a => a.plano === 'basico').length,
//                 intermediario: alunos.filter(a => a.plano === 'intermediario').length,
//                 premium: alunos.filter(a => a.plano === 'premium').length
//             }
//         });
//     } catch (error) {
//         res.status(500).json({ error: 'Erro ao buscar estatísticas' });
//     }
// });

// // Rota para servir o arquivo HTML principal
// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });

// // Iniciar servidor com tratamento de erro
// const server = app.listen(PORT, () => {
//     console.log(`✅ Servidor rodando com sucesso!`);
//     console.log(`📍 Acesse: http://localhost:${PORT}`);
//     console.log(`📊 API disponível em: http://localhost:${PORT}/api/alunos`);
// }).on('error', (err) => {
//     if (err.code === 'EADDRINUSE') {
//         console.error(`❌ Erro: A porta ${PORT} já está em uso.`);
//         console.log(`💡 Tente fechar outros programas ou alterar a PORT no server.js`);
//     } else {
//         console.error('❌ Erro ao iniciar servidor:', err);
//     }
// });

// // Tratamento de fechamento do servidor
// process.on('SIGINT', () => {
//     console.log('\n👋 Servidor encerrado manualmente');
//     process.exit();
// });





// Com mongoDB
// Com MongoDB Atlas
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// ==================== CONFIGURAÇÃO DO MONGODB ATLAS ====================

// String de conexão do MongoDB Atlas (corrigida com nome do banco)
const MONGODB_URI = 'mongodb+srv://fransoliveira_db_user:P5btQwwBEtp0FSaq@cluster0.ecovftp.mongodb.net/?appName=Cluster0';

// Conectar ao MongoDB Atlas
async function conectarMongoDB() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Conectado ao MongoDB Atlas com sucesso!');
        console.log('📀 Banco de dados: academia_db');
        console.log('🍃 Cluster: cluster0.ecovftp.mongodb.net');
    } catch (error) {
        console.error('❌ Erro ao conectar ao MongoDB:', error.message);
        console.log('\n💡 Para resolver o erro:');
        console.log('1. Acesse: https://cloud.mongodb.com/');
        console.log('2. Vá em "Network Access"');
        console.log('3. Clique em "Add IP Address"');
        console.log('4. Escolha "ALLOW ACCESS FROM ANYWHERE" (0.0.0.0/0)');
        console.log('5. Clique em "Confirm"');
        console.log('6. Aguarde 1-2 minutos e reinicie o servidor\n');
        process.exit(1);
    }
}

// Eventos de conexão
mongoose.connection.on('connected', () => {
    console.log('🟢 MongoDB: Conexão estabelecida');
});

mongoose.connection.on('error', (err) => {
    console.error('🔴 MongoDB Erro:', err.message);
});

mongoose.connection.on('disconnected', () => {
    console.log('🟡 MongoDB: Desconectado');
});

// ==================== SCHEMA E MODEL ====================

// Definir o schema do Aluno
const alunoSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: [true, 'Nome é obrigatório'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'E-mail é obrigatório'],
        unique: true,
        lowercase: true,
        trim: true
    },
    telefone: {
        type: String,
        required: [true, 'Telefone é obrigatório'],
        trim: true
    },
    plano: {
        type: String,
        required: true,
        enum: ['basico', 'intermediario', 'premium'],
        default: 'basico'
    },
    dataInicio: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['ativo', 'inativo'],
        default: 'ativo'
    },
    pagamentoEmDia: {
        type: Boolean,
        default: true
    },
    dataVencimento: {
        type: Date,
        default: () => {
            const data = new Date();
            data.setDate(data.getDate() + 30);
            return data;
        }
    }
}, {
    timestamps: true // Adiciona createdAt e updatedAt automaticamente
});

// Criar o modelo Aluno
const Aluno = mongoose.model('Aluno', alunoSchema);

// ==================== ROTAS DA API ====================

// Listar todos os alunos
app.get('/api/alunos', async (req, res) => {
    try {
        const { status, plano, busca } = req.query;
        let filtro = {};
        
        if (status) filtro.status = status;
        if (plano) filtro.plano = plano;
        if (busca) {
            filtro.$or = [
                { nome: { $regex: busca, $options: 'i' } },
                { email: { $regex: busca, $options: 'i' } }
            ];
        }
        
        const alunos = await Aluno.find(filtro).sort({ createdAt: -1 });
        res.json(alunos);
    } catch (error) {
        console.error('Erro ao buscar alunos:', error);
        res.status(500).json({ error: 'Erro ao buscar alunos' });
    }
});

// Buscar aluno por ID
app.get('/api/alunos/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }
        
        const aluno = await Aluno.findById(req.params.id);
        
        if (!aluno) {
            return res.status(404).json({ error: 'Aluno não encontrado' });
        }
        
        res.json(aluno);
    } catch (error) {
        console.error('Erro ao buscar aluno:', error);
        res.status(500).json({ error: 'Erro ao buscar aluno' });
    }
});

// Criar novo aluno
app.post('/api/alunos', async (req, res) => {
    try {
        const novoAluno = new Aluno({
            nome: req.body.nome,
            email: req.body.email,
            telefone: req.body.telefone,
            plano: req.body.plano,
            status: req.body.status || 'ativo',
            pagamentoEmDia: req.body.pagamentoEmDia !== undefined ? req.body.pagamentoEmDia : true
        });
        
        const alunoSalvo = await novoAluno.save();
        res.status(201).json(alunoSalvo);
    } catch (error) {
        console.error('Erro ao criar aluno:', error);
        
        if (error.code === 11000) {
            res.status(400).json({ error: 'Este e-mail já está cadastrado' });
        } else if (error.name === 'ValidationError') {
            res.status(400).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Erro ao criar aluno' });
        }
    }
});

// Atualizar aluno
app.put('/api/alunos/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }
        
        const alunoAtualizado = await Aluno.findByIdAndUpdate(
            req.params.id,
            {
                nome: req.body.nome,
                email: req.body.email,
                telefone: req.body.telefone,
                plano: req.body.plano,
                status: req.body.status
            },
            { new: true, runValidators: true }
        );
        
        if (!alunoAtualizado) {
            return res.status(404).json({ error: 'Aluno não encontrado' });
        }
        
        res.json(alunoAtualizado);
    } catch (error) {
        console.error('Erro ao atualizar aluno:', error);
        
        if (error.code === 11000) {
            res.status(400).json({ error: 'Este e-mail já está em uso' });
        } else {
            res.status(500).json({ error: 'Erro ao atualizar aluno' });
        }
    }
});

// Deletar aluno
app.delete('/api/alunos/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }
        
        const alunoDeletado = await Aluno.findByIdAndDelete(req.params.id);
        
        if (!alunoDeletado) {
            return res.status(404).json({ error: 'Aluno não encontrado' });
        }
        
        res.json({ message: 'Aluno removido com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar aluno:', error);
        res.status(500).json({ error: 'Erro ao deletar aluno' });
    }
});

// Atualizar status de pagamento
app.patch('/api/alunos/:id/pagamento', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }
        
        const aluno = await Aluno.findById(req.params.id);
        
        if (!aluno) {
            return res.status(404).json({ error: 'Aluno não encontrado' });
        }
        
        aluno.pagamentoEmDia = req.body.pagamentoEmDia;
        
        // Se o pagamento foi marcado como em dia, atualiza a data de vencimento
        if (req.body.pagamentoEmDia === true) {
            const novaData = new Date();
            novaData.setDate(novaData.getDate() + 30);
            aluno.dataVencimento = novaData;
        }
        
        await aluno.save();
        res.json(aluno);
    } catch (error) {
        console.error('Erro ao atualizar pagamento:', error);
        res.status(500).json({ error: 'Erro ao atualizar status de pagamento' });
    }
});

// Estatísticas
app.get('/api/estatisticas', async (req, res) => {
    try {
        const totalAlunos = await Aluno.countDocuments();
        const ativos = await Aluno.countDocuments({ status: 'ativo' });
        const pagamentosEmDia = await Aluno.countDocuments({ pagamentoEmDia: true });
        
        const planos = {
            basico: await Aluno.countDocuments({ plano: 'basico' }),
            intermediario: await Aluno.countDocuments({ plano: 'intermediario' }),
            premium: await Aluno.countDocuments({ plano: 'premium' })
        };
        
        res.json({
            totalAlunos,
            ativos,
            pagamentosEmDia,
            inadimplentes: totalAlunos - pagamentosEmDia,
            planos
        });
    } catch (error) {
        console.error('Erro ao buscar estatísticas:', error);
        res.status(500).json({ error: 'Erro ao buscar estatísticas' });
    }
});

// Rota para verificar status da conexão
app.get('/api/status', (req, res) => {
    const estado = mongoose.connection.readyState;
    const estados = {
        0: 'desconectado',
        1: 'conectado',
        2: 'conectando',
        3: 'desconectando'
    };
    
    res.json({
        status: estados[estado] || 'desconhecido',
        database: 'MongoDB Atlas',
        cluster: 'cluster0.ecovftp.mongodb.net'
    });
});

// Rota para servir o arquivo HTML principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ==================== INICIAR SERVIDOR ====================

// Primeiro conecta ao MongoDB, depois inicia o servidor
conectarMongoDB().then(() => {
    app.listen(PORT, () => {
        console.log(`\n✅ Servidor HTTP rodando com sucesso!`);
        console.log(`📍 Acesse: http://localhost:${PORT}`);
        console.log(`📊 API disponível em: http://localhost:${PORT}/api/alunos`);
        console.log(`🔍 Status do DB: http://localhost:${PORT}/api/status\n`);
    });
}).catch(err => {
    console.error('Não foi possível iniciar o servidor:', err);
});

// Tratamento de fechamento do servidor
process.on('SIGINT', async () => {
    console.log('\n👋 Encerrando servidor...');
    await mongoose.connection.close();
    console.log('✅ Conexão com MongoDB fechada');
    process.exit(0);
});