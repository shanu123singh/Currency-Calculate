// Currency to country code mapping for flag display
const countryList = {
  USD: "US",
  INR: "IN",
  EUR: "EU",
  GBP: "GB",
  JPY: "JP",
  AUD: "AU",
  CAD: "CA",
  CHF: "CH",
  CNY: "CN",
  NZD: "NZ"
};

const dropdowns = document.querySelectorAll(".dropdown select");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const convertBtn = document.querySelector(".BUTTON");
const amountInput = document.querySelector("input[type='number']");

// Populate dropdowns with currency codes and set flags
dropdowns.forEach((select) => {
  for (let currCode in countryList) {
    const option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from_currency" && currCode === "USD") {
      option.selected = true;
    } else if (select.name === "to_currency" && currCode === "INR") {
      option.selected = true;
    }

    select.appendChild(option);
  }

  updateFlag(select);

  select.addEventListener("change", (e) => {
    updateFlag(e.target);
  });
});

// Flag update function
function updateFlag(element) {
  const selectedCurrency = element.value;
  const countryCode = countryList[selectedCurrency];
  const img = element.parentElement.querySelector("img");

  if (img && countryCode) {
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
  }
}

// Fetch exchange rate and update result
const updateExchangeRate = async () => {
  let amountVal = parseFloat(amountInput.value);
  if (isNaN(amountVal) || amountVal <= 0) {
    amountVal = 1;
  }

  const from = fromCurr.value.toLowerCase();
  const to = toCurr.value.toLowerCase();

  const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024-03-06/v1/currencies/${from}/${to}.json`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    const rate = data[to];
    const finalAmount = (amountVal * rate).toFixed(2);

    msg.innerText = `${amountVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (err) {
    msg.innerText = "Exchange rate unavailable.";
    console.error("Fetch error:", err);
  }
};

// Button click event
convertBtn.addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});
