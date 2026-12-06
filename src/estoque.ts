
import { conexao } from "./config/database";

export async function registrarEntradaEstoqueBanco(
    produtoId: number,
    quantidade: number
): Promise<void> {

    if (!Number.isInteger(produtoId) || produtoId <= 0) {
        throw new Error("O ID do produto deve ser um número inteiro maior que zero.");
    }

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        throw new Error("A quantidade deve ser um número inteiro maior que zero.");
    }

    const banco = await conexao.connect();

    try {
        await banco.query("BEGIN");

        const produto = await banco.query(
            "UPDATE produtos SET estoque = estoque + $1 WHERE id = $2 RETURNING id",
            [quantidade, produtoId]
        );

        if (produto.rowCount === 0) {
            throw new Error("Produto não encontrado.");
        }

        await banco.query(
            "INSERT INTO estoque (produto_id, tipo, quantidade) VALUES ($1, $2, $3)",
            [produtoId, "entrada", quantidade]
        );

        await banco.query("COMMIT");

    } catch (erro) {
        await banco.query("ROLLBACK");
        throw erro;

    } finally {
        banco.release();
    }
}

export async function registrarSaidaEstoqueBanco(
    produtoId: number,
    quantidade: number
): Promise<void> {

    if (!Number.isInteger(produtoId) || produtoId <= 0) {
        throw new Error("O ID do produto deve ser um número inteiro maior que zero.");
    }

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        throw new Error("A quantidade deve ser um número inteiro maior que zero.");
    }

    const banco = await conexao.connect();

    try {
        await banco.query("BEGIN");

        const produto = await banco.query(
            "UPDATE produtos SET estoque = estoque - $1 WHERE id = $2 AND estoque >= $1 RETURNING id",
            [quantidade, produtoId]
        );

        if (produto.rowCount === 0) {
            throw new Error("Produto não encontrado ou estoque insuficiente.");
        }

        await banco.query(
            "INSERT INTO estoque (produto_id, tipo, quantidade) VALUES ($1, $2, $3)",
            [produtoId, "saida", quantidade]
        );

        await banco.query("COMMIT");

    } catch (erro) {
        await banco.query("ROLLBACK");
        throw erro;

    } finally {
        banco.release();
    }
}

export async function listarMovimentacoesEstoqueBanco() {
    const resultado = await conexao.query(
        `SELECT
            e.id,
            e.produto_id,
            p.nome AS produto,
            e.tipo,
            e.quantidade,
            e.data_movimentacao
        FROM estoque e
        INNER JOIN produtos p ON e.produto_id = p.id
        ORDER BY e.data_movimentacao DESC`
    );

    return resultado.rows;
}

// Consulta a quantidade atual em estoque de um produto.
export async function consultarEstoqueProdutoBanco(
    produtoId: number
): Promise<number> {
    if (!Number.isInteger(produtoId) || produtoId <= 0) {
        throw new Error("O ID do produto deve ser um número inteiro maior que zero.");
    }

    const resultado = await conexao.query(
        "SELECT estoque FROM produtos WHERE id = $1",
        [produtoId]
    );

    if (resultado.rows.length === 0) {
        throw new Error("Produto não encontrado.");
    }

    return resultado.rows[0].estoque;
}

// Lista todos os produtos com suas respectivas quantidades em estoque.
export async function listarProdutosComEstoqueBanco() {
    const resultado = await conexao.query(
        "SELECT id, nome, categoria, estoque FROM produtos ORDER BY id"
    );

    return resultado.rows;
}