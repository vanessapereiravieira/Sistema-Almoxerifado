const express = require("express");
const router = express.Router();

const movimentacoes = [
    {
        id: 1,
        produto: "Detergente",
        usuario: "Administrador",
        tipo: "ENTRADA",
        quantidade: 50,
        data_movimentacao: new Date()
    }
];

router.get("/movimentacoes", (req, res) => {
    res.json(movimentacoes);
});

module.exports = router;