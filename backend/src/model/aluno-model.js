// Model de Alunos
// model responsavel pelos dados dos alunos
// validacoes
// regras de cadastro


const AlunoModel = {
    //Array que armazena temporariamente os alunos cadastrados

    //padroniza um valor textual antes de utiliza-lo
    //String(valor) garante que o valor seja convertido para texto
    //trim() remove espaços no começo e no final
    normalizaTexto(valor) {
        if (valor === null || valor === undefined) {
            return "";
        }
        return String(valor).trim();
    },

    //realiza uma validação simples do e-mail
    //metodo includes() verifica se determinado texto esta dentro da String
    validarEmail(email) {
        return email.includes("@") && email.includes(".");
    },

    converterId(id) {
        const idNumerico = Number(id);

        if (
            !Number.isInteger(idNumerico) ||
            idNumerico <= 0
        ) {
            return null;
        }
        return idNumerico;
    },


    ValidarDados(dados, idIgnorado = null) {

        const alunoValidado = {
            ra: AlunoModel.normalizaTexto(dados?.ra),
            nome: AlunoModel.normalizaTexto(dados?.nome),

            email: AlunoModel.normalizaTexto(dados?.email),

            curso: AlunoModel.normalizaTexto(dados?.curso),
            turma: AlunoModel.normalizaTexto(dados?.turma)
        }
        //verifica os campos obrigatorios
        if (
            alunoValidado.ra === "" ||
            alunoValidado.nome === "" ||
            alunoValidado.email === "" ||
            alunoValidado.curso === "" ||
            alunoValidado.turma === ""
        ) {
            return {
                sucesso: false,
                status: 400,
                mensagem: "Todos os campos são obrigatorios."
            };
        }

        // verifica o formato basico do email
        if (!AlunoModel.validarEmail(alunoValidado.email)) {
            return {
                sucesso: false,
                status: 400,
                mensagem: "Informe um e-mail válido."
            };
        }

        return {
            sucesso: true,
            dados: alunoValidado
        };

    }
};

export default AlunoModel;