import Post from "../models/postModel.js";

export const getAllPosts = async (req, res, next) => {
  try {
    const [posts] = await Post.readAll();
    res.json(posts);
  } catch (err) {
    next(err);
  }
};

export const getPostById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const [[post]] = await Post.readOne(id);
    if (!post) return res.sendStatus(404);
    res.json(post);
  } catch (err) {
    next(err);
  }
};

export const postPost = async (req, res, next) => {
  try {
    const { content, user_id } = req.body;
    if (!content || !user_id)
      return res.status(400).json("content and user_id are required");
    const [result] = await Post.insertOne({ content, user_id });
    const [[post]] = await Post.readOne(result.insertId);
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
};

export const updatePost = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const post = req.body;
    const [result] = await Post.updateOne(id, post);
    if (result.affectedRows > 0) res.sendStatus(204);
    else res.sendStatus(404);
  } catch (err) {
    next(err);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const [result] = await Post.destroyOne(id);
    if (result.affectedRows > 0) res.sendStatus(204);
    else res.sendStatus(404);
  } catch (err) {
    next(err);
  }
};
