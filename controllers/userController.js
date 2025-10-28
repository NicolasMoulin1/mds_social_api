import User from "../models/UserModel.js";

export const getAllUsers = async (req, res, next) => {
  try {
    const [users] = await User.readAll();
    res.json(users);
  } catch (err) {
    next(err);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const [[user]] = await User.readOne(id);
    if (!user) return res.sendStatus(404);
    res.json(user);
  } catch (err) {
    next(err);
  }
};

export const postUser = async (req, res, next) => {
  try {
    const { pseudo, email, password } = req.body;
    if (!pseudo || !email || !password) {
      return res.status(400).json("pseudo, email, and password are required");
    }
    const [result] = await User.insertOne({ pseudo, email, password });
    const [[user]] = await User.readOne(result.insertId);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const user = req.body;
    const [result] = await User.updateOne(id, user);
    if (result.affectedRows > 0) res.sendStatus(204);
    else res.sendStatus(404);
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const [result] = await User.destroyOne(id);
    if (result.affectedRows > 0) res.sendStatus(204);
    else res.sendStatus(404);
  } catch (err) {
    next(err);
  }
};
