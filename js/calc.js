document.addEventListener("DOMContentLoaded", function () {
    const rangeInput = document.getElementById("days-range");
    const daysOutput = document.getElementById("days-output");
    const priceOutput = document.getElementById("total-price");

    // Массивы с данными из ТЗ (1, 2, 10, 30 дней и цены пакета Премиум)
    const availableDays = [1, 2, 10, 30];
    const premiumPrices = [1.29, 2.49, 7.99, 18.99];

    function updateCalculator() {
        const sliderValue = rangeInput.value; // Получаем значение от 0 до 3

        daysOutput.textContent = availableDays[sliderValue];
        priceOutput.textContent = "$" + premiumPrices[sliderValue];
    }

    rangeInput.addEventListener("input", updateCalculator);
    updateCalculator(); // Запускаем один раз при загрузке
});