// ==========================================
// AUTHENTICATION CONTROLLER
// Bcrypt Password Hashing & Auto-Upgrade Migration
// ==========================================
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const UserModel = require("../models/userModel");
const renderAuthView = require("../views/authView");
const { currencyConfig } = require("../config/constants");

const AuthController = {
    showLogin(req, res) {
        if (req.user) return res.redirect("/");
        res.send(renderAuthView({ mode: "login" }));
    },

    showRegister(req, res) {
        if (req.user) return res.redirect("/");
        res.send(renderAuthView({ mode: "register" }));
    },

    async handleLogin(req, res) {
        const username = (req.body.username || "").trim().toLowerCase();
        const password = req.body.password || "";

        const user = UserModel.findByUsername(username);
        if (!user) {
            return res.send(renderAuthView({ errorMessage: "Invalid username or password.", mode: "login" }));
        }

        let passwordMatch = false;

        // Check if stored password is an encrypted bcrypt hash
        if (user.password.startsWith("$2a$") || user.password.startsWith("$2b$")) {
            passwordMatch = await bcrypt.compare(password, user.password);
        } else {
            // Backward-compatible verification for legacy plain-text accounts:
            passwordMatch = (user.password === password);
            if (passwordMatch) {
                // Auto-upgrade plain-text password to secure salted bcrypt hash!
                const upgradedHash = await bcrypt.hash(password, 10);
                UserModel.updatePassword(upgradedHash, user.id);
                console.log(`[SECURITY] Auto-upgraded user '${user.username}' password to secure bcrypt hash.`);
            }
        }

        if (!passwordMatch) {
            return res.send(renderAuthView({ errorMessage: "Invalid username or password.", mode: "login" }));
        }

        const sessionToken = crypto.randomBytes(16).toString("hex");
        UserModel.createSession(sessionToken, user.id);

        res.cookie("session_token", sessionToken, { httpOnly: true, path: "/" });
        res.redirect("/");
    },

    async handleRegister(req, res) {
        const username = (req.body.username || "").trim().toLowerCase();
        const password = req.body.password || "";
        const initialBudget = Number(req.body.budget) || 500;
        const currency = req.body.currency || "USD";

        if (!username || !password) {
            return res.send(renderAuthView({ errorMessage: "Username and password are required.", mode: "register" }));
        }

        const existingUser = UserModel.findByUsername(username);
        if (existingUser) {
            return res.send(renderAuthView({ errorMessage: "Username already exists. Choose another.", mode: "register" }));
        }

        // Cryptographically hash the password with 10 salt rounds
        const hashedPassword = await bcrypt.hash(password, 10);

        const regRate = (currencyConfig[currency] && currencyConfig[currency].rate) || 1;
        const baseUsdBudget = initialBudget / regRate;
        const insertResult = UserModel.create(username, hashedPassword, baseUsdBudget, currency);
        const newUserId = Number(insertResult.lastInsertRowid);

        const sessionToken = crypto.randomBytes(16).toString("hex");
        UserModel.createSession(sessionToken, newUserId);

        res.cookie("session_token", sessionToken, { httpOnly: true, path: "/" });
        res.redirect("/");
    },

    handleLogout(req, res) {
        const token = req.cookies.session_token;
        if (token) {
            UserModel.deleteSession(token);
        }
        res.clearCookie("session_token", { path: "/" });
        res.redirect("/login");
    }
};

module.exports = AuthController;
