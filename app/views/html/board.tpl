<!DOCTYPE html><html class="light" lang="en" style=""><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Feito - Your Board</title>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect">
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;display=swap" rel="stylesheet"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&amp;display=swap" rel="stylesheet">
<!-- Tailwind Config -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                            "outline-variant": "#c2c6d6",
                            "on-tertiary-container": "#fffbff",
                            "surface-variant": "#d9e3f6",
                            "tertiary-container": "#8455ef",
                            "surface-container": "#e6eeff",
                            "secondary-fixed-dim": "#c5c6c8",
                            "on-primary-container": "#fefcff",
                            "tertiary": "#6b38d4",
                            "surface-bright": "#f8f9ff",
                            "tertiary-fixed": "#e9ddff",
                            "on-secondary": "#ffffff",
                            "secondary-fixed": "#e1e2e4",
                            "on-secondary-fixed-variant": "#444749",
                            "on-primary": "#ffffff",
                            "on-error-container": "#93000a",
                            "inverse-on-surface": "#eaf1ff",
                            "surface-container-lowest": "#ffffff",
                            "primary-container": "#2170e4",
                            "background": "#f8f9ff",
                            "surface-dim": "#d0dbed",
                            "tertiary-fixed-dim": "#d0bcff",
                            "on-tertiary": "#ffffff",
                            "on-primary-fixed": "#001a42",
                            "surface-tint": "#005ac2",
                            "secondary": "#5c5f60",
                            "inverse-surface": "#27313f",
                            "outline": "#727785",
                            "on-primary-fixed-variant": "#004395",
                            "on-background": "#121c2a",
                            "surface-container-low": "#eff4ff",
                            "on-error": "#ffffff",
                            "error": "#ba1a1a",
                            "surface": "#f8f9ff",
                            "error-container": "#ffdad6",
                            "primary": "#0058be",
                            "on-secondary-container": "#606365",
                            "surface-container-highest": "#d9e3f6",
                            "inverse-primary": "#adc6ff",
                            "on-tertiary-fixed": "#23005c",
                            "secondary-container": "#dee0e2",
                            "surface-container-high": "#dee9fc",
                            "on-tertiary-fixed-variant": "#5516be",
                            "on-surface-variant": "#424754",
                            "on-surface": "#121c2a",
                            "on-secondary-fixed": "#191c1e",
                            "primary-fixed": "#d8e2ff",
                            "primary-fixed-dim": "#adc6ff"
                    },
                    "borderRadius": {
                            "DEFAULT": "0.25rem",
                            "lg": "0.5rem",
                            "xl": "0.75rem",
                            "full": "9999px"
                    },
                    "spacing": {
                            "xl": "32px",
                            "md": "16px",
                            "board-padding": "24px",
                            "unit": "4px",
                            "lg": "24px",
                            "sm": "8px",
                            "column-gap": "20px",
                            "xs": "4px"
                    },
                    "fontFamily": {
                            "display": [
                                    "Inter"
                            ],
                            "body-md": [
                                    "Inter"
                            ],
                            "headline-md": [
                                    "Inter"
                            ],
                            "headline-lg-mobile": [
                                    "Inter"
                            ],
                            "body-lg": [
                                    "Inter"
                            ],
                            "label-md": [
                                    "Inter"
                            ],
                            "headline-lg": [
                                    "Inter"
                            ]
                    },
                    "fontSize": {
                            "display": [
                                    "36px",
                                    {
                                            "lineHeight": "44px",
                                            "letterSpacing": "-0.02em",
                                            "fontWeight": "700"
                                    }
                            ],
                            "body-md": [
                                    "14px",
                                    {
                                            "lineHeight": "20px",
                                            "fontWeight": "400"
                                    }
                            ],
                            "headline-md": [
                                    "20px",
                                    {
                                            "lineHeight": "28px",
                                            "fontWeight": "600"
                                    }
                            ],
                            "headline-lg-mobile": [
                                    "24px",
                                    {
                                            "lineHeight": "32px",
                                            "fontWeight": "600"
                                    }
                            ],
                            "body-lg": [
                                    "16px",
                                    {
                                            "lineHeight": "24px",
                                            "fontWeight": "400"
                                    }
                            ],
                            "label-md": [
                                    "12px",
                                    {
                                            "lineHeight": "16px",
                                            "letterSpacing": "0.01em",
                                            "fontWeight": "500"
                                    }
                            ],
                            "headline-lg": [
                                    "28px",
                                    {
                                            "lineHeight": "36px",
                                            "letterSpacing": "-0.01em",
                                            "fontWeight": "600"
                                    }
                            ]
                    }
                }
            }
        }
    </script>
