function somar() {
        const n1 = document.getElementById('num1').value;
        const n2 = document.getElementById('num2').value;
        const display = document.getElementById('resultado');

        if (n1 === "" || n2 === "") {
            display.innerText = "Por favor, preencha ambos os campos.";
            return;
        }

        const soma = parseFloat(n1) + parseFloat(n2);

        display.innerText = `Resultado: ${soma}`;
    }