
import { Cliente } from "./types";
import { conexao } from "./config/database";

// Três clientes iniciais para facilitar os testes.
export const clientes: Cliente[] = [
  { id: 1, nome: "Ana Souza", email: "ana@email.com" },
  { id: 2, nome: "Bruno Lima", email: "bruno@email.com" },
  { id: 3, nome: "Carla Mendes", email: "carla@email.com" }
];

// Lista os clientes cadastrados no banco.
export async function listarClientesBanco(): Promise<Cliente[]> {
    const resultado = await conexao.query(
        "SELECT id, nome, email FROM clientes ORDER BY id"
    );

    return resultado.rows;
}

// Cadastra um novo cliente no banco.
export async function cadastrarClienteBanco(
    nome: string,
    email: string
   ): Promise<Cliente> {

    if (nome.trim() === "") {
        throw new Error("O nome do cliente não pode ficar vazio.");
    }

    if (email.trim() === "") {
        throw new Error("O email do cliente não pode ficar vazio.");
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
        "INSERT INTO clientes (nome, email) VALUES ($1, $2) RETURNING id, nome, email",
        [nome.trim(), emailNormalizado]
    );

    return resultado.rows[0];
}

export async function buscarClientePorIdBanco(
    id: number
): Promise<Cliente | null> {

    const resultado = await conexao.query(
        "SELECT id, nome, email FROM clientes WHERE id = $1",
        [id]
    );

    if (resultado.rows.length === 0) {
        return null;
    }

    return resultado.rows[0];
}

export async function atualizarClienteBanco(
    id: number,
    nome: string,
    email: string
): Promise<Cliente> {

    if (nome.trim() === "") {
        throw new Error("O nome do cliente não pode ficar vazio.");
    }

    if (email.trim() === "") {
        throw new Error("O email do cliente não pode ficar vazio.");
    }

    const clienteExistente = await conexao.query(
        "SELECT id FROM clientes WHERE id = $1",
        [id]
    );

    if (clienteExistente.rows.length === 0) {
        throw new Error("Cliente não encontrado.");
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
        "UPDATE clientes SET nome = $1, email = $2 WHERE id = $3 RETURNING id, nome, email",
        [nome.trim(), emailNormalizado, id]
    );

    return resultado.rows[0];
}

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
