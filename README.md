# Papelaria Criativa — Virtual Store Manager

**Estudante:** Cinara Fernandes  
**Turma:** Desenvolvedor Back-End Node — T5

## 1. Objetivo

Desenvolver uma aplicação de gerenciamento de uma papelaria fictícia, utilizando Node.js, TypeScript e PostgreSQL.

O projeto permite gerenciar clientes, produtos, estoque, carrinho, pedidos e pagamentos, além de gerar relatórios sobre as operações da loja.

## 2. Tecnologias utilizadas

- Node.js
- TypeScript
- PostgreSQL
- Biblioteca `pg` para conexão com o banco de dados
- `dotenv` para gerenciamento das variáveis de ambiente
- Git e GitHub

## 3. Funcionalidades

- Cadastro, consulta, atualização e remoção de clientes, com CPF obrigatório e único.
- Cadastro, consulta, atualização e remoção de produtos.
- Busca de produtos por ID, nome e categoria.
- Gerenciamento do carrinho com cálculo de subtotais por item e total geral.
- Registro de entradas e saídas de estoque.
- Criação e listagem de pedidos.
- Verificação de disponibilidade de estoque durante os pedidos.
- Cancelamento de pedidos com restauração do estoque.
- Registro e consulta de pagamentos.
- Validação de dados e prevenção de operações inválidas.
- Geração de relatórios gerenciais.

## 4. Banco de dados

O projeto utiliza PostgreSQL e possui seis tabelas:

| Tabela | Finalidade |
|---|---|
| `clientes` | Armazena nome, e-mail e CPF dos clientes, com e-mail e CPF únicos. |
| `produtos` | Armazena os produtos e seus estoques. |
| `pedidos` | Registra os pedidos realizados. |
| `estoque` | Registra as movimentações de estoque. |
| `itens_pedido` | Armazena os produtos de cada pedido. |
| `pagamentos` | Registra os pagamentos dos pedidos. |

O arquivo `database/schema.sql` contém o script de criação da estrutura do banco de dados.

### Configuração do banco

1. Crie um banco de dados PostgreSQL com o nome `virtual_store_manager`.
2. Execute o conteúdo do arquivo `database/schema.sql` nesse banco vazio.
3. Configure as variáveis de ambiente no arquivo `.env`.

Exemplo de configuração:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_DATABASE=virtual_store_manager
```

Substitua os valores de usuário e senha pelos dados da sua instalação do PostgreSQL.

**Importante:** o script `schema.sql` deve ser executado em um banco vazio, pois cria as tabelas do projeto.

## 5. Como executar o projeto

É necessário ter Node.js, npm e PostgreSQL instalados.

No terminal, dentro da pasta do projeto, execute:

Para instalar as dependências:

```bash
npm install
```

Para compilar o TypeScript:

```bash
npm run build
```

Para executar a aplicação:

```bash
npm start
```
Executa a demonstração e utiliza o banco PostgreSQL

## 6. Relatórios disponíveis

O sistema disponibiliza relatórios de:

- Produtos com estoque disponível.
- Produtos sem estoque.
- Total de pedidos e valores gastos por cliente.
- Quantidade vendida por produto.
- Pedidos pendentes de pagamento.

## 7. Estrutura do projeto

```text
dben_t5_cinarafernandes/
├── database/
│   └── schema.sql
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── tests/
│   │   ├── teste-cadastro-clientes.ts
│   │   ├── teste-carrinho.ts
│   │   ├── teste-clientes.ts
│   │   ├── teste-conexao.ts
│   │   ├── teste-pagamentos.ts
│   │   ├── teste-produto-model.ts
│   │   └── teste-produtos.ts
│   ├── carrinho.ts
│   ├── clientes.ts
│   ├── estoque.ts
│   ├── main.ts
│   ├── pagamentos.ts
│   ├── pedidos.ts
│   ├── produtos.ts
│   ├── relatorios.ts
│   └── types.ts
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

### 7.1. Estrutura do banco de dados

O projeto utiliza PostgreSQL, com o schema `public`.

O banco de dados possui seis tabelas:

**Clientes (`clientes`)**

| Campo | Tipo |
|---|---|
| id | INTEGER |
| nome | VARCHAR |
| email | VARCHAR |
| cpf | VARCHAR |

