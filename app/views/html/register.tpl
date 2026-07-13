<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Feito - Criar Conta</title>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
<!-- Google Fonts: Inter -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
    tailwind.config = {
        darkMode: "class",
        theme: {
            extend: {
                "colors": {
                    "primary-container": "#2170e4",
                    "on-primary": "#ffffff",
                    "surface-container-lowest": "#ffffff",
                    "on-error": "#ffffff",
                    "surface-container": "#e6eeff",
                    "inverse-surface": "#27313f",
                    "on-tertiary": "#ffffff",
                    "outline": "#727785",
                    "on-secondary-fixed": "#191c1e",
                    "on-primary-fixed": "#001a42",
                    "secondary-container": "#dee0e2",
                    "background": "#f8f9ff",
                    "error": "#ba1a1a",
                    "tertiary-container": "#8455ef",
                    "secondary": "#5c5f60",
                    "on-tertiary-fixed-variant": "#5516be",
                    "surface-bright": "#f8f9ff",
                    "on-tertiary-fixed": "#23005c",
                    "primary": "#0058be",
                    "on-secondary-fixed-variant": "#444749",
                    "on-surface-variant": "#424754",
                    "on-secondary": "#ffffff",
                    "secondary-fixed": "#e1e2e4",
                    "on-secondary-container": "#606365",
                    "primary-fixed": "#d8e2ff",
                    "on-primary-fixed-variant": "#004395",
                    "tertiary-fixed": "#e9ddff",
                    "surface-container-high": "#dee9fc",
                    "secondary-fixed-dim": "#c5c6c8",
                    "tertiary": "#6b38d4",
                    "surface-tint": "#005ac2",
                    "primary-fixed-dim": "#adc6ff",
                    "on-surface": "#121c2a",
                    "on-primary-container": "#fefcff",
                    "surface": "#f8f9ff",
                    "inverse-primary": "#adc6ff",
                    "error-container": "#ffdad6",
                    "on-background": "#121c2a",
                    "surface-container-highest": "#d9e3f6",
                    "surface-variant": "#d9e3f6",
                    "outline-variant": "#c2c6d6",
                    "surface-dim": "#d0dbed",
                    "surface-container-low": "#eff4ff",
                    "on-tertiary-container": "#fffbff",
                    "on-error-container": "#93000a",
                    "inverse-on-surface": "#eaf1ff"
                },
                "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
                },
                "spacing": {
                    "unit": "4px",
                    "md": "16px",
                    "xs": "4px",
                    "sm": "8px",
                    "board-padding": "24px",
                    "lg": "24px",
                    "column-gap": "20px",
                    "xl": "32px"
                },
                "fontFamily": {
                    "body-lg": ["Inter"],
                    "display": ["Inter"],
                    "headline-md": ["Inter"],
                    "headline-lg-mobile": ["Inter"],
                    "body-md": ["Inter"],
                    "headline-lg": ["Inter"],
                    "label-md": ["Inter"]
                },
                "fontSize": {
                    "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                    "display": ["36px", { "lineHeight": "44px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                    "headline-md": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                    "headline-lg-mobile": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                    "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                    "headline-lg": ["28px", { "lineHeight": "36px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                    "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.01em", "fontWeight": "500" }]
                }
            },
        },
    }
</script>
<!-- Estilos da página (reaproveita o mesmo CSS do login) -->
<link href="/static/css/login.css" rel="stylesheet" type="text/css">
</head>
<body class="bg-background text-on-background min-h-screen flex flex-col justify-between w-full">

