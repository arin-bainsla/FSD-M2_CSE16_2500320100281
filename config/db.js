const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Import routes
const productRoutes = require("./routes/productRoutes");

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        project: "E-Commerce Product & Order Management API",
        message: "Server is running successfully!"
    });
});

// Health check route
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        server: "Running",
        database: "Connected"
    });
});

// Product routes
app.use("/api/products", productRoutes);

// 404 route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error("Error:", err.message);

    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

// Start server after database connection
const PORT = process.env.PORT || 3005;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log("================================");
            console.log("   E-COMMERCE BACKEND");
            console.log("================================");
            console.log(`Server: http://localhost:${PORT}`);
            console.log("MongoDB: Connected Successfully");
            console.log("================================");
        });
    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();