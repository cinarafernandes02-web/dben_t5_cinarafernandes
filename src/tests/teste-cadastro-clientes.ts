
import { conexao } from "../config/database";
import {
    cadastrarClienteBanco,
    atualizarClienteBanco,
    removerClienteBanco
} from "../clientes";

async function testarCadastroClientes() {
    let clienteTemporarioId: number | null = null;

    try {
        console.log("=== TESTES DE CLIENTES ===");

        // Teste 1: CPF duplicado no cadastro.
        console.log("\n1. Teste de CPF duplicado:");

        try {
            await cadastrarClienteBanco(
                "Outro Cliente",
                "outro.teste@papelaria.com",
                "52998224725"
            );

            console.log("ERRO: o cadastro não deveria ter sido permitido.");

        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        // Teste 2: CPF com quantidade incorreta.
        console.log("\n2. Teste de CPF com quantidade incorreta:");

        try {
            await cadastrarClienteBanco(
                "Cliente CPF Inválido",
                "cpf.invalido@papelaria.com",
                "12345"
            );

            console.log("ERRO: o cadastro não deveria ter sido permitido.");

        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        // Teste 3: e-mail duplicado no cadastro.
        console.log("\n3. Teste de e-mail duplicado:");

        try {
            await cadastrarClienteBanco(
                "Cliente E-mail Duplicado",
                "cliente.demo@papelaria.com",
                "12312312399"
            );

            console.log("ERRO: o cadastro não deveria ter sido permitido.");

        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        // Cria um cliente temporário para testar atualizações.
        const cliente = await cadastrarClienteBanco(
            "Cliente Teste Atualização",
            "teste.atualizacao@papelaria.com",
            "98765432100"
        );

        clienteTemporarioId = cliente.id;

        // Teste 4: atualizar mantendo o próprio CPF e e-mail.
        console.log("\n4. Atualização mantendo o próprio CPF e e-mail:");

        const clienteAtualizado = await atualizarClienteBanco(
            cliente.id,
            "Cliente Teste Atualizado",
            "teste.atualizacao@papelaria.com",
            "98765432100"
        );

        console.table([clienteAtualizado]);

        // Teste 5: tentar utilizar CPF de outro cliente.
        console.log("\n5. Teste de CPF pertencente a outro cliente:");

        try {
            await atualizarClienteBanco(
                cliente.id,
                "Cliente Teste Atualizado",
                "teste.atualizacao@papelaria.com",
                "52998224725"
            );

            console.log("ERRO: a atualização não deveria ter sido permitida.");

        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        // Teste 6: tentar utilizar e-mail de outro cliente.
        console.log("\n6. Teste de e-mail pertencente a outro cliente:");

        try {
            await atualizarClienteBanco(
                cliente.id,
                "Cliente Teste Atualizado",
                "cliente.demo@papelaria.com",
                "98765432100"
            );

            console.log("ERRO: a atualização não deveria ter sido permitida.");

        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

        // Teste 7: tentar atualizar um cliente que não existe.
        console.log("\n7. Teste de ID inexistente na atualização:");

        try {
            await atualizarClienteBanco(
                99999999,
                "Cliente Inexistente",
                "inexistente@papelaria.com",
                "12345678901"
            );

            console.log("ERRO: a atualização não deveria ter sido permitida.");

        } catch (erro) {
            console.log("Erro esperado:", (erro as Error).message);
        }

    } catch (erro) {
        console.error("Erro:", (erro as Error).message);

    } finally {
        // Remove o cliente temporário.
        try {
            if (clienteTemporarioId !== null) {
                await removerClienteBanco(clienteTemporarioId);
                console.log("\nCliente temporário removido.");
            }
        } finally {
            await conexao.end();
        }
    }
}

testarCadastroClientes();
