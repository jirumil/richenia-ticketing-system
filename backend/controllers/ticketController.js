import mongoose from "mongoose";
import Ticket from "../models/Ticket.js";

const VALID_STATUSES = ["Open", "In-Progress", "Resolved"];
const VALID_PRIORITIES = ["Low", "Medium", "High"];

/**
 * @desc    Create a new ticket. Always signed with the authenticated client's ID.
 * @route   POST /api/tickets
 * @access  Client only
 */
export const createTicket = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required fields.",
      });
    }

    const ticket = await Ticket.create({
      title,
      description,
      priority,
      createdBy: req.user.id,
    });

    const populated = await ticket.populate("createdBy", "name email");

    return res.status(201).json({
      success: true,
      message: "Ticket created successfully.",
      data: populated,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed.",
        errors: messages,
      });
    }

    console.error("Error creating ticket:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while creating ticket.",
    });
  }
};

/**
 * @desc    Get tickets. Admins see everything. Clients see only their own.
 * @route   GET /api/tickets
 * @access  Admin (all) / Client (own only)
 */
export const getTickets = async (req, res) => {
  try {
    const { status, priority, page = 1, limit = 50, sort = "-createdAt" } =
      req.query;

    const filter = {};

    if (req.user.role === "client") {
      filter.createdBy = req.user.id;
    }

    if (status) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Invalid status filter. Must be one of: ${VALID_STATUSES.join(", ")}`,
        });
      }
      filter.status = status;
    }

    if (priority) {
      if (!VALID_PRIORITIES.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: `Invalid priority filter. Must be one of: ${VALID_PRIORITIES.join(", ")}`,
        });
      }
      filter.priority = priority;
    }

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 50, 1), 100);
    const skip = (pageNum - 1) * limitNum;

    const [tickets, totalCount] = await Promise.all([
      Ticket.find(filter)
        .populate("createdBy", "name email")
        .sort(sort)
        .skip(skip)
        .limit(limitNum),
      Ticket.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: tickets.length,
      total: totalCount,
      page: pageNum,
      totalPages: Math.ceil(totalCount / limitNum),
      data: tickets,
    });
  } catch (error) {
    console.error("Error fetching tickets:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching tickets.",
    });
  }
};

/**
 * @desc    Get a single ticket by ID. Clients can only access their own.
 * @route   GET /api/tickets/:id
 * @access  Admin (any) / Client (own only)
 */
export const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID format.",
      });
    }

    const ticket = await Ticket.findById(id).populate("createdBy", "name email");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found.",
      });
    }

    if (
      req.user.role === "client" &&
      ticket.createdBy._id.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You can only view your own tickets.",
      });
    }

    return res.status(200).json({
      success: true,
      data: ticket,
    });
  } catch (error) {
    console.error("Error fetching ticket:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching ticket.",
    });
  }
};

/**
 * @desc    Update a ticket's status, priority, or assignment.
 * @route   PUT /api/tickets/:id
 * @access  Admin only
 */
export const updateTicket = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID format.",
      });
    }

    const allowedUpdates = ["status", "priority", "assignedTo"];
    const updates = {};

    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided to update. Allowed: status, priority, assignedTo.",
      });
    }

    const ticket = await Ticket.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).populate("createdBy", "name email");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ticket updated successfully.",
      data: ticket,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed.",
        errors: messages,
      });
    }

    console.error("Error updating ticket:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while updating ticket.",
    });
  }
};