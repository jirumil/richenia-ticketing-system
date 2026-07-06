import mongoose from "mongoose";

const idempotencyKeySchema = new mongoose.Schema({
  key: {
    type: String,
    required: [true, "Idempotency key is required"],
    unique: true,
    trim: true,
  },
  responseStatus: {
    type: Number,
    required: true,
  },
  responseBody: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    // TTL index — MongoDB automatically deletes this document 900 seconds
    // (15 minutes) after createdAt, so the collection self-cleans without
    // any cron job or manual maintenance.
    expires: 900,
  },
});

const IdempotencyKey = mongoose.model("IdempotencyKey", idempotencyKeySchema);

export default IdempotencyKey;