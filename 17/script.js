function calcularMedia() {
    const n1 = parseFloat(document.getElementById('nota1').value);
    const n2 = parseFloat(document.getElementById('nota2').value);
    const campoResultado = document.getElementById('resultado');

    if (isNaN(n1) || isNaN(n2)) {
        campoResultado.innerHTML = "Por favor, insira as duas notas.";
        campoResultado.style.color = "orange";
        return;
    }

    const media = (n1 + n2) / 2;

    if (media >= 7) {
        campoResultado.innerHTML = `Média: ${media.toFixed(1)} <br> Status: APROVADO! 🎉`;
        campoResultado.style.color = "green";
    } else {
        campoResultado.innerHTML = `Média: ${media.toFixed(1)} <br> Status: REPROVADO. 10`;
        campoResultado.style.color = "red";
    }
}