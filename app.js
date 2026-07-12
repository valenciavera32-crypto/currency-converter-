// Base Currency Matrix Exchange Rates (Using USD as Base 1.0 Structure)
const exchangeRates = {
    USD: 1.0,
    MYR: 4.42,
    EUR: 0.92,
    SGD: 1.34
};

// UI DOM Selectors Mapping
const amountInput = document.getElementById('amount-input');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const conversionResult = document.getElementById('conversion-result');
const logBtn = document.getElementById('log-btn');
const ledgerBody = document.getElementById('ledger-body');

// Main Calculation Execution Logic
function calculateExchange() {
    const amount = parseFloat(amountInput.value);
    
    // Safety check for empty or invalid values
    if (isNaN(amount) || amount <= 0) {
        conversionResult.textContent = "0.00 --";
        return;
    }

    const fromRate = exchangeRates[fromCurrency.value];
    const toRate = exchangeRates[toCurrency.value];

    // Compute conversion formula seamlessly via local math context
    const amountInUSD = amount / fromRate;
    const finalOutput = amountInUSD * toRate;

    conversionResult.textContent = `${finalOutput.toFixed(2)} ${toCurrency.value}`;
}

// Log Verified Transaction Elements into Dashboard Rows
function commitTransactionToLedger() {
    const amount = parseFloat(amountInput.value);
    if (isNaN(amount) || amount <= 0) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const originalStr = `${amount.toFixed(2)} ${fromCurrency.value}`;
    const exchangedStr = conversionResult.textContent;

    // Build Table Row Object Structure
    const row = document.createElement('tr');
    row.innerHTML = `
        <td style="color: #4A4A4A">${time}</td>
        <td>${originalStr}</td>
        <td style="color: #FF8000; font-weight: 600;">${exchangedStr}</td>
    `;

    // Prepend to display latest records at the very top of table rows
    ledgerBody.insertBefore(row, ledgerBody.firstChild);
}

// Bind Live Calculation Inputs 
amountInput.addEventListener('input', calculateExchange);
fromCurrency.addEventListener('change', calculateExchange);
toCurrency.addEventListener('change', calculateExchange);
logBtn.addEventListener('click', commitTransactionToLedger);

// Initialize calculations right at loading frame window state
window.addEventListener('DOMContentLoaded', calculateExchange);