// ==========================================
// USER & SESSION DATA MODEL
// Pre-compiled prepared statements for speed & security
// ==========================================
const db = require("../config/db");

const stmtFindUserByUsername = db.prepare("SELECT * FROM users WHERE username = ?");
const stmtFindUserById = db.prepare("SELECT * FROM users WHERE id = ?");
const stmtInsertUser = db.prepare("INSERT INTO users (username, password, budget, currency) VALUES (?, ?, ?, ?)");
const stmtUpdateUserCurrency = db.prepare("UPDATE users SET currency = ? WHERE id = ?");
const stmtUpdateUserAdvice = db.prepare("UPDATE users SET ai_advice = ? WHERE id = ?");
const stmtUpdateUserBudget = db.prepare("UPDATE users SET budget = ? WHERE id = ?");
const stmtUpdateUserPassword = db.prepare("UPDATE users SET password = ? WHERE id = ?");
const stmtUpdateUsername = db.prepare("UPDATE users SET username = ? WHERE id = ?");
const stmtUpdateDefaultCategory = db.prepare("UPDATE users SET default_category = ? WHERE id = ?");

const stmtInsertSession = db.prepare("INSERT INTO sessions (token, user_id) VALUES (?, ?)");
const stmtFindSession = db.prepare(`
    SELECT users.* FROM sessions
    JOIN users ON sessions.user_id = users.id
    WHERE sessions.token = ?
`);
const stmtDeleteSession = db.prepare("DELETE FROM sessions WHERE token = ?");
const stmtDeleteOtherSessions = db.prepare("DELETE FROM sessions WHERE user_id = ? AND token != ?");
const stmtCountUserSessions = db.prepare("SELECT COUNT(*) AS count FROM sessions WHERE user_id = ?");

const UserModel = {
    findByUsername(username) {
        return stmtFindUserByUsername.get(username);
    },
    findById(id) {
        return stmtFindUserById.get(id);
    },
    create(username, password, budget, currency) {
        return stmtInsertUser.run(username, password, budget, currency);
    },
    updateCurrency(currency, userId) {
        return stmtUpdateUserCurrency.run(currency, userId);
    },
    updateBudget(budget, userId) {
        return stmtUpdateUserBudget.run(budget, userId);
    },
    updateUsername(username, userId) {
        return stmtUpdateUsername.run(username, userId);
    },
    updatePassword(password, userId) {
        return stmtUpdateUserPassword.run(password, userId);
    },
    updateDefaultCategory(category, userId) {
        return stmtUpdateDefaultCategory.run(category, userId);
    },
    updateAdvice(advice, userId) {
        return stmtUpdateUserAdvice.run(advice, userId);
    },
    createSession(token, userId) {
        return stmtInsertSession.run(token, userId);
    },
    findUserBySessionToken(token) {
        return stmtFindSession.get(token) || null;
    },
    deleteSession(token) {
        return stmtDeleteSession.run(token);
    },
    deleteOtherSessions(userId, currentToken) {
        return stmtDeleteOtherSessions.run(userId, currentToken);
    },
    countSessions(userId) {
        const res = stmtCountUserSessions.get(userId);
        return res ? res.count : 1;
    }
};

module.exports = UserModel;
