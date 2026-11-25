// importar modulos instalados no banco
const express=require('express');
const cors =require('cors');
const multer = require('multer');
const fs = require('fs');
const db = require('./db');

// importar modulos do sistema
const path = require('path');
const { NOMEM } = require('dns');

// inicia o App / cria a aplicação
const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// cria a pasta caso não exista
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// depois aqui vamos fazer as configuraçãoes do multer

// ROTA DE LOGIN
app.post('/api/login', async(req,res)=>{
    const {nome_usuario, senha} = req.body; 
    try{
        const [rows] = await db.execute(
            'SELECT * FROM tb_usuarios WHERE nome_usuario = ? AND senha = ?',
            [nome_usuario, senha]
        );
        if (rows.length > 0) {
            res.json({sucesso:true,usuario:rows[0]})
        } else {
            res.status(401).json({sucesso:false, mensagem:"Usuário não encontrado ou senha incorreta!"});
        }
    } catch (error){
        res.status(500).json({sucesso:false,erro:error.mesage});
    };
});

// iniciar servidor
const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`Servidor rodando em localhost:${PORT}`);
})



