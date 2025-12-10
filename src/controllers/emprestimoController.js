const Emprestimo = require("../models/emprestimoModel");

module.exports = {
  async listar(req, res) {
    const lista = await Emprestimo.listar();
    res.json(lista);
  },

  async buscar(req, res) {
    const emprestimo = await Emprestimo.buscarPorId(req.params.id);
    if (!emprestimo) return res.status(404).json({ erro: "Empréstimo não encontrado" });
    res.json(emprestimo);
  },

  async criar(req, res) {
    const id = await Emprestimo.criar(req.body);
    res.status(201).json({ id, ...req.body });
  },

  async atualizar(req, res) {
    await Emprestimo.atualizar(req.params.id, req.body);
    res.json({ mensagem: "Atualizado com sucesso" });
  },

  async excluir(req, res) {
    await Emprestimo.excluir(req.params.id);
    res.json({ mensagem: "Excluído com sucesso" });
  }
};
