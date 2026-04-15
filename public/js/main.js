// // public/js/main.js
// const API_URL = 'http://localhost:3000/api';

// // Carregar dados ao iniciar
// document.addEventListener('DOMContentLoaded', () => {
//     carregarAlunos();
//     carregarEstatisticas();
    
//     // Configurar eventos
//     document.getElementById('aluno-form').addEventListener('submit', cadastrarAluno);
//     document.getElementById('edit-form').addEventListener('submit', salvarEdicao);
//     document.getElementById('search').addEventListener('input', filtrarAlunos);
    
//     // Configurar modal
//     const modal = document.getElementById('edit-modal');
//     const closeBtn = document.getElementsByClassName('close')[0];
    
//     closeBtn.onclick = () => modal.style.display = 'none';
//     window.onclick = (event) => {
//         if (event.target === modal) modal.style.display = 'none';
//     };
// });

// // Carregar lista de alunos
// async function carregarAlunos() {
//     try {
//         const response = await fetch(`${API_URL}/alunos`);
//         const alunos = await response.json();
//         exibirAlunos(alunos);
//     } catch (error) {
//         console.error('Erro ao carregar alunos:', error);
//         mostrarErro('Erro ao carregar alunos');
//     }
// }

// // Exibir alunos na tabela
// function exibirAlunos(alunos) {
//     const tbody = document.getElementById('alunos-list');
    
//     if (alunos.length === 0) {
//         tbody.innerHTML = '<tr><td colspan="9" class="loading">Nenhum aluno cadastrado</td></tr>';
//         return;
//     }
    
//     tbody.innerHTML = alunos.map(aluno => `
//         <tr>
//             <td>${aluno.id}</td>
//             <td><strong>${aluno.nome}</strong></td>
//             <td>${aluno.email}</td>
//             <td>${aluno.telefone}</td>
//             <td>${formatarPlano(aluno.plano)}</td>
//             <td>${formatarData(aluno.dataInicio)}</td>
//             <td>
//                 <span class="status-badge status-${aluno.status}">
//                     ${aluno.status === 'ativo' ? '✓ Ativo' : '✗ Inativo'}
//                 </span>
//             </td>
//             <td>
//                 <span class="payment-badge payment-${aluno.pagamentoEmDia ? 'paid' : 'pending'}">
//                     ${aluno.pagamentoEmDia ? '✓ Em dia' : '⚠ Pendente'}
//                 </span>
//             </td>
//             <td>
//                 <button class="btn btn-edit btn-small" onclick="abrirModalEdicao(${aluno.id})">✏️</button>
//                 <button class="btn btn-delete btn-small" onclick="deletarAluno(${aluno.id})">🗑️</button>
//                 <button class="btn btn-payment btn-small" onclick="alternarPagamento(${aluno.id}, ${!aluno.pagamentoEmDia})">
//                     ${aluno.pagamentoEmDia ? '💰 Marcar Pendente' : '✅ Marcar Pago'}
//                 </button>
//             </td>
//         </tr>
//     `).join('');
// }

// // Cadastrar novo aluno
// async function cadastrarAluno(event) {
//     event.preventDefault();
    
//     const novoAluno = {
//         nome: document.getElementById('nome').value,
//         email: document.getElementById('email').value,
//         telefone: document.getElementById('telefone').value,
//         plano: document.getElementById('plano').value
//     };
    
//     try {
//         const response = await fetch(`${API_URL}/alunos`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(novoAluno)
//         });
        
//         if (response.ok) {
//             document.getElementById('aluno-form').reset();
//             carregarAlunos();
//             carregarEstatisticas();
//             mostrarMensagem('Aluno cadastrado com sucesso!', 'success');
//         }
//     } catch (error) {
//         console.error('Erro ao cadastrar:', error);
//         mostrarErro('Erro ao cadastrar aluno');
//     }
// }

// // Deletar aluno
// async function deletarAluno(id) {
//     if (confirm('Tem certeza que deseja remover este aluno?')) {
//         try {
//             const response = await fetch(`${API_URL}/alunos/${id}`, {
//                 method: 'DELETE'
//             });
            