<link href="/static/css/board.css" rel="stylesheet" type="text/css">
</head>
<body class="bg-background text-on-background font-body-md min-h-screen flex overflow-hidden">
<!-- SideNavBar (from JSON) -->
<nav class="hidden lg:flex flex-col h-screen sticky top-0 p-md bg-surface-container-low dark:bg-inverse-surface border-r border-outline-variant w-64 shrink-0">
<!-- Brand: igual ao header da home -->
<div class="flex items-center gap-sm mb-xl">
<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1; font-size: 28px;">view_kanban</span>
<span class="text-headline-md font-display font-bold text-primary">Feito</span>
</div>
<!-- Workspace Header -->
<div class="mb-lg px-sm">
<div class="text-body-lg font-headline-md text-on-surface">Feito Workspace</div>
<div class="text-label-md font-label-md text-on-surface-variant">Personal Tasks</div>
</div>
<!-- Navigation Links -->
<div class="flex flex-col gap-sm flex-1">
<a class="flex items-center gap-md bg-secondary-container dark:bg-secondary text-on-secondary-container dark:text-on-secondary rounded-xl px-md py-sm" href="#">
<span class="material-symbols-outlined" data-icon="view_kanban">view_kanban</span>
<span class="">Board</span>
</a>
<a class="flex items-center gap-md text-on-surface-variant dark:text-on-surface-variant px-md py-sm hover:bg-surface-container-high dark:hover:bg-surface-variant rounded-xl" href="#">
<span class="material-symbols-outlined" data-icon="list_alt">list_alt</span>
<span class="">List</span>
</a>
<a class="flex items-center gap-md text-on-surface-variant dark:text-on-surface-variant px-md py-sm hover:bg-surface-container-high dark:hover:bg-surface-variant rounded-xl" href="#">
<span class="material-symbols-outlined" data-icon="calendar_month">calendar_month</span>
<span class="">Calendar</span>
</a>
<a class="flex items-center gap-md text-on-surface-variant dark:text-on-surface-variant px-md py-sm hover:bg-surface-container-high dark:hover:bg-surface-variant rounded-xl" href="#">
<span class="material-symbols-outlined" data-icon="bar_chart">bar_chart</span>
<span class="">Analytics</span>
</a>
</div>
</nav>
<!-- Main Content Area -->
<div class="flex-1 flex flex-col min-w-0 h-screen board-wrapper">
<!-- TopNavBar (from JSON) -->
<header class="docked full-width top-0 bg-surface-bright dark:bg-surface-dim shadow-sm flex justify-between items-center w-full px-lg py-md max-w-full mx-auto z-10">
<!-- Mobile Menu & Brand -->
<div class="flex items-center gap-md lg:hidden">
<button class="text-on-surface hover:bg-surface-container p-sm rounded-full transition-colors active:scale-95">
<span class="material-symbols-outlined">menu</span>
</button>
<span class="text-headline-md font-display font-bold text-primary dark:text-primary-fixed-dim">Feito</span>
</div>
<!-- Desktop Board Title (Centered conceptually, pushed right on mobile) -->
<div class="hidden lg:block text-headline-md font-headline-md text-on-surface ml-xl">
                Meu Quadro de Testes
            </div>
