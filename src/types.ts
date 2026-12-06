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

// Classe que representa um cliente
export class ClienteModel implements Cliente {
    constructor(
        public id: number,
        public nome: string,
        public email: string,
        public cpf: string
    ) {}

    obterResumo(): string {
        return `${this.nome} (CPF: ${this.cpf}) - ${this.email}`;
    }
}

// Classe que representa um pedido
export class PedidoModel implements Pedido {
    constructor(
        public id: number,
        public clienteId: number,
        public itens: ItemCarrinho[],
        public total: number,
        public data: string
    ) {}

    quantidadeTotalItens(): number {
        return this.itens.reduce((soma, item) => soma + item.quantidade, 0);
    }
}
