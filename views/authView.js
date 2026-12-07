// ==========================================
// AUTHENTICATION PORTAL VIEW
// Sign In / Register Forms | Currency Radio Selector | Day / Dark Sign
// ==========================================
const { svgFlags, currencyConfig } = require("../config/constants");

function renderAuthView({ errorMessage = "", mode = "login" }) {
    const isLogin = mode === "login";

    const currencyRadioOptions = Object.keys(currencyConfig).map(key => `
        <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:normal; font-size:13px; color:var(--text-sub); margin-bottom:0;">
            <input type="radio" name="currency" value="${key}" ${key === "USD" ? "checked" : ""} style="width:auto; margin:0;" />
            ${svgFlags[key]}
            <span>${key} (${currencyConfig[key].symbol.trim()})</span>
        </label>
    `).join("");

    return `
    <!DOCTYPE html>
    <html lang="en" data-theme="dark">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${isLogin ? "Sign In" : "Register"} - Budget Manager</title>
        <style>
            :root {
                --bg-body: #0b0f19;
                --bg-shell: #151e2e;
                --bg-card: #0e1626;
                --bg-track: #1c273a;
                --border: #283548;
                --text-main: #f8fafc;
                --text-muted: #94a3b8;
                --text-sub: #cbd5e1;
                --accent: #6366f1;
                --accent-hover: #4f46e5;
                --danger: #ef4444;
                --shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
                --card-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
            }

            [data-theme="light"] {
                --bg-body: #f1f5f9;
                --bg-shell: #ffffff;
                --bg-card: #f8fafc;
                --bg-track: #e2e8f0;
                --border: #cbd5e1;
                --text-main: #0f172a;
                --text-muted: #64748b;
                --text-sub: #334155;
                --accent: #4f46e5;
                --accent-hover: #4338ca;
                --danger: #dc2626;
                --shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
                --card-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
            }

            * { box-sizing: border-box; }
            body {
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                background: var(--bg-body);
                color: var(--text-main);
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                margin: 0;
                padding: 20px;
                font-size: 14px;
                line-height: 1.5;
                transition: background 0.25s ease, color 0.25s ease;
            }
            .theme-toggle-btn {
                position: fixed;
                top: 18px;
                right: 20px;
                z-index: 100;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: var(--bg-shell);
                border: 1px solid var(--border);
                color: var(--text-main);
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                box-shadow: var(--card-shadow);
                transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease, background 0.25s ease;
                padding: 0;
            }
            .theme-toggle-btn:hover {
                border-color: var(--accent);
                color: var(--accent);
                transform: scale(1.06);
            }
            .theme-toggle-btn svg {
                display: block;
            }
            .auth-card {
                background: var(--bg-shell);
                border: 1px solid var(--border);
                border-radius: 14px;
                width: 420px;
                max-width: 100%;
                padding: 30px;
                box-shadow: var(--shadow);
                transition: background 0.25s ease, border-color 0.25s ease;
            }
            h1 {
                font-size: 20px;
                font-weight: 700;
                color: var(--text-main);
                margin: 0 0 6px 0;
                text-align: center;
            }
            .subtitle {
                font-size: 13px;
                color: var(--text-muted);
                text-align: center;
                margin: 0 0 20px 0;
            }
            .tab-bar {
                display: flex;
                border: 1px solid var(--border);
                border-radius: 8px;
                padding: 3px;
                margin-bottom: 22px;
                background: var(--bg-card);
            }
            .tab {
                flex: 1;
                text-align: center;
                padding: 8px;
                font-size: 13px;
                font-weight: 600;
                color: var(--text-muted);
                text-decoration: none;
                border-radius: 6px;
                transition: all 0.2s;
            }
            .tab.active {
                background: var(--bg-track);
                color: var(--text-main);
            }
            .form-group {
                margin-bottom: 14px;
            }
            label {
                display: block;
                font-size: 12px;
                font-weight: 500;
                color: var(--text-sub);
                margin-bottom: 6px;
            }
            input {
                width: 100%;
                padding: 10px 12px;
                border-radius: 6px;
                border: 1px solid var(--border);
                background: var(--bg-card);
                color: var(--text-main);
                font-size: 14px;
                outline: none;
                transition: border-color 0.2s;
            }
            input:focus {
                border-color: var(--accent);
            }
            .currency-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 10px;
                padding: 12px;
                background: var(--bg-card);
                border: 1px solid var(--border);
                border-radius: 6px;
            }
            .btn-primary {
                width: 100%;
                background: var(--accent);
                color: white;
                border: none;
                padding: 11px;
                border-radius: 6px;
                font-size: 14px;
                font-weight: 600;
                cursor: pointer;
                transition: background 0.2s;
                margin-top: 8px;
            }
            .btn-primary:hover {
                background: var(--accent-hover);
            }
            .error-banner {
                background: var(--danger);
                color: white;
                padding: 10px;
                border-radius: 6px;
                font-size: 13px;
                text-align: center;
                margin-bottom: 18px;
            }
            .footer-text {
                font-size: 12px;
                color: var(--text-muted);
                text-align: center;
                margin-top: 18px;
            }
            .footer-text a {
                color: var(--accent);
                text-decoration: none;
                font-weight: 600;
            }
        </style>
    </head>
    <body>
        <!-- Telegram-style Top-Right Corner Theme Sign -->
        <button id="theme-toggle-btn" class="theme-toggle-btn" onclick="toggleTheme()" title="Switch to Day Mode" aria-label="Toggle Day and Dark Mode">
            <span id="theme-icon"></span>
        </button>

        <div class="auth-card">
            <h1>Budget Manager</h1>
            <p class="subtitle">${isLogin ? "Sign in to access your dashboard" : "Create your private financial ledger"}</p>

            ${errorMessage ? `<div class="error-banner">${errorMessage}</div>` : ""}

            <div class="tab-bar">
                <a href="/login" class="tab ${isLogin ? 'active' : ''}">Sign In</a>
                <a href="/register" class="tab ${!isLogin ? 'active' : ''}">Register</a>
            </div>

            ${isLogin ? `
                <form method="POST" action="/login">
                    <div class="form-group">
                        <label>Username</label>
                        <input type="text" name="username" placeholder="e.g. abrham" autofocus required />
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" name="password" placeholder="Enter password" required />
                    </div>
                    <button type="submit" class="btn-primary">Sign In</button>
                </form>
                <div class="footer-text">
                    Do not have an account? <a href="/register">Register here</a>
                </div>
            ` : `
                <form method="POST" action="/register">
                    <div class="form-group">
                        <label>Username</label>
                        <input type="text" name="username" placeholder="Choose a username" autofocus required />
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" name="password" placeholder="Choose a password" required />
                    </div>
                    <div class="form-group">
                        <label>Preferred Base Currency</label>
                        <div class="currency-grid">
                            ${currencyRadioOptions}
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Initial Budget Target</label>
                        <input type="number" name="budget" value="500" required />
                    </div>
                    <button type="submit" class="btn-primary">Create Account</button>
                </form>
                <div class="footer-text">
                    Already have an account? <a href="/login">Sign In here</a>
                </div>
            `}
        </div>

        <script>
            const sunSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
            const moonSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

            function initTheme() {
                const savedTheme = localStorage.getItem("budget_theme") || "dark";
                document.documentElement.setAttribute("data-theme", savedTheme);
                updateThemeButton(savedTheme);
            }

            function toggleTheme() {
                const current = document.documentElement.getAttribute("data-theme") || "dark";
                const next = current === "dark" ? "light" : "dark";
                document.documentElement.setAttribute("data-theme", next);
                localStorage.setItem("budget_theme", next);
                updateThemeButton(next);
            }

            function updateThemeButton(theme) {
                const iconEl = document.getElementById("theme-icon");
                const btnEl = document.getElementById("theme-toggle-btn");
                if (iconEl) {
                    iconEl.innerHTML = theme === "dark" ? sunSvg : moonSvg;
                }
                if (btnEl) {
                    btnEl.title = theme === "dark" ? "Switch to Day Mode" : "Switch to Dark Mode";
                }
            }

            initTheme();
        </script>
    </body>
    </html>
    `;
}

module.exports = renderAuthView;