<!-- Trailing Actions -->
<div class="flex items-center gap-sm ml-auto">
<div class="relative flex items-center">
    <span class="material-symbols-outlined absolute left-3 text-secondary pointer-events-none" style="font-size: 20px;">search</span>
    <input type="text" id="search-input" placeholder="Buscar tarefas..." class="pl-9 pr-4 py-sm rounded-full border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface text-on-surface font-body-md text-body-md transition-shadow outline-none w-48 focus:w-64 transition-all duration-300">
</div>
<button class="text-secondary dark:text-secondary-fixed-dim hover:bg-surface-container dark:hover:bg-surface-container-highest transition-colors active:scale-95 p-sm rounded-full">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<div class="w-8 h-8 rounded-full overflow-hidden ml-sm ring-2 ring-surface-container cursor-pointer">
<img alt="User profile photo" class="w-full h-full object-cover" data-alt="A professional headshot of a smiling user in a modern office environment, softly lit, representing a clean and approachable digital workspace avatar." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAC5G1nKpvTlwknc8QQa40DIUd6Cz1Tg_dqcII--1OKxZS9zi41btdaOpWzzPS7P11sWgC1n4-5nqrvIKfdFKTfwslC-QxervYkDMfVFrJ1wYKZ3j9F1wCshL8UBYfVC3jApNdolZfBXT5cu8YMUxWSGYNnYiGdjTdQzrBMZZfpi_MhGnA4zslnSZQnPNIlTna9Syk5j0yyVeBHjRtPuUQ82XpQ4Wg066as-ZKhiuGh2rtQi5K8d-poh8pTEmBoh4dcbRtTQs4fyGuw">
</div>
</div>
</header>
<!-- Action Bar -->
<div class="px-board-padding py-md flex items-center justify-between border-b border-outline-variant/30 bg-surface relative">
<h1 class="lg:hidden text-headline-md font-headline-md text-on-surface">Meu Quadro de Testes</h1>
<div class="hidden lg:flex items-center gap-sm">
    <!-- Filter Button + Dropdown -->
    <div class="relative">
        <button id="btn-filter" class="px-md py-sm rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1">
            <span class="material-symbols-outlined text-[18px]">filter_list</span>Filter
        </button>
        <div id="filter-dropdown" class="hidden absolute top-full left-0 mt-2 z-40 bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-lg p-sm min-w-[180px]">
            <p class="text-label-md font-label-md text-on-surface-variant px-sm pb-xs">Mostrar colunas</p>
            % for col in columns:
            <label class="flex items-center gap-sm px-sm py-xs rounded-lg hover:bg-surface-container cursor-pointer">
                <input type="checkbox" value="{{ col['id'] }}" checked class="rounded accent-primary">
                <span class="text-body-md text-on-surface">{{ col['name'] }}</span>
            </label>
            % end
        </div>
    </div>
    <!-- Sort Button + Dropdown -->
    <div class="relative">
        <button id="btn-sort" class="px-md py-sm rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1">
            <span class="material-symbols-outlined text-[18px]">swap_vert</span>Sort
        </button>
        <div id="sort-dropdown" class="hidden absolute top-full left-0 mt-2 z-40 bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-lg overflow-hidden min-w-[200px]">
            <button data-sort="az" class="w-full text-left px-md py-sm text-body-md text-on-surface hover:bg-surface-container transition-colors flex items-center gap-sm">
                <span class="material-symbols-outlined text-[18px] text-on-surface-variant">sort_by_alpha</span>A → Z
            </button>
            <button data-sort="za" class="w-full text-left px-md py-sm text-body-md text-on-surface hover:bg-surface-container transition-colors flex items-center gap-sm">
                <span class="material-symbols-outlined text-[18px] text-on-surface-variant">sort_by_alpha</span>Z → A
            </button>
            <button data-sort="original" class="w-full text-left px-md py-sm text-body-md text-on-surface hover:bg-surface-container transition-colors flex items-center gap-sm">
                <span class="material-symbols-outlined text-[18px] text-on-surface-variant">history</span>Ordem original
            </button>
        </div>
    </div>