//             if (response.ok) {
//                 carregarAlunos();
//                 carregarEstatisticas();
//                 mostrarMensagem('Aluno removido com sucesso!', 'success');
//             }
//         } catch (error) {
//             console.error('Erro ao deletar:', error);
//             mostrarErro('Erro ao deletar aluno');
//         }
//     }
// }

// // Abrir modal de edição
// async function abrirModalEdicao(id) {
//     try {
//         const response = await fetch(`${API_URL}/alunos/${id}`);
//         const aluno = await response.json();
        
//         document.getElementById('edit-id').value = aluno.id;
//         document.getElementById('edit-nome').value = aluno.nome;
//         document.getElementById('edit-email').value = aluno.email;
//         document.getElementById('edit-telefone').value = aluno.telefone;
//         document.getElementById('edit-plano').value = aluno.plano;
//         document.getElementById('edit-status').value = aluno.status;
        
//         document.getElementById('edit-modal').style.display = 'block';
//     } catch (error) {
//         console.error('Erro ao carregar aluno:', error);
//         mostrarErro('Erro ao carregar dados do aluno');
//     }
// }

// // Salvar edição
// async function salvarEdicao(event) {
//     event.preventDefault();
    
//     const id = document.getElementById('edit-id').value;
//     const alunoAtualizado = {
//         nome: document.getElementById('edit-nome').value,
//         email: document.getElementById('edit-email').value,
//         telefone: document.getElementById('edit-telefone').value,
//         plano: document.getElementById('edit-plano').value,
//         status: document.getElementById('edit-status').value
//     };
    
//     try {
//         const response = await fetch(`${API_URL}/alunos/${id}`, {
//             method: 'PUT',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(alunoAtualizado)
//         });
        
//         if (response.ok) {
//             document.getElementById('edit-modal').style.display = 'none';
//             carregarAlunos();
//             carregarEstatisticas();
//             mostrarMensagem('Aluno atualizado com sucesso!', 'success');
//         }
//     } catch (error) {
//         console.error('Erro ao atualizar:', error);
//         mostrarErro('Erro ao atualizar aluno');
//     }
// }

// // Alternar status de pagamento
// async function alternarPagamento(id, pagamentoEmDia) {
//     try {
//         const response = await fetch(`${API_URL}/alunos/${id}/pagamento`, {
//             method: 'PATCH',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ pagamentoEmDia })
//         });
        
//         if (response.ok) {
//             carregarAlunos();
//             carregarEstatisticas();
//             mostrarMensagem('Status de pagamento atualizado!', 'success');
//         }
//     } catch (error) {
//         console.error('Erro ao atualizar pagamento:', error);
//         mostrarErro('Erro ao atualizar status de pagamento');
//     }
// }

// // Carregar estatísticas
// async function carregarEstatisticas() {
//     try {
//         const response = await fetch(`${API_URL}/estatisticas`);
//         const stats = await response.json();
        
//         const statsContainer = document.getElementById('stats-container');
//         statsContainer.innerHTML = `
//             <div class="stat-card">
//                 <h3>Total de Alunos</h3>
//                 <div class="number">${stats.totalAlunos}</div>
//             </div>
//             <div class="stat-card">
//                 <h3>Alunos Ativos</h3>
//                 <div class="number">${stats.ativos}</div>
//             </div>
//             <div class="stat-card">
//                 <h3>Em Dia</h3>
//                 <div class="number">${stats.pagamentosEmDia}</div>
//             </div>
//             <div class="stat-card">
//                 <h3>Inadimplentes</h3>
//                 <div class="number">${stats.inadimplentes}</div>
//             </div>
//             <div class="stat-card">
//                 <h3>Plano Básico</h3>
//                 <div class="number">${stats.planos.basico}</div>
//             </div>
//             <div class="stat-card">
//                 <h3>Plano Intermediário</h3>
//                 <div class="number">${stats.planos.intermediario}</div>
//             </div>
//             <div class="stat-card">
//                 <h3>Plano Premium</h3>
//                 <div class="number">${stats.planos.premium}</div>
//             </div>
//         `;
//     } catch (error) {
//         console.error('Erro ao carregar estatísticas:', error);
//     }
// }

