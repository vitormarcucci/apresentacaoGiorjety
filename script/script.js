function exibirDados() {
    const formulario = document.getElementById("meuFormulario");

    // Verifica se os campos obrigatórios foram preenchidos
    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    // Captura os dados do formulário e insere na tela de confirmação
    document.getElementById("outNome").textContent =
        document.getElementById("nome").value;

    document.getElementById("outEmail").textContent =
        document.getElementById("email").value;

    document.getElementById("outTelefone").textContent =
        document.getElementById("telefone").value;

    // Ajusta o formato da data para DD/MM/AAAA
    let data = document.getElementById("dataNascimento").value;
    if (data) {
        let partes = data.split("-");
        data = partes[2] + "/" + partes[1] + "/" + partes[0];
    }
    document.getElementById("outData").textContent = data;

    document.getElementById("outConheceu").textContent =
        document.getElementById("conheceu").value;

    document.getElementById("outMensagem").textContent =
        document.getElementById("mensagem").value;

    // Remove a classe "escondido" para mostrar a confirmação
    document.getElementById("confirmacao")
        .classList.remove("escondido");

    // Rola a tela suavemente até a caixa de confirmação
    document.getElementById("confirmacao")
        .scrollIntoView({ behavior: "smooth" });
}

function confirmarEnvio() {
    // Alerta simulando o envio
    alert("Contato enviado com sucesso para a AutoPrime!");

    // Limpa o formulário
    document.getElementById("meuFormulario").reset();

    // Esconde a área de confirmação novamente
    document.getElementById("confirmacao")
        .classList.add("escondido");
}