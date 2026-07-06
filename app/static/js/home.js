document.addEventListener('DOMContentLoaded', () => {

    // ---------- 1. Fade-in ao rolar a página ----------
    const secoesAnimadas = document.querySelectorAll('.fade-in-on-scroll');

    const observadorDeScroll = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('is-visible');
                observadorDeScroll.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0.15
    });
    secoesAnimadas.forEach((secao) => observadorDeScroll.observe(secao));

    // ---------- 2. Mini Kanban arrastável ----------
    const cards = document.querySelectorAll('.kanban-card');
    const colunas = document.querySelectorAll('.kanban-coluna');

    function atualizarEstiloCard(card, coluna) {
        const textoTarefa = card.querySelector('p');
        if (!textoTarefa) return;

        const isConcluido = coluna.querySelector('h3').textContent.trim() === 'Concluído';
        if (isConcluido) {
            card.classList.add('opacity-75');
            textoTarefa.classList.add('line-through', 'text-on-surface-variant');
            textoTarefa.classList.remove('text-on-surface');
        } else {
            card.classList.remove('opacity-75');
            textoTarefa.classList.remove('line-through', 'text-on-surface-variant');
            textoTarefa.classList.add('text-on-surface');
        }
    }

    colunas.forEach((coluna) => {
        const cardsNaColuna = coluna.querySelectorAll('.kanban-card');
        cardsNaColuna.forEach((card) => {
            atualizarEstiloCard(card, coluna);
        });
    });

    cards.forEach((card) => {
        card.setAttribute('draggable', 'true');

        card.addEventListener('dragstart', () => {
            setTimeout(() => {
                card.classList.add('dragging');
            }, 0);
        });

        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
        });
    });

    colunas.forEach((coluna) => {
        coluna.addEventListener('dragover', (evento) => {
            evento.preventDefault();
            coluna.classList.add('drag-over');
        });

        coluna.addEventListener('dragleave', () => {
            coluna.classList.remove('drag-over');
        });

        coluna.addEventListener('drop', (evento) => {
            evento.preventDefault();
            coluna.classList.remove('drag-over');

            const cardArrastado = document.querySelector('.kanban-card.dragging');
            if (cardArrastado) {
                coluna.appendChild(cardArrastado);
                atualizarEstiloCard(cardArrastado, coluna);
            }
        });
    });

});