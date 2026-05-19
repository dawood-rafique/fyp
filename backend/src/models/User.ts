import mongoose from "mongoose";
import { randomUUID } from "crypto";

const sourceSchema = new mongoose.Schema(
  {
    uri: { type: String, required: true },
    title: { type: String },
  },
  { _id: false }
);

const chatSchema = new mongoose.Schema({
  id: {
    type: String,
    default: randomUUID,
  },
  role: {
    type: String,
    required: true,
    enum: ["user", "assistant"],
  },
  content: {
    type: String,
    required: true,
  },
  sources: {
    type: [sourceSchema],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    chats: [chatSchema],
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