**Produtos (`produtos`)**

| Campo | Tipo |
|---|---|
| id | INTEGER |
| nome | VARCHAR |
| categoria | VARCHAR |
| preco | NUMERIC |
| estoque | INTEGER |

**Pedidos (`pedidos`)**

| Campo | Tipo |
|---|---|
| id | INTEGER |
| cliente_id | INTEGER |
| data_pedido | TIMESTAMP |
| status | VARCHAR |
| total | NUMERIC |

**Estoque (`estoque`)**

| Campo | Tipo |
|---|---|
| id | INTEGER |
| produto_id | INTEGER |
| tipo | VARCHAR |
| quantidade | INTEGER |
| data_movimentacao | TIMESTAMP |

**Itens do pedido (`itens_pedido`)**

| Campo | Tipo |
|---|---|
| id | INTEGER |
| pedido_id | INTEGER |
| produto_id | INTEGER |
| quantidade | INTEGER |
| preco_unitario | NUMERIC |

**Pagamentos (`pagamentos`)**

| Campo | Tipo |
|---|---|
| id | INTEGER |
| pedido_id | INTEGER |
| valor | NUMERIC |
| forma_pagamento | VARCHAR |
| status | VARCHAR |
| data_pagamento | TIMESTAMP |

### 7.2. Relacionamentos entre as tabelas

O banco possui cinco chaves estrangeiras:

- `pedidos.cliente_id` → `clientes.id`
- `estoque.produto_id` → `produtos.id`
- `itens_pedido.pedido_id` → `pedidos.id`
- `itens_pedido.produto_id` → `produtos.id`
- `pagamentos.pedido_id` → `pedidos.id`

Esses relacionamentos conectam clientes, pedidos, produtos, movimentações de estoque, itens dos pedidos e pagamentos.

## 8. Demonstração

O arquivo `src/main.ts` apresenta a execução das principais funcionalidades do sistema, incluindo:

- Cadastro ou localização de cliente e produto de demonstração.
- Entrada de estoque.
- Criação de pedido e cálculo de subtotais.
- Exibição do total geral do carrinho.
- Verificação de estoque insuficiente.
- Cancelamento de pedido e restauração do estoque.
- Registro de pagamento.
- Consulta dos pedidos, movimentações e relatórios.

A execução utiliza dados de demonstração armazenados no PostgreSQL.

### Exemplo de resultado da execução

Durante a demonstração, foram verificadas as seguintes operações:

- Criação de pedido com sucesso.
- Rejeição de pedido por estoque insuficiente.
- Cancelamento de pedido e restauração do estoque.
- Registro de pagamento com sucesso.
- Exibição dos pagamentos cadastrados.

Os identificadores e valores apresentados podem variar conforme os dados existentes no banco de dados.

## 9. Validações

O projeto possui validações para evitar operações inválidas, como:

- IDs inválidos nas atualizações.
- Quantidades e valores incorretos.
- Cadastro de clientes com e-mails duplicados.
- CPF obrigatório, com 11 números e sem duplicidade entre clientes.
- Atualizações de clientes utilizando CPF ou e-mail já pertencentes a outro cadastro.
- Pedidos sem itens.
- Pedidos com estoque insuficiente.
- Pagamentos com valores diferentes do total do pedido.
- Formas de pagamento não permitidas.
- Mais de um pagamento registrado para o mesmo pedido.
- Categorias vazias, preços inválidos e estoques com valores negativos ou não inteiros nos produtos.

## 10. Organização e controle de versão

O desenvolvimento foi realizado de forma individual, com implementação e revisão das funcionalidades por etapas.

O Git foi utilizado para organizar as alterações, registrar o histórico de commits e separar o desenvolvimento em branches.

Também foi criado um quadro Kanban no GitHub Projects para organizar as atividades da etapa de finalização do projeto, utilizando as etapas A fazer, Em andamento, Em revisão e Concluído.

**Quadro Kanban:** [Papelaria Criativa — Projeto Final SENAI T5](https://github.com/users/cinarafernandes02-web/projects/3/views/1)

## 11. Considerações finais

Este projeto foi desenvolvido como atividade prática do curso Desenvolvedor Back-End Node — T5, com o objetivo de aplicar conhecimentos de programação com TypeScript, Node.js, banco de dados relacional e controle de versão.