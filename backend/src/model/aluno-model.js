// Model de Alunos
// model responsavel pelos dados dos alunos
// validacoes
// regras de cadastro

const alunos = [];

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

    localizarIndicePorId(id) {
        const idNumerico = AlunoModel.converterId(id);

        if (idNumerico === null) {
            return -1;
        }

        return alunos.findIndex(
            aluno => aluno.id === idNumerico
        );
    },

    // procura o aluno pelo RA
    //metodo find() percorre o array ate encontrar
    localizarPorRa(ra, idIgnorado = null) {
        return alunos.find(
            aluno =>
                aluno.ra === ra &&
                aluno.id !== idIgnorado
        );
    },

    // calcula o proximo identificador
    gerarProximoId() {
        if (alunos.length === 0) {
            return 1;
        }

        //map() cria um array contendo somente os IDs
        const ids = alunos.map(aluno => aluno.id);

        //Math.max encontra o maior ID
        const maiorId = Math.max(...ids);

        return maiorId + 1;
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

        // verifica se o RA ja existe
        if (AlunoModel.localizarPorRa(alunoValidado.ra, idIgnorado)) {
            return {
                sucesso: false,
                status: 409,
                mensagem: "Ja existe um aluno com esse RA"
            };
        }
        return {
            sucesso: true,
            dados: alunoValidado
        };

    },
    cadastrar(dados) {
        const validacao = AlunoModel.ValidarDados(dados);

        if (!validacao.sucesso) {
            return validacao;
        }


        // cria um objeto depois que todas as validações forem aprovadas
        const aluno = {
            id: AlunoModel.gerarProximoId(),

            ...validacao.dados,
            ativo: true
        };

        alunos.push(aluno);

        return {
            sucesso: true,
            status: 201,
            aluno: { ...aluno }
        };
    },

    listar() {
        return alunos.map(
            aluno => ([...alunos])
        );

    },

    buscarPorId(id) {
        const indice = AlunoModel.localizarIndicePorId(id);

        if (indice === -1) {
            return {
                sucesso: false,
                satus: 404,
                mensagem: "Aluno não encontrado."
            };
        }
        return {
            sucesso: true,
            status: 200,
            aluno: { ...alunos[indice] }
        };
    },

    atualizar(id, dados) {
        const indice = AlunoModel.localizarIndicePorId(id);

        if (indice === -1) {
            return {
                sucesso: false,
                status: 404,
                mensagem: "Aluno não encontrado."
            };
        }

        const alunoAtual = alunos[indice];

        const validacao = AlunoModel.ValidarDados(dados, alunoAtual.id);

        if (!validacao.sucesso) {
            return validacao;
        }

        alunos[indice] = {
            ...alunoAtual,
            ...validacao.dados
        };
        return {
            sucesso: true,
            status: 200,
            aluno: {
                ...alunos[indice]
            }
        };
    },

    remover(id) {
        const indice = AlunoModel.localizarIndicePorId(id);

        if (indice === -1) {
            return {
                sucesso: false,
                status: 404,
                mensagem: "Aluno não encontrado."
            };
        }

        const removidos = alunos.splice(indice, 1);

        const alunoRemovido = removidos[0];

        return {
            sucesso: true,
            status: 200,
            aluno: { ...alunoRemovido }
        };
    }
};

export default AlunoModel;