//controller do backend

import AlunoModel from "../model/aluno-model.js";

const AlunoController = {


    listar(req, res) {
        // solicita a lista ao model
    
        const alunos = AlunoModel.listar();

        //envia uma resposta 
       return res.status(200).json({
        total: alunos.length,
        dados: alunos
       });
    },

    //cadastra um novo aluno
  cadastrar (req, res) {

    const dados = req.body;

    //verifica se a model encontrou algum problema na validação 

    if (!resultado.sucesso){
        return res.status (resultado.status).json({
            sucesso: false,
            mensagem: resultado.mensagem
        });
    }

    return res.status(201).json({
        sucesso: true,
        mensagem: "Aluno cadastrado com sucesso.",
        dados: resultado.aluno
    });
  }
};

export default AlunoController;