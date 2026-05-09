let contador = 0;

const valorDisplay = document.getElementById('valor');

const botoes = document.querySelectorAll('.btn');

botoes.forEach((botao) => {
    botao.addEventListener('click', (e) => {
        const classes = e.currentTarget.classList;

        if (classes.contains('diminuir')) {
            contador--;
        } else if (classes.contains('aumentar')) {
            contador++;
        } else {
            contador = 0;
        }

        if (contador > 0) valorDisplay.style.color = "#2ecc71";
        if (contador < 0) valorDisplay.style.color = "#e74c3c";
        if (contador === 0) valorDisplay.style.color = "#333";
        valorDisplay.textContent = contador;
    });
});