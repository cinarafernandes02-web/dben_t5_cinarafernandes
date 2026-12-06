import { conexao } from "./config/database";

export async function registrarPagamentoBanco(
    pedidoId: number,
    valor: number,
    formaPagamento: string
): Promise<void> {

    if (!Number.isInteger(pedidoId) || pedidoId <= 0) {
        throw new Error("O ID do pedido deve ser um número inteiro positivo.");
    }

    if (!Number.isFinite(valor) || valor <= 0) {
        throw new Error("O valor do pagamento deve ser um número válido maior que zero.");
    }

    if (typeof formaPagamento !== "string") {
        throw new Error("A forma de pagamento deve ser informada como texto.");
    }

    const formasPermitidas = ["cartão", "boleto", "pix"];
    const forma = formaPagamento.trim().toLowerCase();

    if (!formasPermitidas.includes(forma)) {
        throw new Error("Forma de pagamento inválida. Use cartão, boleto ou pix.");
    }

    const pedido = await conexao.query(
        "SELECT id, total, status FROM pedidos WHERE id = $1",
        [pedidoId]
    );

    if (pedido.rowCount === 0) {
        throw new Error("Pedido não encontrado.");
    }

    if (pedido.rows[0].status === "cancelado") {
        throw new Error("Não é possível registrar pagamento para um pedido cancelado.");
    }

    if (Number(pedido.rows[0].total) !== valor) {
        throw new Error("O valor do pagamento deve ser igual ao total do pedido.");
    }

    const pagamentoExistente = await conexao.query(
        "SELECT id FROM pagamentos WHERE pedido_id = $1",
        [pedidoId]
    );

    if (pagamentoExistente.rowCount !== 0) {
        throw new Error("Este pedido já possui um pagamento registrado.");
    }

    await conexao.query(
        `INSERT INTO pagamentos
        (pedido_id, valor, forma_pagamento, status)
        VALUES ($1, $2, $3, $4)`,
        [pedidoId, valor, forma, "pendente"]
    );
}

export async function listarPagamentosBanco() {
    const resultado = await conexao.query(
        `SELECT
            pa.id,
            pa.pedido_id,
            pa.valor,
            pa.forma_pagamento,
            pa.status,
            pa.data_pagamento
        FROM pagamentos pa
        ORDER BY pa.id DESC`
    );

    return resultado.rows;
}