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
    }, { threshold: 0.15 });
    secoesAnimadas.forEach((secao) => observadorDeScroll.observe(secao));


    // ================================================================
    //  Drag & Drop do Kanban — versão estável sem reflow de página
    //
    //  Técnica:
    //   1. Ao INICIAR o arraste, inserimos um placeholder (caixinha
    //      pontilhada) com a MESMA ALTURA do card no lugar original dele.
    //   2. Tiramos o card do fluxo via display:none — o layout fica idêntico
    //      ao estado anterior porque o placeholder ocupa o mesmo espaço.
    //   3. Um clone rotacionado flutua com o cursor (o "fantasma").
    //   4. O placeholder se move para a posição de destino durante o arraste.
    //   5. Ao SOLTAR, o card vai para onde o placeholder está.
    //
    //  Resultado: NENHUMA outra parte da página (título, seções, etc.) vê
    //  alteração de layout — só o interior das colunas Kanban se ajusta.
    // ================================================================

    const CARD_SEL = '.kanban-card';
    const COL_SEL  = '.kanban-coluna';

    let cardArrastado = null;
    let fantasma      = null;
    let placeholder   = null;
    let offsetX = 0, offsetY = 0;

    // Cria placeholder com a mesma altura do card original
    function criarPlaceholder(altura) {
        const el = document.createElement('div');
        el.style.cssText = `
            height: ${altura}px;
            min-height: ${altura}px;
            border: 2px dashed #adc6ff;
            border-radius: 10px;
            background: rgba(216, 226, 255, 0.27);
            pointer-events: none;
            flex-shrink: 0;
            box-sizing: border-box;
        `;
        return el;
    }

    // Encontra o card logo abaixo do cursor (para saber onde inserir o placeholder)
    function getCardAbaixo(coluna, y) {
        const cards = [...coluna.querySelectorAll(CARD_SEL)];
        return cards.reduce((melhor, card) => {
            const box    = card.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > melhor.offset) {
                return { offset, element: card };
            }
            return melhor;
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    // Move o clone fantasma junto com o cursor
    function moverFantasma(e) {
        if (!fantasma) return;
        fantasma.style.left = (e.clientX - offsetX) + 'px';
        fantasma.style.top  = (e.clientY - offsetY) + 'px';
    }

    // ---------- Inicia o arraste ----------
    document.querySelectorAll(CARD_SEL).forEach((card) => {
        card.addEventListener('mousedown', (e) => {
            if (e.target.closest('button, a')) return;
            e.preventDefault(); // bloqueia comportamentos nativos do browser

            cardArrastado = card;
            const rect = card.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;

            // 1. Cria e posiciona o clone fantasma
            fantasma = card.cloneNode(true);
            fantasma.style.cssText = `
                width: ${rect.width}px;
                position: fixed;
                pointer-events: none;
                z-index: 9999;
                opacity: 0.96;
                transform: rotate(2deg) scale(1.03);
                box-shadow: 0 16px 40px rgba(0,0,0,0.18);
                border-radius: 10px;
                transition: transform 0.15s ease;
                left: ${e.clientX - offsetX}px;
                top: ${e.clientY - offsetY}px;
            `;
            document.body.appendChild(fantasma);

            // 2. Cria o placeholder com a MESMA ALTURA do card
            placeholder = criarPlaceholder(rect.height);

            // Insere o placeholder no lugar exato do card original
            card.parentNode.insertBefore(placeholder, card);

            // Tira o card do fluxo IMEDIATAMENTE — sem setTimeout para evitar flick
            card.style.display = 'none';
        });
    });

    // ---------- Movimenta o placeholder durante o arraste ----------
    document.addEventListener('mousemove', (e) => {
        if (!cardArrastado) return;
        moverFantasma(e);

        // Encontra qual coluna está sob o cursor
        let colunaAlvo = null;
        document.querySelectorAll(COL_SEL).forEach(col => {
            const box = col.getBoundingClientRect();
            if (e.clientX >= box.left && e.clientX <= box.right &&
                e.clientY >= box.top  && e.clientY <= box.bottom) {
                colunaAlvo = col;
            }
        });

        // Destaca a coluna alvo
        document.querySelectorAll(COL_SEL).forEach(c => { c.style.outline = ''; });
        if (!colunaAlvo) return;
        colunaAlvo.style.outline = '2px dashed #0058be';
        colunaAlvo.style.outlineOffset = '-4px';

        // Move o placeholder para a posição correta dentro da coluna alvo
        const cardAbaixo = getCardAbaixo(colunaAlvo, e.clientY);
        if (cardAbaixo) {
            colunaAlvo.insertBefore(placeholder, cardAbaixo);
        } else {
            colunaAlvo.appendChild(placeholder);
        }
    });

    // ---------- Solta o card no destino ----------
    document.addEventListener('mouseup', () => {
        if (!cardArrastado) return;

        if (fantasma) { fantasma.remove(); fantasma = null; }

        // Restaura o card e o coloca onde o placeholder está
        cardArrastado.style.display = '';
        if (placeholder && placeholder.parentNode) {
            placeholder.parentNode.insertBefore(cardArrastado, placeholder);
            atualizarEstiloCard(cardArrastado, placeholder.parentNode);
            placeholder.remove();
        }

        document.querySelectorAll(COL_SEL).forEach(c => { c.style.outline = ''; });
        cardArrastado = null;
        placeholder   = null;
    });

    // Bloqueia drag nativo (especialmente em imagens dentro dos cards)
    document.addEventListener('dragstart', (e) => e.preventDefault());


    // ---------- Estilos dinâmicos por coluna ----------
    function atualizarEstiloCard(card, coluna) {
        const texto = card.querySelector('p');
        if (!texto) return;
        const concluido = coluna.querySelector('h3')?.textContent.trim() === 'Concluído';
        if (concluido) {
            card.classList.add('opacity-75');
            texto.classList.add('line-through', 'text-on-surface-variant');
            texto.classList.remove('text-on-surface');
        } else {
            card.classList.remove('opacity-75');
            texto.classList.remove('line-through', 'text-on-surface-variant');
            texto.classList.add('text-on-surface');
        }
    }

    document.querySelectorAll(COL_SEL).forEach((col) => {
        col.querySelectorAll(CARD_SEL).forEach((card) => {
            atualizarEstiloCard(card, col);
        });
    });

});