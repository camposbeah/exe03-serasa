const botao = document.getElementById("botao-contato");
const contato = document.getElementById("contato");

botao.addEventListener("click", function () {
    contato.textContent = "beatrizcampos15@yahoo.com";
    botao.textContent = "Contato";
});