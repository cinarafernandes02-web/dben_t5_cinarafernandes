import { conexao } from "../config/database";

async function testarConexao() {
    try {
        const resultado = await conexao.query("SELECT NOW()");
        console.log("Conexão com PostgreSQL realizada com sucesso!");
        console.log("Horário do banco:", resultado.rows[0].now);
    } catch (erro) {
        console.error("Erro ao conectar com o banco:", erro);
    } finally {
        await conexao.end();
    }
}

testarConexao();