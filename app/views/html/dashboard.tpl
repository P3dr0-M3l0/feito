<!DOCTYPE html>
<html lang="pt-BR" class="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Feito - Meus Quadros</title>
<!-- Google Fonts: Inter -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet">
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
    tailwind.config = {
        darkMode: "class",
        theme: {
            extend: {
                "colors": {
                    "primary-fixed-dim": "#adc6ff",
                    "outline-variant": "#c2c6d6",
                    "on-primary-fixed-variant": "#004395",
                    "secondary-container": "#dee0e2",
                    "on-tertiary-fixed-variant": "#5516be",
                    "on-primary": "#ffffff",
                    "surface-container-high": "#dee9fc",
                    "primary": "#0058be",
                    "secondary-fixed-dim": "#c5c6c8",
                    "surface-container-lowest": "#ffffff",
                    "tertiary": "#6b38d4",
                    "surface-bright": "#f8f9ff",
                    "secondary": "#5c5f60",
                    "tertiary-fixed-dim": "#d0bcff",
                    "surface-container-low": "#eff4ff",
                    "on-background": "#121c2a",
                    "surface-dim": "#d0dbed",
                    "surface": "#f8f9ff",
                    "on-secondary-fixed-variant": "#444749",
                    "inverse-primary": "#adc6ff",
                    "on-secondary-fixed": "#191c1e",
                    "background": "#f8f9ff",
                    "on-error": "#ffffff",
                    "on-secondary-container": "#606365",
                    "surface-variant": "#d9e3f6",
                    "on-secondary": "#ffffff",
                    "on-error-container": "#93000a",
                    "surface-tint": "#005ac2",
                    "on-primary-container": "#fefcff",
                    "surface-container-highest": "#d9e3f6",
                    "primary-fixed": "#d8e2ff",
                    "on-tertiary-fixed": "#23005c",
                    "outline": "#727785",
                    "on-primary-fixed": "#001a42",
                    "error-container": "#ffdad6",
                    "secondary-fixed": "#e1e2e4",
                    "on-surface-variant": "#424754",
                    "on-tertiary-container": "#fffbff",
                    "error": "#ba1a1a",
                    "on-tertiary": "#ffffff",
                    "inverse-on-surface": "#eaf1ff",
                    "tertiary-fixed": "#e9ddff",
                    "tertiary-container": "#8455ef",
                    "surface-container": "#e6eeff",
                    "on-surface": "#121c2a",
                    "inverse-surface": "#27313f",
                    "primary-container": "#2170e4"
                },
                "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
                },
                "spacing": {
                    "xl": "32px",
                    "unit": "4px",
                    "md": "16px",
                    "sm": "8px",
                    "lg": "24px",
                    "board-padding": "24px",
                    "xs": "4px",
                    "column-gap": "20px"
                },
                "fontFamily": {
                    "label-md": ["Inter"],
                    "body-md": ["Inter"],
                    "body-lg": ["Inter"],
                    "headline-md": ["Inter"],
                    "headline-lg": ["Inter"],
                    "display": ["Inter"]
                },
                "fontSize": {
                    "label-md": ["12px", {"lineHeight": "16px", "letterSpacing": "0.01em", "fontWeight": "500"}],
                    "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                    "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                    "headline-md": ["20px", {"lineHeight": "28px", "fontWeight": "600"}],
                    "headline-lg": ["28px", {"lineHeight": "36px", "letterSpacing": "-0.01em", "fontWeight": "600"}],
                    "display": ["36px", {"lineHeight": "44px", "letterSpacing": "-0.02em", "fontWeight": "700"}]
                }
            },
        },
    }
</script>
<!-- Estilos da página -->
<link href="/static/css/dashboard.css" rel="stylesheet" type="text/css">
</head>
<body class="bg-background text-on-background h-screen overflow-hidden flex flex-col">