</div>
<button class="ml-auto lg:ml-0 flex items-center gap-xs bg-tertiary hover:bg-tertiary/90 text-on-tertiary px-lg py-sm rounded-full font-label-md text-label-md transition-colors shadow-sm" id="btn-nova-tarefa">
    <span class="material-symbols-outlined text-[18px]">add</span>Nova Tarefa
</button>
</div>
<!-- Kanban Board Container -->
<main class="flex-1 overflow-x-auto overflow-y-hidden p-board-padding bg-surface custom-scrollbar">
<div class="flex gap-column-gap h-full items-start min-w-max">

% for col in columns:
    % col_tasks = [t for t in tasks if t.status == col['id']]
    <!-- Coluna: {{ col['name'] }} -->
    <div class="kanban-column w-[320px] shrink-0 bg-surface-container-low rounded-xl flex flex-col max-h-full border border-outline-variant/20" data-status="{{ col['id'] }}">
    <div class="p-md flex items-center justify-between border-b border-outline-variant/20">
    <div class="flex items-center gap-sm">
    <div class="w-3 h-3 rounded-full {{ col['color'] }}"></div>
    <h2 class="font-headline-md text-body-lg text-on-surface">{{ col['name'] }}</h2>
    <span class="bg-surface-variant text-on-surface-variant px-2 py-0.5 rounded-full text-label-md font-label-md">{{ len(col_tasks) }}</span>
    </div>
    <div class="flex items-center gap-1">
        <!-- Botão contextual para adicionar tarefa direto na coluna -->
        <button type="button" class="btn-add-task-col text-on-surface-variant hover:bg-surface-container p-1 rounded-full" data-status="{{ col['id'] }}" data-status-label="{{ col['name'] }}">
            <span class="material-symbols-outlined text-[20px]">add</span>
        </button>
        <!-- Menu Dropdown dos 3 pontinhos -->
        <div class="relative inline-block text-left">
            <button class="btn-col-options text-on-surface-variant hover:bg-surface-container p-1 rounded-full" data-status="{{ col['id'] }}" data-name="{{ col['name'] }}">
                <span class="material-symbols-outlined text-[20px]">more_horiz</span>
            </button>
            <div class="col-options-dropdown hidden absolute right-0 mt-1 w-40 rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-lg z-40 overflow-hidden">
                <button type="button" class="btn-renomear-col w-full text-left px-md py-sm text-body-md text-on-surface hover:bg-surface-container transition-colors flex items-center gap-xs" data-status="{{ col['id'] }}" data-name="{{ col['name'] }}">
                    <span class="material-symbols-outlined text-[18px]">edit</span> Renomear
                </button>
                % if col['id'] not in ['pendente', 'fazendo', 'feito']:
                <form action="/column/delete" method="POST" class="w-full">
                    <input type="hidden" name="column_id" value="{{ col['id'] }}">
                    <button type="submit" class="w-full text-left px-md py-sm text-body-md text-error hover:bg-surface-container transition-colors flex items-center gap-xs">
                        <span class="material-symbols-outlined text-[18px]">delete</span> Excluir
                    </button>
                </form>
                % end
            </div>
        </div>
    </div>
    </div>
    <div class="p-md flex flex-col gap-md overflow-y-auto no-scrollbar flex-1" data-cards>
    % for task in col_tasks:
    <div class="kanban-card bg-surface-container-lowest p-md rounded-xl card-shadow border border-outline-variant/10 {{ 'opacity-75' if col['id'] == 'feito' else '' }}" data-id="{{ task.id }}">
    <div class="flex gap-sm mb-sm flex-wrap">
    <span class="bg-primary/10 text-primary px-2 py-1 rounded-full text-label-md font-label-md">Tarefa</span>
    </div>
    <h3 class="font-headline-md text-body-lg text-on-surface mb-xs {{ 'line-through text-outline' if col['id'] == 'feito' else '' }}">{{ task.titulo }}</h3>
    <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-md {{ 'line-through text-outline' if col['id'] == 'feito' else '' }}">{{ task.descricao }}</p>
    <div class="flex items-center justify-between mt-auto pt-sm border-t border-outline-variant/10">
    <div class="w-6 h-6 rounded-full overflow-hidden bg-surface-container flex items-center justify-center text-label-md text-primary font-bold">
                                        {{ task.titulo[0].upper() if task.titulo else 'T' }}
                                    </div>
    <div class="flex gap-1 items-center">
    <button type="button" class="btn-editar-tarefa text-outline hover:text-primary transition-colors mr-1" data-id="{{ task.id }}" data-titulo="{{ task.titulo }}" data-descricao="{{ task.descricao }}">
        <span class="material-symbols-outlined text-[18px]">edit</span>
    </button>
    <form action="/task/delete" method="POST" class="inline">
        <input type="hidden" name="task_id" value="{{ task.id }}">
        <input type="hidden" name="board_id" value="{{ task.board_id }}">
        <button type="submit" class="text-outline hover:text-error transition-colors">
            <span class="material-symbols-outlined text-[18px]">delete</span>
        </button>
    </form>
    </div>
    </div>
    </div>
    % end
    </div>
    </div>
