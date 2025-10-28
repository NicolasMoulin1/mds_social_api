import db from "../config/db.js";

const Post = {
  readAll: async () => {
    const [rows] = await db.execute("SELECT * FROM posts");
    return [rows];
  },

  readOne: async (id) => {
    const [rows] = await db.execute("SELECT * FROM posts WHERE id = ?", [id]);
    return [rows];
  },

  insertOne: async ({ content, user_id }) => {
    const [result] = await db.execute(
      "INSERT INTO posts (content, user_id) VALUES (?, ?)",
      [content, user_id]
    );
    return [result];
  },

  updateOne: async (id, { content, user_id }) => {
    const [result] = await db.execute(
      "UPDATE posts SET content = ?, user_id = ? WHERE id = ?",
      [content, user_id, id]
    );
    return [result];
  },

  destroyOne: async (id) => {
    const [result] = await db.execute("DELETE FROM posts WHERE id = ?", [id]);
    return [result];
  },
};

export default Post;
