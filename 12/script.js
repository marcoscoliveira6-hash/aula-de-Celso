function verificarIdade() {
    const display = document.getElementById("resultado");

    let idadeInput = prompt("Digite a sua idade:");
    let idade = Number(idadeInput);

    if (idadeInput === null) return;

    if (isNaN(idade) || idadeInput.trim() === "") {
        display.innerText = "⚠️ Por favor, digite um número válido.";
        display.style.color = "orange";
    } else if (idade >= 18) {
        display.innerText = "✅ Você é maior de idade.";
        display.style.color = "green";
    } else {
        display.innerText = "❌ Você é menor de idade.";
        display.style.color = "red";
    }
}