// carrega as variaveis presentes no arquivo .env 

import "dotenv/config";


import mysql from "mysql2/promise";

// cria um pool de conexoes 

const pool = mysql.createPool({
    port: Number(process.env.DB_PORT) || 3306,
    //credenciais do banco
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    //banco sera utilizado
    database: process.env.DB_NAME,
    //aguarda quando todas as conexoes estao ocupadas 
    waitForConnections: true,
    //quantidade maxima de conexoes
    connectionLimit:
        Number(process.env.DB_CONNECTION_LIMIT) || 10,

    queueLimit: 0

});

export async function testarConexao() {
    await pool.query("SELECT 1");
}

export default pool;