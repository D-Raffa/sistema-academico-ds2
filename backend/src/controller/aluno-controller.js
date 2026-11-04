//controller do backend

import AlunoModel from "../model/aluno-=model.js";

import {
    enviarJson,
    lerCorpoJson
} from "../utils/http.js";

const AlunoController = {
    listar(req, res) {
        const alunos = AlunoModel.listar();

        enviarJson(res, 200, {
            total: alunos.legth,
            dados: alunos
        });
    },
    //cadastra um novo aluno 
    async cadastrar(req, res) {
        try {
            const dados = await lerCorpoJson(req);

            const resultado = AlunoModel.cadastrar(dados);

            if (!resultado.sucesso) {
                enviarJson(res, resultado.status, {
                    sucesso: false,
                    mensagem: resultado.mensagem
                });
                return;
            }
            enviarJson(res, resultado.status, {
                sucesso: true,
                mensagem: " Aluno cadastrado com sucesso."
            });
        } catch (erro) {

            enviarJson(res, 400, {
                sucesso: false,
                mensagem: " O corpo da requisiçãop contem um JSON invalido"
            });
        }
    }
};
export default AlunoController;