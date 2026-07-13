// register.js — Lógica de interação da página de Cadastro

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

    // Toggle de visibilidade da senha
    const togglePass = document.querySelector('button[type="button"]');
    if (togglePass) {
        togglePass.addEventListener('click', () => {
            const passInput = document.getElementById('password');
            const icon = togglePass.querySelector('.material-symbols-outlined');
            if (passInput.type === 'password') {
                passInput.type = 'text';
                icon.textContent = 'visibility_off';
            } else {
                passInput.type = 'password';
                icon.textContent = 'visibility';
            }
        });
    }

    // Micro-interação: leve scale nos inputs ao focar
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.parentElement.style.transform = 'scale(1.01)';
            input.parentElement.parentElement.style.transition = 'transform 0.2s ease-out';
        });
        input.addEventListener('blur', () => {
            input.parentElement.parentElement.style.transform = 'scale(1)';
        });
    });

});