// // Filtrar alunos
// async function filtrarAlunos() {
//     const termo = document.getElementById('search').value.toLowerCase();
    
//     if (termo === '') {
//         carregarAlunos();
//         return;
//     }
    
//     try {
//         const response = await fetch(`${API_URL}/alunos`);
//         const alunos = await response.json();
//         const filtrados = alunos.filter(aluno => 
//             aluno.nome.toLowerCase().includes(termo) ||
//             aluno.email.toLowerCase().includes(termo)
//         );
//         exibirAlunos(filtrados);
//     } catch (error) {
//         console.error('Erro ao filtrar:', error);
//     }
// }

// // Funções auxiliares
// function formatarPlano(plano) {
//     const planos = {
//         'basico': '🏋️ Básico',
//         'intermediario': '💪 Intermediário',
//         'premium': '🏆 Premium'
//     };
//     return planos[plano] || plano;
// }

// function formatarData(data) {
//     return new Date(data).toLocaleDateString('pt-BR');
// }

// function mostrarMensagem(mensagem, tipo) {
//     // Criar elemento de notificação
//     const notification = document.createElement('div');
//     notification.className = `notification notification-${tipo}`;
//     notification.textContent = mensagem;
//     notification.style.cssText = `
//         position: fixed;
//         top: 20px;
//         right: 20px;
//         padding: 15px 20px;
//         background: ${tipo === 'success' ? '#4caf50' : '#2196F3'};
//         color: white;
//         border-radius: 8px;
//         z-index: 2000;
//         animation: slideIn 0.3s ease;
//     `;
    
//     document.body.appendChild(notification);
    
//     setTimeout(() => {
//         notification.remove();
//     }, 3000);
// }

// function mostrarErro(mensagem) {
//     mostrarMensagem(mensagem, 'error');
// }

// // Adicionar estilo para notificações
// const style = document.createElement('style');
// style.textContent = `
//     @keyframes slideIn {
//         from {
//             transform: translateX(100%);
//             opacity: 0;
//         }
//         to {
//             transform: translateX(0);
//             opacity: 1;
//         }
//     }
// `;
// document.head.appendChild(style);






// public/js/main.js
const API_URL = 'http://localhost:3000/api';

// Carregar dados ao iniciar
document.addEventListener('DOMContentLoaded', () => {
    carregarAlunos();
    carregarEstatisticas();
    
    // Configurar eventos
    const form = document.getElementById('aluno-form');
    if (form) {
        form.addEventListener('submit', cadastrarAluno);
    }
    
    const editForm = document.getElementById('edit-form');
    if (editForm) {
        editForm.addEventListener('submit', salvarEdicao);
    }
    
    const searchInput = document.getElementById('search');
    if (searchInput) {
        searchInput.addEventListener('input', filtrarAlunos);
    }
    
    // Configurar modal
    const modal = document.getElementById('edit-modal');
    const closeBtn = document.getElementsByClassName('close')[0];
    
    if (closeBtn) {
        closeBtn.onclick = () => {
            if (modal) modal.style.display = 'none';
        };
    }
    
    window.onclick = (event) => {
        if (modal && event.target === modal) {
            modal.style.display = 'none';
        }
    };
});