<!-- Main Content Canvas -->
<main class="flex-grow flex items-center justify-center px-lg py-xl w-full">
    <div class="w-full max-w-md bg-surface-container-low rounded-xl p-xl login-card-shadow border border-outline-variant/30 transition-all duration-300">

        <!-- App Logo (Brand Anchor) -->
        <div class="flex flex-col items-center mb-xl">
            <div class="font-headline-lg text-headline-lg font-bold text-primary flex items-center gap-2 mb-sm">
                <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1; font-size: 32px;">view_kanban</span>
                Feito
            </div>
            <h1 class="font-headline-md text-headline-md text-on-surface">Criar conta</h1>
        </div>

        <!-- Mensagem de Erro (controlada pelo servidor) -->
        % if erro:
        <div class="mb-lg p-md bg-error-container text-on-error-container rounded-lg flex items-center gap-sm" id="error-message">
            <span class="material-symbols-outlined text-[20px]">error</span>
            <span class="font-label-md text-label-md">{{ erro }}</span>
        </div>
        % end

        <!-- Formulário de Cadastro -->
        <form class="space-y-lg" action="/user/create" method="POST">

            <!-- Input: Nome Completo -->
            <div class="space-y-xs">
                <label class="font-label-md text-label-md text-on-surface-variant block ml-xs" for="name">Nome completo</label>
                <div class="relative">
                    <input
                        class="w-full h-12 px-md rounded-lg bg-surface-container border border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all outline-none text-on-surface font-body-md text-body-md placeholder:text-outline/50"
                        id="name"
                        name="name"
                        placeholder="Ex: Maria Silva"
                        type="text"
                        autocomplete="name"
                    />
                </div>
            </div>

            <!-- Input: Nome de Usuário -->
            <div class="space-y-xs">
                <label class="font-label-md text-label-md text-on-surface-variant block ml-xs" for="username">Usuário</label>
                <div class="relative">
                    <input
                        class="w-full h-12 px-md rounded-lg bg-surface-container border border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all outline-none text-on-surface font-body-md text-body-md placeholder:text-outline/50"
                        id="username"
                        name="username"
                        placeholder="seu_usuario"
                        type="text"
                        autocomplete="username"
                    />
                </div>
                <p class="font-label-md text-label-md text-secondary opacity-80 ml-xs">Use apenas letras, números e sublinhado</p>
            </div>

            <!-- Input: Senha -->
            <div class="space-y-xs">
                <label class="font-label-md text-label-md text-on-surface-variant block ml-xs" for="password">Senha</label>
                <div class="relative">
                    <input
                        class="w-full h-12 px-md rounded-lg bg-surface-container border border-outline-variant focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all outline-none text-on-surface font-body-md text-body-md placeholder:text-outline/50"
                        id="password"
                        name="password"
                        placeholder="Mínimo 8 caracteres"
                        type="password"
                        autocomplete="new-password"
                    />
                    <button class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors" type="button" aria-label="Mostrar senha">
                        <span class="material-symbols-outlined text-[20px]">visibility</span>
                    </button>
                </div>
            </div>

            <!-- Botão de Criar Conta -->
            <button
                class="w-full h-12 bg-tertiary hover:bg-on-tertiary-fixed-variant text-on-tertiary rounded-lg font-headline-md text-headline-md transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-sm mt-xl"
                type="submit"
            >
                Criar conta
            </button>
        </form>

        <!-- Link para Login -->
        <div class="mt-xl text-center">
            <p class="font-body-md text-body-md text-secondary">
                Já tem uma conta?
                <a class="text-primary font-bold hover:underline transition-all" href="/login">Entrar</a>
            </p>
        </div>

    </div>
</main>

<!-- Footer -->
<footer class="w-full bg-surface-container-low flex flex-col md:flex-row justify-between items-center px-lg py-xl transition-all">
    <div class="flex flex-col items-center md:items-start space-y-unit">
        <span class="font-label-md text-label-md text-primary font-bold">Feito Task Management</span>
        <span class="font-label-md text-label-md text-on-surface-variant">
            © 2026 Feito Task Management. All rights reserved.
        </span>
    </div>
    <nav class="flex gap-lg mt-md md:mt-0">
        <a class="font-label-md text-label-md text-on-surface-variant hover:underline transition-all" href="#">Privacy Policy</a>
        <a class="font-label-md text-label-md text-on-surface-variant hover:underline transition-all" href="#">Terms of Service</a>
        <a class="font-label-md text-label-md text-on-surface-variant hover:underline transition-all" href="#">Contact Support</a>
    </nav>
</footer>

<script src="/static/js/register.js"></script>
</body>
</html>