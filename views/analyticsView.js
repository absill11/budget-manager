// ==========================================
// PAGE 3: AI ANALYTICS & INSIGHTS VIEW
// Dedicated AI Financial Advisory + Category Spending Visualizer
// Proportional Typography & Day/Dark Theme Variables
// ==========================================

function renderAnalyticsPage(metrics, categoryBreakdown, user) {
    const symbol = metrics.symbol;
    const rate = metrics.rate;
    const totalSpent = metrics.baseTotalSpent;

    // Build Category Breakdown HTML with visual percentage bars:
    const categoryRowsHtml = categoryBreakdown.map(cat => {
        const catAmount = (cat.total * rate).toLocaleString(undefined, { maximumFractionDigits: 2 });
        const catPercent = totalSpent > 0 ? Math.round((cat.total / totalSpent) * 100) : 0;
        return `
            <div style="margin-bottom:16px;">
                <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:6px;">
                    <span style="font-weight:600; color:var(--text-main);">${cat.category}</span>
                    <span style="color:var(--text-muted);"><strong style="color:var(--warning);">${symbol}${catAmount}</strong> (${catPercent}% of spend)</span>
                </div>
                <div style="background:var(--bg-track); border-radius:999px; height:8px; overflow:hidden;">
                    <div style="width:${catPercent}%; background:var(--accent); height:100%; border-radius:999px;"></div>
                </div>
            </div>
        `;
    }).join("");

    return `
        <!-- Page Header -->
        <div class="page-title-row">
            <div>
                <h2 class="page-heading">AI Analytics & Insights</h2>
                <p class="page-subheading">Intelligent financial assessment and spending distribution</p>
            </div>
        </div>

        <!-- AI Advisor Main Panel -->
        <div class="form-card" style="border-left: 4px solid var(--accent);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <div>
                    <div style="font-size:14px; font-weight:700; color:var(--accent); text-transform:uppercase; letter-spacing:0.5px;">AI Financial Advisor</div>
                    <div style="font-size:12px; color:var(--text-muted); margin-top:2px;">Automated heuristic & generative fiscal reasoning</div>
                </div>
                <button id="btn-run-analytics" class="btn-primary" style="padding:8px 16px; font-size:12px;" onclick="runAiAnalysis()">Run New Analysis</button>
            </div>
            <div id="ai-advice-display" style="font-size:13px; color:var(--text-main); line-height:1.6; background:var(--bg-track); padding:16px; border-radius:8px; border:1px solid var(--border);">
                ${user.ai_advice || "Click 'Run New Analysis' to have the AI evaluate your current budget metrics, identify spending drivers, and generate recommendations."}
            </div>
        </div>

        <!-- Category Spending Distribution -->
        <div class="form-card">
            <div class="form-title">Spending Breakdown by Category</div>
            <div style="margin-top:16px;">
                ${categoryRowsHtml || '<div style="color:var(--text-muted); font-size:13px; text-align:center; padding:15px;">No categorical expenditure recorded yet.</div>'}
            </div>
        </div>

        <script>
            async function runAiAnalysis() {
                const btn = document.getElementById("btn-run-analytics");
                const display = document.getElementById("ai-advice-display");

                btn.disabled = true;
                btn.textContent = "Analyzing...";

                try {
                    const res = await fetch("/api/generate-ai-advice", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" }
                    });
                    const data = await res.json();
                    if (data.success && display) {
                        display.textContent = data.advice;
                    }
                } catch (err) {
                    console.error(err);
                } finally {
                    btn.disabled = false;
                    btn.textContent = "Run New Analysis";
                }
            }
        </script>
    `;
}

module.exports = renderAnalyticsPage;
