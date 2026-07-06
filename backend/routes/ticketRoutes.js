import express from "express";
import { protect, requireRole } from "../middleware/authMiddleware.js";
import { idempotency } from "../middleware/idempotency.js";
import {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
} from "../controllers/ticketController.js";

const router = express.Router();

router.use(protect);

router
  .route("/")
  .post(requireRole("client"), idempotency, createTicket)
  .get(requireRole("admin", "client"), getTickets);

router
  .route("/:id")
  .get(requireRole("admin", "client"), getTicketById)
  .put(requireRole("admin"), idempotency, updateTicket);

export default router;