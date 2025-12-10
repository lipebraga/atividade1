const Livro = require("../models/livroModel");

module.exports = {
  async listar(req, res) {
    const livros = await Livro.listar();
    res.json(livros);
  },

  async buscar(req, res) {
    const livro = await Livro.buscarPorId(req.params.id);
    if (!livro) return res.status(404).json({ erro: "Livro não encontrado" });
    res.json(livro);
  },

  async criar(req, res) {
    const id = await Livro.criar(req.body);
    res.status(201).json({ id, ...req.body });
  },

  async atualizar(req, res) {
    await Livro.atualizar(req.params.id, req.body);
    res.json({ mensagem: "Atualizado com sucesso" });
  },

  async excluir(req, res) {
    await Livro.excluir(req.params.id);
    res.json({ mensagem: "Excluído com sucesso" });
  }
};
