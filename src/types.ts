// Tipos básicos que serão usados nas próximas etapas do projeto.


export interface Produto {
    id: number;
    nome: string;
    categoria: string;
    preco: number;
    estoque: number;
}

export interface Cliente {
    id: number;
    nome: string;
    email: string;
    cpf: string;
}

export interface ItemCarrinho {
    produtoId: number;
    quantidade: number;
}

export interface Pedido {
    id: number;
    clienteId: number;
    itens: ItemCarrinho[];
    total: number;
    data: string;
}

// Classe que representa um produto
export class ProdutoModel implements Produto {
    constructor(
        public id: number,
        public nome: string,
        public categoria: string,
        public preco: number,
        public estoque: number
    ) {}

    calcularSubtotal(quantidade: number): number {
        return this.preco * quantidade;
    }
}
