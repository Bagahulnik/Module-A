document.addEventListener("DOMContentLoaded", function () {
    const rangeInput = document.getElementById("days-range");
    const daysOutput = document.getElementById("days-output");
    const priceOutput = document.getElementById("total-price");

    if (!rangeInput || !daysOutput || !priceOutput) {
        console.error("Calculator elements not found");
        return;
    }

    const availableDays = [1, 2, 10, 30];
    const premiumPrices = [1.29, 2.49, 7.99, 18.99];

    function updateCalculator() {
        const index = parseInt(rangeInput.value, 10);

        daysOutput.textContent = availableDays[index];
        priceOutput.textContent = "$" + premiumPrices[index].toFixed(2);
    }

    rangeInput.addEventListener("input", updateCalculator);

    updateCalculator();
});