// ==========================================
// MASTER APPLICATION LAYOUT
// Day / Dark Theme Engine | Responsive Shell | Top Navigation Bar
// Proportional Typography Hierarchy | Zero Emojis
// ==========================================
const { svgFlags } = require("../config/constants");

function renderLayout({ title, activeTab, user, metrics, content }) {
    const activeCurrencyKey = metrics.activeCurrencyKey;
    const symbol = metrics.symbol;

    return `
    <!DOCTYPE html>
    <html lang="en" data-theme="dark">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} - Budget Manager</title>
        <style>
            :root {
                --bg-body: #0b0f19;
                --bg-shell: #151e2e;
                --bg-card: #0e1626;
                --bg-input: #151e2e;
                --bg-track: #1c273a;
                --border: #283548;
                --text-main: #f8fafc;
                --text-muted: #94a3b8;
                --text-sub: #cbd5e1;
                --accent: #6366f1;
                --accent-hover: #4f46e5;
                --accent-subtle: rgba(99, 102, 241, 0.15);
                --danger: #ef4444;
                --success: #10b981;
                --warning: #f59e0b;
                --info: #38bdf8;
                --shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
                --card-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
            }

            [data-theme="light"] {
                --bg-body: #f1f5f9;
                --bg-shell: #ffffff;
                --bg-card: #f8fafc;
                --bg-input: #ffffff;
                --bg-track: #e2e8f0;
                --border: #cbd5e1;
                --text-main: #0f172a;
                --text-muted: #64748b;
                --text-sub: #334155;
                --accent: #4f46e5;
                --accent-hover: #4338ca;
                --accent-subtle: rgba(79, 70, 229, 0.1);
                --danger: #dc2626;
                --success: #059669;
                --warning: #d97706;
                --info: #0284c7;
                --shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
                --card-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
            }

            * { box-sizing: border-box; }
            body {
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                background: var(--bg-body);
                color: var(--text-main);
                margin: 0;
                padding: 30px 15px;
                display: flex;
                justify-content: center;
                align-items: flex-start;
                min-height: 100vh;
                font-size: 14px;
                line-height: 1.5;
                transition: background 0.25s ease, color 0.25s ease;
            }
            .app-shell {
                background: var(--bg-shell);
                border: 1px solid var(--border);
                border-radius: 16px;
                width: 700px;
                max-width: 100%;
                padding: 28px;
                box-shadow: var(--shadow);
                transition: background 0.25s ease, border-color 0.25s ease;
            }

            /* Header Bar */
            .header-bar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 10px;
                padding-bottom: 16px;
                border-bottom: 1px solid var(--border);
            }
            .brand-group {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            .brand-title {
                font-size: 15px;
                font-weight: 700;
                letter-spacing: 0.5px;
                color: var(--text-main);
                text-transform: uppercase;
            }
            .user-chip {
                font-size: 12px;
                background: var(--bg-card);
                border: 1px solid var(--border);
                padding: 4px 10px;
                border-radius: 20px;
                color: var(--text-muted);
            }
            .user-chip strong {
                color: var(--info);
                font-weight: 600;
                text-transform: capitalize;
            }
            .header-right {
                display: flex;
                align-items: center;
                gap: 8px;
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
            @media (max-width: 820px) {
                body {
                    padding-top: 70px;
                }
            }
            .currency-badge {
                display: flex;
                align-items: center;
                gap: 6px;
                font-size: 12px;
                color: var(--text-sub);
                background: var(--bg-card);
                border: 1px solid var(--border);
                padding: 4px 10px;
                border-radius: 6px;
            }
            .logout-btn {
                color: var(--text-muted);
                text-decoration: none;
                font-size: 12px;
                border: 1px solid var(--border);
                padding: 4px 10px;
                border-radius: 6px;
                transition: all 0.2s;
            }
            .logout-btn:hover {
                background: var(--bg-card);
                color: var(--danger);
                border-color: var(--danger);
            }

            /* Top Navigation Bar */
            .nav-tabs {
                display: flex;
                gap: 6px;
                background: var(--bg-card);
                padding: 5px;
                border-radius: 10px;
                border: 1px solid var(--border);
                margin: 20px 0;
            }
            .nav-item {
                flex: 1;
                text-align: center;
                padding: 9px 12px;
                font-size: 13px;
                font-weight: 600;
                color: var(--text-muted);
                text-decoration: none;
                border-radius: 7px;
                transition: all 0.2s;
            }
            .nav-item:hover {
                color: var(--text-main);
                background: var(--accent-subtle);
            }
            .nav-item.active {
                background: var(--accent);
                color: white;
                box-shadow: 0 2px 8px rgba(99, 102, 241, 0.4);
            }

            /* Proportional Typography & Common Headings */
            .page-title-row {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }
            .page-heading {
                font-size: 20px;
                font-weight: 700;
                color: var(--text-main);
                margin: 0;
                line-height: 1.3;
            }
            .page-subheading {
                font-size: 13px;
                color: var(--text-muted);
                margin: 4px 0 0 0;
            }

            /* Stat Cards */
            .stat-grid {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 12px;
                margin-bottom: 18px;
            }
            .stat-card {
                background: var(--bg-card);
                border: 1px solid var(--border);
                border-radius: 10px;
                padding: 16px;
                text-align: center;
                box-shadow: var(--card-shadow);
                min-width: 0;
            }
            .stat-label-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 6px;
            }
            .stat-label {
                font-size: 11px;
                font-weight: 600;
                color: var(--text-muted);
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }
            .stat-eye-btn {
                background: transparent;
                border: none;
                color: var(--text-muted);
                cursor: pointer;
                padding: 2px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                border-radius: 4px;
                opacity: 0.7;
                transition: opacity 0.2s, color 0.2s, background 0.2s;
            }
            .stat-eye-btn:hover {
                opacity: 1;
                color: var(--accent);
                background: var(--accent-subtle);
            }
            .btn-privacy {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                background: var(--bg-card);
                border: 1px solid var(--border);
                color: var(--text-sub);
                padding: 6px 12px;
                border-radius: 8px;
                font-size: 12px;
                font-weight: 600;
                cursor: pointer;
                transition: border-color 0.2s, color 0.2s, background 0.2s;
            }
            .btn-privacy:hover {
                border-color: var(--accent);
                color: var(--accent);
            }
            .stat-value {
                font-size: 22px;
                font-weight: 700;
                margin-top: 6px;
                letter-spacing: -0.5px;
            }

            /* Progress Bar */
            .progress-section {
                background: var(--bg-card);
                border: 1px solid var(--border);
                border-radius: 10px;
                padding: 16px;
                margin-bottom: 18px;
                box-shadow: var(--card-shadow);
            }
            .progress-header {
                display: flex;
                justify-content: space-between;
                font-size: 12px;
                font-weight: 600;
                color: var(--text-sub);
                margin-bottom: 8px;
            }
            .progress-track {
                background: var(--bg-track);
                border-radius: 999px;
                height: 10px;
                width: 100%;
                overflow: hidden;
            }
            .progress-fill {
                height: 100%;
                border-radius: 999px;
                transition: width 0.35s cubic-bezier(0.16, 1, 0.3, 1), background 0.35s ease;
            }

            /* Status Banner */
            .status-banner {
                padding: 11px 16px;
                border-radius: 8px;
                font-weight: 600;
                font-size: 13px;
                text-align: center;
                margin-bottom: 18px;
                transition: background 0.3s;
            }

            /* Card Containers */
            .form-card {
                background: var(--bg-card);
                border: 1px solid var(--border);
                border-radius: 10px;
                padding: 18px;
                margin-bottom: 20px;
                box-shadow: var(--card-shadow);
            }
            .form-title {
                font-size: 13px;
                font-weight: 600;
                color: var(--text-muted);
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin-bottom: 12px;
            }
            .form-row {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .form-split-top {
                display: grid;
                grid-template-columns: minmax(0, 2fr) minmax(0, 1.2fr);
                gap: 10px;
            }
            .form-split-bottom {
                display: grid;
                grid-template-columns: minmax(0, 1fr) auto;
                gap: 10px;
                align-items: stretch;
            }
            input, select {
                background: var(--bg-input);
                border: 1px solid var(--border);
                border-radius: 6px;
                color: var(--text-main);
                padding: 10px 12px;
                font-size: 13px;
                outline: none;
                transition: border-color 0.2s;
                min-width: 0;
                width: 100%;
            }
            input:focus, select:focus {
                border-color: var(--accent);
            }

            /* Custom Price Stepper (- / Price / +) */
            .price-stepper {
                display: flex;
                align-items: stretch;
                background: var(--bg-input);
                border: 1px solid var(--border);
                border-radius: 6px;
                overflow: hidden;
                transition: border-color 0.2s;
                min-width: 0;
                width: 100%;
            }
            .price-stepper:focus-within {
                border-color: var(--accent);
            }
            .stepper-btn {
                background: var(--bg-track);
                color: var(--text-main);
                border: none;
                width: 38px;
                min-width: 38px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: background 0.15s ease, color 0.15s ease;
                padding: 0;
            }
            .stepper-btn:hover {
                background: var(--accent);
                color: white;
            }
            .stepper-btn:active {
                opacity: 0.85;
            }
            .price-stepper input[type="number"] {
                border: none;
                border-left: 1px solid var(--border);
                border-right: 1px solid var(--border);
                border-radius: 0;
                text-align: center;
                font-weight: 600;
                flex: 1;
                min-width: 0;
                width: 100%;
                background: transparent;
                -moz-appearance: textfield;
            }
            .price-stepper input[type="number"]::-webkit-outer-spin-button,
            .price-stepper input[type="number"]::-webkit-inner-spin-button {
                -webkit-appearance: none;
                margin: 0;
            }

            @media (max-width: 600px) {
                .form-split-top,
                .form-split-bottom,
                .stat-grid {
                    grid-template-columns: 1fr;
                }
            }
            .btn-primary {
                background: var(--accent);
                color: white;
                border: none;
                padding: 10px 18px;
                border-radius: 6px;
                font-size: 13px;
                font-weight: 600;
                cursor: pointer;
                transition: background 0.2s, opacity 0.2s;
                white-space: nowrap;
            }
            .btn-primary:hover:not(:disabled) {
                background: var(--accent-hover);
            }
            .btn-primary:disabled {
                opacity: 0.6;
                cursor: not-allowed;
            }
            .btn-secondary {
                background: var(--bg-track);
                color: var(--text-main);
                border: 1px solid var(--border);
                padding: 9px 14px;
                border-radius: 6px;
                font-size: 12px;
                font-weight: 600;
                cursor: pointer;
                transition: background 0.2s;
            }
            .btn-secondary:hover:not(:disabled) {
                border-color: var(--accent);
            }
            .btn-delete {
                background: transparent;
                color: var(--text-muted);
                border: 1px solid var(--border);
                padding: 4px 9px;
                border-radius: 4px;
                font-size: 11px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s;
            }
            .btn-delete:hover {
                background: var(--danger);
                color: white;
                border-color: var(--danger);
            }

            /* Lists & Badges */
            ul.item-list {
                list-style: none;
                padding: 0;
                margin: 0;
            }
            .expense-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 12px 14px;
                background: var(--bg-card);
                border: 1px solid var(--border);
                border-radius: 8px;
                margin-bottom: 8px;
                font-size: 14px;
                box-shadow: var(--card-shadow);
            }
            .category-badge {
                font-size: 11px;
                background: var(--bg-track);
                border: 1px solid var(--border);
                color: var(--text-muted);
                padding: 2px 7px;
                border-radius: 4px;
                margin-left: 8px;
                font-weight: 600;
                text-transform: uppercase;
            }

            /* Micro-Animations */
            @keyframes itemSlideDown {
                from { opacity: 0; transform: translateY(-8px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .item-enter {
                animation: itemSlideDown 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            .item-exit {
                opacity: 0;
                transform: translateX(18px);
                transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
            }

            /* Footer */
            .app-footer {
                margin-top: 25px;
                padding-top: 15px;
                border-top: 1px solid var(--border);
                text-align: center;
                font-size: 11px;
                color: var(--text-muted);
            }
        </style>
    </head>
    <body>
        <!-- Telegram-style Top-Right Corner Theme Sign -->
        <button id="theme-toggle-btn" class="theme-toggle-btn" onclick="toggleTheme()" title="Switch to Day Mode" aria-label="Toggle Day and Dark Mode">
            <span id="theme-icon"></span>
        </button>

        <div class="app-shell">
            <!-- Header Bar -->
            <div class="header-bar">
                <div class="brand-group">
                    <div class="brand-title">Budget Manager</div>
                    <div class="user-chip">Account: <strong id="header-username">${user.username}</strong></div>
                </div>
                <div class="header-right">
                    <div class="currency-badge">
                        ${svgFlags[activeCurrencyKey]}
                        <span>${activeCurrencyKey} (${symbol.trim()})</span>
                    </div>
                    <a href="/logout" class="logout-btn">Sign Out</a>
                </div>
            </div>

            <!-- Top Navigation Bar -->
            <nav class="nav-tabs">
                <a href="/" class="nav-item ${activeTab === 'overview' ? 'active' : ''}">Overview</a>
                <a href="/expenses" class="nav-item ${activeTab === 'expenses' ? 'active' : ''}">Expenses</a>
                <a href="/analytics" class="nav-item ${activeTab === 'analytics' ? 'active' : ''}">AI Analytics</a>
                <a href="/settings" class="nav-item ${activeTab === 'settings' ? 'active' : ''}">Settings</a>
            </nav>

            <!-- Page Body Content -->
            <main>
                ${content}
            </main>

            <!-- Footer Badge -->
            <div class="app-footer">
                Express 5 Architecture | Native SQLite Database | REST API Engine
            </div>
        </div>

        <!-- Global Theme & Micro-Update Script -->
        <script>
            const sunSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
            const moonSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

            // 1. Day / Dark Mode Engine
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

            // Run theme check immediately
            initTheme();

            // 2. Price Stepper Control (- / +)
            function stepPrice(btn, direction) {
                const container = btn.closest(".price-stepper");
                if (!container) return;
                const input = container.querySelector("input[type='number']");
                if (!input) return;

                const stepAmount = Number(input.getAttribute("data-step")) || 1;
                const minVal = input.hasAttribute("min") ? Number(input.getAttribute("min")) : 0;
                const currentVal = parseFloat(input.value);

                let nextVal;
                if (isNaN(currentVal)) {
                    nextVal = direction > 0 ? stepAmount : minVal;
                } else {
                    nextVal = currentVal + (direction * stepAmount);
                }

                if (nextVal < minVal) nextVal = minVal;
                input.value = Math.round(nextVal * 100) / 100;
                input.focus();
            }

            // 3. Privacy Hide / Show Engine (Budget, Spent, Remaining)
            const eyeOpenSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
            const eyeClosedSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>';
            const statKeys = ["budget", "spent", "remaining"];

            function isStatHidden(key) {
                return localStorage.getItem("budget_hide_" + key) === "true";
            }

            function renderAllStatVisibilities() {
                let anyVisible = false;
                statKeys.forEach(key => {
                    const valueEl = document.getElementById("stat-" + key);
                    const eyeEl = document.getElementById("eye-icon-" + key);
                    const hidden = isStatHidden(key);
                    if (!hidden) anyVisible = true;

                    if (valueEl) {
                        const realVal = valueEl.getAttribute("data-real-value") || valueEl.textContent;
                        if (!valueEl.hasAttribute("data-real-value")) {
                            valueEl.setAttribute("data-real-value", realVal);
                        }
                        valueEl.textContent = hidden ? "••••••" : realVal;
                    }
                    if (eyeEl) {
                        eyeEl.innerHTML = hidden ? eyeClosedSvg : eyeOpenSvg;
                    }
                });

                const allIcon = document.getElementById("privacy-all-icon");
                const allLabel = document.getElementById("privacy-all-label");
                if (allIcon) {
                    allIcon.innerHTML = anyVisible ? eyeOpenSvg : eyeClosedSvg;
                }
                if (allLabel) {
                    allLabel.textContent = anyVisible ? "Hide All" : "Show All";
                }
            }

            function toggleStatVisibility(key) {
                const next = !isStatHidden(key);
                localStorage.setItem("budget_hide_" + key, next ? "true" : "false");
                renderAllStatVisibilities();
            }

            function toggleAllBalances() {
                const anyVisible = statKeys.some(k => !isStatHidden(k));
                const nextHidden = anyVisible ? "true" : "false";
                statKeys.forEach(k => localStorage.setItem("budget_hide_" + k, nextHidden));
                renderAllStatVisibilities();
            }

            // 4. Global Stat Updater
            function applyStats(stats) {
                const budgetEl = document.getElementById("stat-budget");
                const spentEl = document.getElementById("stat-spent");
                const remainingEl = document.getElementById("stat-remaining");
                const fillEl = document.getElementById("progress-fill");
                const percentEl = document.getElementById("progress-percent");
                const statusEl = document.getElementById("status-indicator");

                if (budgetEl) {
                    const val = stats.symbol + stats.displayBudget;
                    budgetEl.setAttribute("data-real-value", val);
                    if (!isStatHidden("budget")) budgetEl.textContent = val;
                }
                if (spentEl) {
                    const val = stats.symbol + stats.displaySpent;
                    spentEl.setAttribute("data-real-value", val);
                    if (!isStatHidden("spent")) spentEl.textContent = val;
                }
                if (remainingEl) {
                    const val = stats.symbol + stats.displayRemaining;
                    remainingEl.setAttribute("data-real-value", val);
                    if (!isStatHidden("remaining")) remainingEl.textContent = val;
                    remainingEl.style.color = stats.isOverBudget ? '#ef4444' : '#10b981';
                }
                if (fillEl) {
                    fillEl.style.width = stats.visualPercent + '%';
                    fillEl.style.background = stats.progressBarColor;
                }
                if (percentEl) {
                    percentEl.textContent = stats.actualPercent + '%';
                    percentEl.style.color = stats.progressBarColor;
                }
                if (statusEl) {
                    statusEl.textContent = stats.statusText;
                    statusEl.style.background = stats.isOverBudget ? '#ef4444' : '#10b981';
                }
            }

            // Initialize privacy masks on load
            renderAllStatVisibilities();
        </script>
    </body>
    </html>
    `;
}

module.exports = renderLayout;
