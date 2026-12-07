// ==========================================
// ASYNC REST API CONTROLLER
// JSON Endpoints for Zero-Reload Micro-Updates
// ==========================================
const bcrypt = require("bcryptjs");
const ExpenseModel = require("../models/expenseModel");
const UserModel = require("../models/userModel");
const { getUserFinancialMetrics } = require("../services/statsService");
const { generateAdvice } = require("../services/aiService");
const { currencyConfig, allowedCategories } = require("../config/constants");

const ApiController = {
    // POST /api/add
    addExpense(req, res) {
        const itemName = (req.body.itemName || "").trim();
        const rawCost = Number(req.body.itemCost);
        const category = req.body.category || "General";

        if (!itemName || !(rawCost > 0)) {
            return res.status(400).json({ success: false, error: "Invalid item name or cost" });
        }

        const activeCurr = currencyConfig[req.user.currency] || currencyConfig.USD;
        const baseUsdCost = rawCost / activeCurr.rate;
        const insertResult = ExpenseModel.create(req.user.id, itemName, baseUsdCost, category);

        const stats = getUserFinancialMetrics(req.user);
        const formattedCost = `${stats.symbol}${(baseUsdCost * stats.rate).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

        res.json({
            success: true,
            expense: {
                id: Number(insertResult.lastInsertRowid),
                name: itemName,
                category: category,
                formattedCost
            },
            stats
        });
    },

    // POST /api/delete-expense
    deleteExpense(req, res) {
        const expenseId = Number(req.body.expenseId);
        if (!expenseId) {
            return res.status(400).json({ success: false, error: "Missing expense ID" });
        }

        ExpenseModel.deleteById(expenseId, req.user.id);
        const stats = getUserFinancialMetrics(req.user);

        res.json({
            success: true,
            deletedId: expenseId,
            stats
        });
    },

    // POST /api/update-budget
    updateBudget(req, res) {
        const newBudgetRaw = Number(req.body.newBudget);
        if (!newBudgetRaw || newBudgetRaw <= 0) {
            return res.status(400).json({ success: false, error: "Invalid budget limit" });
        }

        const activeCurr = currencyConfig[req.user.currency] || currencyConfig.USD;
        const baseUsdBudget = newBudgetRaw / activeCurr.rate;
        UserModel.updateBudget(baseUsdBudget, req.user.id);
        req.user.budget = baseUsdBudget;

        const stats = getUserFinancialMetrics(req.user);
        res.json({
            success: true,
            stats
        });
    },

    // POST /api/update-username
    updateUsername(req, res) {
        const newUsername = (req.body.newUsername || "").trim().toLowerCase();
        if (!newUsername || newUsername.length < 3) {
            return res.status(400).json({ success: false, error: "Username must be at least 3 characters." });
        }
        if (newUsername === req.user.username) {
            return res.json({ success: true, username: req.user.username });
        }
        const existing = UserModel.findByUsername(newUsername);
        if (existing && existing.id !== req.user.id) {
            return res.status(400).json({ success: false, error: "Username already taken by another account." });
        }

        UserModel.updateUsername(newUsername, req.user.id);
        req.user.username = newUsername;

        res.json({
            success: true,
            username: newUsername
        });
    },

    // POST /api/update-password
    async updatePassword(req, res) {
        const currentPassword = req.body.currentPassword || "";
        const newPassword = req.body.newPassword || "";
        const confirmPassword = req.body.confirmPassword || "";

        if (!currentPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({ success: false, error: "All password fields are required." });
        }
        if (newPassword.length < 3) {
            return res.status(400).json({ success: false, error: "New password must be at least 3 characters." });
        }
        if (newPassword !== confirmPassword) {
            return res.status(400).json({ success: false, error: "New passwords do not match." });
        }

        let currentMatches = false;
        if (req.user.password.startsWith("$2a$") || req.user.password.startsWith("$2b$")) {
            currentMatches = await bcrypt.compare(currentPassword, req.user.password);
        } else {
            currentMatches = (req.user.password === currentPassword);
        }

        if (!currentMatches) {
            return res.status(400).json({ success: false, error: "Current password is incorrect." });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        UserModel.updatePassword(hashedPassword, req.user.id);
        req.user.password = hashedPassword;

        res.json({ success: true });
    },

    // POST /api/update-default-category
    updateDefaultCategory(req, res) {
        const category = req.body.category || "";
        if (!allowedCategories.includes(category)) {
            return res.status(400).json({ success: false, error: "Invalid category selected." });
        }

        UserModel.updateDefaultCategory(category, req.user.id);
        req.user.default_category = category;

        res.json({ success: true, defaultCategory: category });
    },

    // POST /api/logout-other-sessions
    logoutOtherSessions(req, res) {
        const currentToken = req.cookies.session_token || "";
        UserModel.deleteOtherSessions(req.user.id, currentToken);
        const remainingCount = UserModel.countSessions(req.user.id);

        res.json({ success: true, activeSessions: remainingCount });
    },

    // POST /api/generate-ai-advice
    async generateAiAdvice(req, res) {
        const expenses = ExpenseModel.getAllByUserId(req.user.id);
        const totalSpent = ExpenseModel.getTotalSpent(req.user.id);
        const activeCurrency = currencyConfig[req.user.currency] || currencyConfig.USD;

        const advice = await generateAdvice(req.user, expenses, totalSpent, activeCurrency);
        UserModel.updateAdvice(advice, req.user.id);
        req.user.ai_advice = advice;

        res.json({
            success: true,
            advice
        });
    }
};

module.exports = ApiController;