% end

</div>
</main>
<!-- FAB: Nova Coluna (sempre visível) -->
<button id="btn-nova-coluna" title="Nova Coluna" class="fixed bottom-8 right-8 z-30 flex items-center gap-sm bg-surface-container-highest hover:bg-surface-container-high text-on-surface border border-outline-variant shadow-lg px-md py-sm rounded-full font-label-md text-label-md transition-all hover:shadow-xl">
    <span class="material-symbols-outlined text-[20px]">add</span>
    <span>Nova Coluna</span>
</button>
</div>
<!-- Modal: Nova Tarefa -->
<div class="hidden fixed inset-0 z-50 flex items-center justify-center p-sm sm:p-lg bg-on-background/40 backdrop-blur-sm" id="newTaskModal">
<form action="/task/create" method="POST" class="bg-surface-container-lowest w-full max-w-md rounded-[24px] shadow-xl flex flex-col overflow-visible">
<div class="px-lg py-md border-b border-outline-variant/20 flex items-center justify-between">
<h2 class="text-headline-md font-headline-md text-on-surface">Nova Tarefa</h2>
<button type="button" class="text-on-surface-variant hover:bg-surface-container p-sm rounded-full transition-colors" id="btn-fechar-modal">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<div class="p-lg flex flex-col gap-md">
<div>
<label class="block text-label-md font-label-md text-on-surface-variant mb-xs">Título da Tarefa</label>
<input name="titulo" required maxlength="50" autocomplete="off" class="w-full px-md py-sm rounded-lg border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest text-on-surface font-body-md text-body-md transition-shadow outline-none" placeholder="Ex: Criar wireframes (máx. 50 caracteres)..." type="text">
</div>
<div>
<label class="block text-label-md font-label-md text-on-surface-variant mb-xs">Descrição</label>
<textarea name="descricao" maxlength="200" class="w-full px-md py-sm rounded-lg border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest text-on-surface font-body-md text-body-md transition-shadow outline-none resize-none" placeholder="Detalhes da tarefa (máx. 200 caracteres)..." rows="4"></textarea>
</div>
<div>
<label class="block text-label-md font-label-md text-on-surface-variant mb-xs">Status Inicial</label>
<!-- Custom Select de Status -->
<input type="hidden" name="status" value="{{ columns[0]['id'] if columns else 'pendente' }}">
<div class="relative" id="custom-status-select">
    <button type="button" id="custom-status-btn"
        class="w-full px-md py-sm rounded-lg border border-outline-variant hover:border-primary focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest text-on-surface font-body-md text-body-md outline-none flex items-center justify-between transition-shadow">
        <span id="custom-status-label">{{ columns[0]['name'] if columns else 'A Fazer' }}</span>
        <span class="material-symbols-outlined text-[18px] text-on-surface-variant">expand_more</span>
    </button>
    <ul id="custom-status-list" class="hidden absolute top-full left-0 right-0 mt-1 z-50 bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-lg overflow-y-auto max-h-48 py-xs">
        % for i, col in enumerate(columns):
        <li data-value="{{ col['id'] }}"
            class="px-md py-sm text-body-md text-on-surface hover:bg-surface-container cursor-pointer transition-colors flex items-center gap-sm {{ 'bg-surface-container-high' if i == 0 else '' }}">
            <div class="w-2 h-2 rounded-full {{ col['color'] }}"></div>
            {{ col['name'] }}
        </li>
        % end
    </ul>
