//Model de Alunos
// validacoes


const AlunoModel = {
    //padroniza um valor textual antes de utiliza-lo
    //String(valor) garante que o valor seja convertido para texto
    //trim() remove espaços no começo e no final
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

    // normaliza e valida os dados informados   

    validar (dados){
         const aluno = {
            ra: AlunoModel.normalizaTexto(dados.ra),
            nome: AlunoModel.normalizaTexto(dados.nome),
            email: AlunoModel.normalizaTexto(dados.email).toLowerCase(),
            curso: AlunoModel.normalizaTexto(dados.curso),
            turma: AlunoModel.normalizaTexto(dados.turma)
            };
        

        //verifica se todos os campos foram preenchidos 

        if (
            aluno.ra === "" ||
            aluno.nome === "" ||
            aluno.email === "" ||
            aluno.curso === "" ||
            aluno.turma === "" 

        ) {
            return {
                sucesso: false,
                mensagem: "Todos os campos são obrigatorios."
            };
        }
         // verifica o formato inicial do email

         if (!AlunoModel.validarEmail(aluno.email)) {
            return {
                sucesso: false,
                mensagem: "Informe um e-mail válido."
            };
         }

         //se todos os dados forem validos, devolvemos o objeto para ser enviado a API
         return {
            sucesso: true,
            dados: aluno
         };
    }
};
   