<!-- TopAppBar -->
<header class="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-board-padding h-16 bg-surface border-b border-outline-variant shadow-sm">
    <div class="flex items-center gap-lg">
        <a href="/dashboard" class="font-headline-lg text-headline-lg font-bold text-primary flex items-center gap-2">
            <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1; font-size: 28px;">view_kanban</span>
            Feito
        </a>
        <div class="hidden md:flex items-center bg-surface-container h-10 px-md rounded-full border border-outline-variant">
            <span class="material-symbols-outlined text-on-surface-variant mr-sm">search</span>
            <input type="text" id="search-boards" placeholder="Pesquisar quadros..." class="bg-transparent border-none focus:ring-0 text-body-md w-64 outline-none">
        </div>
    </div>
    <div class="flex items-center gap-md">
        <button class="hover:bg-surface-container-high transition-colors p-sm rounded-full flex items-center justify-center" aria-label="Notificações">
            <span class="material-symbols-outlined text-on-surface-variant">notifications</span>
        </button>
        <div class="h-8 w-[1px] bg-outline-variant"></div>
        <span class="font-label-md text-label-md text-on-surface-variant hidden sm:block">Sair</span>
        <a href="/logout" class="material-symbols-outlined text-primary hover:bg-surface-container-high transition-colors p-sm rounded-full" aria-label="Sair">logout</a>
    </div>
</header>

<div class="flex flex-1 h-[calc(100vh-4rem)] mt-16 min-h-0">

    <!-- SideNavBar -->
    <aside class="hidden md:flex flex-col fixed left-0 top-16 bottom-0 w-64 p-md bg-surface-container-low border-r border-outline-variant">
        <div class="flex items-center gap-md mb-xl px-sm py-md">
            <div class="w-12 h-12 rounded-full overflow-hidden border-2 border-tertiary-container shadow-sm flex items-center justify-center bg-surface-container">
                <span class="material-symbols-outlined text-tertiary text-[28px]">person</span>
            </div>
            <div>
                <h2 class="font-headline-md text-headline-md text-on-surface">{{ user.name }}</h2>
                <p class="font-label-md text-label-md text-on-surface-variant">Bem-vindo de volta</p>
            </div>
        </div>
        <nav class="flex-1 space-y-xs">
            <a class="flex items-center gap-md px-md py-sm bg-tertiary-container text-on-tertiary-container rounded-lg font-bold translate-x-1 transition-all group" href="/dashboard">
                <span class="material-symbols-outlined">dashboard</span>
                <span class="font-label-md text-label-md">Meus Quadros</span>
            </a>
        </nav>
        <div class="mt-auto space-y-xs border-t border-outline-variant pt-md">
            <a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant transition-all rounded-lg" href="#">
                <span class="material-symbols-outlined">help</span>
                <span class="font-label-md text-label-md">Ajuda</span>
            </a>
        </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 md:ml-64 p-lg overflow-y-auto custom-scrollbar bg-surface-bright">

        <!-- Cabeçalho da Seção -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-xl gap-md">
            <div>
                <h1 class="font-display text-display text-on-background">Meus Quadros</h1>
                <p class="font-body-lg text-body-lg text-on-surface-variant">Visualize e gerencie todos os seus fluxos de trabalho ativos.</p>
            </div>
        </div>

        <!-- Mensagem de Erro (opcional) -->
        % if erro:
        <div class="mb-lg p-md bg-error-container text-on-error-container rounded-lg flex items-center gap-sm">
            <span class="material-symbols-outlined text-[20px]">error</span>
            <span class="font-label-md text-label-md">{{ erro }}</span>
        </div>
        % end

        <!-- Grid de Boards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-lg">

            <!-- Card: Criar Novo Quadro -->
            <button id="btn-novo-quadro-card" class="group flex flex-col items-center justify-center bg-transparent border-2 border-dashed border-outline-variant rounded-xl p-xl transition-all hover:border-tertiary hover:bg-tertiary-container/5 kanban-card-shadow h-full min-h-64">
                <div class="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center mb-md group-hover:bg-tertiary-container group-hover:text-on-tertiary-container transition-colors">
                    <span class="material-symbols-outlined text-headline-lg">add</span>
                </div>
                <span class="font-headline-md text-headline-md text-on-surface-variant group-hover:text-tertiary">Criar Novo Quadro</span>
                <p class="font-label-md text-label-md text-outline text-center mt-xs">Inicie um novo projeto do zero</p>
            </button>

            <!-- Cards de Board (dinâmico via Bottle) -->
            % for board in boards:
            <a href="/board?board_id={{ board.id }}" class="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg flex flex-col kanban-card-shadow relative overflow-hidden min-h-64 group">
                <div class="absolute top-0 left-0 w-full h-1 bg-primary"></div>
                <div class="flex justify-between items-start mb-md">
                    <div class="p-sm bg-primary/10 rounded-lg">
                        <span class="material-symbols-outlined text-primary">space_dashboard</span>
                    </div>
                </div>
                <h3 class="font-headline-md text-headline-md text-on-surface mb-xs">{{ board.name }}</h3>
                <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-auto">
                    % if board.owner_id:
                        % owner_name = users_map.get(board.owner_id, "Desconhecido")
                        % parts = owner_name.split()
                        % display_name = " ".join(parts[:2]) if len(parts) >= 2 else owner_name
                        Dono: {{ display_name }}
                    % else:
                        Quadro compartilhado
                    % end
                </p>
                <div class="flex items-center justify-between mt-md border-t border-outline-variant pt-md">
                    <div class="flex items-center gap-xs text-on-surface-variant">
                        <span class="material-symbols-outlined text-[18px]">group</span>
                        <span class="font-label-md text-label-md">{{ len(board.members) }} membro(s)</span>
                    </div>
                    <span class="font-label-md text-label-md text-primary group-hover:underline">Abrir →</span>
                </div>
            </a>
            % end

        </div>

    </main>
