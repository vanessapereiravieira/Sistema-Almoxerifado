# Sistema de Almoxarifado

Sistema de controle de almoxarifado desenvolvido com Node.js, Express, MySQL, HTML, CSS e JavaScript.

## Funcionalidades

- Login de usuários
- Cadastro de produtos
- Listagem de produtos
- Entrada de estoque
- Saída de estoque
- Controle de saldo disponível
- Histórico de movimentações
- Registro de data e hora das operações

## Tecnologias Utilizadas

- Node.js
- Express
- MySQL
- HTML5
- CSS3
- JavaScript

## Estrutura do Projeto

```text
Sistema_Almoxarifado/
│
├── backend/
│   │
│   ├── banco/
│   │   └── sistema.sql
│   │
│   ├── database/
│   │   └── db.js
│   │
│   ├── routes/
│   │   ├── autenticacao.js
│   │   ├── estoque.js
│   │   ├── movimentacoes.js
│   │   └── produtos.js
│   │
│   └── server/
│       └── server.js
│
├── frontend/
│   │
│   ├── js/
│   │   ├── cadastro.js
│   │   ├── dashboard.js
│   │   ├── entrada.js
│   │   ├── historico.js
│   │   ├── login.js
│   │   └── saida.js
│   │
│   └── pages/
│       ├── cadastro.html
│       ├── dashboard.html
│       ├── entrada.html
│       ├── historico.html
│       ├── login.html
│       └── saida.html
│
└── README.md
```

## Instalação

Clone o repositório:

```bash
git clone https://github.com/vanessapereiravieira/Sistema-Almoxerifado.git
```

Instale as dependências:

```bash
npm install
```

Ou:

```bash
npm install express cors mysql2 express-session
```

## Banco de Dados

Crie o banco:

```sql
CREATE DATABASE almoxarifado;
USE almoxarifado;
```

### Tabela de Usuários

```sql
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha VARCHAR(100) NOT NULL,
    perfil ENUM('ADMIN','OPERADOR') NOT NULL
);
```

### Tabela de Produtos

```sql
CREATE TABLE produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    descricao TEXT,
    quantidade INT NOT NULL DEFAULT 0
);
```

### Tabela de Movimentações

```sql
CREATE TABLE movimentacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    produto_id INT NOT NULL,
    usuario_id INT NOT NULL,
    tipo ENUM('ENTRADA','SAIDA') NOT NULL,
    quantidade INT NOT NULL,
    data_movimentacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(produto_id) REFERENCES produtos(id),
    FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
);
```

### Usuário Inicial

```sql
INSERT INTO usuarios
(nome,email,senha,perfil)
VALUES
('Administrador','admin@admin.com','123456','ADMIN'),
('Operador','operador@admin.com','123456','OPERADOR');
```

## Executando o Projeto

Inicie o servidor:

```bash
node server/server.js
```

Servidor disponível em:

```text
http://localhost:3000
```

## Rotas da API

### Autenticação

```http
POST /login
```

### Produtos

```http
GET    /produtos
POST   /produtos
PUT    /produtos/:id
DELETE /produtos/:id
```

### Estoque

```http
POST /estoque/entrada/:id
POST /estoque/saida/:id
```

### Movimentações

```http
GET /movimentacoes
```

## Regras de Negócio

- O sistema não permite saída superior ao saldo disponível.
- Toda entrada e saída gera uma movimentação.
- As movimentações registram data e hora.
- O estoque é atualizado automaticamente.
- Usuários possuem perfis de acesso.

## Autor

Vanessa Pereira