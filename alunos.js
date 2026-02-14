function cadastrarAluno() {
    const nome = document.getElementById("nome").value;
    const status = document.getElementById("status").value;

    if (nome.trim() === "") {
        alert("Digite o nome do aluno!");
        return;
        window.location.href = "controle.html"; 
    }

    const linha = document.createElement("tr");
    const colunaNome = document.createElement("td");
    const colunaAcao = document.createElement("td");
    const botao = document.createElement("button");

    colunaNome.textContent = nome;
    botao.textContent = "Remover";

    botao.onclick = () => linha.remove();

    colunaAcao.appendChild(botao);
    linha.appendChild(colunaNome);
    linha.appendChild(colunaAcao);

    if (status === "pagante") {
        document.getElementById("tabelaPagantes").appendChild(linha);
    } else {
        document.getElementById("tabelaDevedores").appendChild(linha);
    }

    document.getElementById("nome").value = "";
}
