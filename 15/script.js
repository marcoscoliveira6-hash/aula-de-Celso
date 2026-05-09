document.getElementById('contactForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const feedback = document.getElementById('feedback');

    if (nome === "" || email === "" || mensagem === "") {
        feedback.textContent = "Por favor, preencha todos os campos!";
        feedback.style.color = "red";
    } else {
        feedback.textContent = "Formulário enviado com sucesso!";
        feedback.style.color = "green";
        this.reset();
    }
});