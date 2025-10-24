// Purpose: Single place to connect to MongoDB with good logs.
// Why: Keeps index.js clean and makes testing easier.

import mongoose from "mongoose";

export async function connectDB(uri) {
    try {
        // Mongoose recommended flags
        await mongoose.connect(uri, {
            // useNewUrlParser/useUnifiedTopology no longer required on Mongoose 6+
        });
        console.log("MongoDB connected");
    } catch (err) {
        console.error("MongoDB connection error:", err.message);
        process.exit(1); // Fail fast if DB is not reachable
    }
}
