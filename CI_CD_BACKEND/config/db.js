import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/CI_CD";

export default async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`Connected to MongoDB : ${mongoose.connection.host}/${mongoose.connection.name}`);

  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
}