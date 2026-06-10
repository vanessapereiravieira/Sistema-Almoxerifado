const express = require("express");
const router = express.Router();

let produtos = [
    {
        id: 1,
        nome: "Detergente",
        descricao: "Detergente 500ml",
        quantidade: 100
    },
    {
        id: 2,
        nome: "Água Sanitária",
        descricao: "Frasco 1L",
        quantidade: 50
    },
    {
        id: 3,
        nome: "Sabão em Pó",
        descricao: "Pacote 1kg",
        quantidade: 80
    }
];

router.get("/produtos", (req, res) => {
    res.json(produtos);
});

router.post("/produtos", (req, res) => {

    const novo = {
        id: produtos.length + 1,
        ...req.body
    };

    produtos.push(novo);

    res.json({
        mensagem: "Produto cadastrado",
        produto: novo
    });

});

module.exports = router;