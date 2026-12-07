// ==========================================
// PAGE 2: EXPENSES LEDGER VIEW
// Full Transaction Ledger | Filter | Delete | Count
// Proportional Typography & Day/Dark Theme Variables
// ==========================================
const { allowedCategories } = require("../config/constants");

function renderExpensesPage(metrics, expenses, defaultCategory = "General") {
    const symbol = metrics.symbol;
    const rate = metrics.rate;

    const categoryOptionsHtml = allowedCategories.map(cat => `
        <option value="${cat}" ${cat === defaultCategory ? "selected" : ""}>${cat}</option>
    `).join("");

    const itemsHtml = expenses.map(item => {
        const itemConverted = (item.cost * rate).toLocaleString(undefined, { maximumFractionDigits: 2 });
        return `
            <li id="expense-full-${item.id}" class="expense-item" data-category="${item.category}">
                <div style="display:flex; align-items:center;">
                    <span style="font-weight:600; color:var(--text-main);">${item.name}</span>
                    <span class="category-badge">${item.category || 'General'}</span>
                    <span style="font-size:11px; color:var(--text-muted); margin-left:10px;">${item.created_at ? item.created_at.split(' ')[0] : ''}</span>
                </div>
                <div style="display:flex; align-items:center; gap:14px;">
                    <span style="font-weight:700; color:var(--warning); font-size:15px;">${symbol}${itemConverted}</span>
                    <button type="button" class="btn-delete" onclick="deleteExpenseLedger(${item.id})">Delete</button>
                </div>
            </li>
        `;
    }).join("");

    return `
        <!-- Page Header -->
        <div class="page-title-row">
            <div>
                <h2 class="page-heading">Expense Ledger</h2>
                <p class="page-subheading">Complete chronological record of all purchases (${expenses.length} total recorded)</p>
            </div>
            <div style="font-size:13px; color:var(--text-muted);">
                Total: <strong style="color:var(--warning);">${symbol}${metrics.displaySpent}</strong>
            </div>
        </div>

        <!-- Add Expense Card -->
        <div class="form-card">
            <div class="form-title">Record New Expense</div>
            <form id="form-ledger-add" class="form-row">
                <div class="form-split-top">
                    <input type="text" name="itemName" placeholder="Item description..." required />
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
                    <button type="submit" class="btn-primary">Add Purchase</button>
                </div>
            </form>
        </div>

        <!-- Filter Bar -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <div style="font-size:13px; font-weight:600; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.5px;">Transaction History</div>
            <div style="display:flex; gap:8px;">
                <select id="category-filter" style="padding:6px 10px; font-size:12px; width:auto;" onchange="filterExpenses(this.value)">
                    <option value="ALL">All Categories</option>
                    ${allowedCategories.map(c => `<option value="${c}">${c}</option>`).join("")}
                </select>
            </div>
        </div>

        <!-- Expense List -->
        <ul id="ledger-expense-list" class="item-list">
            ${itemsHtml || '<li id="empty-ledger" style="color:var(--text-muted); text-align:center; padding:25px; font-size:13px; background:var(--bg-card); border:1px solid var(--border); border-radius:8px;">No expenses found.</li>'}
        </ul>

        <script>
            // Filter by Category
            function filterExpenses(category) {
                const items = document.querySelectorAll("#ledger-expense-list .expense-item");
                items.forEach(item => {
                    if (category === "ALL" || item.getAttribute("data-category") === category) {
                        item.style.display = "flex";
                    } else {
                        item.style.display = "none";
                    }
                });
            }

            // Add Expense in Ledger
            const ledgerForm = document.getElementById("form-ledger-add");
            if (ledgerForm) {
                ledgerForm.addEventListener("submit", async function(e) {
                    e.preventDefault();
                    const btn = this.querySelector("button[type='submit']");
                    const nameInput = this.elements["itemName"];
                    const costInput = this.elements["itemCost"];
                    const categoryInput = this.elements["category"];

                    btn.disabled = true;
                    btn.textContent = "Saving...";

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

                            const emptyEl = document.getElementById("empty-ledger");
                            if (emptyEl) emptyEl.remove();

                            const list = document.getElementById("ledger-expense-list");
                            const li = document.createElement("li");
                            li.id = "expense-full-" + data.expense.id;
                            li.className = "expense-item item-enter";
                            li.setAttribute("data-category", data.expense.category);
                            li.innerHTML = \`
                                <div style="display:flex; align-items:center;">
                                    <span style="font-weight:600; color:var(--text-main);">\${data.expense.name}</span>
                                    <span class="category-badge">\${data.expense.category}</span>
                                    <span style="font-size:11px; color:var(--text-muted); margin-left:10px;">Just now</span>
                                </div>
                                <div style="display:flex; align-items:center; gap:14px;">
                                    <span style="font-weight:700; color:var(--warning); font-size:15px;">\${data.expense.formattedCost}</span>
                                    <button type="button" class="btn-delete" onclick="deleteExpenseLedger(\${data.expense.id})">Delete</button>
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
                        btn.textContent = "Add Purchase";
                    }
                });
            }

            // Delete in Ledger
            async function deleteExpenseLedger(id) {
                const li = document.getElementById("expense-full-" + id);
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
                                const list = document.getElementById("ledger-expense-list");
                                if (list && list.children.length === 0) {
                                    list.innerHTML = '<li id="empty-ledger" style="color:var(--text-muted); text-align:center; padding:25px; font-size:13px; background:var(--bg-card); border:1px solid var(--border); border-radius:8px;">No expenses found.</li>';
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

module.exports = renderExpensesPage;