// Carregar lista de alunos
async function carregarAlunos() {
    try {
        const response = await fetch(`${API_URL}/alunos`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const alunos = await response.json();
        
        if (Array.isArray(alunos)) {
            exibirAlunos(alunos);
        } else {
            console.error('Dados recebidos não são um array:', alunos);
            exibirAlunos([]);
        }
    } catch (error) {
        console.error('Erro ao carregar alunos:', error);
        mostrarErro('Erro ao carregar alunos. Verifique se o servidor está rodando.');
        const tbody = document.getElementById('alunos-list');
        if (tbody) {
            tbody.innerHTML = '<tr><td colspan="9" class="loading">Erro ao carregar dados. Verifique o servidor.</td></tr>';
        }
    }
}

// Exibir alunos na tabela
function exibirAlunos(alunos) {
    const tbody = document.getElementById('alunos-list');
    
    if (!tbody) return;
    
    if (!alunos || alunos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="loading">Nenhum aluno cadastrado</td></tr>';
        return;
    }
    
    tbody.innerHTML = alunos.map(aluno => `
        <tr>
            <td>${aluno.id}</td>
            <td><strong>${escapeHtml(aluno.nome)}</strong></td>
            <td>${escapeHtml(aluno.email)}</td>
            <td>${escapeHtml(aluno.telefone)}</td>
            <td>${formatarPlano(aluno.plano)}</td>
            <td>${formatarData(aluno.dataInicio)}</td>
            <td>
                <span class="status-badge status-${aluno.status}">
                    ${aluno.status === 'ativo' ? '✓ Ativo' : '✗ Inativo'}
                </span>
            </td>
            <td>
                <span class="payment-badge payment-${aluno.pagamentoEmDia ? 'paid' : 'pending'}">
                    ${aluno.pagamentoEmDia ? '✓ Em dia' : '⚠ Pendente'}
                </span>
            </td>
            <td>
                <button class="btn btn-edit btn-small" onclick="abrirModalEdicao(${aluno.id})">✏️</button>
                <button class="btn btn-delete btn-small" onclick="deletarAluno(${aluno.id})">🗑️</button>
                <button class="btn btn-payment btn-small" onclick="alternarPagamento(${aluno.id}, ${!aluno.pagamentoEmDia})">
                    ${aluno.pagamentoEmDia ? '💰 Marcar Pendente' : '✅ Marcar Pago'}
                </button>
            </td>
        </tr>
    `).join('');
}

// Cadastrar novo aluno
async function cadastrarAluno(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nome')?.value;
    const email = document.getElementById('email')?.value;
    const telefone = document.getElementById('telefone')?.value;
    const plano = document.getElementById('plano')?.value;
    
    if (!nome || !email || !telefone || !plano) {
        mostrarErro('Por favor, preencha todos os campos');
        return;
    }
    
    const novoAluno = { nome, email, telefone, plano };
    
    try {
        const response = await fetch(`${API_URL}/alunos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoAluno)
        });
        
        if (response.ok) {
            document.getElementById('aluno-form').reset();
            carregarAlunos();
            carregarEstatisticas();
            mostrarMensagem('Aluno cadastrado com sucesso!', 'success');
        } else {
            const error = await response.json();
            mostrarErro(error.error || 'Erro ao cadastrar aluno');
        }
    } catch (error) {
        console.error('Erro ao cadastrar:', error);
        mostrarErro('Erro ao cadastrar aluno');
    }
}

// Deletar aluno
async function deletarAluno(id) {
    if (confirm('Tem certeza que deseja remover este aluno?')) {
        try {
            const response = await fetch(`${API_URL}/alunos/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                carregarAlunos();
                carregarEstatisticas();
                mostrarMensagem('Aluno removido com sucesso!', 'success');
            } else {
                mostrarErro('Erro ao deletar aluno');
            }
        } catch (error) {
            console.error('Erro ao deletar:', error);
            mostrarErro('Erro ao deletar aluno');
        }
    }
}

// Abrir modal de edição
async function abrirModalEdicao(id) {
    try {
        const response = await fetch(`${API_URL}/alunos/${id}`);
        if (!response.ok) throw new Error('Aluno não encontrado');
        
        const aluno = await response.json();
        
        document.getElementById('edit-id').value = aluno.id;
        document.getElementById('edit-nome').value = aluno.nome;
        document.getElementById('edit-email').value = aluno.email;
        document.getElementById('edit-telefone').value = aluno.telefone;
        document.getElementById('edit-plano').value = aluno.plano;
        document.getElementById('edit-status').value = aluno.status;
        
        const modal = document.getElementById('edit-modal');
        if (modal) modal.style.display = 'block';
    } catch (error) {
        console.error('Erro ao carregar aluno:', error);
        mostrarErro('Erro ao carregar dados do aluno');
    }
}

