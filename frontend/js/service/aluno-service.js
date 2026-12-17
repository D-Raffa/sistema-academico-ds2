// Aluno Service é responsavel pela comunicação entre frontend e a API
//Controller nao precisa conhecer os detalhes do fentch(), ou conversao JSON

const AlunoService = {
    // Endereço base dos endpoints relacionados a alunos 

    URL_API: "http://localhost:3000/api/alunos",
    //processa uma respopsta recebida da APi.
    async processarResposta(resposta) {
        let resultado;
        try {
            resultado = await resposta.json();
        } catch (erro) {
            // este erro ocorrerá se o servidor não devolver uma resposta JSON valida.
            throw new Error(
                "O servidor retornou uma resposta inválida."
            );
        }
        // A propriedade esta ok e sera verdadeira para respostas entre 200 e 299.
        if (!resposta.ok) {
            // u8tiliza a mensagem enviada pela API. Se ela não existir, utiliza uma mensagem generica
            throw new Error(
                resultado.mensagem ||
                "Não foi possivel concluir a operação."
            );
        }
        // devolve o objeto javascript para quem chamou a Service 
        return resultado;

    },

    // executa uma requisição e trata possiveis problemas de conexão com a intrernet 
    async requisitar(caminho = "", opcoes = {}) {
        let resposta;

        try {
            //fentch() envia a requisição para a API
            //o segundo argumento contem as opçoes,como metodo, cabeçalho e corpo

            resposta = await fetch(
                `${AlunoService.URL_API}${caminho}`,
                opcoes
            );
        } catch (erro) {
            // esse bloco sera executado quando nao por póssivel estabelecer uma comunicação 
            //servidor desligado, endereço incorreto, problema de rede, bloqueios CORS

            throw new Error(
                "Não foi possivel conectar ao servidor."
            );
        }

        // Depois de receber a resposta, encaminhamos seu processamento para outro método

        return AlunoService.processarResposta(resposta);
    },

    // solicita a lista de alunos
    //como Get é o metodo padrao fetch(), poderiamos omitir a propriedade method

    async listar() {
        const resultado =
            await AlunoService.requisitar("", {
                method: "GET",
                //informa que o cliente espera receber um JSON.
                headers: {
                    "Accept": "application/json"
                }
            });

        // Api retorna...

        return resultado.dados;
    },

    //consulta um aluno pelo id

    async buscarPorId(id) {

        const idSeguro = encodeURIComponent(id);

        const resultado =
            await AlunoService.requisitar(
                `/${idSeguro}`,
                {
                    method: "GET",
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );
        return resultado.dados;
    },
    //Cadastra um aluno 

    async cadastrar(aluno) {
        return AlunoService.requisitar("", {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify(aluno)
        });
    },

    //Atualiza um aluno 

    async atualizar(id, aluno) {
        const idSeguro = encodeURIComponent(id);

        return AlunoService.requisitar(
            `/${idSeguro}`,
            {
                method: "PUT",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },

                //converte os novos dados para json

                body: JSON.stringify(aluno)
            }
        );
    },

    //Exclui um aluno 

    async remover(id) {
        const idSeguro = encodeURIComponent(id);

        return AlunoService.requisitar(
            `/${idSeguro}`,
            {
                method: "DELETE",
                headers: {
                    "Accept": "application/json"
                }
            }
        );
    }
};