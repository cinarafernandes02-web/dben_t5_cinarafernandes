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
- Gerenciamento do carrinho com cálculo de subtotais.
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
| `produtos` | Armazena os dados dos produtos, enquanto a tabela estoque registra as quantidades e movimentações. |
| `pedidos` | Registra os pedidos realizados. |
| `estoque` | Registra as movimentações de estoque. |
| `itens_pedido` | Armazena os produtos de cada pedido. |
| `pagamentos` | Registra os pagamentos dos pedidos. |

O arquivo `database/schema.sql` contém o script de criação das tabelas, chaves primárias e relacionamentos.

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
**Atenção:** a execução da demonstração realiza operações no banco de dados, como movimentações de estoque, criação de pedidos e registro de pagamentos. Cada nova execução pode gerar novos registros. Recomenda-se utilizar um banco de dados destinado a testes.

## 6. Relatórios disponíveis

O sistema disponibiliza relatórios de:

- Produtos com estoque disponível.
- Produtos sem estoque.
- Total de pedidos e valores gastos por cliente.
- Quantidade vendida por produto.
- Pagamentos pendentes.

## 7. Estrutura do projeto

```text
PAPELARIA-CRIATIVA/
│
├── database/
│   └── schema.sql
│
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── carrinho.ts
│   ├── clientes.ts
│   ├── estoque.ts
│   ├── main.ts
│   ├── pagamentos.ts
│   ├── pedidos.ts
│   ├── produtos.ts
│   ├── relatorios.ts
│   ├── types.ts
│   ├── teste-cadastro-clientes.ts
│   ├── teste-clientes.ts
│   ├── teste-conexao.ts
│   ├── teste-pagamentos.ts
│   ├── teste-produtos.ts
│   └── teste-produto-model.ts
│
├── .env (criado localmente; não enviado ao GitHub)
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 8. Demonstração

O arquivo `src/main.ts` apresenta a execução das principais funcionalidades do sistema, incluindo:

- Cadastro ou localização de cliente e produto de demonstração.
- Entrada de estoque.
- Criação de pedido e cálculo de subtotais.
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
- Registro de pagamento com status pendente.
- Exibição dos pagamentos cadastrados.

Os identificadores e valores apresentados podem variar conforme os dados existentes no banco de dados.

## 9. Validações

O projeto possui validações para evitar operações inválidas, como:

- IDs inválidos.
- Quantidades e valores incorretos.
- Cadastro de clientes com e-mails duplicados.
- CPF obrigatório, com 11 números e sem duplicidade entre clientes.
- Pedidos sem itens.
- Pedidos com estoque insuficiente.
- Pagamentos com valores diferentes do total do pedido.
- Formas de pagamento não permitidas.
- Mais de um pagamento registrado para o mesmo pedido.
- Categorias vazias, preços inválidos e estoques com valores negativos ou não inteiros nos produtos.

## 10. Organização e controle de versão

O desenvolvimento foi realizado de forma individual, com implementação e revisão das funcionalidades por etapas.

O Git foi utilizado para organizar as alterações, registrar o histórico de commits e separar o desenvolvimento em branches.

Foi criado um quadro Kanban no GitHub Projects durante a etapa de organização e finalização do projeto, para registrar as funcionalidades concluídas e acompanhar as atividades pendentes.

O quadro está organizado nas etapas A fazer, Em andamento, Em revisão e Concluído.

Link do Kanban: https://github.com/users/cinarafernandes02-web/projects/3/views/1

## 11. Considerações finais

Este projeto foi desenvolvido como atividade prática do curso Desenvolvedor Back-End Node — T5, com o objetivo de aplicar conhecimentos de programação com TypeScript, Node.js, banco de dados relacional e controle de versão.