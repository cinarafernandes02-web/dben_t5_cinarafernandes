import { conexao } from "./config/database";
import { ItemCarrinho } from "./types";

export async function criarPedidoBanco(
    clienteId: number,
    itens: ItemCarrinho[]
): Promise<number> {

    if (itens.length === 0) {
        throw new Error("O pedido precisa ter pelo menos um produto.");
    }

    if (!Number.isInteger(clienteId) || clienteId <= 0) {
        throw new Error("O ID do cliente deve ser um número inteiro maior que zero.");
    }

    const banco = await conexao.connect();

    try {
        await banco.query("BEGIN");

        const clienteExiste = await banco.query(
            "SELECT id FROM clientes WHERE id = $1",
            [clienteId]
        );

        if (clienteExiste.rowCount === 0) {
            throw new Error("Cliente não encontrado.");
        }

        const pedido = await banco.query(
            "INSERT INTO pedidos (cliente_id, status, total) VALUES ($1, $2, $3) RETURNING id",
            [clienteId, "pendente", 0]
        );

        const pedidoId = pedido.rows[0].id;
        let total = 0;

        for (const item of itens) {

            if (!Number.isInteger(item.produtoId) || item.produtoId <= 0) {
                throw new Error("O ID do produto deve ser um número inteiro maior que zero.");
            }

            if (!Number.isInteger(item.quantidade) || item.quantidade <= 0) {
                throw new Error("Quantidade inválida no pedido.");
            }

            const produto = await banco.query(
                "SELECT id, nome, preco, estoque FROM produtos WHERE id = $1 FOR UPDATE",
                [item.produtoId]
            );

            if (produto.rowCount === 0) {
                throw new Error("Produto não encontrado.");
            }

            const dadosProduto = produto.rows[0];

            if (dadosProduto.estoque < item.quantidade) {
                throw new Error(`Estoque insuficiente para ${dadosProduto.nome}.`);
            }

            const subtotal = Number(dadosProduto.preco) * item.quantidade;
            total += subtotal;

            await banco.query(
                "INSERT INTO itens_pedido (pedido_id, produto_id, quantidade, preco_unitario) VALUES ($1, $2, $3, $4)",
                [pedidoId, item.produtoId, item.quantidade, dadosProduto.preco]
            );

            await banco.query(
                "UPDATE produtos SET estoque = estoque - $1 WHERE id = $2",
                [item.quantidade, item.produtoId]
            );

            await banco.query(
                "INSERT INTO estoque (produto_id, tipo, quantidade) VALUES ($1, $2, $3)",
                [item.produtoId, "saida", item.quantidade]
            );
        }

        await banco.query(
            "UPDATE pedidos SET total = $1 WHERE id = $2",
            [total, pedidoId]
        );

        await banco.query("COMMIT");

        return pedidoId;

    } catch (erro) {
        await banco.query("ROLLBACK");
        throw erro;

    } finally {
        banco.release();
    }
}

export async function listarPedidosBanco() {
    const resultado = await conexao.query(
        `SELECT
            p.id,
            c.nome AS cliente,
            p.data_pedido,
            p.status,
            p.total
        FROM pedidos p
        INNER JOIN clientes c ON p.cliente_id = c.id
        ORDER BY p.id DESC`
    );

    return resultado.rows;
}

export async function buscarItensPedidoBanco(pedidoId: number) {

    if (!Number.isInteger(pedidoId) || pedidoId <= 0) {
        throw new Error("O ID do pedido deve ser um número inteiro maior que zero.");
    }

    const resultado = await conexao.query(
        `SELECT
            i.id,
            p.nome AS produto,
            i.quantidade,
            i.preco_unitario,
            (i.quantidade * i.preco_unitario) AS subtotal
        FROM itens_pedido i
        INNER JOIN produtos p ON i.produto_id = p.id
        WHERE i.pedido_id = $1`,
        [pedidoId]
    );

    return resultado.rows;
}

export async function cancelarPedidoBanco(
    pedidoId: number
): Promise<void> {

    if (!Number.isInteger(pedidoId) || pedidoId <= 0) {
        throw new Error("O ID do pedido deve ser um número inteiro maior que zero.");
    }

    const banco = await conexao.connect();

    try {
        await banco.query("BEGIN");

        const pedido = await banco.query(
            "SELECT id, status FROM pedidos WHERE id = $1 FOR UPDATE",
            [pedidoId]
        );

        if (pedido.rowCount === 0) {
            throw new Error("Pedido não encontrado.");
        }

        if (pedido.rows[0].status === "cancelado") {
            throw new Error("Este pedido já está cancelado.");
        }

        const itens = await banco.query(
            "SELECT produto_id, quantidade FROM itens_pedido WHERE pedido_id = $1",
            [pedidoId]
        );

        for (const item of itens.rows) {
            await banco.query(
                "UPDATE produtos SET estoque = estoque + $1 WHERE id = $2",
                [item.quantidade, item.produto_id]
            );

            await banco.query(
                "INSERT INTO estoque (produto_id, tipo, quantidade) VALUES ($1, $2, $3)",
                [item.produto_id, "entrada", item.quantidade]
            );
        }

        await banco.query(
            "UPDATE pedidos SET status = $1 WHERE id = $2",
            ["cancelado", pedidoId]
        );

        await banco.query("COMMIT");

    } catch (erro) {
        await banco.query("ROLLBACK");
        throw erro;

    } finally {
        banco.release();
    }
}