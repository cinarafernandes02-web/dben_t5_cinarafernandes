
import { conexao } from "./config/database";

// 1. Produtos com estoque disponível
export async function relatorioProdutosComEstoque() {
    const resultado = await conexao.query(
        `SELECT id, nome, categoria, preco, estoque
         FROM produtos
         WHERE estoque > 0
         ORDER BY nome
         LIMIT 5`
    );

    return resultado.rows;
}

// 2. Produtos sem estoque
export async function relatorioProdutosSemEstoque() {
    const resultado = await conexao.query(
        `SELECT id, nome, categoria, preco, estoque
         FROM produtos
         WHERE estoque = 0
         ORDER BY nome`
    );

    return resultado.rows;
}


 // 3. Total de pedidos e valor gasto por cliente

export async function relatorioPedidosPorCliente() {
    const resultado = await conexao.query(
        `SELECT
            c.id,
            c.nome AS cliente,
            COUNT(p.id) FILTER (
                WHERE p.status <> 'cancelado'
            ) AS total_pedidos,
            COALESCE(
                SUM(p.total) FILTER (
                    WHERE p.status <> 'cancelado'
                ), 0
            ) AS valor_total
         FROM clientes c
         LEFT JOIN pedidos p ON c.id = p.cliente_id
         GROUP BY c.id, c.nome
         ORDER BY valor_total DESC`
    );

    return resultado.rows;
}



 // 4. Quantidade vendida por produto

export async function relatorioQuantidadeVendidaPorProduto() {
    const resultado = await conexao.query(
        `SELECT
            p.id,
            p.nome AS produto,
            COALESCE(
                SUM(
                    CASE
                        WHEN pe.status <> 'cancelado'
                        THEN i.quantidade
                        ELSE 0
                    END
                ), 0
            ) AS quantidade_vendida
         FROM produtos p
         LEFT JOIN itens_pedido i ON p.id = i.produto_id
         LEFT JOIN pedidos pe ON i.pedido_id = pe.id
         GROUP BY p.id, p.nome
         ORDER BY quantidade_vendida DESC`
    );

    return resultado.rows;
}


 // 5. Pedidos pendentes de pagamento
export async function relatorioPedidosPendentesPagamento() {
    const resultado = await conexao.query(
        `SELECT
            p.id AS pedido,
            c.nome AS cliente,
            p.data_pedido,
            p.total,
            COALESCE(pa.status, 'sem pagamento') AS status_pagamento
         FROM pedidos p
         INNER JOIN clientes c ON p.cliente_id = c.id
         LEFT JOIN pagamentos pa ON p.id = pa.pedido_id
         WHERE p.status <> 'cancelado'
             AND (pa.id IS NULL OR pa.status = 'pendente')
         ORDER BY p.data_pedido DESC`
    );

    return resultado.rows;
}
