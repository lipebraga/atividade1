const express = require('express');
const app = express();
const alunoRoutes = require('./routes/alunoRoutes');
const livroRoutes = require('./routes/livroRoutes');
const emprestimoRoutes = require('./routes/emprestimoRoutes');

app.use(express.json());

app.use("/alunos", alunoRoutes);
app.use("/livros", livroRoutes);
app.use("/emprestimos", emprestimoRoutes);

module.exports = app;
