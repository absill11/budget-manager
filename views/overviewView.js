// ==========================================
// PAGE 1: OVERVIEW DASHBOARD VIEW
// Summary Cards | Progress Bar | Quick Add | Recent Preview
// Proportional Typography & Day/Dark Theme Variables
// ==========================================
const { allowedCategories } = require("../config/constants");

function renderOverviewPage(metrics, recentExpenses, defaultCategory = "General") {
    const symbol = metrics.symbol;
    const rate = metrics.rate;

    const categoryOptionsHtml = allowedCategories.map(cat => `
        <option value="${cat}" ${cat === defaultCategory ? "selected" : ""}>${cat}</option>
    `).join("");

    const recentItemsHtml = recentExpenses.map(item => {
        const itemConverted = (item.cost * rate).toLocaleString(undefined, { maximumFractionDigits: 2 });
        return `
            <li id="expense-${item.id}" class="expense-item">
                <div style="display:flex; align-items:center;">
                    <span style="font-weight:600; color:var(--text-main);">${item.name}</span>
                    <span class="category-badge">${item.category || 'General'}</span>
                </div>
                <div style="display:flex; align-items:center; gap:12px;">
                    <span style="font-weight:700; color:var(--warning); font-size:15px;">${symbol}${itemConverted}</span>
                    <button type="button" class="btn-delete" onclick="deleteExpenseQuick(${item.id})">Delete</button>
                </div>
            </li>
        `;
    }).join("");

    return `
        <!-- Page Header -->
        <div class="page-title-row">
            <div>
                <h2 class="page-heading">Financial Overview</h2>
                <p class="page-subheading">High-level snapshot of your budget utilization</p>
            </div>
            <button type="button" id="btn-toggle-all-balances" class="btn-privacy" onclick="toggleAllBalances()" title="Hide or Show all balances">
                <span id="privacy-all-icon" style="display:inline-flex;"></span>
                <span id="privacy-all-label">Hide All</span>
            </button>
        </div>

        <!-- 3 Core Stat Cards -->
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-label-row">
                    <span class="stat-label">Budget Limit</span>
                    <button type="button" class="stat-eye-btn" onclick="toggleStatVisibility('budget')" title="Hide or Show Budget Limit" aria-label="Toggle Budget Limit visibility">
                        <span id="eye-icon-budget" style="display:inline-flex;"></span>
                    </button>
                </div>
                <div id="stat-budget" class="stat-value" data-real-value="${symbol}${metrics.displayBudget}" style="color:var(--info);">${symbol}${metrics.displayBudget}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label-row">
                    <span class="stat-label">Total Spent</span>
                    <button type="button" class="stat-eye-btn" onclick="toggleStatVisibility('spent')" title="Hide or Show Total Spent" aria-label="Toggle Total Spent visibility">
                        <span id="eye-icon-spent" style="display:inline-flex;"></span>
                    </button>
                </div>
                <div id="stat-spent" class="stat-value" data-real-value="${symbol}${metrics.displaySpent}" style="color:var(--warning);">${symbol}${metrics.displaySpent}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label-row">
                    <span class="stat-label">Remaining</span>
                    <button type="button" class="stat-eye-btn" onclick="toggleStatVisibility('remaining')" title="Hide or Show Remaining" aria-label="Toggle Remaining visibility">
                        <span id="eye-icon-remaining" style="display:inline-flex;"></span>
                    </button>
                </div>
                <div id="stat-remaining" class="stat-value" data-real-value="${symbol}${metrics.displayRemaining}" style="color:${metrics.isOverBudget ? 'var(--danger)' : 'var(--success)'};">${symbol}${metrics.displayRemaining}</div>
            </div>
        </div>

        <!-- Dynamic Visual Progress Bar -->
        <div class="progress-section">
            <div class="progress-header">
                <span>Budget Utilization</span>
                <span id="progress-percent" style="color:${metrics.progressBarColor}; font-weight:700;">${metrics.actualPercent}%</span>
            </div>
            <div class="progress-track">
                <div id="progress-fill" class="progress-fill" style="width: ${metrics.visualPercent}%; background: ${metrics.progressBarColor};"></div>
            </div>
        </div>

        <!-- Status Alert Banner -->
        <div id="status-indicator" class="status-banner" style="background:${metrics.isOverBudget ? 'var(--danger)' : 'var(--success)'}; color:white;">
            ${metrics.statusText}
        </div>

        <!-- Quick Add Expense Form -->
        <div class="form-card">
            <div class="form-title">Quick Add Expense</div>
            <form id="form-overview-add" class="form-row">
                <div class="form-split-top">
                    <input type="text" name="itemName" placeholder="Item name (e.g. Lunch)" required />
                    <select name="category">
                        ${categoryOptionsHtml}
                    </select>
                </div>
                <div class="form-split-bottom">
                    <div class="price-stepper">
                        <button type="button" class="stepper-btn" onclick="stepPrice(this, -1)" title="Decrease price" aria-label="Decrease price">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                        <input type="number" step="any" min="0.01" data-step="1" name="itemCost" placeholder="Price (${symbol.trim()})" required />
                        <button type="button" class="stepper-btn" onclick="stepPrice(this, 1)" title="Increase price" aria-label="Increase price">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                    </div>
                    <button type="submit" class="btn-primary">Add Expense</button>
                </div>
            </form>
        </div>

        <!-- Recent Transactions Preview -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <div style="font-size:13px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.5px;">Recent Transactions</div>
            <a href="/expenses" style="font-size:13px; color:var(--accent); text-decoration:none; font-weight:600;">View All Expenses &rarr;</a>
        </div>

        <ul id="recent-expense-list" class="item-list">
            ${recentItemsHtml || '<li id="empty-recent" style="color:var(--text-muted); text-align:center; padding:18px; font-size:13px; background:var(--bg-card); border:1px solid var(--border); border-radius:8px;">No expenses recorded yet.</li>'}
        </ul>

        <script>
            // Quick Add in Overview
            const overviewForm = document.getElementById("form-overview-add");
            if (overviewForm) {
                overviewForm.addEventListener("submit", async function(e) {
                    e.preventDefault();
                    const btn = this.querySelector("button[type='submit']");
                    const nameInput = this.elements["itemName"];
                    const costInput = this.elements["itemCost"];
                    const categoryInput = this.elements["category"];

                    btn.disabled = true;
                    btn.textContent = "Adding...";

                    try {
                        const res = await fetch("/api/add", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                itemName: nameInput.value,
                                itemCost: costInput.value,
                                category: categoryInput.value
                            })
                        });
                        const data = await res.json();
                        if (data.success) {
                            applyStats(data.stats);

                            const emptyEl = document.getElementById("empty-recent");
                            if (emptyEl) emptyEl.remove();

                            const list = document.getElementById("recent-expense-list");
                            const li = document.createElement("li");
                            li.id = "expense-" + data.expense.id;
                            li.className = "expense-item item-enter";
                            li.innerHTML = \`
                                <div style="display:flex; align-items:center;">
                                    <span style="font-weight:600; color:var(--text-main);">\${data.expense.name}</span>
                                    <span class="category-badge">\${data.expense.category}</span>
                                </div>
                                <div style="display:flex; align-items:center; gap:12px;">
                                    <span style="font-weight:700; color:var(--warning); font-size:15px;">\${data.expense.formattedCost}</span>
                                    <button type="button" class="btn-delete" onclick="deleteExpenseQuick(\${data.expense.id})">Delete</button>
                                </div>
                            \`;
                            list.insertBefore(li, list.firstChild);

                            nameInput.value = "";
                            costInput.value = "";
                            nameInput.focus();
                        }
                    } catch (err) {
                        console.error(err);
                    } finally {
                        btn.disabled = false;
                        btn.textContent = "Add Expense";
                    }
                });
            }

            // Quick Delete in Overview
            async function deleteExpenseQuick(id) {
                const li = document.getElementById("expense-" + id);
                if (li) li.classList.add("item-exit");

                try {
                    const res = await fetch("/api/delete-expense", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ expenseId: id })
                    });
                    const data = await res.json();
                    if (data.success) {
                        applyStats(data.stats);
                        if (li) {
                            setTimeout(() => {
                                li.remove();
                                const list = document.getElementById("recent-expense-list");
                                if (list && list.children.length === 0) {
                                    list.innerHTML = '<li id="empty-recent" style="color:var(--text-muted); text-align:center; padding:18px; font-size:13px; background:var(--bg-card); border:1px solid var(--border); border-radius:8px;">No expenses recorded yet.</li>';
                                }
                            }, 200);
                        }
                    } else if (li) {
                        li.classList.remove("item-exit");
                    }
                } catch (err) {
                    if (li) li.classList.remove("item-exit");
                    console.error(err);
                }
            }
        </script>
    `;
}

module.exports = renderOverviewPage;