</div>
</div>
</div>
<div class="px-lg py-md border-t border-outline-variant/20 bg-surface flex justify-end gap-sm mt-auto">
<button type="button" class="px-lg py-sm rounded-full text-primary hover:bg-surface-container font-label-md text-label-md transition-colors" id="btn-cancelar-modal">Cancelar</button>
<button type="submit" class="px-lg py-sm rounded-full bg-primary hover:bg-surface-tint text-on-primary font-label-md text-label-md transition-colors shadow-sm">Criar Tarefa</button>
</div>
</form>
</div>

<!-- Modal: Editar Tarefa -->
<div class="hidden fixed inset-0 z-50 flex items-center justify-center p-sm sm:p-lg bg-on-background/40 backdrop-blur-sm" id="editTaskModal">
<form action="/task/edit" method="POST" class="bg-surface-container-lowest w-full max-w-md rounded-[24px] shadow-xl flex flex-col overflow-visible">
<div class="px-lg py-md border-b border-outline-variant/20 flex items-center justify-between">
<h2 class="text-headline-md font-headline-md text-on-surface">Editar Tarefa</h2>
<button type="button" class="text-on-surface-variant hover:bg-surface-container p-sm rounded-full transition-colors" id="btn-fechar-edit-modal">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<div class="p-lg flex flex-col gap-md">
<input type="hidden" name="task_id" id="edit-task-id">
<input type="hidden" name="board_id" value="default">
<div>
<label class="block text-label-md font-label-md text-on-surface-variant mb-xs">Título da Tarefa</label>
<input name="titulo" id="edit-task-titulo" required maxlength="50" autocomplete="off" class="w-full px-md py-sm rounded-lg border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest text-on-surface font-body-md text-body-md transition-shadow outline-none" type="text">
</div>
<div>
<label class="block text-label-md font-label-md text-on-surface-variant mb-xs">Descrição</label>
<textarea name="descricao" id="edit-task-descricao" maxlength="200" class="w-full px-md py-sm rounded-lg border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest text-on-surface font-body-md text-body-md transition-shadow outline-none resize-none" rows="4"></textarea>
</div>
</div>
<div class="px-lg py-md border-t border-outline-variant/20 bg-surface flex justify-end gap-sm mt-auto">
<button type="button" class="px-lg py-sm rounded-full text-primary hover:bg-surface-container font-label-md text-label-md transition-colors" id="btn-cancelar-edit-modal">Cancelar</button>
<button type="submit" class="px-lg py-sm rounded-full bg-primary hover:bg-surface-tint text-on-primary font-label-md text-label-md transition-colors shadow-sm">Salvar Alterações</button>
</div>
</form>
</div>

<!-- Modal: Nova Coluna -->
<div class="hidden fixed inset-0 z-50 flex items-center justify-center p-sm sm:p-lg bg-on-background/40 backdrop-blur-sm" id="newColumnModal">
<form action="/column/create" method="POST" class="bg-surface-container-lowest w-full max-w-md rounded-[24px] shadow-xl overflow-hidden flex flex-col">
<div class="px-lg py-md border-b border-outline-variant/20 flex items-center justify-between">
<h2 class="text-headline-md font-headline-md text-on-surface">Nova Coluna</h2>
<button type="button" class="text-on-surface-variant hover:bg-surface-container p-sm rounded-full transition-colors" id="btn-fechar-col-modal">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<div class="p-lg flex flex-col gap-md">
<div>
    <label class="block text-label-md font-label-md text-on-surface-variant mb-xs">Nome da Coluna</label>
    <input name="column_name" required maxlength="25" autocomplete="off" class="w-full px-md py-sm rounded-lg border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest text-on-surface font-body-md text-body-md transition-shadow outline-none" placeholder="Ex: Backlog, Testes (máx. 25 caracteres)..." type="text">