// Salvar edição
async function salvarEdicao(event) {
    event.preventDefault();
    
    const id = document.getElementById('edit-id').value;
    const alunoAtualizado = {
        nome: document.getElementById('edit-nome').value,
        email: document.getElementById('edit-email').value,
        telefone: document.getElementById('edit-telefone').value,
        plano: document.getElementById('edit-plano').value,
        status: document.getElementById('edit-status').value
    };
    
    try {
        const response = await fetch(`${API_URL}/alunos/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(alunoAtualizado)
        });
        
        if (response.ok) {
            const modal = document.getElementById('edit-modal');
            if (modal) modal.style.display = 'none';
            carregarAlunos();
            carregarEstatisticas();
            mostrarMensagem('Aluno atualizado com sucesso!', 'success');
        } else {
            mostrarErro('Erro ao atualizar aluno');
        }
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        mostrarErro('Erro ao atualizar aluno');
    }
}

// Alternar status de pagamento
async function alternarPagamento(id, pagamentoEmDia) {
    try {
        const response = await fetch(`${API_URL}/alunos/${id}/pagamento`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pagamentoEmDia })
        });
        
        if (response.ok) {
            carregarAlunos();
            carregarEstatisticas();
            mostrarMensagem('Status de pagamento atualizado!', 'success');
        } else {
            mostrarErro('Erro ao atualizar status de pagamento');
        }
    } catch (error) {
        console.error('Erro ao atualizar pagamento:', error);
        mostrarErro('Erro ao atualizar status de pagamento');
    }
}

// Carregar estatísticas
async function carregarEstatisticas() {
    try {
        const response = await fetch(`${API_URL}/estatisticas`);
        if (!response.ok) throw new Error('Erro ao carregar estatísticas');
        
        const stats = await response.json();
        
        const statsContainer = document.getElementById('stats-container');
        if (statsContainer) {
            statsContainer.innerHTML = `
                <div class="stat-card">
                    <h3>Total de Alunos</h3>
                    <div class="number">${stats.totalAlunos || 0}</div>
                </div>
                <div class="stat-card">
                    <h3>Alunos Ativos</h3>
                    <div class="number">${stats.ativos || 0}</div>
                </div>
                <div class="stat-card">
                    <h3>Em Dia</h3>
                    <div class="number">${stats.pagamentosEmDia || 0}</div>
                </div>
                <div class="stat-card">
                    <h3>Inadimplentes</h3>
                    <div class="number">${stats.inadimplentes || 0}</div>
                </div>
                <div class="stat-card">
                    <h3>Plano Básico</h3>
                    <div class="number">${stats.planos?.basico || 0}</div>
                </div>
                <div class="stat-card">
                    <h3>Plano Intermediário</h3>
                    <div class="number">${stats.planos?.intermediario || 0}</div>
                </div>
                <div class="stat-card">
                    <h3>Plano Premium</h3>
                    <div class="number">${stats.planos?.premium || 0}</div>
                </div>
            `;
        }
    } catch (error) {
        console.error('Erro ao carregar estatísticas:', error);
        mostrarErro('Erro ao carregar estatísticas');
    }
}

// Filtrar alunos
async function filtrarAlunos() {
    const termo = document.getElementById('search')?.value.toLowerCase() || '';
    
    if (termo === '') {
        carregarAlunos();
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/alunos`);
        const alunos = await response.json();
        
        if (Array.isArray(alunos)) {
            const filtrados = alunos.filter(aluno => 
                aluno.nome.toLowerCase().includes(termo) ||
                aluno.email.toLowerCase().includes(termo)
            );
            exibirAlunos(filtrados);
        }
    } catch (error) {
        console.error('Erro ao filtrar:', error);
    }
}

// Funções auxiliares
function formatarPlano(plano) {
    const planos = {
        'basico': '🏋️ Básico',
        'intermediario': '💪 Intermediário',
        'premium': '🏆 Premium'
    };
    return planos[plano] || plano;
}

function formatarData(data) {
    if (!data) return 'N/A';
    return new Date(data).toLocaleDateString('pt-BR');
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function mostrarMensagem(mensagem, tipo) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${tipo}`;
    notification.textContent = mensagem;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${tipo === 'success' ? '#4caf50' : '#2196F3'};
        color: white;
        border-radius: 8px;
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function mostrarErro(mensagem) {
    const notification = document.createElement('div');
    notification.className = 'notification notification-error';
    notification.textContent = mensagem;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: #f44336;
        color: white;
        border-radius: 8px;
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Adicionar estilo para notificações
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);