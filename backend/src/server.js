//carrega o arquivo .env

import "dotenv/config";


// importa a aplicação Express configurada no arquivo app.js; 

import app from "./app.js";

//importa o teste de conexao 

import {
    testarConexao
} from "./config/database.js";

// utiliza a porta definida pelo ambiente ou a porta 3000 durante o desenvolvimento 

const PORTA = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

//inicializa o banco e o servidor 

async function iniciarServidor() {
    try {
        await testarConexao();
        console.log(
            "Conexao com o MySQL realizada com sucesso."
        );
        //inicia a aplicação Express.
        app.listen(PORTA, HOST, () => {
            console.log(
                `Servidor Express disponivel em` +
                `http://localhost:${PORTA}`
            );
        });

    } catch (erro) {
        console.error(
            "Não foi possivel conectar no MySQL:", erro.message
        );
    }

}

iniciarServidor();