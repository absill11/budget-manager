// ==========================================
// AUTHENTICATION MIDDLEWARE
// Attaches req.user & guards protected routes
// ==========================================
const UserModel = require("../models/userModel");

function authenticateUser(req, res, next) {
    const token = req.cookies.session_token;
    if (token) {
        req.user = UserModel.findUserBySessionToken(token);
    } else {
        req.user = null;
    }
    next();
}

function requireAuth(req, res, next) {
    if (!req.user) {
        const isApi = req.path.startsWith("/api") || req.xhr || req.headers.accept?.includes("application/json");
        if (isApi) {
            return res.status(401).json({ success: false, error: "Authentication required" });
        }
        return res.redirect("/login");
    }
    next();
}

module.exports = {
    authenticateUser,
    requireAuth
};
