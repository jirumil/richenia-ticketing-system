import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { idempotency } from "../middleware/idempotency.js";
import {
  getArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
} from "../controllers/articleController.js";

const router = express.Router();

router.use(protect);

router
  .route("/")
  .get(getArticles)
  .post(adminOnly, idempotency, createArticle);

router
  .route("/:id")
  .get(getArticleById)
  .put(adminOnly, idempotency, updateArticle)
  .delete(adminOnly, deleteArticle);

export default router;