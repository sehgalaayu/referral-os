import mongoose from "mongoose";

mongoose.connection.on("disconnected", () => {
  console.error("MongoDB disconnected");
});

const connectDb = async () => {
  const MONGO_URI = process.env.MONGO_URI;
  if (!MONGO_URI) {
    throw new Error("MONGO_URI is missing in .env");
  }
  console.log("Trying MongoDB connection...");
  await mongoose.connect(MONGO_URI);
};

export default connectDb;
