// dashboard.js — Lógica de interação da página de Dashboard

document.addEventListener('DOMContentLoaded', () => {

    // Seletores do modal de Novo Quadro
    const modal = document.getElementById('newBoardModal');
    const btnFechar = document.getElementById('btn-fechar-board-modal');
    const btnCancelar = document.getElementById('btn-cancelar-board-modal');

    // Botões que abrem o modal
    const btnsAbrir = [
        document.getElementById('btn-novo-quadro-card'),
        document.getElementById('btn-novo-quadro-mobile'),
        document.getElementById('btn-fab')
    ];

    function abrirModal() {
        if (modal) {
            modal.classList.remove('hidden');
            // Foca automaticamente no input do Nome do board
            const input = modal.querySelector('input[name="board_name"]');
            if (input) input.focus();
        }
    }

    function fecharModal() {
        if (modal) {
            modal.classList.add('hidden');
            const form = modal.querySelector('form');
            if (form) form.reset();
        }
    }

    // Vincula eventos para abrir
    btnsAbrir.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                abrirModal();
            });
        }
    });

    // Vincula eventos para fechar
    if (btnFechar) btnFechar.addEventListener('click', fecharModal);
    if (btnCancelar) btnCancelar.addEventListener('click', fecharModal);

    // Fecha o modal clicando fora dele
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                fecharModal();
            }
        });
    }

    // Lógica do buscador de quadros no topo (filtro dinâmico no front-end)
    const searchInput = document.getElementById('search-boards');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase().trim();
            // Seleciona todos os cards de quadros existentes (que são tags <a>)
            const cards = document.querySelectorAll('.grid > a');
            cards.forEach(card => {
                const titleEl = card.querySelector('h3');
                if (titleEl) {
                    const boardName = titleEl.textContent.toLowerCase();
                    if (boardName.includes(term)) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
        });
    }

    // Micro-interação de hover nos cards de board
    document.querySelectorAll('.kanban-card-shadow').forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Efeitos avançados podem ser adicionados aqui no futuro
        });
    });

});
