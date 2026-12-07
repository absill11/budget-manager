// ==========================================
// SYSTEM CONSTANTS & CONFIGURATION
// Zero Emojis | Vector SVGs | Multi-Currency
// ==========================================

const svgFlags = {
    USD: `
        <svg width="20" height="14" viewBox="0 0 20 14" style="border-radius:2px; display:inline-block; vertical-align:middle; flex-shrink:0;">
            <rect width="20" height="14" fill="#B22234"/>
            <rect width="20" height="1.07" y="1.07" fill="#FFFFFF"/>
            <rect width="20" height="1.07" y="3.21" fill="#FFFFFF"/>
            <rect width="20" height="1.07" y="5.35" fill="#FFFFFF"/>
            <rect width="20" height="1.07" y="7.49" fill="#FFFFFF"/>
            <rect width="20" height="1.07" y="9.63" fill="#FFFFFF"/>
            <rect width="20" height="1.07" y="11.77" fill="#FFFFFF"/>
            <rect width="8" height="7.5" fill="#3C3B6E"/>
            <circle cx="2.2" cy="2" r="0.6" fill="#FFFFFF"/>
            <circle cx="5.8" cy="2" r="0.6" fill="#FFFFFF"/>
            <circle cx="4" cy="3.75" r="0.6" fill="#FFFFFF"/>
            <circle cx="2.2" cy="5.5" r="0.6" fill="#FFFFFF"/>
            <circle cx="5.8" cy="5.5" r="0.6" fill="#FFFFFF"/>
        </svg>
    `,
    ETB: `
        <svg width="20" height="14" viewBox="0 0 20 14" style="border-radius:2px; display:inline-block; vertical-align:middle; flex-shrink:0;">
            <rect width="20" height="4.66" y="0" fill="#078930"/>
            <rect width="20" height="4.66" y="4.66" fill="#FCDD09"/>
            <rect width="20" height="4.66" y="9.32" fill="#DA121A"/>
            <circle cx="10" cy="7" r="3.2" fill="#0F47AF"/>
            <polygon points="10,4.8 10.6,6.6 12.5,6.6 11,7.7 11.5,9.5 10,8.4 8.5,9.5 9,7.7 7.5,6.6 9.4,6.6" fill="#FCDD09"/>
        </svg>
    `,
    EUR: `
        <svg width="20" height="14" viewBox="0 0 20 14" style="border-radius:2px; display:inline-block; vertical-align:middle; flex-shrink:0;">
            <rect width="20" height="14" fill="#003399"/>
            <circle cx="10" cy="3" r="0.6" fill="#FFCC00"/>
            <circle cx="10" cy="11" r="0.6" fill="#FFCC00"/>
            <circle cx="6" cy="7" r="0.6" fill="#FFCC00"/>
            <circle cx="14" cy="7" r="0.6" fill="#FFCC00"/>
            <circle cx="7.2" cy="4.2" r="0.6" fill="#FFCC00"/>
            <circle cx="12.8" cy="4.2" r="0.6" fill="#FFCC00"/>
            <circle cx="7.2" cy="9.8" r="0.6" fill="#FFCC00"/>
            <circle cx="12.8" cy="9.8" r="0.6" fill="#FFCC00"/>
        </svg>
    `,
    GBP: `
        <svg width="20" height="14" viewBox="0 0 20 14" style="border-radius:2px; display:inline-block; vertical-align:middle; flex-shrink:0;">
            <rect width="20" height="14" fill="#012169"/>
            <path d="M0,0 L20,14 M20,0 L0,14" stroke="#FFFFFF" stroke-width="2.5"/>
            <path d="M0,0 L20,14 M20,0 L0,14" stroke="#C8102E" stroke-width="1.3"/>
            <path d="M10,0 V14 M0,7 H20" stroke="#FFFFFF" stroke-width="4.2"/>
            <path d="M10,0 V14 M0,7 H20" stroke="#C8102E" stroke-width="2.5"/>
        </svg>
    `
};

const currencyConfig = {
    USD: { symbol: "$", rate: 1.0, label: "USD" },
    ETB: { symbol: " Br ", rate: 125.0, label: "ETB" },
    EUR: { symbol: "€", rate: 0.92, label: "EUR" },
    GBP: { symbol: "£", rate: 0.78, label: "GBP" }
};

const allowedCategories = ["Food", "Housing", "Transport", "Entertainment", "Utilities", "General"];

module.exports = {
    svgFlags,
    currencyConfig,
    allowedCategories
};
