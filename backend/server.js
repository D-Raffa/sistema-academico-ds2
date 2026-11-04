//importa o modulo nativo do Node.js 

import http from "node:http";
import { tratarRotas } from "./routes/aluno.routes.js";
import { enviarJson } from "./utils/http.js";

// define a porta do servidor que sera executado 

const PORTA = Number(process.env.PORT) || 3000;

const HOST = " 0.0.0.0";

const servidor = http.createServer(async (req, res) => {
    try {
        const rotaEncontrada = await tratarRotas(req, res);
        if (!rotaEncontrada) {
            enviarJson(res, 404, {
                sucesso: false,
                mensagem: "Rota não encontrada"
            });
        }
    } catch (erro) {
        console.error("Erro interno do servidor:", erro);
        enviarjson(res, 500, {
            sucesso: false,
            mensagem: "Erro interno do servidor."
        });
    }
});

servidor.listen(PORTA, HOST, () => {
    console.log(
        `Servidor disponivel em http://localhost:${PORTA}`
    );
});
