// impoprta a model para validação 

import AlunoModel from "../model/aluno-model.js";

//importa o repository para acessar o banco 

import AlunoRepository from "../repository/aluno-repository.js";

// o service coordena as regras da operação 

const AlunoService = {
    //Lista os alunos 
    async listar() {
        return AlunoRepository.listar();
    },

    //buusca um aluno pelo id
    async buscarPorId(id) {
        const idNumerico =
            AlunoModel.converterId(id);
        if (idNumerico === null) {
            return {
                sucesso: false,
                status: 400,
                mensagem: "Informe um ID valido."
            };
        }
        const aluno = await AlunoRepository.buscarPorId(idNumerico);
        if (!aluno) {
            return {
                sucesso: false,
                status: 404,
                mensagem: "Aluno não encontrado."
            };
        }
        return {
            sucesso: true,
            status: 200,
            aluno
        };
    },
    //cadastra um aluno 

    async cadastrar(dados) {
        //valida os dados no model 
        const validacao = AlunoModel.ValidarDados(dados);

        if (!validacao.sucesso) {
            return validacao;
        }
        //verifica o RA no banco

        const alunoExistente = await AlunoRepository.buscarPorRa(validacao.dados.ra);
        if (alunoExistente) {
            return {
                sucesso: false,
                status: 409,
                mensagem: "Já existe um aluno com esse RA."
            };
        }
        //Solicuita a inserção ao Repository
        const aluno = await AlunoRepository.cadastrar(
            validacao.dados
        );
        return {
            sucesso: true,
            status: 201,
            aluno
        }
    },


    //atualiza um aluno 
    async atualizar(id, dados) {
        const idNumerico = AlunoModel.converterId(id);
        if (idNumerico === null) {
            return {
                sucesso: false,
                status: 400,
                mensagem: "Informe um ID Valido."
            };
        }
        //verifica se o aluno existe 
        const alunoAtual = await AlunoRepository.buscarPorId(idNumerico);
        if (!alunoAtual) {
            return {
                sucesso: false,
                status: 404,
                mensagem: "Aluno não encontrado."

            };
        }

        //valida os novos dados
        const validacao = AlunoModel.ValidarDados(dados);
        if (!validacao.sucesso) {
            return validacao;
        }

        //procura outro aluno com o mesmo RA
        const raExistente = await AlunoRepository.buscarPorRa(validacao.dados.ra, idNumerico);
        if (raExistente) {
            return {
                sucesso: false,
                status: 409,
                mensagem: "Ja existe um aluno com esse RA."
            };
        }
        const aluno = await AlunoRepository.atualizar(idNumerico, validacao.dados);
        return {
            sucesso: true,
            status: 200,
            aluno
        };
    },
    //exclui um aluno 
    async remover(id) {
        const idNumerico = AlunoModel.converterId(id);
        if (idNumerico === null) {
            return {
                sucesso: false,
                status: 400,
                mensagem: " Informe um ID valido."
            };
        }
        // busca o aluno antes da exclusao 
        const aluno = await AlunoRepository.buscarPorId(idNumerico);
        if (!aluno) {
            return {
                sucesso: false,
                status: 404,
                mensagem: "Aluno não encontrado."
            };
        }
        await AlunoRepository.remover(idNumerico);
        return {
            sucesso: true,
            status: 200,
            aluno
        };
    }
};

export default AlunoService;