    const tempInput = document.getElementById("temperature");
    const unitSelect = document.getElementById("unit");
    const results = document.getElementById("results");
    const celsiusResult = document.getElementById("celsiusResult");
    const fahrenheitResult = document.getElementById("fahrenheitResult");
    const kelvinResult = document.getElementById("kelvinResult");
    const errorDiv = document.getElementById("error");

    function round(value) {
      return Math.round(value * 100) / 100;
    }

    function convertTemperature() {
      const input = tempInput.value.trim();
      const unit = unitSelect.value;

      // Validate input
      if (input === "" || isNaN(input)) {
        errorDiv.textContent = "Please enter a valid number.";
        results.style.display = "none";
        return;
      }

      const temp = parseFloat(input);
      errorDiv.textContent = "";

      let celsius, fahrenheit, kelvin;

      if (unit === "celsius") {
        celsius = temp;
        fahrenheit = (temp * 9/5) + 32;
        kelvin = temp + 273.15;
      } else if (unit === "fahrenheit") {
        celsius = (temp - 32) * 5/9;
        fahrenheit = temp;
        kelvin = celsius + 273.15;
      } else if (unit === "kelvin") {
        kelvin = temp;
        celsius = temp - 273.15;
        fahrenheit = (celsius * 9/5) + 32;
      }

      celsiusResult.textContent = `Celsius: ${round(celsius)}°C`;
      fahrenheitResult.textContent = `Fahrenheit: ${round(fahrenheit)}°F`;
      kelvinResult.textContent = `Kelvin: ${round(kelvin)}K`;

      results.style.display = "block";
    }

    tempInput.addEventListener("input", convertTemperature);
    unitSelect.addEventListener("change", convertTemperature);