const formulario = document.getElementById("formulario");

const promocao = document.getElementById("promocao");
const campoDesconto = document.getElementById("campoDesconto");

promocao.addEventListener("change", function() {
    campoDesconto.classList.toggle("escondido", !promocao.checked);
});

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    let valido = true;

    const nome = document.getElementById("nome");
    const preco = document.getElementById("preco");
    const quantidade = document.getElementById("quantidade");
    const categoria = document.getElementById("categoria");
    const sku = document.getElementById("sku");
    const validade = document.getElementById("validade");
    const desconto = document.getElementById("desconto");

    const sucesso = document.getElementById("sucesso");

    // Limpar erros anteriores
    document.querySelectorAll(".erro").forEach(function(erro) {
        erro.textContent = "";
    });

    document.querySelectorAll(".invalido").forEach(function(campo) {
        campo.classList.remove("invalido");
    });

    sucesso.textContent = "";

    function mostrarErro(campo, mensagem) {
        document.getElementById("erro" + campo.id.charAt(0).toUpperCase() + campo.id.slice(1)).textContent = mensagem;
        campo.classList.add("invalido");
        valido = false;
    }

    // Nome
    if (nome.value.trim().length < 3) {
        mostrarErro(nome, "Digite pelo menos 3 caracteres.");
    }

    // Preço
    if (preco.value === "" || Number(preco.value) <= 0) {
        mostrarErro(preco, "O preço deve ser maior que zero.");
    }

    // Quantidade
    if (quantidade.value === "" ||
        !Number.isInteger(Number(quantidade.value)) ||
        Number(quantidade.value) < 0) {
        mostrarErro(quantidade, "Digite um número inteiro maior ou igual a zero.");
    }

    // Categoria
    if (categoria.value === "") {
        mostrarErro(categoria, "Escolha uma categoria.");
    }

    // SKU
    const formatoSKU = /^[A-Za-z]{3}-[0-9]{4}$/;

    if (!formatoSKU.test(sku.value.trim())) {
        mostrarErro(sku, "Use o formato AAA-9999.");
    }

    // Data de validade
    const partes = validade.value.split("/");
    let dataValida = false;

    if (partes.length === 3) {
        const dia = Number(partes[0]);
        const mes = Number(partes[1]);
        const ano = Number(partes[2]);

        const data = new Date(ano, mes - 1, dia);

        dataValida =
            partes[0].length === 2 &&
            partes[1].length === 2 &&
            partes[2].length === 4 &&
            data.getFullYear() === ano &&
            data.getMonth() === mes - 1 &&
            data.getDate() === dia &&
            ano > 0;
        
        if (dataValida) {
            const hoje = new Date();
            hoje.setHours(0, 0, 0, 0);
            dataValida = data > hoje;
        }
    }

    if (!dataValida) {
        mostrarErro(validade, "Digite uma data futura no formato dd/mm/aaaa.");
    }

    // Desconto
    if (promocao.checked) {
        if (
            desconto.value === "" ||
            !Number.isInteger(Number(desconto.value)) ||
            Number(desconto.value) < 1 ||
            Number(desconto.value) > 90
        ) {
            mostrarErro(desconto, "O desconto deve ser de 1 a 90.");
        }
    }

    // Sucesso
    if (valido) {
        sucesso.textContent =
            "Produto " + nome.value + " cadastrado com sucesso!";

        formulario.reset();
        campoDesconto.classList.add("escondido");
    }

});
