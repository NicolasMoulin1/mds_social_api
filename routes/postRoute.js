import express from "express";
import {
  getAllPosts,
  getPostById,
  postPost,
  updatePost,
  deletePost,
} from "../controllers/postController.js";

const router = express.Router();

// Routes CRUD
router.get("/", getAllPosts); // GET /posts
router.get("/:id", getPostById); // GET /posts/:id
router.post("/", postPost); // POST /posts
router.put("/:id", updatePost); // PUT /posts/:id
router.delete("/:id", deletePost); // DELETE /posts/:id

export default router;
