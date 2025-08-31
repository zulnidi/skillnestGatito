'use strict';

window.onload = function() {
    // botón iniciar sesión
    const loginButton = document.querySelector('.login-button');
    loginButton.onclick = function() {
        if (loginButton.textContent === 'Iniciar sesión') {
            loginButton.textContent = 'Cerrar sesión';
        } else {
            loginButton.textContent = 'Iniciar sesión';
        }
    };

    // botón agregar definición
    const addDefinitionButton = document.querySelector('.add-definition-button');
    addDefinitionButton.onclick = function() {
        addDefinitionButton.style.display = 'none';
    };

    // botones me gusta
    const likeButtons = document.querySelectorAll('.like-button');
    likeButtons.forEach(function(button) {
        button.onclick = function() {
            // obtiene el nombre del animal
            const card = button.closest('.card');
            const title = card.querySelector('h2').textContent;

            // muestra la alerta
            alert(`${title} was liked`);

            // aumenta el contador de me gusta
            let likesText = button.textContent;
            let likesCount = parseInt(likesText.match(/\d+/)[0]);
            likesCount++;
            button.textContent = `${likesCount} me gusta`;
        };
    });
};
