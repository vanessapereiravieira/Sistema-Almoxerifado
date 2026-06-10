const API_URL = "http://localhost:3000";

const tabela = document.getElementById("tabelaMovimentacoes");

async function listarMovimentacoes() {

    const resposta = await fetch(`${API_URL}/movimentacoes`);
    const movimentacoes = await resposta.json();

    tabela.innerHTML = "";

    movimentacoes.forEach(item => {

        const data = new Date(
            item.data_movimentacao
        ).toLocaleString("pt-BR");

        tabela.innerHTML += `
            <tr>
                <td>${item.produto}</td>
                <td>${item.tipo}</td>
                <td>${item.quantidade}</td>
                <td>${item.usuario}</td>
                <td>${data}</td>
            </tr>
        `;

    });

}

listarMovimentacoes();