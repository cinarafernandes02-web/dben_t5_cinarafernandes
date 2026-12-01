# Papelaria Criativa

**Estudante:** Cinara Fernandes  
**Turma:** Desenvolvedor Back-End Node [T5]

## Objetivo
Projeto acadêmico inicial para praticar TypeScript e Node.js com uma papelaria fictícia.

## Etapas desta versão
- Configuração do projeto.
- Tipos básicos de produto, cliente, item do carrinho e pedido.
- Dados iniciais de produtos e clientes.
- Cadastro, listagem, busca por ID, busca por nome, filtro por categoria, atualização e remoção de produtos.
- Validações de ID repetido, nome vazio, preço inválido e estoque negativo.

## Tecnologias
- Node.js
- TypeScript
- Git e GitHub

## Estrutura de arquivos
- `src/types.ts`: tipos utilizados no projeto.
- `src/produtos.ts`: dados e funções de gerenciamento de produtos.
- `src/clientes.ts`: clientes iniciais.
- `src/main.ts`: demonstração das funcionalidades.
- `package.json`: comandos e dependências.
- `tsconfig.json`: configuração do TypeScript.

## Como executar
Com Node.js e npm instalados, abra o terminal nesta pasta e execute:

```bash
npm install
npm run build
npm start
```

## Limitações desta etapa
Os dados ficam em memória e voltam aos valores iniciais quando o programa é executado novamente. Carrinho e pedidos estão apenas representados por tipos; serão desenvolvidos nas próximas etapas do mini-projeto.
