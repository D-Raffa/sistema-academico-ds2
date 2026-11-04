//Model de Alunos 
// model resposavel pelos dados dos alunos
// validacoes 
//regras de cadastro 

const AlunoModel = {
    //Array que armazena temporariamente os alunos cadastrados 

    alunos: [],

    //padroniza um valor textual antes de utiliza-lo 
    //String(valor) garante que o valor seja convertido para texto
    //trim()remove espaços no começo e no final 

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

    // procura o animal pelo RA .. 
    //metodo find() percorre o array ate encontrar, presta atençao !!

    localizarPorRa(ra) {
        return AlunoModel.alunos.find(
            aluno => aluno.ra === ra
        );
    },

    // calcula o proximo identificador. 
    gerarProximoId(alunos) {
        if (alunos.length === 0) {
            return 1;
        }

        //map() cria um array contendo somente os IDs.

        const ids = alunos.map(
            aluno => aluno.id
        );

        //math.max encontra o maior ID.

        const maiorId = Math.max(...ids);

        return maiorId + 1;
    },


    cadastrar(dados) {
        const ra = AlunoModel.normalizaTexto(dados?.ra);
        const nome = AlunoModel.normalizaTexto(dados?.nome);
        const email = AlunoModel.normalizaTexto(dados?.email);
        const curso = AlunoModel.normalizaTexto(dados?.curso);
        const turma = AlunoModel.normalizaTexto(dados?.turma);

        //verifica os campos obrigatorios

        if (
            ra === "" ||
            nome === "" ||
            email === "" ||
            curso === "" ||
            turma === ""
        ) {
            return {
                sucesso: false,
                status: 400,
                mensagem: "Todos os campos são obrigatorios."
            };
        }
        // verifica o formato basico do email 

        if (!AlunoModel.validarEmail(email)) {
            return {
                sucesso: false,
                status: 400,
                mensagem: "Informe um e-mail válido."
            };
        }
        // verifica se o Ra ja é existente 
        if (AlunoModel.localizarPorRa(alunos, ra)) {
            return {
                sucesso: false,
                status: 409,
                mensagem: "Ja existe um aluno com esse RA"
            };
        }
        // cria um objeto depois que todas as validações forem aprovadas 
        const aluno = {
            inde: AlunoModel.gerarProximoId(alunos),
            ra: ra,
            nome: nome,
            email: email,
            curso: curso,
            turma: turma,
            ativo: true
        };

        alunos.push(aluno);
        //devolve o objeto para a camada service, model nao utiliza push( nem localstoreage)
        return {
            sucesso: true,
            status: 201,
            aluno: aluno
        };
    },
    listar() {
        return [...alunos];
    }
};

export default AlunoModel;