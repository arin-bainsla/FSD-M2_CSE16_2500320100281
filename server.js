const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request Logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        project: "E-Commerce Product & Order Management API",
        message: "Server is running successfully!",
        port: process.env.PORT || 3005
    });
});

// Health Check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        server: "Running",
        database: "Connection Pending"
    });
});

// Product Routes
app.use("/api/products", require("./routes/productroute"));

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

// Start Server
const PORT = process.env.PORT || 3005;

app.listen(PORT, () => {
    console.log("================================");
    console.log(" E-COMMERCE BACKEND");
    console.log("================================");
    console.log(`Server: http://localhost:${PORT}`);
    console.log("Database: Waiting for MongoDB Atlas");
    console.log("================================");
});