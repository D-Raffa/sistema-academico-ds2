//controller de alunos 
// o controller coordena o funcionamento da aplicação

const AlunoController = {

    // Armazena o id do aluno em edicao

    idEmEdicao: null,

    //Método inicia o funcionamento da aplicação assincrona, consultando o backend
    async iniciar() {
        //solicita que a view localize os elementos HTML
        AlunoView.iniciar();

        //configurar o envio do formulario
        AlunoView.configurarFormulario(
            AlunoController.salvar
        );

        //configurar o botao de cancelamento
        AlunoView.configruarBotaoCancelar(
            AlunoController.cancelarEdicao
        );

        // configurar os botoes da tabela 
        AlunoView.configurarAcoesTabela(
            AlunoController.iniciarEdicao,
            AlunoController.excluir
        );

        // informa que os dados estao sendo carregados 
        AlunoView.exibirMensagem(
            "Carregando alunos... ",
            "informação"
        );

        try {
            //consulta os alunos existentes no servidor
            await AlunoController.atualizarVizualizacao();

            AlunoView.exibirMensagem(
                "Dados carregados com sucesso.",
                "sucesso"
            );
        } catch (erro) {
            AlunoView.exibirMensagem(
                erro.message,
                "erro"
            );

        }

    },

    //cadastra ou atualiza um aluno
    async salvar(evento) {
        //evita o recarregamento da pagina 

        evento.preventDefault();

        const dadosInformados =
            AlunoView.lerDados();

        // Encaminha os dados para a validação inicial 
        const validacao =
            AlunoModel.validar(
                dadosInformados
            );

        //interrompe o processo caso a validação do frontend encontre um problema 
        if (!validacao.sucesso) {
            AlunoView.exibirMensagem(validacao.mensagem,
                "erro"
            );

            return;
        }


        // desabilita temporariamente o botao 
        AlunoView.alterarEstadoFormulario(true);

        try {
            let resultado;

            if (AlunoController.idEmEdicao === null) {
                AlunoView.exibirMensagem(
                    "Cadastrando aluno...",
                    "informacao"
                );
                resultado =
                    await AlunoService.cadastrar(
                        validacao.dados
                    );
            } else {
                AlunoView.exibirMensagem(
                    "Atualizando aluno...",
                    "informacao"
                );

                resultado = await AlunoService.atualizar(
                    AlunoController.idEmEdicao,
                    validacao.dados
                );
            }

            //Atualizar a tabela depois da operação 

            await AlunoController.atualizarVizualizacao();

            AlunoController.idEmEdicao = null;

            //limpa o formulario
            AlunoView.limparFormulario();
            AlunoView.alterarModoEdicao(false);

            //Apresenta uma mensagem devolvida pela API
            AlunoView.exibirMensagem(
                resultado.mensagem,
                "sucesso"
            );
        } catch (erro) {

            //apresenta erros de validação da API
            AlunoView.exibirMensagem(
                erro.menssage,
                "erro"
            );
        } finally {
            // o bloco finally sempre sera executado 
            AlunoView.alterarEstadoFormulario(false);
        }
    },

    //inicia a ediçao de um aluno 
    async iniciarEdicao(id) {
        AlunoView.exibirMensagem(
            "Carregando dados do aluno...",
            "informacao"
        );
        try {
            //consulta os dados completos da API
            const aluno = await AlunoService.buscarPorId(id);

            AlunoController.idEmEdicao = id;   // <- faltava

            AlunoView.preencherFormulario(aluno);

            //coloca o formulario em modo de edicao 

            AlunoView.alterarModoEdicao(true);

            //move a pagina ate o formulario 
            AlunoView.irParaFormulario();
            AlunoView.exibirMensagem(
                "Alter os dados e clique em atualizar aluno.",
                "informacao"
            );
        } catch (erro) {
            AlunoView.exibirMensagem(
                erro.message,
                "erro"
            );
        }
    },
    //cancela edicao 

    cancelarEdicao(evento) {
        evento?.preventDefault();
        AlunoController.idEmEdicao = null;

        AlunoView.limparFormulario();
        AlunoView.alterarModoEdicao(false);

        AlunoView.exibirMensagem(
            "Edição cancelada.",
            "informacao"
        );

    },
    //exclui um aluno 

    async excluir(id) {
        //pergunta ao usuario se deseja continuar. 
        const confirmou =
            AlunoView.confirmarExclusao();

        if (!confirmou) {
            return;
        }

        AlunoView.exibirMensagem(
            "Excluindo aluno...",
            "informacao"
        );
        try {
            const resultado =
                await AlunoService.remover(id);

            if (
                AlunoController.idEmEdicao === id
            ) {
                AlunoController.idEmEdicao === null;

                AlunoView.limparFormulario();
                AlunoView.alterarModoEdicao(false);
            }
            await AlunoController.atualizarVizualizacao();
            AlunoView.exibirMensagem(
                resultado.mensagem,
                "sucesso"
            );
        } catch (erro) {
            AlunoView.exibirMensagem(
                erro.message,
                "erro"
            );
        }
    },

    //consulta os dados na API e atualiza a view
    async atualizarVizualizacao() {
        const alunos = await AlunoService.listar();

        // atualiza a tabela

        AlunoView.exibirLista(alunos);
        //atualiza a apresenteção em JSON

        AlunoView.exibirJson(alunos);
    }
};

//inicia a aplicação 
AlunoController.iniciar();