// ==========================================
// DATABASE CONFIGURATION & INITIALIZATION
// Engine: Native SQLite (node:sqlite)
// ==========================================
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const dbPath = process.env.DB_PATH || path.join(__dirname, "..", "budget.db");
const db = new DatabaseSync(dbPath);

// Enable foreign key constraints
db.exec("PRAGMA foreign_keys = ON;");

// Initialize Schema
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        budget REAL NOT NULL DEFAULT 500,
        currency TEXT NOT NULL DEFAULT 'USD',
        default_category TEXT NOT NULL DEFAULT 'General',
        ai_advice TEXT
    );

    CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        cost REAL NOT NULL,
        category TEXT NOT NULL DEFAULT 'General',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS sessions (
        token TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
`);

// Safe column migrations for existing databases
try {
    db.exec("ALTER TABLE users ADD COLUMN currency TEXT NOT NULL DEFAULT 'USD';");
} catch (e) {}

try {
    db.exec("ALTER TABLE users ADD COLUMN ai_advice TEXT;");
} catch (e) {}

try {
    db.exec("ALTER TABLE users ADD COLUMN default_category TEXT NOT NULL DEFAULT 'General';");
} catch (e) {}

try {
    db.exec("ALTER TABLE expenses ADD COLUMN category TEXT NOT NULL DEFAULT 'General';");
} catch (e) {}

module.exports = db;
