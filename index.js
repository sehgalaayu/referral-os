import "dotenv/config";
import express from "express";
import connectDb from "./src/config/db.js";
import authRouter from "./src/routes/auth.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
  });
});

app.use("/api/auth", authRouter);

const startServer = async () => {
  try {
    await connectDb();
    console.log("Connection to db successful");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Database connection failed:", err.message);
  }
};

startServer();
