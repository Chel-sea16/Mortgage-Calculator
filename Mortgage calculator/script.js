document.getElementById("mortgage-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const amountInput = document.getElementById("amount");
  const rateInput = document.getElementById("rate");
  const termInput = document.getElementById("term");
  const monthlyOutput = document.getElementById("monthly");
  const totalOutput = document.getElementById("total");

  const amount = parseFloat(amountInput.value);
  const rate = parseFloat(rateInput.value) / 100 / 12;
  const termYears = parseInt(termInput.value);
  const months = termYears * 12;
  const type = document.querySelector('input[name="type"]:checked').value;

  // Reset previous error styles
  [amountInput, rateInput, termInput].forEach(input => input.style.borderColor = "#ccc");

  if (!amount || !rate || !termYears || isNaN(amount) || isNaN(rate) || isNaN(termYears)) {
    monthlyOutput.textContent = "£0.00";
    totalOutput.textContent = "Fill in all fields correctly";

    // Highlight invalid inputs
    if (!amount || isNaN(amount)) amountInput.style.borderColor = "red";
    if (!rate || isNaN(rate)) rateInput.style.borderColor = "red";
    if (!termYears || isNaN(termYears)) termInput.style.borderColor = "red";
    return;
  }

  let monthly = 0;

  if (type === "repayment") {
    monthly = (amount * rate) / (1 - Math.pow(1 + rate, -months));
  } else {
    monthly = amount * rate;
  } 
  const total = monthly * months;

  monthlyOutput.textContent = `£${monthly.toFixed(2)}`;
  totalOutput.textContent = `£${total.toFixed(2)}`;

});
