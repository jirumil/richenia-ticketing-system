import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [5, "Title must be at least 5 characters long"],
      maxlength: [150, "Title cannot exceed 150 characters"],
    },
    category: {
      type: String,
      enum: {
        values: [
          "Getting Started",
          "Security & Access",
          "Hardware Troubleshooting",
          "Network Issues",
          "Software",
        ],
        message:
          "Category must be one of: Getting Started, Security & Access, Hardware Troubleshooting, Network Issues, Software",
      },
      required: [true, "Category is required"],
    },
    content: {
      type: String,
      required: [true, "Content is required"],
      trim: true,
      minlength: [20, "Content must be at least 20 characters long"],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "CreatedBy reference is required"],
    },
  },
  {
    timestamps: true,
  }
);

articleSchema.index({ category: 1 });
articleSchema.index({ createdAt: -1 });
articleSchema.index({ title: "text", content: "text" });

const Article = mongoose.model("Article", articleSchema);

export default Article;