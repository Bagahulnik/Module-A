document.addEventListener("DOMContentLoaded", function() {
    const rangeInput = document.getElementById("days-range");
    const daysOutput = document.getElementById("days-output");
    const priceOutput = document.getElementById("total-price");
    
    // Цена за один день (можете поменять на данные из вашего txt файла)
    const pricePerDay = 50; 

    // Функция пересчета
    function calculatePrice() {
        const days = rangeInput.value;
        const total = days * pricePerDay;
        
        daysOutput.textContent = days;
        priceOutput.textContent = total;
    }

    // Слушаем изменения ползунка
    rangeInput.addEventListener("input", calculatePrice);
});