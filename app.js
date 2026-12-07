// ==========================================
// APPLICATION ENTRY POINT
// Express 5 + SQLite + Professional MVC Architecture
// Multi-Page Navigation: [Overview] [Expenses] [Analytics] [Settings]
// ==========================================
const express = require("express");
const cookieParser = require("cookie-parser");

const { authenticateUser } = require("./middleware/authMiddleware");
const authRoutes = require("./routes/authRoutes");
const pageRoutes = require("./routes/pageRoutes");
const apiRoutes = require("./routes/apiRoutes");

const app = express();

// Global Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(authenticateUser);

// Mount Modular Routers
app.use("/", authRoutes);
app.use("/", pageRoutes);
app.use("/api", apiRoutes);

// Fallback 404 Handler
app.use((req, res) => {
    res.status(404).redirect("/");
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("==========================================");
    console.log("BUDGET MANAGER - PROFESSIONAL MVC ARCHITECTURE");
    console.log("Pages: [Overview] [Expenses] [Analytics] [Settings]");
    console.log("Security: Bcrypt Password Encryption Active");
    console.log(`Address: http://localhost:${PORT}`);
    console.log("==========================================");
});
