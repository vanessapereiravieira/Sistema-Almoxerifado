const express = require("express");
const router = express.Router();

const usuarios = [
    {
        id: 1,
        nome: "Administrador",
        email: "admin@empresa.com",
        senha: "123456",
        perfil: "ADMIN"
    }
];

router.post("/login", (req, res) => {

    const { email, senha } = req.body;

    const usuario = usuarios.find(
        u => u.email === email && u.senha === senha
    );

    if (!usuario) {
        return res.status(401).json({
            sucesso: false,
            mensagem: "Email ou senha inválidos"
        });
    }

    res.json({
        sucesso: true,
        usuario
    });

});

module.exports = router;