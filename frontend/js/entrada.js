const API_URL = "http://localhost:3000";

const form = document.getElementById("formEntrada");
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

        await fetch(`${API_URL}/estoque/entrada/${id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                quantidade
            })
        });

        alert("Entrada registrada");
        form.reset();

    } catch (erro) {
        console.log(erro);
        alert("Erro ao registrar entrada");
    }

});

carregarProdutos();