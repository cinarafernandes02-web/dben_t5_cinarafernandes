
import { conexao } from "../config/database";
import {
    cadastrarProdutoBanco,
    atualizarProdutoBanco,
    removerProdutoBanco
} from "../produtos";

async function testarProdutos() {
    let produtoTemporarioId: number | null = null;

    try {
        console.log("=== TESTES DE PRODUTOS ===");

        // Teste 1: preço inválido.
        console.log("\n1. Teste de preço inválido:");

        try {
            await cadastrarProdutoBanco({
                id: 0,
                nome: "Produto Teste",
                categoria: "Material escolar",
                preco: 0,
                estoque: 5
            });

            console.log("ERRO: o cadastro não deveria ter sido permitido.");

        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        // Teste 2: estoque inválido.
        console.log("\n2. Teste de estoque inválido:");

        try {
            await cadastrarProdutoBanco({
                id: 0,
                nome: "Produto Teste",
                categoria: "Material escolar",
                preco: 10,
                estoque: 1.5
            });

            console.log("ERRO: o cadastro não deveria ter sido permitido.");

        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        // Teste 3: categoria vazia.
        console.log("\n3. Teste de categoria vazia:");

        try {
            await cadastrarProdutoBanco({
                id: 0,
                nome: "Produto Teste",
                categoria: "   ",
                preco: 10,
                estoque: 5
            });

            console.log("ERRO: o cadastro não deveria ter sido permitido.");

        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        // Cria um produto temporário para testar atualização.
        const produto = await cadastrarProdutoBanco({
            id: 0,
            nome: "Produto Temporário",
            categoria: "Testes",
            preco: 15,
            estoque: 5
        });

        produtoTemporarioId = produto.id;

        // Teste 4: ID inválido na atualização.
        console.log("\n4. Teste de ID inválido:");

        try {
            await atualizarProdutoBanco(0, produto);

            console.log("ERRO: a atualização não deveria ter sido permitida.");

        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        // Teste 5: categoria vazia na atualização.
        console.log("\n5. Teste de categoria vazia na atualização:");

        try {
            await atualizarProdutoBanco(produto.id, {
                ...produto,
                categoria: "   "
            });

            console.log("ERRO: a atualização não deveria ter sido permitida.");

        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        console.log("\nTestes concluídos.");

    } catch (erro) {
        console.error("Erro:", (erro as Error).message);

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

testarProdutos();
