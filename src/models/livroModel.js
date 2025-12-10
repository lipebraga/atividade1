const db = require("../config/db");

module.exports = {
  async criar(dados) {
    const [result] = await db.promise().query(
      "INSERT INTO livros SET ?", dados
    );
    return result.insertId;
  },

  async listar() {
    const [rows] = await db.promise().query("SELECT * FROM livros");
    return rows;
  },

  async buscarPorId(id) {
    const [rows] = await db.promise().query(
      "SELECT * FROM livros WHERE id = ?", [id]
    );
    return rows[0];
  },

  async atualizar(id, dados) {
    await db.promise().query(
      "UPDATE livros SET ? WHERE id = ?", [dados, id]
    );
  },

  async excluir(id) {
    await db.promise().query(
      "DELETE FROM livros WHERE id = ?", [id]
    );
  }
};
