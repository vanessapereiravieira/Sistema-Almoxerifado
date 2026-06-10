const usuario = JSON.parse(
    localStorage.getItem("usuarioLogado")
);

if (!usuario) {
    window.location.href = "login.html";
}

document.getElementById("usuario").textContent =
    `Bem-vindo(a), ${usuario.nome} - ${usuario.perfil}`;

document
.getElementById("logout")
.addEventListener("click", () => {

    localStorage.removeItem("usuarioLogado");

    window.location.href = "login.html";

});