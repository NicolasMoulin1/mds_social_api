import express from "express";
import {
  getAllUsers,
  getUserById,
  postUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

// Routes CRUD
router.get("/", getAllUsers); // GET /users → récupérer tous les utilisateurs
router.get("/:id", getUserById); // GET /users/:id → récupérer un utilisateur par id
router.post("/", postUser); // POST /users → créer un utilisateur
router.put("/:id", updateUser); // PUT /users/:id → mettre à jour un utilisateur
router.delete("/:id", deleteUser); // DELETE /users/:id → supprimer un utilisateur

export default router;
