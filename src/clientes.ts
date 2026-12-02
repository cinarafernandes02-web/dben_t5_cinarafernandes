
import { Cliente } from "./types";
import { conexao } from "./config/database";

// Três clientes iniciais para facilitar os testes.
export const clientes: Cliente[] = [
    { id: 1, nome: "Ana Souza", email: "ana@email.com", cpf: "11111111111" },
    { id: 2, nome: "Bruno Lima", email: "bruno@email.com", cpf: "22222222222" },
    { id: 3, nome: "Carla Mendes", email: "carla@email.com", cpf: "33333333333" }
];

// Lista os clientes cadastrados no banco.
export async function listarClientesBanco(): Promise<Cliente[]> {
    const resultado = await conexao.query(
        "SELECT id, nome, email, cpf FROM clientes ORDER BY id"
    );

    return resultado.rows;
}

// Cadastra um novo cliente no banco.
export async function cadastrarClienteBanco(
    nome: string,
    email: string,
    cpf: string
): Promise<Cliente> {

    if (nome.trim() === "") {
        throw new Error("O nome do cliente não pode ficar vazio.");
    }

    if (email.trim() === "") {
        throw new Error("O email do cliente não pode ficar vazio.");
    }

    if (cpf.trim() === "") {
        throw new Error("O CPF do cliente não pode ficar vazio.");
    }

    const cpfNormalizado = cpf.replace(/\D/g, "");

    if (cpfNormalizado.length !== 11) {
        throw new Error("O CPF deve conter 11 números.");
    }

    const cpfExistente = await conexao.query(
        "SELECT id FROM clientes WHERE cpf = $1",
        [cpfNormalizado]
    );

    if (cpfExistente.rows.length > 0) {
        throw new Error("Já existe um cliente cadastrado com esse CPF.");
    }

    const emailNormalizado = email.trim().toLowerCase();

    const clienteExistente = await conexao.query(
        "SELECT id FROM clientes WHERE email = $1",
        [emailNormalizado]
    );

    if (clienteExistente.rows.length > 0) {
        throw new Error("Já existe um cliente com esse email.");
    }

    const resultado = await conexao.query(
        `INSERT INTO clientes (nome, email, cpf)
         VALUES ($1, $2, $3)
         RETURNING id, nome, email, cpf`,
        [nome.trim(), emailNormalizado, cpfNormalizado]
    );

    return resultado.rows[0];
}

// Busca um cliente pelo ID.
export async function buscarClientePorIdBanco(
    id: number
): Promise<Cliente | null> {

    const resultado = await conexao.query(
        "SELECT id, nome, email, cpf FROM clientes WHERE id = $1",
        [id]
    );

    if (resultado.rows.length === 0) {
        return null;
    }

    return resultado.rows[0];
}

// Atualiza os dados de um cliente.
export async function atualizarClienteBanco(
    id: number,
    nome: string,
    email: string,
    cpf: string
): Promise<Cliente> {

    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("O ID do cliente deve ser um número inteiro positivo.");
    }

    if (nome.trim() === "") {
        throw new Error("O nome do cliente não pode ficar vazio.");
    }

    if (email.trim() === "") {
        throw new Error("O email do cliente não pode ficar vazio.");
    }

    if (cpf.trim() === "") {
        throw new Error("O CPF do cliente não pode ficar vazio.");
    }

    const cpfNormalizado = cpf.replace(/\D/g, "");

    if (cpfNormalizado.length !== 11) {
        throw new Error("O CPF deve conter 11 números.");
    }

    const clienteExistente = await conexao.query(
        "SELECT id FROM clientes WHERE id = $1",
        [id]
    );

    if (clienteExistente.rows.length === 0) {
        throw new Error("Cliente não encontrado.");
    }

    const cpfExistente = await conexao.query(
        "SELECT id FROM clientes WHERE cpf = $1 AND id <> $2",
        [cpfNormalizado, id]
    );

    if (cpfExistente.rows.length > 0) {
        throw new Error("Já existe outro cliente cadastrado com esse CPF.");
    }

    const emailNormalizado = email.trim().toLowerCase();

    const emailExistente = await conexao.query(
        "SELECT id FROM clientes WHERE email = $1 AND id <> $2",
        [emailNormalizado, id]
    );

    if (emailExistente.rows.length > 0) {
        throw new Error("Esse email já está sendo utilizado por outro cliente.");
    }

    const resultado = await conexao.query(
        `UPDATE clientes
         SET nome = $1, email = $2, cpf = $3
         WHERE id = $4
         RETURNING id, nome, email, cpf`,
        [nome.trim(), emailNormalizado, cpfNormalizado, id]
    );

    return resultado.rows[0];
}

// Remove um cliente pelo ID.
export async function removerClienteBanco(id: number): Promise<void> {

    const clienteExistente = await conexao.query(
        "SELECT id FROM clientes WHERE id = $1",
        [id]
    );

    if (clienteExistente.rows.length === 0) {
        throw new Error("Cliente não encontrado.");
    }

    await conexao.query(
        "DELETE FROM clientes WHERE id = $1",
        [id]
    );
}
