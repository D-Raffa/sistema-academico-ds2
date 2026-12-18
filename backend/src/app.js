//importa o framework Express 
import express from "express";

//importa o middlwere  responsavel pela configuração do cors 
import cors from "cors";

//importa as relacionadas a alunos 

import alunoRotas from "./routes/aluno-routes.js";

//cria a aplicação express

const app = express();

// configura o cors da aplicacao 

app.use(
    cors({
        //o asterisco permite qualquer origem 

        origin: "*",
        //métodos HTTP autorizados 
        methods: [
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS"
        ],
        //cabeçalhos que poderao ser enviados pelo frontend 

        allowedHeaders: [
            "Content-Type",
            "Authorization"
        ]
    })
);

// Middleware responsavel por interpretar corpos de requisição no formato JSON. 

app.use(express.json());

//Rota responsavel por verificar se a API esta funcionando 

app.get("/api/health", (req, res) => {
    return res.status(200).json({
        status: "ok",
        mensagem: "Servidor Express funcionando."
    });
});

app.use("/api/alunos", alunoRotas);

// registra as rotas dos alunos quando nenhuma rota anterior corresponde a requisição 
app.use((req, res) => {
    return res.status(404).json({
        sucesso: false,
        mensagem: "Rota não encontrada."
    });
});

//Middleware global para tratamento de erros. 
// ele possui quatro parâmetros 
//erro, req, res e next ... 

app.use((erro, req, res, next) => {
    if (erro.type === "entity.parse.failed") {
        return res.status(400).json({
            sucesso: false,
            mensagem: "O corpo da requisição contém um Json inválido."
        });
    }

    //proteçaõ adicional para tentativa de inserir um valor duplicado em um campo UNIQ no mysql

    if (erro.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            sucesso: false,
            mensagem: "Já existe um aluno com esse RA."
        });
    }

    //registra os detalhes no terminal. 

    console.error("Erro interno do servidor:", erro);

    //Envia uma mensagem genérica ao cliente 

    return res.status(500).json({
        sucesso: false,
        mensagem: "Erro interno do servidor."
    });
});

// Exporta a aplicação para o server.js.

export default app;