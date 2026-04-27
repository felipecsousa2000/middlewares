const express = require('express');
const path = require('path');

const validar = require('./middlewares/validar');

const app = express();

app.use(express.json());

// SERVIR ARQUIVOS ESTÁTICOS
app.use(express.static(path.join(__dirname, 'public')));

// ROTA COM MIDDLEWARE
app.post('/cadastro', validar, (req, res) => {
    res.json({ mensagem: "Paciente cadastrado com sucesso" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Rodando na porta ${PORT}`); 
});

