
import { conexao } from "../config/database";
import {
    relatorioProdutosComEstoque,
    relatorioProdutosSemEstoque,
    relatorioPedidosPorCliente,
    relatorioQuantidadeVendidaPorProduto,
    relatorioPedidosPendentesPagamento
} from "../relatorios";

async function testarRelatorios() {
    try {
        console.log("\nPRODUTOS COM ESTOQUE:");
        console.table(await relatorioProdutosComEstoque());

        console.log("\nPRODUTOS SEM ESTOQUE:");
        console.table(await relatorioProdutosSemEstoque());

        console.log("\nPEDIDOS POR CLIENTE:");
        console.table(await relatorioPedidosPorCliente());

        console.log("\nQUANTIDADE VENDIDA POR PRODUTO:");
        console.table(await relatorioQuantidadeVendidaPorProduto());

        console.log("\nPEDIDOS PENDENTES DE PAGAMENTO:");
        console.table(await relatorioPedidosPendentesPagamento());

    } catch (erro) {
        console.error("Erro:", (erro as Error).message);
    } finally {
        await conexao.end();
    }
}

testarRelatorios();

