
import { ItemCarrinho } from "./types";
import { buscarProdutoPorIdBanco } from "./produtos";

export async function calcularSubtotalItem(
    item: ItemCarrinho
): Promise<number> {
    const produto = await buscarProdutoPorIdBanco(item.produtoId);

    if (!produto) {
        throw new Error("Produto não encontrado.");
    }

    return produto.preco * item.quantidade;
}

export async function listarCarrinhoComSubtotais(
    itens: ItemCarrinho[]
) {
    const resultado = [];

    for (const item of itens) {
        const produto = await buscarProdutoPorIdBanco(item.produtoId);

        if (!produto) {
            throw new Error("Produto não encontrado.");
        }

        resultado.push({
            produto: produto.nome,
            quantidade: item.quantidade,
            precoUnitario: produto.preco,
            subtotal: produto.preco * item.quantidade
        });
    }

    return resultado;
}

export async function calcularTotalCarrinho(
    itens: ItemCarrinho[]
): Promise<number> {
    const subtotais = await listarCarrinhoComSubtotais(itens);

    return subtotais.reduce(
        (total, item) => total + item.subtotal,
        0
    );
}
