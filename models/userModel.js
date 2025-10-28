import db from "../config/db.js"; // connexion MySQL

const user = {
  readAll: async () => {
    const [rows] = await db.execute("SELECT * FROM users");
    return [rows]; // on garde le même format que mysql2
  },

  readOne: async (id) => {
    const [rows] = await db.execute("SELECT * FROM users WHERE id = ?", [id]);
    return [rows];
  },

  insertOne: async ({ pseudo, email, password }) => {
    const [result] = await db.execute(
      "INSERT INTO users (pseudo, email, password) VALUES (?, ?, ?)",
      [pseudo, email, password]
    );
    return [result];
  },

  updateOne: async (id, { pseudo, email, password }) => {
    const [result] = await db.execute(
      "UPDATE users SET pseudo = ?, email = ?, password = ? WHERE id = ?",
      [pseudo, email, password, id]
    );
    return [result];
  },

  destroyOne: async (id) => {
    const [result] = await db.execute("DELETE FROM users WHERE id = ?", [id]);
    return [result];
  },
};

export default user;