</div>

<!-- Mobile Bottom NavBar -->
<nav class="md:hidden fixed bottom-0 left-0 w-full bg-surface border-t border-outline-variant px-md py-sm flex justify-around items-center z-50">
    <a class="flex flex-col items-center gap-xs text-primary font-bold" href="/dashboard">
        <span class="material-symbols-outlined">dashboard</span>
        <span class="text-[10px]">Quadros</span>
    </a>
    <div class="bg-primary text-on-primary w-12 h-12 rounded-full flex items-center justify-center -mt-8 shadow-lg cursor-pointer" id="btn-novo-quadro-mobile">
        <span class="material-symbols-outlined">add</span>
    </div>
    <a class="flex flex-col items-center gap-xs text-on-surface-variant" href="/logout">
        <span class="material-symbols-outlined">logout</span>
        <span class="text-[10px]">Sair</span>
    </a>
</nav>

<!-- Floating Action Button (Desktop) -->
<button id="btn-fab" class="hidden md:flex fixed bottom-lg right-lg w-14 h-14 bg-primary text-on-primary rounded-full items-center justify-center shadow-xl hover:bg-primary-container transition-all active:scale-95 z-40 group">
    <span class="material-symbols-outlined">add</span>
    <span class="absolute right-16 bg-surface-container-highest text-on-surface-variant px-md py-sm rounded-lg text-label-md opacity-0 group-hover:opacity-100 transition-opacity border border-outline-variant pointer-events-none whitespace-nowrap">Novo Quadro</span>
</button>

<!-- Modal: Novo Quadro -->
<div class="hidden fixed inset-0 z-50 flex items-center justify-center p-sm sm:p-lg bg-on-background/40 backdrop-blur-sm" id="newBoardModal">
    <form action="/board/create" method="POST" class="bg-surface-container-lowest w-full max-w-md rounded-[24px] shadow-xl overflow-hidden flex flex-col">
        <div class="px-lg py-md border-b border-outline-variant/20 flex items-center justify-between">
            <h2 class="text-headline-md font-headline-md text-on-surface">Novo Quadro</h2>
            <button type="button" class="text-on-surface-variant hover:bg-surface-container p-sm rounded-full transition-colors" id="btn-fechar-board-modal">
                <span class="material-symbols-outlined">close</span>
            </button>
        </div>
        <div class="p-lg flex flex-col gap-md">
            <div>
                <label class="block text-label-md font-label-md text-on-surface-variant mb-xs">Nome do Quadro</label>
                <input name="board_name" required maxlength="50" autocomplete="off" class="w-full px-md py-sm rounded-lg border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest text-on-surface font-body-md text-body-md transition-shadow outline-none" placeholder="Ex: Meu Projeto de Software, Marketing..." type="text">
            </div>
        </div>
        <div class="px-lg py-md border-t border-outline-variant/20 bg-surface flex justify-end gap-sm mt-auto">
            <button type="button" class="px-lg py-sm rounded-full text-primary hover:bg-surface-container font-label-md text-label-md transition-colors" id="btn-cancelar-board-modal">Cancelar</button>
            <button type="submit" class="px-lg py-sm rounded-full bg-primary hover:bg-surface-tint text-on-primary font-label-md text-label-md transition-colors shadow-sm">Criar Quadro</button>
        </div>
    </form>
</div>

<script src="/static/js/dashboard.js"></script>
</body>
</html>