// View de alunos 

// a view é a responsavel pela interação do usuario
const AlunoView = {
    //armazena as referencias aos elementos HTML
    elementos: {},

    // Indica se o formulçario esta em modo de edição 
    modoEdicao: false,


    // Localiza os elementos da pagina 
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

        AlunoView.elementos.botaoCancelar = document.querySelector("#botao-cancelar");

    },

    // registra uma função que sera executada quando o formulario for enviado
    configurarFormulario(aoEnviar) {
        AlunoView.elementos.formulario.addEventListener(
            "submit",
            aoEnviar

        );
    },

    //configura o botao cancelar

    configruarBotaoCancelar(aoCancelar) {
        AlunoView.elementos.botaoCancelar.addEventListener("click", aoCancelar);
    },

    // configura os botoes de editar e excluir

    configurarAcoesTabela(aoEditar, aoExcluir) {
        AlunoView.elementos.corpoTabela.addEventListener("click", evento => {

            const botao = evento.target.closest("button[data-acao]");

            // se o click nao ocorreu em um botao de ação, encerramos a funcção 

            if (!botao) {
                return;
            }

            const acao = botao.dataset.acao;
            const id = Number(botao.dataset.id);

            if (acao === "editar") {
                aoEditar(id);
                return;
            }

            if (acao == "excluir") {
                aoExcluir(id);
            }
        });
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

    //preenche o formulario com um aluno recebido da API 

    preencherFormulario(aluno) {
        AlunoView.elementos.ra.value = aluno.ra;
        AlunoView.elementos.nome.value = aluno.nome;
        AlunoView.elementos.email.value = aluno.email;
        AlunoView.elementos.curso.value = aluno.curso;
        AlunoView.elementos.turma.value = aluno.turma;

    },

    // Apresenta a mensagem na pagina 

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

    //Cria um bota de acao 

    criarBotao(texto, classe, acao, id) {
        const botao = document.createElement("button");

        //Evite que o botao tente enviar algum formulario 
        botao.type = "button";

        botao.textContent = texto;
        botao.className = classe;

        // os atributosdata armazenam informações no proprio elemento HTML

        botao.dataset.acao = acao;
        botao.dataset.id = id;

        return botao;
    },

    //apresenta a lista de alunos na tabela
    exibirLista(alunos) {

        // remove as linhas exibidas anteriormente

        AlunoView.elementos.corpoTabela.innerHTML = "";

        if (alunos.length === 0) {
            const linha = document.createElement("tr");
            const celula = document.createElement("td");

            celula.colSpan = 8;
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

            linha.appendChild(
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

            //cria a celular das ações 

            const celulaAcoes = document.createElement("td");

            celulaAcoes.className = "acoes-tabela";
            //botão edição 

            const botaoEditar =
                AlunoView.criarBotao(

                    "Editar",
                    "botao-editar",
                    "editar",
                    aluno.id
                );

            const botaoExcluir =
                AlunoView.criarBotao(
                    "Excluir",
                    "botao-excluir",
                    "excluir",
                    aluno.id
                );
            celulaAcoes.appendChild(botaoEditar);
            celulaAcoes.appendChild(botaoExcluir);

            linha.appendChild(celulaAcoes);


            AlunoView.elementos.corpoTabela.appendChild(
                linha
            );

        });
    },
    //Exibe os alunos no formato Json

    exibirJson(alunos) {
        AlunoView.elementos.saidaJson.textContent = JSON.stringify(alunos, null, 2);
    },

    //altera o formulario entre modo cadastro e modo edição 

    alterarModoEdicao(editando) {
        AlunoView.modoEdicao = editando;

        // mostra ou esconde o botao de cancelamento
        AlunoView.elementos.botaoSalvar.textContent = editando
            ? "Atualizar aluno"
            : "Cadastrar aluno";
    },

    //altera o estado enquanto uma requisição estiver sendo processada 
    alterarEstadoFormulario(processando) {
        AlunoView.elementos.botaoSalvar.disabled = processando;
        AlunoView.elementos.botaoCancelar.disabled = processando;

        if (processando) {
            AlunoView.elementos.botaoSalvar.textContent = AlunoView.modoEdicao
                ? "Atualizando ..."
                : "Salvando...";

            return;
        }

        AlunoView.elementos.botaoSalvar.textContent =
            AlunoView.modoEdicao
                ? "Atualizar aluno"
                : "Cadastrar aluno";
    },

    // limpa os campos depois de um cadastro

    limparFormulario() {
        AlunoView.elementos.formulario.reset();

        //devolve o foco para o campo RA

        AlunoView.elementos.ra.focus();
    },

    // Confirma a exlusao 
    confirmarExclusao() {
        return confirm(
            " Deseja realmente excluir esse aluno ?"
        );
    },

    // leva a pagina ate o formulario 
    irParaFormulario() {
        AlunoView.elementos.formulario.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        AlunoView.elementos.ra.focus();
    }
};

