// login.js — Lógica de interação da página de Login

document.addEventListener('DOMContentLoaded', () => {

    // Anima o card de erro com um pequeno shake ao ser exibido
    const errorBox = document.getElementById('error-message');
    if (errorBox) {
        errorBox.animate([
            { transform: 'translateX(0px)' },
            { transform: 'translateX(-5px)' },
            { transform: 'translateX(5px)' },
            { transform: 'translateX(0px)' }
        ], { duration: 350, easing: 'ease-in-out' });
    }

});
