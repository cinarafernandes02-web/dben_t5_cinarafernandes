import { conexao } from "../config/database";
import {
    cadastrarProdutoBanco,
    removerProdutoBanco
} from "../produtos";
import {
    listarCarrinhoComSubtotais,
    calcularTotalCarrinho
} from "../carrinho";
import { ItemCarrinho } from "../types";

async function testarCarrinho() {
    let produtoTemporarioId: number | null = null;

    try {
        console.log("=== TESTE DO CARRINHO ===");

        // Cadastra um produto temporário.
        const produto = await cadastrarProdutoBanco({
            id: 0,
            nome: "Produto Teste Carrinho",
            categoria: "Testes",
            preco: 20,
            estoque: 5
        });

        produtoTemporarioId = produto.id;

        // Adiciona duas unidades ao carrinho.
        const itens: ItemCarrinho[] = [
            { produtoId: produto.id, quantidade: 2 }
        ];

        // Mostra o subtotal de cada produto.
        console.log("\n1. Produtos e subtotais:");
        const subtotais = await listarCarrinhoComSubtotais(itens);
        console.table(subtotais);

        // Calcula o total geral.
        console.log("\n2. Total geral:");
        const total = await calcularTotalCarrinho(itens);
        console.log("Total da compra: R$", total.toFixed(2));

        // Confere os valores esperados.
        if (subtotais[0].subtotal === 40 && total === 40) {
            console.log("\nTeste aprovado!");
        } else {
            console.log("\nERRO: os valores calculados estão incorretos.");
        }

    } catch (erro) {
        console.error("Erro no teste:", (erro as Error).message);

    } finally {
        try {
            if (produtoTemporarioId !== null) {
                await removerProdutoBanco(produtoTemporarioId);
                console.log("Produto temporário removido.");
            }
        } finally {
            await conexao.end();
        }
    }
}

testarCarrinho();
