//controller de alunos 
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
        //apresenta o estado inicial da aplicação.

        AlunoController.atualizarVizualizacao();

        //coordena o cadastro do aluno 
        cadastrar(dados) {
            // envia os dados para o model 
            const resultado = AlunoModel.cadastrar(dados);
            //se a model encontrar algum problema , apresenta o erro e encerra estemetodo
            if (!resultado.sucesso) {
                AlunoView.exibirErro(resultado.mensagem);
                return;
            }
            //apresenta a confirmação do cadastro.
            AlunoView.limparFormulario();

            //atualiza a tabela JSON

            AlunoController.atualizarVizualizacao();

            //Atualiza todas a representações da lista de alunos
            atualizarVizualizacao(){
                //solicita ao model a lista atual

                const alunos = AlunoModel.listar();

                //solicita que a view monte a tabela. 

                AlunoView.exibirLista(alunos);
                //converte o array para o texto JSON formatado
                const textoJson = JSON.stringify(alunos, null, 2);

                //solicita que a view apresente o JSON

                AlunoView.ExibirJson(textoJson);

            }

        };
        //inicia a aplicação depois que os scrip´s forem carregados 
        AlunoController.iniciar();



    }

