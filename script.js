const botao = document.getElementById("botao-contato");
const contato = document.getElementById("contato");

botao.addEventListener("click", function () {
    contato.textContent = "beatrizcampos15@yahoo.com";
    botao.textContent = "Contato";
});

// Calculadora de média
const botaoCalcular = document.getElementById("botao-calcular");
const resultado = document.getElementById("resultado");

botaoCalcular.addEventListener("click", function () {
    const valor1 = document.getElementById("nota1").value;
    const valor2 = document.getElementById("nota2").value;

    if (valor1 === "" || valor2 === "") {
        resultado.textContent = "Preencha as duas notas.";
        return;
    }

    const nota1 = Number(valor1);
    const nota2 = Number(valor2);
    const media = (nota1 + nota2) / 2;

    let situacao;
    if (media >= 6) {
        situacao = "Aprovado";
    } else {
        situacao = "Reprovado";
    }

    resultado.textContent = "Sua média é " + media + " - " + situacao;
});