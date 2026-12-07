// ==========================================
// EXPENSE DATA MODEL
// Queries, Aggregates, Category Breakdowns
// ==========================================
const db = require("../config/db");

const stmtGetExpensesByUserId = db.prepare("SELECT * FROM expenses WHERE user_id = ? ORDER BY id DESC");
const stmtGetRecentExpenses = db.prepare("SELECT * FROM expenses WHERE user_id = ? ORDER BY id DESC LIMIT ?");
const stmtGetTotalSpentByUserId = db.prepare("SELECT COALESCE(SUM(cost), 0) AS total FROM expenses WHERE user_id = ?");
const stmtGetCategoryBreakdown = db.prepare(`
    SELECT category, COALESCE(SUM(cost), 0) AS total, COUNT(*) AS count
    FROM expenses
    WHERE user_id = ?
    GROUP BY category
    ORDER BY total DESC
`);
const stmtInsertExpense = db.prepare("INSERT INTO expenses (user_id, name, cost, category) VALUES (?, ?, ?, ?)");
const stmtDeleteExpenseById = db.prepare("DELETE FROM expenses WHERE id = ? AND user_id = ?");
const stmtClearExpensesByUserId = db.prepare("DELETE FROM expenses WHERE user_id = ?");

const ExpenseModel = {
    getAllByUserId(userId) {
        return stmtGetExpensesByUserId.all(userId);
    },
    getRecentByUserId(userId, limit = 5) {
        return stmtGetRecentExpenses.all(userId, limit);
    },
    getTotalSpent(userId) {
        const result = stmtGetTotalSpentByUserId.get(userId);
        return result ? result.total : 0;
    },
    getCategoryBreakdown(userId) {
        return stmtGetCategoryBreakdown.all(userId);
    },
    create(userId, name, cost, category) {
        return stmtInsertExpense.run(userId, name, cost, category);
    },
    deleteById(id, userId) {
        return stmtDeleteExpenseById.run(id, userId);
    },
    clearAll(userId) {
        return stmtClearExpensesByUserId.run(userId);
    }
};

module.exports = ExpenseModel;
