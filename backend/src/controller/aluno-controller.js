//controller do backend


import AlunoService from "../service/aluno-service.js";

const AlunoController = {
    async listar(req, res, next) {
        try {
            const alunos = await AlunoService.listar();

            return res.status(200).json({
                total: alunos.length,
                dados: alunos
            });
        } catch (erro) {
            next(erro);
        }
    },

    async buscarPorId(req, res, next) {
        try {
            const resultado = await AlunoService.buscarPorId(req.params.id);
            if (!resultado.sucesso) {
                return res
                    .status(resultado.status)
                    .json({
                        sucesso: false,
                        mensagem: resultado.mensagem
                    });
            }

            return res.status(200).json({
                sucesso: true,
                dados: resultado.aluno
            });
        } catch (erro) {
            next(erro);
        }
    },

    async cadastrar(req, res, next) {
        try {
            const resultado = await AlunoService.cadastrar(
                req.body
            );

            if (!resultado.sucesso) {
                return res
                    .status(resultado.status)
                    .json({
                        sucesso: false,
                        mensagem: resultado.mensagem
                    });
            }
            return res.status(201).json({
                sucesso: true,
                mensagem: " Aluno cadastrado com sucesso.",
                dados: resultado.aluno
            });
        } catch (erro) {
            next(erro);
        }
    },
    async atualizar(req, res, next) {
        try {
            const resultado = await AlunoService.atualizar(
                req.params.id,
                req.body
            );

            if (!resultado.sucesso) {
                return res
                    .status(resultado.status)
                    .json({
                        sucesso: false,
                        mensagem: resultado.mensagem
                    });
            }

            return res.status(200).json({
                sucesso: true,
                mensagem: "Aluno atualizado com sucesso.",
                dados: resultado.aluno
            });
        } catch (erro) {
            next(erro);
        }
    },

    async remover(req, res, next) {
        try {
            const resultado =
                await AlunoService.remover(
                    req.params.id
                );

            if (!resultado.sucesso) {
                return res
                    .status(resultado.status)
                    .json({
                        sucesso: false,
                        mensagem: resultado.mensagem
                    });
            }
            return res.status(200).json({
                sucesso: true,
                mensagem: "Aluno Excluido com sucesso.",
                dados: resultado.aluno
            });

        } catch (erro) {
            next(erro);
        }
    }

};
export default AlunoController;



