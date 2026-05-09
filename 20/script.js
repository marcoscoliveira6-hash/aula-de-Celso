document.addEventListener('DOMContentLoaded', () => {

    const btnSaibaMais = document.getElementById('btn-saiba-mais');
    btnSaibaMais.addEventListener('click', () => {
        window.scrollTo({
            top: document.getElementById('projetos').offsetTop - 70,
            behavior: 'smooth'
        });
    });

    const botoesProjeto = document.querySelectorAll('.btn-projeto');
    botoesProjeto.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            alert(`Você clicou para ver mais detalhes do Projeto ${index + 1}!`);
        });
    });

    const form = document.getElementById('form-contato');
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;

        if (nome && email) {
            alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi "enviada" com sucesso.`);
            form.reset();
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    });
});