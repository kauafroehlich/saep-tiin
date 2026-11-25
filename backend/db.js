// REGRAS DE SERVIDOR = POOL - Caixa de Bolinhas

// CONECTAR COM O BANCO
const mysql = require('mysql2/promise');

const pool = mysql.createPool({   
    host:'localhost',
    port: 3306,
    user: 'root',
    password: 'senai',
    database:'saep_vision',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// TESTANDO A CONEXÃO
pool.getConnection()
.then(conn=>{console.log('Banco de dados conectado!');
    conn.release();
})
.catch(err=>{
    console.error("Erro ao conectar: ", err.mesage);
});

module.exports=pool