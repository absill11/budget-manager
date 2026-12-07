// ==========================================
// PAGE 4: SETTINGS & PREFERENCES VIEW
// Profile & Password | Budget & Category | Currency | Data Export & Sessions
// Zero Emojis | Proportional Typography | Day/Dark Theme Ready
// ==========================================
const { svgFlags, currencyConfig, allowedCategories } = require("../config/constants");

function renderSettingsPage(metrics, user, meta = {}) {
    const symbol = metrics.symbol;
    const activeCurrencyKey = metrics.activeCurrencyKey;
    const defaultCategory = user.default_category || "General";
    const expensesCount = meta.expensesCount || 0;
    const activeSessions = meta.activeSessions || 1;

    const flagButtonsHtml = Object.keys(currencyConfig).map(key => {
        const isActive = key === activeCurrencyKey;
        return `
            <button type="submit" name="currency" value="${key}" style="
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 10px 14px;
                border-radius: 8px;
                background: ${isActive ? 'var(--bg-track)' : 'var(--bg-card)'};
                border: 1px solid ${isActive ? 'var(--accent)' : 'var(--border)'};
                color: ${isActive ? 'var(--text-main)' : 'var(--text-muted)'};
                font-size: 13px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s;
                ${isActive ? 'box-shadow: 0 0 0 1px var(--accent);' : ''}
            ">
                ${svgFlags[key]}
                <span>${key} (${currencyConfig[key].symbol.trim()})</span>
            </button>
        `;
    }).join("");

    const defaultCategoryOptions = allowedCategories.map(cat => `
        <option value="${cat}" ${cat === defaultCategory ? "selected" : ""}>${cat}</option>
    `).join("");

    return `
        <!-- Page Header -->
        <div class="page-title-row">
            <div>
                <h2 class="page-heading">Account Settings</h2>
                <p class="page-subheading">Manage your profile, password, budget preferences, and exported data</p>
            </div>
        </div>

        <!-- 1. Profile & Security: Username + Password -->
        <div class="form-card">
            <div class="form-title">Profile & Security</div>

            <!-- Change Username -->
            <div style="margin-bottom: 18px; padding-bottom: 18px; border-bottom: 1px solid var(--border);">
                <label style="display:block; font-size:12px; font-weight:600; color:var(--text-sub); margin-bottom:6px;">
                    Account Username (Current: <strong style="color:var(--info);" id="settings-display-username">${user.username}</strong>)
                </label>
                <form id="form-settings-username" class="form-split-bottom">
                    <input type="text" name="newUsername" placeholder="Enter new username..." value="${user.username}" required />
                    <button type="submit" class="btn-primary">Update Username</button>
                </form>
                <div id="username-feedback" style="font-size:12px; margin-top:8px; display:none;"></div>
            </div>

            <!-- Change Password -->
            <div>
                <label style="display:block; font-size:12px; font-weight:600; color:var(--text-sub); margin-bottom:8px;">
                    Change Password (Bcrypt Encrypted)
                </label>
                <form id="form-settings-password" style="display:grid; gap:10px;">
                    <input type="password" name="currentPassword" placeholder="Current password..." required />
                    <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:10px;">
                        <input type="password" name="newPassword" placeholder="New password..." required />
                        <input type="password" name="confirmPassword" placeholder="Confirm new password..." required />
                    </div>
                    <div style="display:flex; justify-content:flex-end;">
                        <button type="submit" class="btn-primary">Update Password</button>
                    </div>
                </form>
                <div id="password-feedback" style="font-size:12px; margin-top:8px; display:none;"></div>
            </div>
        </div>

        <!-- 2. Budget Target & Default Category -->
        <div class="form-card">
            <div class="form-title">Budget & Quick-Add Preferences</div>

            <!-- Adjust Budget Target Limit -->
            <div style="margin-bottom: 18px; padding-bottom: 18px; border-bottom: 1px solid var(--border);">
                <p style="font-size:13px; color:var(--text-muted); margin:0 0 10px 0;">
                    Current active budget limit is <strong id="settings-current-budget" style="color:var(--info);">${symbol}${metrics.displayBudget}</strong>:
                </p>
                <form id="form-settings-budget" class="form-split-bottom">
                    <div class="price-stepper">
                        <button type="button" class="stepper-btn" onclick="stepPrice(this, -1)" title="Decrease limit" aria-label="Decrease limit">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                        <input type="number" step="any" min="1" data-step="50" name="newBudget" placeholder="New target limit (${symbol.trim()})..." required />
                        <button type="button" class="stepper-btn" onclick="stepPrice(this, 1)" title="Increase limit" aria-label="Increase limit">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                    </div>
                    <button type="submit" class="btn-primary">Update Budget</button>
                </form>
                <div id="budget-feedback" style="font-size:12px; color:var(--success); margin-top:8px; display:none;">Budget target successfully updated.</div>
            </div>

            <!-- Default Expense Category -->
            <div>
                <p style="font-size:13px; color:var(--text-muted); margin:0 0 10px 0;">
                    Default category pre-selected when adding new expenses:
                </p>
                <form id="form-settings-category" class="form-split-bottom">
                    <select name="category">
                        ${defaultCategoryOptions}
                    </select>
                    <button type="submit" class="btn-secondary">Save Default</button>
                </form>
                <div id="category-feedback" style="font-size:12px; margin-top:8px; display:none;"></div>
            </div>
        </div>

        <!-- 3. Display Currency -->
        <div class="form-card">
            <div class="form-title">Display & Conversion Currency</div>
            <p style="font-size:13px; color:var(--text-muted); margin:0 0 14px 0;">Select your visual currency. All figures across all pages convert automatically:</p>
            <form method="POST" action="/set-currency" style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                ${flagButtonsHtml}
            </form>
        </div>

        <!-- 4. Account Overview & Data Management -->
        <div class="form-card">
            <div class="form-title">Account Summary, Data & Sessions</div>
            <div style="display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:10px; font-size:13px; margin-bottom:16px;">
                <div style="background:var(--bg-track); padding:12px; border-radius:8px; border:1px solid var(--border);">
                    <div style="color:var(--text-muted); font-size:11px; text-transform:uppercase; font-weight:600;">Username</div>
                    <div id="info-username" style="color:var(--text-main); font-weight:700; font-size:14px; margin-top:4px; overflow:hidden; text-overflow:ellipsis;">${user.username}</div>
                </div>
                <div style="background:var(--bg-track); padding:12px; border-radius:8px; border:1px solid var(--border);">
                    <div style="color:var(--text-muted); font-size:11px; text-transform:uppercase; font-weight:600;">Account ID</div>
                    <div style="color:var(--text-main); font-weight:700; font-size:14px; margin-top:4px;">#${user.id}</div>
                </div>
                <div style="background:var(--bg-track); padding:12px; border-radius:8px; border:1px solid var(--border);">
                    <div style="color:var(--text-muted); font-size:11px; text-transform:uppercase; font-weight:600;">Expenses</div>
                    <div style="color:var(--text-main); font-weight:700; font-size:14px; margin-top:4px;">${expensesCount}</div>
                </div>
                <div style="background:var(--bg-track); padding:12px; border-radius:8px; border:1px solid var(--border);">
                    <div style="color:var(--text-muted); font-size:11px; text-transform:uppercase; font-weight:600;">Sessions</div>
                    <div id="info-sessions" style="color:var(--text-main); font-weight:700; font-size:14px; margin-top:4px;">${activeSessions}</div>
                </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
                <a href="/export-csv" class="btn-secondary" style="text-decoration:none; display:inline-block;">Export Expenses (CSV)</a>
                <button type="button" id="btn-logout-others" class="btn-secondary" onclick="logoutOtherSessions()">Sign Out Other Devices</button>
            </div>
            <div id="session-feedback" style="font-size:12px; margin-top:8px; display:none;"></div>
        </div>

        <!-- 5. Danger Zone -->
        <div class="form-card" style="border:1px solid rgba(239, 68, 68, 0.4); background:rgba(239, 68, 68, 0.04);">
            <div style="font-size:13px; font-weight:700; color:var(--danger); text-transform:uppercase; letter-spacing:0.5px;">Danger Zone</div>
            <p style="font-size:13px; color:var(--text-muted); margin:6px 0 14px 0;">Resetting will permanently erase all your expense history and clear cached AI recommendations.</p>
            <a href="/reset" onclick="return confirm('Are you sure you want to delete all your expenses?');" style="
                display:inline-block;
                background:var(--danger);
                color:white;
                padding:9px 16px;
                border-radius:6px;
                text-decoration:none;
                font-size:12px;
                font-weight:600;
                transition:background 0.2s;
            ">Clear All Expenses</a>
        </div>

        <script>
            function showFeedback(el, message, isError) {
                if (!el) return;
                el.textContent = message;
                el.style.color = isError ? "var(--danger)" : "var(--success)";
                el.style.display = "block";
                setTimeout(() => { el.style.display = "none"; }, 4000);
            }

            // 1. Edit Username
            const usernameForm = document.getElementById("form-settings-username");
            if (usernameForm) {
                usernameForm.addEventListener("submit", async function(e) {
                    e.preventDefault();
                    const btn = this.querySelector("button[type='submit']");
                    const input = this.elements["newUsername"];
                    const feedback = document.getElementById("username-feedback");
                    const disp = document.getElementById("settings-display-username");
                    const headerDisp = document.getElementById("header-username");
                    const infoDisp = document.getElementById("info-username");

                    btn.disabled = true;
                    btn.textContent = "Updating...";

                    try {
                        const res = await fetch("/api/update-username", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ newUsername: input.value })
                        });
                        const data = await res.json();
                        if (data.success) {
                            if (disp) disp.textContent = data.username;
                            if (headerDisp) headerDisp.textContent = data.username;
                            if (infoDisp) infoDisp.textContent = data.username;
                            showFeedback(feedback, "Username updated to '" + data.username + "'", false);
                        } else {
                            showFeedback(feedback, data.error || "Failed to update username", true);
                        }
                    } catch (err) {
                        showFeedback(feedback, "Network error. Try again.", true);
                    } finally {
                        btn.disabled = false;
                        btn.textContent = "Update Username";
                    }
                });
            }

            // 2. Update Password
            const passwordForm = document.getElementById("form-settings-password");
            if (passwordForm) {
                passwordForm.addEventListener("submit", async function(e) {
                    e.preventDefault();
                    const btn = this.querySelector("button[type='submit']");
                    const feedback = document.getElementById("password-feedback");
                    const currentPassword = this.elements["currentPassword"].value;
                    const newPassword = this.elements["newPassword"].value;
                    const confirmPassword = this.elements["confirmPassword"].value;

                    btn.disabled = true;
                    btn.textContent = "Encrypting...";

                    try {
                        const res = await fetch("/api/update-password", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ currentPassword, newPassword, confirmPassword })
                        });
                        const data = await res.json();
                        if (data.success) {
                            this.reset();
                            showFeedback(feedback, "Password updated and encrypted with bcrypt.", false);
                        } else {
                            showFeedback(feedback, data.error || "Failed to update password.", true);
                        }
                    } catch (err) {
                        showFeedback(feedback, "Network error. Try again.", true);
                    } finally {
                        btn.disabled = false;
                        btn.textContent = "Update Password";
                    }
                });
            }

            // 3. Update Budget
            const budgetForm = document.getElementById("form-settings-budget");
            if (budgetForm) {
                budgetForm.addEventListener("submit", async function(e) {
                    e.preventDefault();
                    const btn = this.querySelector("button[type='submit']");
                    const input = this.elements["newBudget"];
                    const feedback = document.getElementById("budget-feedback");
                    const currentBudgetEl = document.getElementById("settings-current-budget");

                    btn.disabled = true;
                    btn.textContent = "Updating...";

                    try {
                        const res = await fetch("/api/update-budget", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ newBudget: input.value })
                        });
                        const data = await res.json();
                        if (data.success) {
                            applyStats(data.stats);
                            if (currentBudgetEl) {
                                currentBudgetEl.textContent = data.stats.symbol + data.stats.displayBudget;
                            }
                            input.value = "";
                            showFeedback(feedback, "Budget target successfully updated.", false);
                        } else {
                            showFeedback(feedback, data.error || "Failed to update budget.", true);
                        }
                    } catch (err) {
                        showFeedback(feedback, "Network error. Try again.", true);
                    } finally {
                        btn.disabled = false;
                        btn.textContent = "Update Budget";
                    }
                });
            }

            // 4. Default Expense Category
            const categoryForm = document.getElementById("form-settings-category");
            if (categoryForm) {
                categoryForm.addEventListener("submit", async function(e) {
                    e.preventDefault();
                    const btn = this.querySelector("button[type='submit']");
                    const select = this.elements["category"];
                    const feedback = document.getElementById("category-feedback");

                    btn.disabled = true;
                    btn.textContent = "Saving...";

                    try {
                        const res = await fetch("/api/update-default-category", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ category: select.value })
                        });
                        const data = await res.json();
                        if (data.success) {
                            showFeedback(feedback, "Default category set to '" + data.defaultCategory + "'.", false);
                        } else {
                            showFeedback(feedback, data.error || "Failed to save default category.", true);
                        }
                    } catch (err) {
                        showFeedback(feedback, "Network error. Try again.", true);
                    } finally {
                        btn.disabled = false;
                        btn.textContent = "Save Default";
                    }
                });
            }

            // 5. Sign Out Other Devices
            async function logoutOtherSessions() {
                const btn = document.getElementById("btn-logout-others");
                const feedback = document.getElementById("session-feedback");
                const infoSessions = document.getElementById("info-sessions");

                btn.disabled = true;
                btn.textContent = "Clearing...";

                try {
                    const res = await fetch("/api/logout-other-sessions", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" }
                    });
                    const data = await res.json();
                    if (data.success) {
                        if (infoSessions) infoSessions.textContent = data.activeSessions;
                        showFeedback(feedback, "All other browser sessions signed out.", false);
                    } else {
                        showFeedback(feedback, "Could not clear sessions.", true);
                    }
                } catch (err) {
                    showFeedback(feedback, "Network error. Try again.", true);
                } finally {
                    btn.disabled = false;
                    btn.textContent = "Sign Out Other Devices";
                }
            }
        </script>
    `;
}

module.exports = renderSettingsPage;
