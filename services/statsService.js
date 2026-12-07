// ==========================================
// FINANCIAL STATS CALCULATION SERVICE
// Multi-currency conversions, utilization % & category metrics
// ==========================================
const { currencyConfig } = require("../config/constants");
const ExpenseModel = require("../models/expenseModel");

function getUserFinancialMetrics(user) {
    const activeCurrencyKey = user.currency || "USD";
    const activeCurrency = currencyConfig[activeCurrencyKey] || currencyConfig.USD;
    const rate = activeCurrency.rate;
    const symbol = activeCurrency.symbol;

    const baseTotalSpent = ExpenseModel.getTotalSpent(user.id);

    const displayBudget = (user.budget * rate).toLocaleString(undefined, { maximumFractionDigits: 2 });
    const displaySpent = (baseTotalSpent * rate).toLocaleString(undefined, { maximumFractionDigits: 2 });
    const baseRemaining = user.budget - baseTotalSpent;
    const displayRemaining = (baseRemaining * rate).toLocaleString(undefined, { maximumFractionDigits: 2 });
    const isOverBudget = baseRemaining < 0;

    const actualPercent = user.budget > 0 ? Math.round((baseTotalSpent / user.budget) * 100) : 0;
    const visualPercent = Math.min(actualPercent, 100);

    let progressBarColor = "#10b981"; // Safe Green (< 70%)
    if (actualPercent >= 100) {
        progressBarColor = "#ef4444"; // Danger Red (>= 100%)
    } else if (actualPercent >= 70) {
        progressBarColor = "#f59e0b"; // Warning Amber (70% - 99%)
    }

    return {
        activeCurrencyKey,
        symbol,
        rate,
        rawBudget: user.budget,
        baseTotalSpent,
        baseRemaining,
        displayBudget,
        displaySpent,
        displayRemaining,
        isOverBudget,
        actualPercent,
        visualPercent,
        progressBarColor,
        statusText: isOverBudget ? "ALERT: Over budget. Stop spending." : "STATUS: Within budget. Looking good."
    };
}

module.exports = {
    getUserFinancialMetrics
};
