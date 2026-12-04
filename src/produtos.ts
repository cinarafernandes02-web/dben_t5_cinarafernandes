import { Produto, ProdutoModel } from "./types";
import { conexao } from "./config/database";

// Dados iniciais de produtos da papelaria.
let produtos: Produto[] = [
  new ProdutoModel(1, "Caderno", "Cadernos", 20, 10),
  new ProdutoModel(2, "Caneta azul", "Canetas", 3, 30),
  new ProdutoModel(3, "Lápis", "Lápis", 2, 25),
  new ProdutoModel(4, "Marca-texto", "Canetas", 5, 12)
];

// Mostra todos os produtos.
export function listarProdutos(): Produto[] {
  return produtos;
}

// Calcula o subtotal de um produto inicial.
export function calcularSubtotalProduto(
  id: number,
  quantidade: number
): number {
  const produto = produtos.find((item) => item.id === id);

  if (!produto) {
    throw new Error("Produto não encontrado.");
  }

  if (!Number.isInteger(quantidade) || quantidade <= 0) {
    throw new Error("A quantidade deve ser um número inteiro maior que zero.");
  }

  if (!(produto instanceof ProdutoModel)) {
    throw new Error("Produto não utiliza o modelo esperado.");
  }

  return produto.calcularSubtotal(quantidade);
}

// Procura um produto pelo ID.
export function buscarProdutoPorId(id: number): Produto | undefined {
  return produtos.find((produto) => produto.id === id);
}

// Procura produtos que tenham parte do nome informado.
export function buscarProdutoPorNome(nome: string): Produto[] {
  return produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(nome.toLowerCase())
  );
}

// Mostra produtos de uma categoria.
export function filtrarPorCategoria(categoria: string): Produto[] {
  return produtos.filter((produto) =>
    produto.categoria.toLowerCase() === categoria.toLowerCase()
  );
}

// Cadastra um produto depois de validar os dados.
export function cadastrarProduto(novoProduto: Produto): void {
  if (produtos.some((produto) => produto.id === novoProduto.id)) {
    throw new Error("Já existe um produto com esse ID.");
  }

  if (novoProduto.nome.trim() === "") {
    throw new Error("O nome não pode ficar vazio.");
  }

  if (novoProduto.categoria.trim() === "") {
    throw new Error("A categoria não pode ficar vazia.");
  }

  if (!Number.isFinite(novoProduto.preco) || novoProduto.preco <= 0) {
    throw new Error("O preço deve ser um número válido maior que zero.");
  }

  if (!Number.isInteger(novoProduto.estoque) || novoProduto.estoque < 0) {
    throw new Error("O estoque deve ser um número inteiro igual ou maior que zero.");
  }

  produtos.push(novoProduto);
}

// Atualiza os dados de um produto existente.
export function atualizarProduto(id: number, novosDados: Produto): void {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("O ID do produto deve ser um número inteiro maior que zero.");
  }

  const indice = produtos.findIndex((produto) => produto.id === id);

  if (indice === -1) {
    throw new Error("Produto não encontrado.");
  }

  if (novosDados.nome.trim() === "") {
    throw new Error("O nome não pode ficar vazio.");
  }

  if (novosDados.categoria.trim() === "") {
    throw new Error("A categoria não pode ficar vazia.");
  }

  if (!Number.isFinite(novosDados.preco) || novosDados.preco <= 0) {
    throw new Error("O preço deve ser um número válido maior que zero.");
  }

  if (!Number.isInteger(novosDados.estoque) || novosDados.estoque < 0) {
    throw new Error("O estoque deve ser um número inteiro igual ou maior que zero.");
  }

  // O ID original é mantido para não alterar o identificador.
  produtos[indice] = { ...novosDados, id };
}

// Remove um produto pelo ID.
export function removerProduto(id: number): void {
  const existe = produtos.some((produto) => produto.id === id);

  if (!existe) {
    throw new Error("Produto não encontrado.");
  }

  produtos = produtos.filter((produto) => produto.id !== id);
}

