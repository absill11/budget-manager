// ==========================================
// AUTHENTICATION ROUTES
// /login, /register, /logout
// ==========================================
const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/authController");

router.get("/login", AuthController.showLogin);
router.post("/login", AuthController.handleLogin);

router.get("/register", AuthController.showRegister);
router.post("/register", AuthController.handleRegister);

router.get("/logout", AuthController.handleLogout);

module.exports = router;
