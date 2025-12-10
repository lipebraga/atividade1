const Aluno = require("../models/alunoModel");

module.exports = {
  async listar(req, res) {
    const alunos = await Aluno.listar();
    res.json(alunos);
  },

  async buscar(req, res) {
    const aluno = await Aluno.buscarPorId(req.params.id);
    if (!aluno) return res.status(404).json({ erro: "Aluno não encontrado" });
    res.json(aluno);
  },

  async criar(req, res) {
    const id = await Aluno.criar(req.body);
    res.status(201).json({ id, ...req.body });
  },

  async atualizar(req, res) {
    await Aluno.atualizar(req.params.id, req.body);
    res.json({ mensagem: "Atualizado com sucesso" });
  },

  async excluir(req, res) {
    await Aluno.excluir(req.params.id);
    res.json({ mensagem: "Excluído com sucesso" });
  }
}; 