import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URL = process.env.MONGO_URL;
const DB_NAME = "sano_cafe_mongoose";

export const connectDB = () =>
  mongoose.connect(MONGO_URL, { dbName: DB_NAME, serverSelectionTimeoutMS: 5000 });

export const User = mongoose.model(
  "User",
  new mongoose.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
  })
);

export const Product = mongoose.model(
  "Product",
  new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, enum: ["food", "drink"], required: true },
    price: { type: Number, required: true },
  })
);

export const Order = mongoose.model(
  "Order",
  new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    qty: { type: Number, required: true, min: 1 },
    status: { type: String, enum: ["pending", "delivered", "cancelled"], default: "pending" },
  })
);