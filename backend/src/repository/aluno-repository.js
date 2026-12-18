//importa o pool de conexoes 

import pool from "../config/database.js";

//converte o registro retornado pelo mysql para o formato utilizado pela API 

function mapearAluno(registro) {
    if (!registro) {
        return null;
    }

    return {
        id: registro.id,
        ra: registro.ra,
        nome: registro.nome,
        email: registro.email,
        curso: registro.curso,
        turma: registro.turma,

        // boolean é 1 ou 0 no mysql

        ativo: Boolean(registro.ativo)

    };
}

const AlunoRepository = {
    async listar() {
        const sql = `
        SELECT
        id,
            ra,
            nome,
            email,
            curso,
            turma,
            ativo 
        FROM alunos ORDER BY id
    `;

        const [registros] = await pool.execute(sql);

        return registros.map(mapearAluno);
    },

    //busca um aluno pelo id 

    async buscarPorId(id) {
        const sql = `
        SELECT
        id,
        ra,
        nome,
        email,
        curso,
        turma,
        ativo
        FROM alunos WHERE id = ?
        LIMIT 1
        `;


        const [registros] = await pool.execute(sql, [id]);
        return mapearAluno(registros[0]);

    },

    //busca um aluno pelo RA

    async buscarPorRa(ra, idIgnorado = null) {
        let sql;
        let valores;

        if (idIgnorado === null) {
            sql = `
            SELECT id, ra, nome, email, curso, turma, ativo
            FROM alunos
            WHERE ra = ?
            LIMIT 1
        `;
            valores = [ra];
        } else {
            sql = `
            SELECT id, ra, nome, email, curso, turma, ativo
            FROM alunos
            WHERE ra = ? AND id <> ?
            LIMIT 1
        `;
            valores = [ra, idIgnorado];
        }

        const [registros] = await pool.execute(sql, valores);
        return mapearAluno(registros[0]);
    },

    // insere um aluno 

    async cadastrar(dados) {
        const sql = `
            INSERT INTO alunos (
                ra,
                nome,
                email,
                curso,
                turma,
                ativo
            )
            VALUES ( ?, ?, ?, ?, ?, TRUE)
            `;
        const valores = [
            dados.ra,
            dados.nome,
            dados.email,
            dados.curso,
            dados.turma
        ];
        const [resultado] = await pool.execute(sql, valores);

        return AlunoRepository.buscarPorId(
            resultado.insertId
        );

    },
    async atualizar(id, dados) {
        const sql = `
        UPDATE alunos 
        SET
        ra = ?,
        nome = ?,
        email = ?, 
        curso = ?,
        turma = ?
        WHERE id = ?
        `;

        const valores = [
            dados.ra,
            dados.nome,
            dados.email,
            dados.curso,
            dados.turma,
            id
        ];
        await pool.execute(sql, valores);

        return AlunoRepository.buscarPorId(id);
    },

    //Exclui um aluno 

    async remover(id) {
        const sql = `
        DELETE FROM alunos 
        WHERE id = ?
        `;

        const [resultado] =
            await pool.execute(sql, [id]);

        return resultado.affectedRows;
    }

};

export default AlunoRepository;