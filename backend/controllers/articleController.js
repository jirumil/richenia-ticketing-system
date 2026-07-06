import mongoose from "mongoose";
import Article from "../models/Article.js";

const VALID_CATEGORIES = [
  "Getting Started",
  "Security & Access",
  "Hardware Troubleshooting",
  "Network Issues",
  "Software",
];

/**
 * @desc    Get all knowledge base articles, optionally filtered by category
 * @route   GET /api/articles
 * @access  Private (any authenticated role)
 */
export const getArticles = async (req, res) => {
  try {
    const { category, search } = req.query;
    const filter = {};

    if (category) {
      if (!VALID_CATEGORIES.includes(category)) {
        return res.status(400).json({
          success: false,
          message: `Invalid category filter. Must be one of: ${VALID_CATEGORIES.join(", ")}`,
        });
      }
      filter.category = category;
    }

    if (search) {
      filter.$text = { $search: search };
    }

    const articles = await Article.find(filter)
      .populate("createdBy", "name email")
      .sort("-createdAt");

    return res.status(200).json({
      success: true,
      count: articles.length,
      data: articles,
    });
  } catch (error) {
    console.error("Error fetching articles:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching articles.",
    });
  }
};

/**
 * @desc    Get a single article by ID
 * @route   GET /api/articles/:id
 * @access  Private (any authenticated role)
 */
export const getArticleById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid article ID format.",
      });
    }

    const article = await Article.findById(id).populate("createdBy", "name email");

    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Article not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: article,
    });
  } catch (error) {
    console.error("Error fetching article:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching article.",
    });
  }
};

/**
 * @desc    Create a new knowledge base article
 * @route   POST /api/articles
 * @access  Admin only
 */
export const createArticle = async (req, res) => {
  try {
    const { title, category, content } = req.body;

    if (!title || !category || !content) {
      return res.status(400).json({
        success: false,
        message: "Title, category, and content are required fields.",
      });
    }

    const article = await Article.create({
      title,
      category,
      content,
      createdBy: req.user.id,
    });

    const populated = await article.populate("createdBy", "name email");

    return res.status(201).json({
      success: true,
      message: "Article published successfully.",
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

    console.error("Error creating article:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while creating article.",
    });
  }
};

/**
 * @desc    Update an existing article
 * @route   PUT /api/articles/:id
 * @access  Admin only
 */
export const updateArticle = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid article ID format.",
      });
    }

    const allowedUpdates = ["title", "category", "content"];
    const updates = {};

    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided to update. Allowed: title, category, content.",
      });
    }

    const article = await Article.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).populate("createdBy", "name email");

    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Article not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Article updated successfully.",
      data: article,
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

    console.error("Error updating article:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while updating article.",
    });
  }
};

/**
 * @desc    Delete an article
 * @route   DELETE /api/articles/:id
 * @access  Admin only
 */
export const deleteArticle = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid article ID format.",
      });
    }

    const article = await Article.findByIdAndDelete(id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Article not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Article deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting article:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while deleting article.",
    });
  }
};