    -- Tabela de clientes
    CREATE TABLE clientes (
        id SERIAL PRIMARY KEY,
        nome VARCHAR NOT NULL,
        email VARCHAR NOT NULL UNIQUE,
        cpf VARCHAR(11) NOT NULL UNIQUE
    );

    -- Tabela de produtos
    CREATE TABLE produtos (
        id SERIAL PRIMARY KEY,
        nome VARCHAR NOT NULL,
        categoria VARCHAR NOT NULL,
        preco NUMERIC NOT NULL CHECK (preco >= 0),
        estoque INTEGER NOT NULL DEFAULT 0 CHECK (estoque >= 0)
    );

    -- Tabela de pedidos
    CREATE TABLE pedidos (
        id SERIAL PRIMARY KEY,
        cliente_id INTEGER NOT NULL,
        data_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status VARCHAR NOT NULL,
        total NUMERIC NOT NULL DEFAULT 0,

        CONSTRAINT pedidos_cliente_id_fkey
            FOREIGN KEY (cliente_id)
            REFERENCES clientes(id)
    );

    -- Tabela de movimentações de estoque
    CREATE TABLE estoque (
        id SERIAL PRIMARY KEY,
        produto_id INTEGER NOT NULL,
        tipo VARCHAR NOT NULL,
        quantidade INTEGER NOT NULL,
        data_movimentacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

        CONSTRAINT estoque_produto_id_fkey
            FOREIGN KEY (produto_id)
            REFERENCES produtos(id)
    );

    -- Tabela de itens dos pedidos
    CREATE TABLE itens_pedido (
        id SERIAL PRIMARY KEY,
        pedido_id INTEGER NOT NULL,
        produto_id INTEGER NOT NULL,
        quantidade INTEGER NOT NULL,
        preco_unitario NUMERIC NOT NULL,

        CONSTRAINT itens_pedido_pedido_id_fkey
            FOREIGN KEY (pedido_id)
            REFERENCES pedidos(id),

        CONSTRAINT itens_pedido_produto_id_fkey
            FOREIGN KEY (produto_id)
            REFERENCES produtos(id)
    );

    -- Tabela de pagamentos
    CREATE TABLE pagamentos (
        id SERIAL PRIMARY KEY,
        pedido_id INTEGER NOT NULL UNIQUE,
        valor NUMERIC NOT NULL,
        forma_pagamento VARCHAR NOT NULL,
        status VARCHAR NOT NULL,
        data_pagamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

        CONSTRAINT pagamentos_pedido_id_fkey
            FOREIGN KEY (pedido_id)
            REFERENCES pedidos(id)
    );