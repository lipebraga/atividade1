const db = require("../config/db");

module.exports = {
  async criar(dados) {
    const [result] = await db.promise().query(
      "INSERT INTO emprestimos SET ?", dados
    );
    return result.insertId;
  },

  async listar() {
    const [rows] = await db.promise().query("SELECT * FROM emprestimos");
    return rows;
  },

  async buscarPorId(id) {
    const [rows] = await db.promise().query(
      "SELECT * FROM emprestimos WHERE id = ?", [id]
    );
    return rows[0];
  },

  async atualizar(id, dados) {
    await db.promise().query(
      "UPDATE emprestimos SET ? WHERE id = ?", [dados, id]
    );
  },

  async excluir(id) {
    await db.promise().query(
      "DELETE FROM emprestimos WHERE id = ?", [id]
    );
  }
};
    