</div>
<div>
    <label class="block text-label-md font-label-md text-on-surface-variant mb-xs">Cor da Coluna</label>
    <input type="hidden" name="column_color" id="hidden-column-color" value="bg-primary">
    <div class="flex flex-wrap gap-sm">
        <button type="button" class="color-chip w-7 h-7 rounded-full bg-primary" data-color="bg-primary"></button>
        <button type="button" class="color-chip w-7 h-7 rounded-full bg-tertiary" data-color="bg-tertiary"></button>
        <button type="button" class="color-chip w-7 h-7 rounded-full bg-error" data-color="bg-error"></button>
        <button type="button" class="color-chip w-7 h-7 rounded-full bg-secondary" data-color="bg-secondary"></button>
        <button type="button" class="color-chip w-7 h-7 rounded-full bg-emerald-500" data-color="bg-emerald-500"></button>
        <button type="button" class="color-chip w-7 h-7 rounded-full bg-orange-400" data-color="bg-orange-400"></button>
        <button type="button" class="color-chip w-7 h-7 rounded-full bg-indigo-500" data-color="bg-indigo-500"></button>
        <button type="button" class="color-chip w-7 h-7 rounded-full bg-pink-500" data-color="bg-pink-500"></button>
    </div>
</div>
</div>
<div class="px-lg py-md border-t border-outline-variant/20 bg-surface flex justify-end gap-sm mt-auto">
<button type="button" class="px-lg py-sm rounded-full text-primary hover:bg-surface-container font-label-md text-label-md transition-colors" id="btn-cancelar-col-modal">Cancelar</button>
<button type="submit" class="px-lg py-sm rounded-full bg-primary hover:bg-surface-tint text-on-primary font-label-md text-label-md transition-colors shadow-sm">Criar Coluna</button>
</div>
</form>
</div>

<!-- Modal: Renomear Coluna -->
<div class="hidden fixed inset-0 z-50 flex items-center justify-center p-sm sm:p-lg bg-on-background/40 backdrop-blur-sm" id="renameColumnModal">
<form action="/column/rename" method="POST" class="bg-surface-container-lowest w-full max-w-md rounded-[24px] shadow-xl overflow-hidden flex flex-col">
<div class="px-lg py-md border-b border-outline-variant/20 flex items-center justify-between">
<h2 class="text-headline-md font-headline-md text-on-surface">Renomear Coluna</h2>
<button type="button" class="text-on-surface-variant hover:bg-surface-container p-sm rounded-full transition-colors" id="btn-fechar-rename-col-modal">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<div class="p-lg flex flex-col gap-md">
<input type="hidden" name="column_id" id="rename-column-id">
<div>
    <label class="block text-label-md font-label-md text-on-surface-variant mb-xs">Novo Nome da Coluna</label>
    <input name="column_name" id="rename-column-name" required maxlength="25" autocomplete="off" class="w-full px-md py-sm rounded-lg border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest text-on-surface font-body-md text-body-md transition-shadow outline-none" type="text">
</div>
</div>
<div class="px-lg py-md border-t border-outline-variant/20 bg-surface flex justify-end gap-sm mt-auto">
<button type="button" class="px-lg py-sm rounded-full text-primary hover:bg-surface-container font-label-md text-label-md transition-colors" id="btn-cancelar-rename-col-modal">Cancelar</button>
<button type="submit" class="px-lg py-sm rounded-full bg-primary hover:bg-surface-tint text-on-primary font-label-md text-label-md transition-colors shadow-sm">Salvar</button>
</div>
</form>
</div>

<script src="/static/js/board.js"></script>
</body></html>