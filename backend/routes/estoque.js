const express = require("express");
const router = express.Router();

const produtos = [
    { id: 1, nome: "Detergente", quantidade: 100 },
    { id: 2, nome: "Água Sanitária", quantidade: 50 }
];

router.post("/estoque/entrada/:id", (req, res) => {

    const produto = produtos.find(
        p => p.id == req.params.id
    );

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    produto.quantidade += Number(req.body.quantidade);

    res.json({
        mensagem: "Entrada realizada",
        produto
    });

});

router.post("/estoque/saida/:id", (req, res) => {

    const produto = produtos.find(
        p => p.id == req.params.id
    );

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    const quantidade = Number(req.body.quantidade);

    if (quantidade > produto.quantidade) {
        return res.status(400).json({
            mensagem: "Estoque insuficiente"
        });
    }

    produto.quantidade -= quantidade;

    res.json({
        mensagem: "Saída registrada",
        produto
    });

});

module.exports = router;