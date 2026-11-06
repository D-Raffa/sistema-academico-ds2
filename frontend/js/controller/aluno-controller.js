//controller de alunos v0.3
// o controller coordena o funcionamento da aplicação

const AlunoController = {

    //Método inicia o funcionamento da aplicação
    iniciar() {
        //solicita que a view localize os elementos HTML
        AlunoView.inicializar();

        //entrega uma função para a view executar quando o formulario for enviado
        AlunoView.configurarFormulario(
            function (dados) {
                AlunoController.cadastrar(dados);
            }
        );

        // configurar o botao de limpeza
        AlunoView.configurarBotaoLimpar(
            function () {
                AlunoController.limparDados();
            }
        );

        //apresenta o estado inicial da aplicação.
        AlunoController.atualizarVizualizacao();
    },

    //coordena o cadastro do aluno
    cadastrar(dados) {
        // envia os dados para o service (que usa o model e salva no localStorage)
        const resultado = AlunoService.cadastrar(dados);

        //se houver algum problema, apresenta o erro e encerra este metodo
        if (!resultado.sucesso) {
            AlunoView.exibirErro(resultado.mensagem);
            return;
        }

        //apresenta a confirmação do cadastro.
        AlunoView.exibirSucesso(
            `Aluno ${resultado.aluno.nome} cadastrado com sucesso.`
        );

        AlunoView.limparFormulario();

        //atualiza a tabela e o JSON
        AlunoController.atualizarVizualizacao();
    },

    //coordena a remoção de todos os dados
    limparDados() {
        const alunos = AlunoService.listar();

        //evita solicitar confirmação quando a lista ja estiver vazia
        if (alunos.length === 0) {
            AlunoView.exibirErro(
                "Não existem alunos para remover."
            );
            return;
        }

        //solicita confirmação a view
        const confirmou = AlunoView.confirmarLimpeza();

        if (!confirmou) {
            return;
        }

        // solicita que o Service remova os dados
        AlunoService.limpar();

        AlunoView.exibirSucesso(
            "Todos os alunos foram removidos."
        );

        AlunoController.atualizarVizualizacao();
    },

    //recupera os dados e atualiza a interface
    atualizarVizualizacao() {
        const alunos = AlunoService.listar();

        AlunoView.exibirLista(alunos);

        const textoJson = JSON.stringify(
            alunos,
            null,
            2
        );

        AlunoView.exibirJson(textoJson);
    }
};

AlunoController.iniciar();