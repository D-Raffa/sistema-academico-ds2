//Service Alunos
//o service coordena a utilização do model e a persitencia dos dados
// nesta versao vamos usar localstorage
const AlunoService = {
    // nome utilizado para armazenar os alunos dentro do local storage
    CHAVE_STORAGE: "sistema-academico-ds2:alunos",

    //recupera os alunos armazenados
    listar() {
        const textoJson = localStorage.getItem(
            AlunoService.CHAVE_STORAGE
        );

        // se nao houver nada armazenado, devolve um array vazio.
        if (textoJson === null) {
            return [];
        }

        //try permite tentar executar uma operação que pode gerar erro .
        // JSON.parse() gera erro quando recebe json invalido
        try {
            const dados = JSON.parse(textoJson);

            //confirma se o resultado realmente é um array
            if (!Array.isArray(dados)) {
                return [];
            }
            return dados;
        } catch (erro) {
            //se o conteudo estiver corrompido, remove o valor invalido
            localStorage.removeItem(
                AlunoService.CHAVE_STORAGE
            );
            return [];
        }
    },

    //converte o array para JSON e salva no navegador
    salvar(alunos) {
        const textoJson = JSON.stringify(alunos);

        localStorage.setItem(
            AlunoService.CHAVE_STORAGE,
            textoJson
        );
    },

    //coordena o cadastro de um aluno
    cadastrar(dados) {
        //recupera a lista atual
        const alunos = AlunoService.listar();

        //solicita ao model a validação da criação
        const resultado = AlunoModel.criar(
            dados,
            alunos
        );

        // se o model indentificar um problema, devolve o mesmo resultado ao controller
        if (!resultado.sucesso) {
            return resultado;
        }

        //adiciona o aluno criado ao array
        alunos.push(resultado.aluno);

        //salva o array atualizado
        AlunoService.salvar(alunos);

        // devolve o resultado ao controller
        return resultado;
    },

    //remove toda a lista armazenada.
    limpar() {
        localStorage.removeItem(
            AlunoService.CHAVE_STORAGE
        );
    }
};