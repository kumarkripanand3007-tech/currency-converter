const API_KEY = 'e70accf6fdee5587d1a1a1d1';
const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}`;

const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const amountInput = document.getElementById('amount');
const convertBtn = document.getElementById('convertBtn');
const resultText = document.getElementById('resultText');

// Common currency codes
const currencies = ['USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD', 'SGD', 'JPY', 'CNY'];

// Populate dropdowns
function populateDropdowns() {
    currencies.forEach(currency => {
        const option1 = document.createElement('option');
        const option2 = document.createElement('option');
        option1.value = option2.value = currency;
        option1.textContent = option2.textContent = currency;
        fromCurrency.appendChild(option1);
        toCurrency.appendChild(option2);
    });
    fromCurrency.value = 'USD';
    toCurrency.value = 'EUR';
}

async function convertCurrency() {
    const amount = amountInput.value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (amount === '' || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }

    resultText.innerText = "Converting...";

    try {
        const response = await fetch(`${BASE_URL}/pair/${from}/${to}/${amount}`);
        const data = await response.json();

        if (data.result === 'success') {
            const convertedAmount = data.conversion_result.toFixed(2);
            resultText.innerText = `${amount} ${from} = ${convertedAmount} ${to}`;
        } else {
            resultText.innerText = "Error fetching conversion rate.";
        }
    } catch (error) {
        console.error(error);
        resultText.innerText = "Connection Error.";
    }
}

populateDropdowns();
convertBtn.addEventListener('click', convertCurrency);