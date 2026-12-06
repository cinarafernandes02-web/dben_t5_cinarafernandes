import { conexao } from "../config/database";
import { registrarPagamentoBanco } from "../pagamentos";

async function testarPagamentos() {
    try {
        console.log("=== TESTES DE PAGAMENTOS ===");

        console.log("\n1. Teste de ID inválido:");

        try {
            await registrarPagamentoBanco(0, 20, "pix");
        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        console.log("\n2. Teste de valor inválido:");

        try {
            await registrarPagamentoBanco(1, 0, "pix");
        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        console.log("\n3. Teste de forma de pagamento inválida:");

        try {
            await registrarPagamentoBanco(1, 20, "dinheiro");
        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

    } catch (erro) {
        console.error("Erro:", (erro as Error).message);

    } finally {
        await conexao.end();
    }
}

testarPagamentos();