// ==========================================
// REST API ROUTES
// /api/add, /api/delete-expense, /api/update-budget, /api/generate-ai-advice
// Protected by requireAuth
// ==========================================
const express = require("express");
const router = express.Router();
const ApiController = require("../controllers/apiController");
const { requireAuth } = require("../middleware/authMiddleware");

// All API routes require login
router.use(requireAuth);

router.post("/add", ApiController.addExpense);
router.post("/delete-expense", ApiController.deleteExpense);
router.post("/update-budget", ApiController.updateBudget);
router.post("/update-username", ApiController.updateUsername);
router.post("/update-password", ApiController.updatePassword);
router.post("/update-default-category", ApiController.updateDefaultCategory);
router.post("/logout-other-sessions", ApiController.logoutOtherSessions);
router.post("/generate-ai-advice", ApiController.generateAiAdvice);

module.exports = router;
