// View de alunos 

// a view é a responsavel pela interação do usuario
const AlunoView = {
    elementos: {},

    iniciar() {
        AlunoView.elementos.formulario =
            document.querySelector("#form-aluno");

        AlunoView.elementos.ra =
            document.querySelector("#ra");

        AlunoView.elementos.nome =
            document.querySelector("#nome");

        AlunoView.elementos.email =
            document.querySelector("#email");

        AlunoView.elementos.curso =
            document.querySelector("#curso");

       AlunoView.elementos.turma =
            document.querySelector("#turma");

        AlunoView.elementos.mensagem =
            document.querySelector("#mensagem");

        AlunoView.elementos.corpoTabela =
            document.querySelector("#corpo-tabela-alunos");

        AlunoView.elementos.saidaJson =
            document.querySelector("#saida-json");

        AlunoView.elementos.botaoSalvar =
            document.querySelector("#botao-salvar");

        AlunoView.elementos.total = document.querySelector("#total-alunos");

    },

    // registra uma função que sera executada quando o formulario for enviado
    configurarFormulario(aoEnviar) {
        AlunoView.elementos.formulario.addEventListener(
            "submit",
            aoEnviar
            
        );
    },

    //lê os valores do formulário
    lerDados() {
        return {
            ra: AlunoView.elementos.ra.value,
            nome: AlunoView.elementos.nome.value,
            email: AlunoView.elementos.email.value,
            curso: AlunoView.elementos.curso.value,
            turma: AlunoView.elementos.turma.value
        };
    },

    exibirMensagem(mensagem, tipo) {
    AlunoView.elementos.mensagem.textContent = mensagem;
    AlunoView.elementos.mensagem.className = `mensagem ${tipo}`;
},


 // cria uma celula da tabela

    criarCelula(valor) {
        const celula = document.createElement("td");

        celula.textContent = valor;

        return celula;
    },

    //apresenta a lista de alunos na tabela
    exibirLista(alunos) {
        
        // remove as linhas exibidas anteriormente
        
        AlunoView.elementos.total.textContent = `Total: ${alunos.length}`;


        AlunoView.elementos.corpoTabela.innerHTML = "";

        // se o array estiver vazio, cria uma linha informando que nao existem alunos

        if (alunos.length === 0) {
            const linha = document.createElement("tr");
            const celula = document.createElement("td");

            celula.colSpan = 7;
            celula.textContent = 
            "Nenhum aluno foi cadastrado.";

            linha.appendChild(celula);

            AlunoView.elementos.corpoTabela.appendChild(
                linha
            );
            return;
        }

// cria uma linha para cada aluno recebido 
        alunos.forEach(aluno => {
           const linha = document.createElement("tr");
           
           linha.appendChild (
            AlunoView.criarCelula(aluno.id)
        );

        linha.appendChild(
            AlunoView.criarCelula(aluno.ra)
        );

        linha.appendChild(
            AlunoView.criarCelula(aluno.nome)
        );

        linha.appendChild(
            AlunoView.criarCelula(aluno.email)
        );

        linha.appendChild(
            AlunoView.criarCelula(aluno.curso)
        );

        linha.appendChild(
            AlunoView.criarCelula(aluno.turma)
        );
        
        linha.appendChild(
            AlunoView.criarCelula(
                aluno.ativo ? "sim" : "não"
            )
        );

        AlunoView.elementos.corpoTabela.appendChild(
            linha
        );

        });
    },
    //Exibe os alunos no formato Json

    exibirJson(alunos){
        AlunoView.elementos.saidaJson.textContent = JSON.stringify(alunos, null, 2);
    },

    // limpa os campos depois de um cadastro

    limparFormulario() {
        AlunoView.elementos.formulario.reset();

        //devolve o foco para o campo RA

        AlunoView.elementos.ra.focus();
    },

    //Altera o estado do formulario durantre uma operação assincropna 

    alterarEstadoFormulario(processando) {

        //impede varios envios enquanto a requisição estiver em andamento 

        AlunoView.elementos.botaoSalvar.disabled = processando;

        // modifica o texto apresentado no botao 

        AlunoView.elementos.botaoSalvar.textContent = processando ? "Salvando..." : "Cadastrar Aluno";
    }

};