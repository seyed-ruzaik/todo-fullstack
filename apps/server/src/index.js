// Purpose: Bootstrap Express, connect DB, wire routes & middleware.

import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import todoRoutes from "./routes/todoRoutes.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/error.js";

const app = express();
console.log("Loaded MONGODB_URI?", Boolean(process.env.MONGODB_URI));


// Basic middlewares
app.use(cors());               // Allow frontend http://localhost:5173 (default Vite) to call API
app.use(express.json());       // Parse JSON bodies
app.use(morgan("dev"));        // Dev logging

// Health check (useful for debugging)
app.get("/health", (req, res) => res.json({ ok: true }));

// API routes per spec
app.use("/api/todos", todoRoutes);

// 404 + error handlers
app.use(notFound);
app.use(errorHandler);

// Start server after DB connects
const PORT = process.env.PORT || 4000;
const URI = process.env.MONGODB_URI;

async function start() {
    await connectDB(URI);
    app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
}

start();
