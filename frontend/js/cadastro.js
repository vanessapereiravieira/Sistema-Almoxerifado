const API_URL = "http://localhost:3000";

const form = document.getElementById("formProduto");
const tabela = document.getElementById("tabelaProdutos");

async function listarProdutos() {

    const resposta = await fetch(`${API_URL}/produtos`);
    const produtos = await resposta.json();

    tabela.innerHTML = "";

    produtos.forEach(produto => {

        tabela.innerHTML += `
            <tr>
                <td>${produto.id}</td>
                <td>${produto.nome}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
            </tr>
        `;

    });

}

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const descricao = document.getElementById("descricao").value;
    const quantidade = document.getElementById("quantidade").value;

    await fetch(`${API_URL}/produtos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome,
            descricao,
            quantidade
        })
    });

    form.reset();
    listarProdutos();

});

listarProdutos();