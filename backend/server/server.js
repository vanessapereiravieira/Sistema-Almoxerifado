const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

app.use(require("../routes/autenticacao"));
app.use(require("../routes/produtos"));
app.use(require("../routes/estoque"));
app.use(require("../routes/movimentacoes"));

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});