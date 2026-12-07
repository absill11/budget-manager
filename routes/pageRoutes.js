// ==========================================
// PAGE ROUTES (HTML VIEWS)
// /, /expenses, /analytics, /settings
// Protected by requireAuth
// ==========================================
const express = require("express");
const router = express.Router();
const PageController = require("../controllers/pageController");
const { requireAuth } = require("../middleware/authMiddleware");

// All page routes require login
router.use(requireAuth);

router.get("/", PageController.showOverview);
router.get("/expenses", PageController.showExpenses);
router.get("/analytics", PageController.showAnalytics);
router.get("/settings", PageController.showSettings);

router.post("/set-currency", PageController.handleSetCurrency);
router.get("/export-csv", PageController.handleExportCsv);
router.get("/reset", PageController.handleReset);

module.exports = router;
