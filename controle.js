let receita = 0;
let gastos = 0;

function formatar(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

function atualizarPainel() {
    document.getElementById("receitaTotal").textContent = formatar(receita);
    document.getElementById("gastosTotal").textContent = formatar(gastos);
    document.getElementById("lucroTotal").textContent = formatar(receita - gastos);
}

function adicionarRegistro() {
    let tipo = document.getElementById("tipo").value;
    let desc = document.getElementById("descricao").value;
    let val = Number(document.getElementById("valor").value);

    if (desc === "" || val <= 0) {
        alert("Preencha corretamente!");
        return;
    }

    const tabela = document.getElementById("tabelaRegistros");

    let linha = document.createElement("tr");
    linha.innerHTML = `
        <td>${tipo === "receita" ? "Receita" : "Gasto"}</td>
        <td>${desc}</td>
        <td>${formatar(val)}</td>
    `;

    tabela.appendChild(linha);

    if (tipo === "receita") receita += val;
    else gastos += val;

    atualizarPainel();

    document.getElementById("descricao").value = "";
    document.getElementById("valor").value = "";
}
