
    import { conexao } from "./config/database";
    import {
        listarClientesBanco,
        cadastrarClienteBanco
    } from "./clientes";
    import {
        listarProdutosBanco,
        cadastrarProdutoBanco,
        } from "./produtos";
    import {
        registrarEntradaEstoqueBanco,
        listarMovimentacoesEstoqueBanco
    } from "./estoque";
    import {
        criarPedidoBanco,
        listarPedidosBanco,
        buscarItensPedidoBanco,
        cancelarPedidoBanco
    } from "./pedidos";
    import {
        registrarPagamentoBanco,
        listarPagamentosBanco
    } from "./pagamentos";
    import { ItemCarrinho } from "./types";
    import { listarCarrinhoComSubtotais } from "./carrinho";
    import {
        relatorioProdutosComEstoque,
        relatorioProdutosSemEstoque,
        relatorioPedidosPorCliente,
        relatorioQuantidadeVendidaPorProduto,
        relatorioPedidosPendentesPagamento
    } from "./relatorios";

    async function executarSistema() {
        try {
            console.log("=== PAPELARIA CRIATIVA ===");

            // 1. Cadastro ou localização do cliente
            let clientes = await listarClientesBanco();

            let cliente = clientes.find(
                (item) => item.email === "cliente.demo@papelaria.com"
            );

            if (!cliente) {
                cliente = await cadastrarClienteBanco(
                "Cliente Demonstração",
                "cliente.demo@papelaria.com",
                "52998224725"
    );
            }

            console.log("\n1. Cliente:");
            console.table([cliente]);

            // 2. Cadastro ou localização do produto
            let produtos = await listarProdutosBanco();

            let produto = produtos.find(
                (item) => item.nome === "Produto Demonstração"
            );

            if (!produto) {
                produto = await cadastrarProdutoBanco({
                    id: 0,
                    nome: "Produto Demonstração",
                    categoria: "Material escolar",
                    preco: 20,
                    estoque: 0
                });
            }

            console.log("\n2. Produto:");
            console.table([produto]);

            // 3. Entrada de estoque
            await registrarEntradaEstoqueBanco(produto.id, 10);

            console.log("\n3. Estoque após entrada:");
            console.table(await listarProdutosBanco());

            // 4. Criar pedido com sucesso
            const itens: ItemCarrinho[] = [
                { produtoId: produto.id, quantidade: 2 }
            ];

            console.log("\n4. Carrinho com subtotais:");
            console.table(await listarCarrinhoComSubtotais(itens));

            const pedidoId = await criarPedidoBanco(
                cliente.id,
                itens
            );

            console.log("Pedido criado:", pedidoId);
            console.log("Itens do pedido:");
            console.table(await buscarItensPedidoBanco(pedidoId));

            // 5. Testar pedido com estoque insuficiente
            console.log("\n5. Teste de estoque insuficiente:");

            try {
                await criarPedidoBanco(cliente.id, [
                    { produtoId: produto.id, quantidade: 999999 }
                ]);
            } catch (erro) {
                console.log("Erro esperado:", (erro as Error).message);
            }

            // 5. Testes de validação e erros tratados
        console.log("\n5. Testes de erros tratados:");

        try {
            await criarPedidoBanco(cliente.id, [
                { produtoId: produto.id, quantidade: 999999 }
            ]);
        } catch (erro) {
            console.log("Erro 1 (estoque insuficiente):", (erro as Error).message);
        }

        try {
            await criarPedidoBanco(999999, [
                { produtoId: produto.id, quantidade: 1 }
            ]);
        } catch (erro) {
            console.log("Erro 2 (cliente inexistente):", (erro as Error).message);
        }

        try {
            await registrarPagamentoBanco(pedidoId, 999999, "pix");
        } catch (erro) {
            console.log("Erro 3 (valor de pagamento inválido):", (erro as Error).message);
        }

            // 6. Cancelar pedido e devolver estoque
            console.log("\n6. Cancelamento do pedido:");

            await cancelarPedidoBanco(pedidoId);

            console.log("Pedido cancelado com sucesso.");
            console.table(await listarProdutosBanco());

            // 7. Criar outro pedido para registrar pagamento
            console.log("\n7. Novo pedido para pagamento:");

            const novoPedidoId = await criarPedidoBanco(
                cliente.id,
                [{ produtoId: produto.id, quantidade: 1 }]
            );

            const resultadoPedido = await conexao.query(
                "SELECT total FROM pedidos WHERE id = $1",
                [novoPedidoId]
            );

            const totalPedido = Number(resultadoPedido.rows[0].total);

            await registrarPagamentoBanco(
                novoPedidoId,
                totalPedido,
                "PIX"
            );

            console.log("Pagamento registrado com sucesso.");
            console.log("\nPagamentos cadastrados:");
            console.table(await listarPagamentosBanco());

            // 8. Listar pedidos e movimentações
            console.log("\n8. Pedidos cadastrados:");
            console.table(await listarPedidosBanco());

            console.log("\nMovimentações de estoque:");
            console.table(await listarMovimentacoesEstoqueBanco());

            // 9. Relatórios
            console.log("\n9. RELATÓRIOS");

            console.log("\nProdutos com estoque:");
            console.table(await relatorioProdutosComEstoque());

            console.log("\nProdutos sem estoque:");
            console.table(await relatorioProdutosSemEstoque());

            console.log("\nPedidos por cliente:");
            console.table(await relatorioPedidosPorCliente());

            console.log("\nQuantidade vendida por produto:");
            console.table(await relatorioQuantidadeVendidaPorProduto());

            console.log("\nPedidos pendentes de pagamento:");
            console.table(await relatorioPedidosPendentesPagamento());

            console.log("\n=== DEMONSTRAÇÃO CONCLUÍDA ===");

        } catch (erro) {
            console.error("Erro na execução:", (erro as Error).message);

        } finally {
            await conexao.end();
        }
    }

    executarSistema();
