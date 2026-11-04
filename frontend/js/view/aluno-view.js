// View de alunos 0.3

// a view é a responsavel pela interação do usuario 
const AlunoView = {
    //solicita ao animal os dados necesarios para o cadastro 

    elementos: {},
    inicializar() {
        AlunoView.elementos.formulario =
            document.getElementById("form-aluno");

        AlunoView.elementos.ra =
            document.getElementById("ra");

        AlunoView.elementos.nome =
            document.getElementById("nome");

        AlunoView.elementos.email =
            document.getElementById("email");

        AlunoView.elementos.curso =
            document.getElementById("curso");

        AlunoView.elementos.turma =
            document.getElementById("turma");

        AlunoView.elementos.mensagem =
            document.getElementById("mensagem");

        AlunoView.elementos.corpoTabela =
            document.getElementById("corpo-tabela-alunos");

        AlunoView.elementos.totalAlunos =
            document.getElementById("total-alunos");

        AlunoView.elementos.saidaJson =
            document.getElementById("saida-json");

        //nova referencia v0.3
        AlunoView.elementos.botaoLimpar =
            document.getElementById("btn-limpar-dados");
    },

    // registra uma função que sera executada quando o formulario for enviado

    configurarFormulario(aoEnviar) {
        AlunoView.elementos.formulario.addEventListener(
            "submit",
            function (evento) {
                //impede o comportamento padrao do formulario

                evento.preventDefault();

                //Lê os valores atuais do formulario 

                const dados = AlunoView.lerDados();

                //Envia os dados para a função fornecida pelo Controller

                aoEnviar(dados);
            }
        );
    },

    // configira o evento click do botao limpar dados 
    configurarBotaoLimpar(aoLimpar) {
        AlunoView.elementos.botaoLimpar.addEventListener("click",
            function () {
                aoLimpar();
            }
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

    // solicita uma comfirmação antes de remover os dados
    confirmarLimpeza(){
        return confirm(
            "Deseja remover todos os alunos cadastrados ?"
        );
    },

    //Apresenta um mensagem de sucesso. 

    exibirSucesso(mensagem) {
        AlunoView.elementos.mensagem.textClontent = mensagem;

        //define as classe usadas no CSS

        AlunoView.elementos.mensagem.className =
            "mensagem sucesso";
    },

    //Apresenta uma mensagem de Erro

    exibirErro(mensagem) {
        AlunoView.elementos.mensagem.textContent = mensagem;

        AlunoView.elementos.mensagem.className =
            "mensagem erro";
    },

    //limpa os campos depois de um cadastro bem sucedido
    limparFormulario() {
        AlunoView.elementos.formulario.reset();

        //devolve o foco ao campo RA para facilitar o proximo cadastro

        AlunoView.elementos.ra.focus();
    },

    //apresenta a lista de alunos na tabela

    exibirLista(alunos) {
        const corpoTabela = AlunoView.elementos.corpoTabela;

        //remove as linhas apresentadas anteriormente.
        corpoTabela.textClontent = "";

        //atualiza a quantidade de alunos 

        AlunoView.elementos.totalAlunos.textClontent =
            `Total: ${alunos.length}`;

        //se nao houver alunos, cria uma linha informativa.

        if (alunos.length === 0) {
            const linha = document.createElement("tr");
            const celula = document.createElement("td");

            celula.colSpan = 7;
            celula.textContent =
                "Nenhum aluno foi encontrado";

            linha.appendChild(celula);
            corpoTabela.appendChild(linha);

            return;
        }

        //percorre o array e cria uma linha pra cada aluno.
        alunos.forEach(function (aluno) {
            const linha = document.createElement("tr");

            //organiza os valores na mesma ordem das colunas existentes no html 

            const valores = [
                aluno.id,
                aluno.ra,
                aluno.nome,
                aluno.email,
                aluno.curso,
                aluno.turma,

                //operador ternario
                aluno.ativo ? "Ativo" : "Inativo"
            ];
            //cria uma celula para cada valor .
            valores.forEach(function (valor) {
                const celula = document.createElement("td");

                //textContent insere o valor como texto 

                celula.textContent = valor;
                linha.appenChild(celula);

            });
            corpoTabela.appenChild(linha);


        });
    },

    //apresenta o jason em texto dentro da tag pre
    ExibirJson(textoJson) {
        AlunoView.elementos.sadaJson.textClontent = textoJson;
    }
}