// Lista os produtos cadastrados no banco.
export async function listarProdutosBanco(): Promise<Produto[]> {
  const resultado = await conexao.query(
    "SELECT id, nome, categoria, preco, estoque FROM produtos ORDER BY id"
  );

  return resultado.rows.map((produto) => ({
    ...produto,
    preco: Number(produto.preco)
  }));
}

// Busca um produto pelo ID.
export async function buscarProdutoPorIdBanco(
  id: number
): Promise<Produto | null> {
  const resultado = await conexao.query(
    "SELECT id, nome, categoria, preco, estoque FROM produtos WHERE id = $1",
    [id]
  );

  if (resultado.rows.length === 0) {
    return null;
  }

  return {
    ...resultado.rows[0],
    preco: Number(resultado.rows[0].preco)
  };
}

// Filtra produtos por categoria.
export async function filtrarPorCategoriaBanco(
  categoria: string
): Promise<Produto[]> {
  const resultado = await conexao.query(
    "SELECT id, nome, categoria, preco, estoque FROM produtos WHERE LOWER(categoria) = LOWER($1)",
    [categoria]
  );

  return resultado.rows.map((produto) => ({
    ...produto,
    preco: Number(produto.preco)
  }));
}

// Cadastra um produto no banco.
export async function cadastrarProdutoBanco(
  produto: Produto
): Promise<Produto> {

  if (produto.nome.trim() === "") {
    throw new Error("O nome não pode ficar vazio.");
  }

  if (produto.categoria.trim() === "") {
    throw new Error("A categoria não pode ficar vazia.");
  }

  if (!Number.isFinite(produto.preco) || produto.preco <= 0) {
    throw new Error("O preço deve ser um número válido maior que zero.");
  }

  if (!Number.isInteger(produto.estoque) || produto.estoque < 0) {
    throw new Error("O estoque deve ser um número inteiro igual ou maior que zero.");
  }

  const resultado = await conexao.query(
    "INSERT INTO produtos (nome, categoria, preco, estoque) VALUES ($1, $2, $3, $4) RETURNING id, nome, categoria, preco, estoque",
    [produto.nome.trim(), produto.categoria.trim(), produto.preco, produto.estoque]
  );

  return {
    ...resultado.rows[0],
    preco: Number(resultado.rows[0].preco)
  };
}

// Atualiza um produto no banco.
export async function atualizarProdutoBanco(
  id: number,
  produto: Produto
): Promise<Produto> {

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("O ID do produto deve ser um número inteiro maior que zero.");
  }

  if (produto.nome.trim() === "") {
    throw new Error("O nome não pode ficar vazio.");
  }

  if (produto.categoria.trim() === "") {
    throw new Error("A categoria não pode ficar vazia.");
  }

  if (!Number.isFinite(produto.preco) || produto.preco <= 0) {
    throw new Error("O preço deve ser um número válido maior que zero.");
  }

  if (!Number.isInteger(produto.estoque) || produto.estoque < 0) {
    throw new Error("O estoque deve ser um número inteiro igual ou maior que zero.");
  }

  const resultado = await conexao.query(
    "UPDATE produtos SET nome = $1, categoria = $2, preco = $3, estoque = $4 WHERE id = $5 RETURNING id, nome, categoria, preco, estoque",
    [produto.nome.trim(), produto.categoria.trim(), produto.preco, produto.estoque, id]
  );

  if (resultado.rows.length === 0) {
    throw new Error("Produto não encontrado.");
  }

  return {
    ...resultado.rows[0],
    preco: Number(resultado.rows[0].preco)
  };
}

// Remove um produto pelo ID.
export async function removerProdutoBanco(id: number): Promise<void> {

  const resultado = await conexao.query(
    "DELETE FROM produtos WHERE id = $1 RETURNING id",
    [id]
  );

  if (resultado.rows.length === 0) {
    throw new Error("Produto não encontrado.");
  }
}
