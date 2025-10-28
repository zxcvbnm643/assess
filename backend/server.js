// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import "express-async-errors"; // patch
import { connectDB } from "./config/db.js";
import booksRouter from "./routes/books.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
// When running in Codespaces or behind a proxy, allow trusting proxy headers
app.set("trust proxy", true);

// Configure CORS from PUBLIC_ORIGIN (comma-separated) or allow all with '*'
const PUBLIC_ORIGIN = process.env.PUBLIC_ORIGIN || "*";
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // allow server-to-server / curl
      if (PUBLIC_ORIGIN === "*") return callback(null, true);
      const allowed = PUBLIC_ORIGIN.split(",").map((s) => s.trim());
      return allowed.includes(origin) ? callback(null, true) : callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json()); // parse JSON

// Health check
app.get("/api/health", (req, res) => res.json({ success: true, message: "Server healthy" }));

// Public status route (reports DB connection state) — useful to verify public reachability
app.get("/api/status", (req, res) => {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  res.json({ app: "book-inventory-backend", port: PORT, dbState: states[mongoose.connection.readyState] });
});

// Routes
app.use("/api/books", booksRouter);

// Error middleware (should be last)
app.use(errorHandler);

// Start server after DB connects
async function start() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI not set in .env");
    }
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

start();
