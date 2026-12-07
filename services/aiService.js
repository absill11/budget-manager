// ==========================================
// AI INTELLIGENCE SERVICE
// Hybrid: Gemini API + Local Financial Heuristics
// ==========================================

async function generateAdvice(user, expenses, baseTotalSpent, activeCurrency) {
    const rate = activeCurrency.rate;
    const symbol = activeCurrency.symbol;
    const percentSpent = user.budget > 0 ? Math.round((baseTotalSpent / user.budget) * 100) : 0;
    const topExpense = expenses.length > 0 ? expenses.reduce((max, i) => i.cost > max.cost ? i : max, expenses[0]) : null;

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
        try {
            const prompt = `Act as a senior financial advisor. Analyze this data: Budget is ${symbol}${(user.budget * rate).toFixed(2)}. Total spent is ${symbol}${(baseTotalSpent * rate).toFixed(2)} (${percentSpent}% of budget). Items purchased: ${expenses.map(e => e.name + ' (' + e.category + ') at ' + symbol + (e.cost * rate).toFixed(2)).join(', ')}. Provide exactly 2 concise, professional recommendations. Zero emojis. Professional tone.`;
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
            });
            const data = await response.json();
            if (data.candidates && data.candidates[0].content.parts[0].text) {
                return data.candidates[0].content.parts[0].text.trim();
            }
        } catch (e) {}
    }

    // Local heuristic engine
    if (expenses.length === 0) {
        return "Zero expenditure registered. Entire budget allocation remains available. Consider allocating savings before incurring expenses.";
    }

    if (percentSpent > 100) {
        const overage = (baseTotalSpent - user.budget) * rate;
        return `Expenditures exceed budget by ${symbol}${overage.toFixed(2)} (${percentSpent}% utilized). Top expense: ${topExpense.name} (${topExpense.category}) at ${symbol}${(topExpense.cost * rate).toFixed(2)}. Immediate discretionary freeze recommended.`;
    }

    if (percentSpent > 70) {
        return `Account utilized ${percentSpent}% of total capital. Largest line item: ${topExpense.name} (${topExpense.category}) at ${symbol}${(topExpense.cost * rate).toFixed(2)}. Restrict non-essential requisitions to preserve reserve liquidity.`;
    }

    return `Fiscal metrics indicate normal variance with ${percentSpent}% capital utilization. Available liquidity is ${symbol}${((user.budget - baseTotalSpent) * rate).toFixed(2)}. Maintain planned expenditure pacing.`;
}

module.exports = {
    generateAdvice
};
