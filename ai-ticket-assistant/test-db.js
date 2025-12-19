import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ai-ticket-assistant";

console.log("Testing MongoDB connection to:", uri);

mongoose
  .connect(uri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("MongoDB connected successfully ✅");
    process.exit(0);
  })
  .catch((err) => {
    console.error("MongoDB connection failed ❌:", err);
    process.exit(1);
  });
