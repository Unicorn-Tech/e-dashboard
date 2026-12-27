require("dotenv").config();

const http = require("http");
const mongoose = require("mongoose");

const app = require("./app");
const connectDB = require("./config/database");

const PORT = process.env.PORT || 5000;

let server;
let isShuttingDown = false;

// Start application
const startServer = async () => {
  try {
    // 1. Connect MongoDB first
    await connectDB();

    // 2. Start HTTP server only after DB connection
    server = http.createServer(app);

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

    server.on("error", (error) => {
      console.error("HTTP server error:", error);
      shutdown("HTTP server error");
    });
  } catch (error) {
    console.error("Application startup failed:", error);
    process.exit(1);
  }
};

// Graceful shutdown
const shutdown = async (signal) => {
  if (isShuttingDown) return;

  isShuttingDown = true;

  console.log(`${signal} received. Starting graceful shutdown...`);

  try {
    // Stop accepting new requests and wait for existing requests
    if (server && server.listening) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }

    // Close MongoDB connection
    await mongoose.disconnect();

    console.log("Application shutdown completed");

    process.exit(0);
  } catch (error) {
    console.error("Error during shutdown:", error);

    process.exit(1);
  }
};

// Handle operating system signals
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

// Handle unexpected promise rejections
process.on("unhandledRejection", (error) => {
  console.error("Unhandled rejection:", error);
  shutdown("Unhandled rejection");
});

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  console.error("Uncaught exception:", error);
  shutdown("Uncaught exception");
});

// Start application
startServer();
