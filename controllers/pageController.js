// ==========================================
// PAGE CONTROLLER
// Renders Overview, Expenses Ledger, Analytics, and Settings pages
// ==========================================
const renderLayout = require("../views/layout");
const renderOverviewPage = require("../views/overviewView");
const renderExpensesPage = require("../views/expensesView");
const renderAnalyticsPage = require("../views/analyticsView");
const renderSettingsPage = require("../views/settingsView");

const ExpenseModel = require("../models/expenseModel");
const UserModel = require("../models/userModel");
const { getUserFinancialMetrics } = require("../services/statsService");
const { currencyConfig } = require("../config/constants");

const PageController = {
    // Page 1: Overview
    showOverview(req, res) {
        const metrics = getUserFinancialMetrics(req.user);
        const recentExpenses = ExpenseModel.getRecentByUserId(req.user.id, 5);
        const content = renderOverviewPage(metrics, recentExpenses, req.user.default_category || "General");

        res.send(renderLayout({
            title: "Overview",
            activeTab: "overview",
            user: req.user,
            metrics,
            content
        }));
    },

    // Page 2: Full Expenses Ledger
    showExpenses(req, res) {
        const metrics = getUserFinancialMetrics(req.user);
        const expenses = ExpenseModel.getAllByUserId(req.user.id);
        const content = renderExpensesPage(metrics, expenses, req.user.default_category || "General");

        res.send(renderLayout({
            title: "Expenses",
            activeTab: "expenses",
            user: req.user,
            metrics,
            content
        }));
    },

    // Page 3: AI Analytics & Category Insights
    showAnalytics(req, res) {
        const metrics = getUserFinancialMetrics(req.user);
        const categoryBreakdown = ExpenseModel.getCategoryBreakdown(req.user.id);
        const content = renderAnalyticsPage(metrics, categoryBreakdown, req.user);

        res.send(renderLayout({
            title: "AI Analytics",
            activeTab: "analytics",
            user: req.user,
            metrics,
            content
        }));
    },

    // Page 4: Settings & Preferences
    showSettings(req, res) {
        const metrics = getUserFinancialMetrics(req.user);
        const expensesCount = ExpenseModel.getAllByUserId(req.user.id).length;
        const activeSessions = UserModel.countSessions(req.user.id);
        const content = renderSettingsPage(metrics, req.user, { expensesCount, activeSessions });

        res.send(renderLayout({
            title: "Settings",
            activeTab: "settings",
            user: req.user,
            metrics,
            content
        }));
    },

    // Switch Visual Currency
    handleSetCurrency(req, res) {
        const selectedCurrency = req.body.currency;
        if (currencyConfig[selectedCurrency]) {
            UserModel.updateCurrency(selectedCurrency, req.user.id);
        }
        res.redirect("/settings");
    },

    // Export Expenses as CSV
    handleExportCsv(req, res) {
        const metrics = getUserFinancialMetrics(req.user);
        const expenses = ExpenseModel.getAllByUserId(req.user.id);
        const header = "ID,Item,Category,Cost,Currency,Date\n";
        const rows = expenses.map(item => {
            const safeName = `"${String(item.name || "").replace(/"/g, '""')}"`;
            const safeCat = `"${String(item.category || "General").replace(/"/g, '""')}"`;
            const converted = (item.cost * metrics.rate).toFixed(2);
            const date = item.created_at || "";
            return `${item.id},${safeName},${safeCat},${converted},${metrics.activeCurrencyKey},"${date}"`;
        }).join("\n");

        res.setHeader("Content-Type", "text/csv; charset=utf-8");
        res.setHeader("Content-Disposition", `attachment; filename="budget-${req.user.username}.csv"`);
        res.send(header + rows);
    },

    // Reset All Expenses
    handleReset(req, res) {
        ExpenseModel.clearAll(req.user.id);
        UserModel.updateAdvice(null, req.user.id);
        res.redirect("/");
    }
};

module.exports = PageController;
