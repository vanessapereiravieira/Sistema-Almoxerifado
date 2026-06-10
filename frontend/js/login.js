const API_URL = "http://localhost:3000";

document.getElementById("loginForm")
.addEventListener("submit", async (e) => {
e.preventDefault();

const email = document.getElementById("email").value;
const senha = document.getElementById("password").value;

const resposta = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, senha })
});

const dados = await resposta.json();

if (!dados.sucesso) {
    return alert(dados.mensagem);
}

localStorage.setItem(
    "usuarioLogado",
    JSON.stringify(dados.usuario)
);

location.href =  "../pages/dashboard.html";


});
