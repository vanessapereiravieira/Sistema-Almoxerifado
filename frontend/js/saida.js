const API_URL = "http://localhost:3000";

const form = document.getElementById("formSaida");
const produto = document.getElementById("produto");

async function carregarProdutos() {

    try {

        const resposta = await fetch(`${API_URL}/produtos`);
        const produtos = await resposta.json();

        produto.innerHTML = "";

        produtos.forEach(item => {

            produto.innerHTML += `
                <option value="${item.id}">
                    ${item.nome}
                </option>
            `;

        });

    } catch (erro) {
        console.log(erro);
        alert("Erro ao carregar produtos");
    }

}

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const id = produto.value;

    const quantidade = Number(
        document.getElementById("quantidade").value
    );

    try {

        const resposta = await fetch(
            `${API_URL}/estoque/saida/${id}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ quantidade })
            }
        );

        const dados = await resposta.json();

        if (resposta.ok) {
            alert("Saída registrada com sucesso");
            form.reset();
        } else {
            alert(dados.mensagem);
        }

    } catch (erro) {
        console.log(erro);
        alert("Erro de conexão com o servidor");
    }

});

carregarProdutos();