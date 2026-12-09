// importa o Express para criar um router 

import express from "express";

// importa o controller de alunos 

import AlunoController
from "../controller/aluno-controller.js";

// cria um roteador especifico para alunos 

const router = express.Router();
//Rota de listagem 

router.get(
    "/",
    AlunoController.listar
);

// rota de cadastro 
router.post(
    "/",
    AlunoController.cadastrar 
);

//Exporta o router para o app.js

export default router ;