//controller de alunos 
// o controller coordena o funcionamento da aplicação

const AlunoController = {

    //Método inicia o funcionamento da aplicação assincrona, consultando o backend
    async iniciar() {
        //solicita que a view localize os elementos HTML
        AlunoView.iniciar();

        //entrega uma função para a view executar quando o formulario for enviado
        AlunoView.configurarFormulario(
          AlunoController.cadastrar
        );

       // informa que os dados estao sendo carregados 
       AlunoView.exibirMensagem(
        "Carregando alunos... ",
        "informação"
       );

       try {
        //consulta os alunos existentes no servidor
        await AlunoController.atualizarVizualizacao();

        AlunoView.exibirMensagem (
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

    //executa o cadastro do aluno
    async cadastrar(evento) {
       //evita o recarregamento da pagina 

       evento.preventDefault();

       //solicita a view os valores do forms

       const dadosInformados = AlunoView.lerDados();

       // Encaminha os dados para a validação inicial 
       const validacao = AlunoModel.validar(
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

    AlunoView.exibirMensagem(
        "Enviando os dados para o servidor...",
        "informação"
    );

    try {

        //envia o aluno para o backend
        const resultado =
        await AlunoService.cadastrar(
            validacao.dados
        );

        //consulta novamente a lista do seervidor

        await AlunoController.atualizarVizualizacao();

        //limpa o formulario
        AlunoView.limparFormulario();

        //Apresenta uma mensagem devolvida pela API
        AlunoView.exibirMensagem(
            resultado.mensagem,
            "sucesso"
        );
    }catch (erro) {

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