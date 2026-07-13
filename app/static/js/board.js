document.addEventListener('DOMContentLoaded', () => {

    // ================================================================
    //  Drag & Drop do Kanban — board.js (versão estável e fluida)
    // ================================================================

    const CARD_SEL = '.kanban-card';
    const COL_SEL  = '.kanban-column';
    const CARDS_CONTAINER = '[data-cards]';

    let cardArrastado = null;
    let fantasma      = null;
    let placeholder   = null;
    let offsetX = 0, offsetY = 0;

    function criarPlaceholder(altura) {
        const el = document.createElement('div');
        el.style.cssText = `
            height: ${altura}px;
            min-height: ${altura}px;
            border: 2px dashed #adc6ff;
            border-radius: 12px;
            background: rgba(216, 226, 255, 0.27);
            pointer-events: none;
            flex-shrink: 0;
            box-sizing: border-box;
        `;
        return el;
    }

    function getCardAbaixo(container, y) {
        const cards = [...container.querySelectorAll(CARD_SEL)];
        return cards.reduce((melhor, card) => {
            const box    = card.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > melhor.offset) {
                return { offset, element: card };
            }
            return melhor;
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    function moverFantasma(e) {
        if (!fantasma) return;
        fantasma.style.left = (e.clientX - offsetX) + 'px';
        fantasma.style.top  = (e.clientY - offsetY) + 'px';
    }

    function atualizarEstilosCard(card, targetStatus) {
        const titulo = card.querySelector('h3');
        const desc = card.querySelector('p');
        if (targetStatus === 'feito') {
            card.classList.add('opacity-75');
            if (titulo) titulo.classList.add('line-through', 'text-outline');
            if (desc) desc.classList.add('line-through', 'text-outline');
        } else {
            card.classList.remove('opacity-75');
            if (titulo) titulo.classList.remove('line-through', 'text-outline');
            if (desc) desc.classList.remove('line-through', 'text-outline');
        }
    }

    function atualizarContadores() {
        document.querySelectorAll(COL_SEL).forEach(col => {
            const countBadge = col.querySelector('span.bg-surface-variant');
            if (countBadge) {
                const totalCards = col.querySelectorAll(CARD_SEL).length;
                countBadge.textContent = totalCards;
            }
        });
    }

    function ativarArraste(card) {
        card.addEventListener('mousedown', (e) => {
            if (e.target.closest('button, a, form')) return;
            e.preventDefault();

            cardArrastado = card;
            const rect = card.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;

            fantasma = card.cloneNode(true);
            fantasma.style.cssText = `
                width: ${rect.width}px;
                position: fixed;
                pointer-events: none;
                z-index: 9999;
                opacity: 0.96;
                transform: rotate(2deg) scale(1.03);
                box-shadow: 0 16px 40px rgba(0,0,0,0.18);
                border-radius: 12px;
                transition: transform 0.15s ease;
                left: ${e.clientX - offsetX}px;
                top: ${e.clientY - offsetY}px;
            `;
            document.body.appendChild(fantasma);

            placeholder = criarPlaceholder(rect.height);
            card.parentNode.insertBefore(placeholder, card);
            card.style.display = 'none';
        });
    }

    document.addEventListener('mousemove', (e) => {
        if (!cardArrastado) return;
        moverFantasma(e);

        let colunaAlvo = null;
        document.querySelectorAll(COL_SEL).forEach(col => {
            const box = col.getBoundingClientRect();
            if (e.clientX >= box.left && e.clientX <= box.right &&
                e.clientY >= box.top  && e.clientY <= box.bottom) {
                colunaAlvo = col;
            }
        });

        document.querySelectorAll(COL_SEL).forEach(c => {
            c.style.outline = '';
            c.style.backgroundColor = '';
        });
        if (!colunaAlvo) return;
        colunaAlvo.style.outline = '2px dashed #0058be';
        colunaAlvo.style.outlineOffset = '-4px';

        const containerCards = colunaAlvo.querySelector(CARDS_CONTAINER);
        if (!containerCards) return;

        const cardAbaixo = getCardAbaixo(containerCards, e.clientY);
        if (cardAbaixo) {
            containerCards.insertBefore(placeholder, cardAbaixo);
        } else {
            containerCards.appendChild(placeholder);
        }
    });

    document.addEventListener('mouseup', () => {
        if (!cardArrastado) return;

        if (fantasma) { fantasma.remove(); fantasma = null; }

        const oldParent = cardArrastado.parentNode;

        cardArrastado.style.display = '';
        if (placeholder && placeholder.parentNode) {
            placeholder.parentNode.insertBefore(cardArrastado, placeholder);
            placeholder.remove();
        }

        const newParent = cardArrastado.parentNode;

        if (oldParent !== newParent && newParent) {
            const taskId = cardArrastado.getAttribute('data-id');
            const newColEl = newParent.closest(COL_SEL);
            const newStatus = newColEl ? newColEl.getAttribute('data-status') : 'pendente';

            atualizarEstilosCard(cardArrastado, newStatus);
            atualizarContadores();

            const boardId = document.body.getAttribute('data-board-id') || 'default';
            fetch('/task/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `task_id=${taskId}&board_id=${boardId}&new_status=${newStatus}`
            });
        }

        document.querySelectorAll(COL_SEL).forEach(c => { c.style.outline = ''; });

        cardArrastado = null;
        placeholder   = null;
    });

    document.addEventListener('dragstart', (e) => e.preventDefault());
    document.querySelectorAll(CARD_SEL).forEach(ativarArraste);


    // ================================================================
    //  Deletar Tarefa/Coluna com delegação de eventos (sem reload e re-bind)
    // ================================================================
    document.body.addEventListener('submit', async (e) => {
        // Deletar Tarefa
        const formDeleteTask = e.target.closest('form[action="/task/delete"]');
        if (formDeleteTask) {
            e.preventDefault();
            const card = formDeleteTask.closest(CARD_SEL);
            if (!card) return;

            card.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9)';

            await fetch('/task/delete', {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: new FormData(formDeleteTask)
            });

            card.remove();
            atualizarContadores();
        }

        // Deletar Coluna
        const formDeleteColumn = e.target.closest('form[action="/column/delete"]');
        if (formDeleteColumn) {
            e.preventDefault();
            const coluna = formDeleteColumn.closest(COL_SEL);
            if (!coluna) return;

            coluna.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
            coluna.style.opacity = '0';
            coluna.style.transform = 'scale(0.95)';

            await fetch('/column/delete', {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: new FormData(formDeleteColumn)
            });

            setTimeout(() => {
                coluna.remove();
                // O backend move as tarefas excluídas para 'pendente' no JSON.
                // Mas para dar feedback instantâneo sem recarregar a tela, 
                // vamos mover visualmente as tarefas da coluna excluída para a 'pendente'.
                const colPendente = document.querySelector('[data-status="pendente"]');
                const containerPendente = colPendente?.querySelector(CARDS_CONTAINER);
                if (containerPendente) {
                    coluna.querySelectorAll(CARD_SEL).forEach(card => {
                        atualizarEstilosCard(card, 'pendente');
                        containerPendente.appendChild(card);
                    });
                }
                atualizarContadores();
            }, 250);
        }
    });


    // ================================================================
    //  Criar Tarefa SEM Reload (fetch assíncrono + DOM dinâmico)
    // ================================================================
    const formNewTask = document.querySelector('#newTaskModal form');
    if (formNewTask) {
        formNewTask.addEventListener('submit', async (e) => {
            e.preventDefault();
            const modal = document.getElementById('newTaskModal');

            const res = await fetch('/task/create', {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: new FormData(formNewTask)
            });

            const data = await res.json();
            if (data.success && data.task) {
                const task = data.task;
                
                // Só insere localmente se o WebSocket já não tiver inserido
                if (!document.querySelector(`.kanban-card[data-id="${task.TK_id}"]`)) {
                    const col = document.querySelector(`[data-status="${task.TK_status}"]`);
                    const container = col?.querySelector(CARDS_CONTAINER);
                    if (container) {
                        const userInitialEl = document.getElementById('user-avatar-initial');
                        const userInitial = userInitialEl ? userInitialEl.textContent.trim() : task.TK_titulo[0].toUpperCase();

                    const div = document.createElement('div');
                    div.className = `kanban-card bg-surface-container-lowest p-md rounded-xl card-shadow border border-outline-variant/10 ${task.TK_status === 'feito' ? 'opacity-75' : ''}`;
                    div.setAttribute('data-id', task.TK_id);
                    div.innerHTML = `
                        <div class="flex gap-sm mb-sm flex-wrap">
                            <span class="bg-primary/10 text-primary px-2 py-1 rounded-full text-label-md font-label-md">Tarefa</span>
                        </div>
                        <h3 class="font-headline-md text-body-lg text-on-surface mb-xs ${task.TK_status === 'feito' ? 'line-through text-outline' : ''}">${task.TK_titulo}</h3>
                        <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-md ${task.TK_status === 'feito' ? 'line-through text-outline' : ''}">${task.TK_descricao || ''}</p>
                        <div class="flex items-center justify-between mt-auto pt-sm border-t border-outline-variant/10">
                            <div class="w-6 h-6 rounded-full overflow-hidden bg-tertiary-container flex items-center justify-center text-label-md text-on-tertiary-container font-bold" title="${task.TK_owner_id || 'Você'}">
                                ${userInitial}
                            </div>
                            <div class="flex gap-1 items-center">
                                <button type="button" class="btn-editar-tarefa text-outline hover:text-primary transition-colors mr-1" data-id="${task.TK_id}" data-titulo="${task.TK_titulo}" data-descricao="${task.TK_descricao || ''}">
                                    <span class="material-symbols-outlined text-[18px]">edit</span>
                                </button>
                                <form action="/task/delete" method="POST" class="inline">
                                    <input type="hidden" name="task_id" value="${task.TK_id}">
                                    <input type="hidden" name="board_id" value="${task.TK_board_id}">
                                    <button type="submit" class="text-outline hover:text-error transition-colors">
                                        <span class="material-symbols-outlined text-[18px]">delete</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                    `;
                    container.appendChild(div);
                    ativarArraste(div);
                    atualizarContadores();
                    }
                }
            }

            formNewTask.reset();
            // Reseta também o custom select text para a primeira coluna
            const firstCol = document.querySelector(COL_SEL);
            const firstColName = firstCol?.querySelector('h2')?.textContent.trim() || 'A Fazer';
            const firstColId = firstCol?.getAttribute('data-status') || 'pendente';
            window.selecionarStatusModal(firstColId, firstColName);

            modal?.classList.add('hidden');
        });
    }


    // ================================================================
    //  Criar Coluna SEM Reload (fetch assíncrono + DOM dinâmico)
    // ================================================================
    const formNewCol = document.querySelector('#newColumnModal form');
    if (formNewCol) {
        formNewCol.addEventListener('submit', async (e) => {
            e.preventDefault();
            const modal = document.getElementById('newColumnModal');

            const res = await fetch('/column/create', {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: new FormData(formNewCol)
            });

            const data = await res.json();
            if (data.success && data.column) {
                const col = data.column;
                
                // Só insere localmente se o WebSocket já não tiver inserido
                if (!document.querySelector(`.kanban-column[data-status="${col.id}"]`)) {
                    const colFeito = document.querySelector('[data-status="feito"]');
                    const boardContainer = document.querySelector('main > div');
                    
                    if (boardContainer && colFeito) {
                    const div = document.createElement('div');
                    div.className = `kanban-column w-[320px] shrink-0 bg-surface-container-low rounded-xl flex flex-col max-h-full border border-outline-variant/20`;
                    div.setAttribute('data-status', col.id);
                    div.innerHTML = `
                        <div class="p-md flex items-center justify-between border-b border-outline-variant/20">
                            <div class="flex items-center gap-sm">
                                <div class="w-3 h-3 rounded-full ${col.color}"></div>
                                <h2 class="font-headline-md text-body-lg text-on-surface">${col.name}</h2>
                                <span class="bg-surface-variant text-on-surface-variant px-2 py-0.5 rounded-full text-label-md font-label-md">0</span>
                            </div>
                            <div class="flex items-center gap-1">
                                <button type="button" class="btn-add-task-col text-on-surface-variant hover:bg-surface-container p-1 rounded-full" data-status="${col.id}" data-status-label="${col.name}">
                                    <span class="material-symbols-outlined text-[20px]">add</span>
                                </button>
                                <div class="relative inline-block text-left">
                                    <button class="btn-col-options text-on-surface-variant hover:bg-surface-container p-1 rounded-full" data-status="${col.id}" data-name="${col.name}">
                                        <span class="material-symbols-outlined text-[20px]">more_horiz</span>
                                    </button>
                                    <div class="col-options-dropdown hidden absolute right-0 mt-1 w-40 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-lg z-40 overflow-hidden">
                                        <button type="button" class="btn-renomear-col w-full text-left px-md py-sm text-body-md text-on-surface hover:bg-surface-container transition-colors flex items-center gap-xs" data-status="${col.id}" data-name="${col.name}">
                                            <span class="material-symbols-outlined text-[18px]">edit</span> Renomear
                                        </button>
                                        <form action="/column/delete" method="POST" class="w-full">
                                            <input type="hidden" name="column_id" value="${col.id}">
                                            <input type="hidden" name="board_id" value="${document.body.getAttribute('data-board-id') || 'default'}">
                                            <button type="submit" class="w-full text-left px-md py-sm text-body-md text-error hover:bg-surface-container transition-colors flex items-center gap-xs">
                                                <span class="material-symbols-outlined text-[18px]">delete</span> Excluir
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="p-md flex flex-col gap-md overflow-y-auto no-scrollbar flex-1" data-cards></div>
                    `;
                    
                    boardContainer.insertBefore(div, colFeito);

                    // Re-liga eventos dos botões + criados dinamicamente
                    div.querySelector('.btn-add-task-col').addEventListener('click', () => {
                        window.selecionarStatusModal(col.id, col.name);
                        document.getElementById('newTaskModal')?.classList.remove('hidden');
                    });

                    // Adiciona a nova coluna no Custom Select Status
                    const customSelectList = document.getElementById('custom-status-list');
                    if (customSelectList) {
                        const li = document.createElement('li');
                        li.setAttribute('data-value', col.id);
                        li.className = `px-md py-sm text-body-md text-on-surface hover:bg-surface-container cursor-pointer transition-colors flex items-center gap-sm`;
                        li.innerHTML = `<div class="w-2 h-2 rounded-full ${col.color}"></div> ${col.name}`;
                        
                        li.addEventListener('click', () => {
                            if (hiddenStatusInput) hiddenStatusInput.value = col.id;
                            if (customSelectLabel) customSelectLabel.textContent = col.name;
                            customSelectList.classList.add('hidden');
                            customSelectList.querySelectorAll('[data-value]').forEach(i => i.classList.remove('bg-surface-container-high'));
                            li.classList.add('bg-surface-container-high');
                        });
                        customSelectList.appendChild(li);
                    }
                    
                    // Adiciona no Filter Dropdown
                    const filterDropdown = document.getElementById('filter-dropdown');
                    if (filterDropdown) {
                        const label = document.createElement('label');
                        label.className = `flex items-center gap-sm px-sm py-xs rounded-lg hover:bg-surface-container cursor-pointer`;
                        label.innerHTML = `
                            <input type="checkbox" value="${col.id}" checked class="rounded accent-primary">
                            <span class="text-body-md text-on-surface">${col.name}</span>
                        `;
                        label.querySelector('input').addEventListener('change', () => {
                            const checked = [...filterDropdown.querySelectorAll('input:checked')].map(i => i.value);
                            document.querySelectorAll(COL_SEL).forEach(column => {
                                const status = column.getAttribute('data-status');
                                column.style.display = (checked.length === 0 || checked.includes(status)) ? '' : 'none';
                            });
                        });
                        filterDropdown.appendChild(label);
                    }
                    }
                }
            }

            formNewCol.reset();
            modal?.classList.add('hidden');
        });
    }


    // ================================================================
    //  Editar Tarefa SEM Reload (Abrir modal e enviar via fetch)
    // ================================================================
    const editModal = document.getElementById('editTaskModal');
    const formEditTask = editModal?.querySelector('form');

    document.body.addEventListener('click', (e) => {
        const btnEdit = e.target.closest('.btn-editar-tarefa');
        if (btnEdit && editModal) {
            const id = btnEdit.getAttribute('data-id');
            const titulo = btnEdit.getAttribute('data-titulo');
            const descricao = btnEdit.getAttribute('data-descricao');

            const idInput = editModal.querySelector('#edit-task-id');
            const titleInput = editModal.querySelector('#edit-task-titulo');
            const descInput = editModal.querySelector('#edit-task-descricao');

            if (idInput) idInput.value = id;
            if (titleInput) titleInput.value = titulo;
            if (descInput) descInput.value = descricao;

            editModal.classList.remove('hidden');
        }
    });

    if (editModal) {
        const closeBtn = editModal.querySelector('#btn-fechar-edit-modal');
        const cancelBtn = editModal.querySelector('#btn-cancelar-edit-modal');

        const fechar = () => editModal.classList.add('hidden');
        if (closeBtn) closeBtn.addEventListener('click', fechar);
        if (cancelBtn) cancelBtn.addEventListener('click', fechar);
        editModal.addEventListener('click', (e) => { if (e.target === editModal) fechar(); });

        if (formEditTask) {
            formEditTask.addEventListener('submit', async (e) => {
                e.preventDefault();

                const res = await fetch('/task/edit', {
                    method: 'POST',
                    headers: { 'Accept': 'application/json' },
                    body: new FormData(formEditTask)
                });

                const data = await res.json();
                if (data.success && data.task) {
                    const task = data.task;
                    const card = document.querySelector(`.kanban-card[data-id="${task.TK_id}"]`);
                    if (card) {
                        const titleEl = card.querySelector('h3');
                        const descEl = card.querySelector('p');
                        const avatarEl = card.querySelector('.w-6');
                        const btnEdit = card.querySelector('.btn-editar-tarefa');

                        if (titleEl) titleEl.textContent = task.TK_titulo;
                        if (descEl) descEl.textContent = task.TK_descricao || '';
                        if (avatarEl) avatarEl.textContent = task.TK_titulo[0].toUpperCase();
                        if (btnEdit) {
                            btnEdit.setAttribute('data-titulo', task.TK_titulo);
                            btnEdit.setAttribute('data-descricao', task.TK_descricao || '');
                        }
                    }
                }
                fechar();
            });
        }
    }


    // ================================================================
    //  Sistema de Busca de Tarefas (Filtro Client-side Instantâneo)
    // ================================================================
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            document.querySelectorAll(CARD_SEL).forEach(card => {
                const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
                const desc = card.querySelector('p')?.textContent.toLowerCase() || '';
                card.style.display = (title.includes(query) || desc.includes(query)) ? '' : 'none';
            });
        });
    }


    // ================================================================
    //  Filtro por Colunas (Filter dropdown)
    // ================================================================
    const btnFilter = document.getElementById('btn-filter');
    const filterDropdown = document.getElementById('filter-dropdown');

    if (btnFilter && filterDropdown) {
        btnFilter.addEventListener('click', (e) => {
            e.stopPropagation();
            filterDropdown.classList.toggle('hidden');
            sortDropdown?.classList.add('hidden');
        });

        filterDropdown.querySelectorAll('input[type="checkbox"]').forEach(cb => {
            cb.addEventListener('change', () => {
                const checked = [...filterDropdown.querySelectorAll('input:checked')].map(i => i.value);
                document.querySelectorAll(COL_SEL).forEach(col => {
                    const status = col.getAttribute('data-status');
                    col.style.display = (checked.length === 0 || checked.includes(status)) ? '' : 'none';
                });
            });
        });
    }


    // ================================================================
    //  Ordenação de Cards (Sort dropdown)
    // ================================================================
    const btnSort = document.getElementById('btn-sort');
    const sortDropdown = document.getElementById('sort-dropdown');

    if (btnSort && sortDropdown) {
        btnSort.addEventListener('click', (e) => {
            e.stopPropagation();
            sortDropdown.classList.toggle('hidden');
            filterDropdown?.classList.add('hidden');
        });

        sortDropdown.querySelectorAll('[data-sort]').forEach(opt => {
            opt.addEventListener('click', () => {
                const mode = opt.getAttribute('data-sort');
                sortDropdown.classList.add('hidden');

                document.querySelectorAll(CARDS_CONTAINER).forEach(container => {
                    const cards = [...container.querySelectorAll(CARD_SEL)];
                    cards.sort((a, b) => {
                        const tA = a.querySelector('h3')?.textContent.trim() || '';
                        const tB = b.querySelector('h3')?.textContent.trim() || '';
                        if (mode === 'az')  return tA.localeCompare(tB);
                        if (mode === 'za')  return tB.localeCompare(tA);
                        return 0;
                    });
                    cards.forEach(c => container.appendChild(c));
                });

                // Marca opção ativa
                sortDropdown.querySelectorAll('[data-sort]').forEach(o => o.classList.remove('bg-surface-container-high'));
                opt.classList.add('bg-surface-container-high');
            });
        });
    }

    // ================================================================
    //  Menu de Opções da Coluna (3 pontinhos) e Renomear Coluna
    // ================================================================
    const renameColModal = document.getElementById('renameColumnModal');
    const formRenameCol = renameColModal?.querySelector('form');

    document.body.addEventListener('click', (e) => {
        // Clique no botão de opções da coluna (3 pontinhos)
        const btnOptions = e.target.closest('.btn-col-options');
        if (btnOptions) {
            e.stopPropagation();
            const dropdown = btnOptions.nextElementSibling;
            // Fecha outros dropdowns de coluna
            document.querySelectorAll('.col-options-dropdown').forEach(d => {
                if (d !== dropdown) d.classList.add('hidden');
            });
            dropdown?.classList.toggle('hidden');
            return;
        }

        // Clique em "Renomear" no menu da coluna
        const btnRename = e.target.closest('.btn-renomear-col');
        if (btnRename && renameColModal) {
            const status = btnRename.getAttribute('data-status');
            const name = btnRename.getAttribute('data-name');

            const idInput = renameColModal.querySelector('#rename-column-id');
            const nameInput = renameColModal.querySelector('#rename-column-name');

            if (idInput) idInput.value = status;
            if (nameInput) nameInput.value = name;

            renameColModal.classList.remove('hidden');
            document.querySelectorAll('.col-options-dropdown').forEach(d => d.classList.add('hidden'));
        }
    });

    if (renameColModal) {
        const closeBtn = renameColModal.querySelector('#btn-fechar-rename-col-modal');
        const cancelBtn = renameColModal.querySelector('#btn-cancelar-rename-col-modal');

        const fechar = () => renameColModal.classList.add('hidden');
        if (closeBtn) closeBtn.addEventListener('click', fechar);
        if (cancelBtn) cancelBtn.addEventListener('click', fechar);
        renameColModal.addEventListener('click', (e) => { if (e.target === renameColModal) fechar(); });

        if (formRenameCol) {
            formRenameCol.addEventListener('submit', async (e) => {
                e.preventDefault();

                const res = await fetch('/column/rename', {
                    method: 'POST',
                    headers: { 'Accept': 'application/json' },
                    body: new FormData(formRenameCol)
                });

                const data = await res.json();
                if (data.success) {
                    const colId = renameColModal.querySelector('#rename-column-id').value;
                    const newName = renameColModal.querySelector('#rename-column-name').value;

                    // 1. Atualiza no Header da Coluna
                    const colEl = document.querySelector(`.kanban-column[data-status="${colId}"]`);
                    if (colEl) {
                        const h2 = colEl.querySelector('h2');
                        if (h2) h2.textContent = newName;
                        
                        const btnOpt = colEl.querySelector('.btn-col-options');
                        if (btnOpt) btnOpt.setAttribute('data-name', newName);

                        const btnRename = colEl.querySelector('.btn-renomear-col');
                        if (btnRename) btnRename.setAttribute('data-name', newName);

                        const btnAdd = colEl.querySelector('.btn-add-task-col');
                        if (btnAdd) btnAdd.setAttribute('data-status-label', newName);
                    }

                    // 2. Atualiza no Custom Status Select
                    const selectItem = document.querySelector(`#custom-status-list [data-value="${colId}"]`);
                    if (selectItem) {
                        const colorDiv = selectItem.querySelector('div')?.outerHTML || '';
                        selectItem.innerHTML = `${colorDiv} ${newName}`;
                    }
                    // Se o status atualmente selecionado no modal for esse, atualiza o label visível
                    const hiddenStatusInput = document.querySelector('input[name="status"]');
                    if (hiddenStatusInput && hiddenStatusInput.value === colId) {
                        const customSelectLabel = document.getElementById('custom-status-label');
                        if (customSelectLabel) customSelectLabel.textContent = newName;
                    }

                    // 3. Atualiza no Filter Dropdown
                    const filterItem = document.querySelector(`#filter-dropdown input[value="${colId}"]`);
                    if (filterItem) {
                        const span = filterItem.nextElementSibling;
                        if (span) span.textContent = newName;
                    }
                }
                fechar();
            });
        }
    }


    // Fecha dropdowns ao clicar fora
    document.addEventListener('click', () => {
        filterDropdown?.classList.add('hidden');
        sortDropdown?.classList.add('hidden');
        document.querySelectorAll('.col-options-dropdown').forEach(d => d.classList.add('hidden'));
    });


    // ================================================================
    //  Select Customizado de Status Inicial no Modal
    // ================================================================
    const customSelect    = document.getElementById('custom-status-select');
    const customSelectBtn = document.getElementById('custom-status-btn');
    const customSelectLabel = document.getElementById('custom-status-label');
    const customSelectList  = document.getElementById('custom-status-list');
    const hiddenStatusInput = document.querySelector('input[name="status"]');

    if (customSelectBtn && customSelectList) {
        customSelectBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            customSelectList.classList.toggle('hidden');
        });

        // Use event delegation to handle newly added columns in dropdown list too!
        customSelectList.addEventListener('click', (e) => {
            const item = e.target.closest('[data-value]');
            if (item) {
                const val = item.getAttribute('data-value');
                const label = item.textContent.trim();
                if (hiddenStatusInput) hiddenStatusInput.value = val;
                if (customSelectLabel) customSelectLabel.textContent = label;
                customSelectList.classList.add('hidden');

                customSelectList.querySelectorAll('[data-value]').forEach(i => i.classList.remove('bg-surface-container-high'));
                item.classList.add('bg-surface-container-high');
            }
        });

        document.addEventListener('click', () => customSelectList?.classList.add('hidden'));
        customSelectList.addEventListener('click', e => e.stopPropagation());
    }

    // Função pública para pré-selecionar o status pelo botão + da coluna
    window.selecionarStatusModal = function(statusId, statusLabel) {
        if (hiddenStatusInput) hiddenStatusInput.value = statusId;
        if (customSelectLabel) customSelectLabel.textContent = statusLabel;
        if (customSelectList) {
            customSelectList.querySelectorAll('[data-value]').forEach(i => {
                i.classList.toggle('bg-surface-container-high', i.getAttribute('data-value') === statusId);
            });
        }
    };


    // ================================================================
    //  Criação Contextual de Tarefa (Botão "+" na coluna)
    // ================================================================
    document.querySelectorAll('.btn-add-task-col').forEach(btn => {
        btn.addEventListener('click', () => {
            const status = btn.getAttribute('data-status');
            const statusLabel = btn.getAttribute('data-status-label') || status;
            window.selecionarStatusModal(status, statusLabel);
            const modal = document.getElementById('newTaskModal');
            if (modal) modal.classList.remove('hidden');
        });
    });


    // ================================================================
    //  Modal de Nova Tarefa
    // ================================================================
    const btnAbrirModal  = document.getElementById('btn-nova-tarefa');
    const modal          = document.getElementById('newTaskModal');
    const btnFecharModal = document.getElementById('btn-fechar-modal');
    const btnCancelar    = document.getElementById('btn-cancelar-modal');

    if (btnAbrirModal && modal) {
        btnAbrirModal.addEventListener('click', () => modal.classList.remove('hidden'));
    }
    if (btnFecharModal) {
        btnFecharModal.addEventListener('click', () => modal.classList.add('hidden'));
    }
    if (btnCancelar) {
        btnCancelar.addEventListener('click', () => modal.classList.add('hidden'));
    }
    if (modal) {
        modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
    }


    // ================================================================
    //  Modal de Nova Coluna
    // ================================================================
    const btnAbrirColModal    = document.getElementById('btn-nova-coluna');
    const colModal            = document.getElementById('newColumnModal');
    const btnFecharColModal   = document.getElementById('btn-fechar-col-modal');
    const btnCancelarColModal = document.getElementById('btn-cancelar-col-modal');

    if (btnAbrirColModal && colModal) {
        btnAbrirColModal.addEventListener('click', () => colModal.classList.remove('hidden'));
    }
    if (btnFecharColModal) {
        btnFecharColModal.addEventListener('click', () => colModal.classList.add('hidden'));
    }
    if (btnCancelarColModal) {
        btnCancelarColModal.addEventListener('click', () => colModal.classList.add('hidden'));
    }
    if (colModal) {
        colModal.addEventListener('click', (e) => { if (e.target === colModal) colModal.classList.add('hidden'); });
    }


    // ================================================================
    //  Color Picker no Modal de Nova Coluna
    // ================================================================
    const colorChips = document.querySelectorAll('.color-chip');
    const hiddenColorInput = document.getElementById('hidden-column-color');

    colorChips.forEach(chip => {
        chip.addEventListener('click', () => {
            colorChips.forEach(c => c.classList.remove('ring-2', 'ring-offset-2', 'ring-on-surface'));
            chip.classList.add('ring-2', 'ring-offset-2', 'ring-on-surface');
            if (hiddenColorInput) hiddenColorInput.value = chip.getAttribute('data-color');
        });
    });

    if (colorChips.length > 0 && hiddenColorInput) {
        colorChips[0].classList.add('ring-2', 'ring-offset-2', 'ring-on-surface');
        hiddenColorInput.value = colorChips[0].getAttribute('data-color');
    }

    // ================================================================
    //  WebSocket — Atualizações em Tempo Real
    // ================================================================
    const currentBoardId = document.body.getAttribute('data-board-id') || 'default';
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${protocol}//${window.location.host}/ws/${currentBoardId}`);

    ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        const acao = data.acao;

        if (acao === 'tarefa_criada') {
            const task = data.task;
            // Se o card já existe, ignora
            if (document.querySelector(`.kanban-card[data-id="${task.TK_id}"]`)) return;

            const col = document.querySelector(`[data-status="${task.TK_status}"]`);
            const container = col?.querySelector('[data-cards]');
            if (container) {
                const userInitialEl = document.getElementById('user-avatar-initial');
                const userInitial = userInitialEl ? userInitialEl.textContent.trim() : task.TK_titulo[0].toUpperCase();

                const div = document.createElement('div');
                div.className = `kanban-card bg-surface-container-lowest p-md rounded-xl card-shadow border border-outline-variant/10 ${task.TK_status === 'feito' ? 'opacity-75' : ''}`;
                div.setAttribute('data-id', task.TK_id);
                div.innerHTML = `
                    <div class="flex gap-sm mb-sm flex-wrap">
                        <span class="bg-primary/10 text-primary px-2 py-1 rounded-full text-label-md font-label-md">Tarefa</span>
                    </div>
                    <h3 class="font-headline-md text-body-lg text-on-surface mb-xs ${task.TK_status === 'feito' ? 'line-through text-outline' : ''}">${task.TK_titulo}</h3>
                    <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-md ${task.TK_status === 'feito' ? 'line-through text-outline' : ''}">${task.TK_descricao || ''}</p>
                    <div class="flex items-center justify-between mt-auto pt-sm border-t border-outline-variant/10">
                        <div class="w-6 h-6 rounded-full overflow-hidden bg-tertiary-container flex items-center justify-center text-label-md text-on-tertiary-container font-bold" title="${task.TK_owner_id || 'Membro'}">
                            ${userInitial}
                        </div>
                        <div class="flex gap-1 items-center">
                            <button type="button" class="btn-editar-tarefa text-outline hover:text-primary transition-colors mr-1" data-id="${task.TK_id}" data-titulo="${task.TK_titulo}" data-descricao="${task.TK_descricao || ''}">
                                <span class="material-symbols-outlined text-[18px]">edit</span>
                            </button>
                            <form action="/task/delete" method="POST" class="inline">
                                <input type="hidden" name="task_id" value="${task.TK_id}">
                                <input type="hidden" name="board_id" value="${task.TK_board_id}">
                                <button type="submit" class="text-outline hover:text-error transition-colors">
                                    <span class="material-symbols-outlined text-[18px]">delete</span>
                                </button>
                            </form>
                        </div>
                    </div>
                `;
                container.appendChild(div);
                ativarArraste(div);
                atualizarContadores();
            }
        }

        else if (acao === 'tarefa_editada') {
            const task = data.task;
            const card = document.querySelector(`.kanban-card[data-id="${task.TK_id}"]`);
            if (card) {
                const titleEl = card.querySelector('h3');
                const descEl = card.querySelector('p');
                const btnEdit = card.querySelector('.btn-editar-tarefa');
                
                if (titleEl) titleEl.textContent = task.TK_titulo;
                if (descEl) descEl.textContent = task.TK_descricao || '';
                if (btnEdit) {
                    btnEdit.setAttribute('data-titulo', task.TK_titulo);
                    btnEdit.setAttribute('data-descricao', task.TK_descricao || '');
                }
            }
        }

        else if (acao === 'tarefa_deletada') {
            const taskId = data.task_id;
            const card = document.querySelector(`.kanban-card[data-id="${taskId}"]`);
            if (card) {
                card.remove();
                atualizarContadores();
            }
        }

        else if (acao === 'tarefa_movida') {
            const taskId = data.task_id;
            const newStatus = data.new_status;
            const card = document.querySelector(`.kanban-card[data-id="${taskId}"]`);
            if (card) {
                const oldCol = card.closest(COL_SEL);
                const oldStatus = oldCol ? oldCol.getAttribute('data-status') : '';

                if (oldStatus !== newStatus) {
                    const col = document.querySelector(`[data-status="${newStatus}"]`);
                    const container = col?.querySelector('[data-cards]');
                    if (container) {
                        container.appendChild(card);
                        atualizarEstilosCard(card, newStatus);
                        atualizarContadores();
                    }
                }
            }
        }

        else if (acao === 'coluna_criada') {
            const col = data.column;
            // Se a coluna já existe, ignora
            if (document.querySelector(`.kanban-column[data-status="${col.id}"]`)) return;

            const colFeito = document.querySelector('[data-status="feito"]');
            const boardContainer = document.querySelector('main > div');
            if (boardContainer && colFeito) {
                const div = document.createElement('div');
                div.className = `kanban-column w-[320px] shrink-0 bg-surface-container-low rounded-xl flex flex-col max-h-full border border-outline-variant/20`;
                div.setAttribute('data-status', col.id);
                div.innerHTML = `
                    <div class="p-md flex items-center justify-between border-b border-outline-variant/20">
                        <div class="flex items-center gap-sm">
                            <div class="w-3 h-3 rounded-full ${col.color}"></div>
                            <h2 class="font-headline-md text-body-lg text-on-surface">${col.name}</h2>
                            <span class="bg-surface-variant text-on-surface-variant px-2 py-0.5 rounded-full text-label-md font-label-md">0</span>
                        </div>
                        <div class="flex items-center gap-1">
                            <button type="button" class="btn-add-task-col text-on-surface-variant hover:bg-surface-container p-1 rounded-full" data-status="${col.id}" data-status-label="${col.name}">
                                <span class="material-symbols-outlined text-[20px]">add</span>
                            </button>
                            <div class="relative inline-block text-left">
                                <button class="btn-col-options text-on-surface-variant hover:bg-surface-container p-1 rounded-full" data-status="${col.id}" data-name="${col.name}">
                                    <span class="material-symbols-outlined text-[20px]">more_horiz</span>
                                </button>
                                <div class="col-options-dropdown hidden absolute right-0 mt-1 w-40 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-lg z-40 overflow-hidden">
                                    <button type="button" class="btn-renomear-col w-full text-left px-md py-sm text-body-md text-on-surface hover:bg-surface-container transition-colors flex items-center gap-xs" data-status="${col.id}" data-name="${col.name}">
                                        <span class="material-symbols-outlined text-[18px]">edit</span> Renomear
                                    </button>
                                    <form action="/column/delete" method="POST" class="w-full">
                                        <input type="hidden" name="column_id" value="${col.id}">
                                        <input type="hidden" name="board_id" value="${currentBoardId}">
                                        <button type="submit" class="w-full text-left px-md py-sm text-body-md text-error hover:bg-surface-container transition-colors flex items-center gap-xs">
                                            <span class="material-symbols-outlined text-[18px]">delete</span> Excluir
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="p-md flex flex-col gap-md overflow-y-auto no-scrollbar flex-1" data-cards></div>
                `;
                boardContainer.insertBefore(div, colFeito);

                // Vincula clique do botão criar tarefa da coluna nova
                div.querySelector('.btn-add-task-col').addEventListener('click', () => {
                    window.selecionarStatusModal(col.id, col.name);
                    document.getElementById('newTaskModal')?.classList.remove('hidden');
                });

                // Adiciona na lista do Modal
                const customSelectList = document.getElementById('custom-status-list');
                if (customSelectList) {
                    const li = document.createElement('li');
                    li.setAttribute('data-value', col.id);
                    li.className = `px-md py-sm text-body-md text-on-surface hover:bg-surface-container cursor-pointer transition-colors flex items-center gap-sm`;
                    li.innerHTML = `<div class="w-2 h-2 rounded-full ${col.color}"></div> ${col.name}`;
                    li.addEventListener('click', () => {
                        window.selecionarStatusModal(col.id, col.name);
                    });
                    customSelectList.appendChild(li);
                }
                atualizarContadores();
            }
        }

        else if (acao === 'coluna_deletada') {
            const colId = data.column_id;
            const colEl = document.querySelector(`.kanban-column[data-status="${colId}"]`);
            if (colEl) {
                // Move os cards da coluna excluída para a 'pendente' localmente
                const colPendente = document.querySelector('[data-status="pendente"]');
                const containerPendente = colPendente?.querySelector('[data-cards]');
                if (containerPendente) {
                    colEl.querySelectorAll(CARD_SEL).forEach(card => {
                        atualizarEstilosCard(card, 'pendente');
                        containerPendente.appendChild(card);
                    });
                }
                colEl.remove();
                
                // Remove da lista do Modal
                const itemSelect = document.querySelector(`#custom-status-list li[data-value="${colId}"]`);
                if (itemSelect) itemSelect.remove();
                
                atualizarContadores();
            }
        }

        else if (acao === 'coluna_renomeada') {
            const colId = data.column_id;
            const colName = data.column_name;
            const colEl = document.querySelector(`.kanban-column[data-status="${colId}"]`);
            if (colEl) {
                const h2 = colEl.querySelector('h2');
                if (h2) h2.textContent = colName;
                
                const btnOpt = colEl.querySelector('.btn-col-options');
                if (btnOpt) btnOpt.setAttribute('data-name', colName);

                // Renomeia no custom select list do modal
                const itemSelect = document.querySelector(`#custom-status-list li[data-value="${colId}"]`);
                if (itemSelect) {
                    const colorEl = itemSelect.querySelector('div');
                    const colorClass = colorEl ? colorEl.className : 'w-2 h-2 rounded-full bg-primary';
                    itemSelect.innerHTML = `<div class="${colorClass}"></div> ${colName}`;
                }
            }
        }

        else if (acao === 'membro_adicionado') {
            const member = data.member;
            const list = document.getElementById('board-members-list');
            if (list && !list.querySelector(`[data-member-id="${member.id}"]`)) {
                const avatar = document.createElement('div');
                avatar.className = 'inline-block h-8 w-8 rounded-full ring-2 ring-surface bg-tertiary text-on-tertiary flex items-center justify-center text-label-sm font-bold cursor-help';
                avatar.setAttribute('data-member-id', member.id);
                avatar.setAttribute('title', `Membro: ${member.name}`);
                avatar.textContent = member.initial;
                list.appendChild(avatar);
            }
        }
    };

    // ================================================================
    //  Convidar Membro Modal & AJAX
    // ================================================================
    const btnConvidarMembro = document.getElementById('btn-convidar-membro');
    const addMemberModal = document.getElementById('addMemberModal');
    const btnFecharAddMember = document.getElementById('btn-fechar-add-member-modal');
    const btnCancelarAddMember = document.getElementById('btn-cancelar-add-member-modal');
    const formAddMember = addMemberModal?.querySelector('form');
    const addMemberError = document.getElementById('add-member-error');

    if (btnConvidarMembro && addMemberModal) {
        btnConvidarMembro.addEventListener('click', () => {
            if (addMemberError) {
                addMemberError.textContent = '';
                addMemberError.classList.add('hidden');
            }
            addMemberModal.classList.remove('hidden');
        });
    }

    const fecharAddMemberModal = () => {
        if (addMemberModal) {
            addMemberModal.classList.add('hidden');
            formAddMember?.reset();
        }
    };

    if (btnFecharAddMember) btnFecharAddMember.addEventListener('click', fecharAddMemberModal);
    if (btnCancelarAddMember) btnCancelarAddMember.addEventListener('click', fecharAddMemberModal);
    if (addMemberModal) {
        addMemberModal.addEventListener('click', (e) => {
            if (e.target === addMemberModal) fecharAddMemberModal();
        });
    }

    if (formAddMember) {
        formAddMember.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (addMemberError) {
                addMemberError.textContent = '';
                addMemberError.classList.add('hidden');
            }

            const res = await fetch('/board/add_member', {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: new FormData(formAddMember)
            });

            const data = await res.json();
            if (data.success) {
                fecharAddMemberModal();
            } else {
                if (addMemberError) {
                    addMemberError.textContent = data.error || 'Ocorreu um erro ao convidar o usuário.';
                    addMemberError.classList.remove('hidden');
                }
            }
        });
    }

});
