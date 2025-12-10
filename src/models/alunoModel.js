const db = require("../config/db");

module.exports = {
  async criar(dados) {
    const [result] = await db.promise().query(
      "INSERT INTO alunos SET ?", dados
    );
    return result.insertId;
  },

  async listar() {
    const [rows] = await db.promise().query("SELECT * FROM alunos");
    return rows;
  },

  async buscarPorId(id) {
    const [rows] = await db.promise().query(
      "SELECT * FROM alunos WHERE id = ?", [id]
    );
    return rows[0];
  },

  async atualizar(id, dados) {
    await db.promise().query(
      "UPDATE alunos SET ? WHERE id = ?", [dados, id]
    );
  },

  async excluir(id) {
    await db.promise().query(
      "DELETE FROM alunos WHERE id = ?", [id]
    );
  }
};
