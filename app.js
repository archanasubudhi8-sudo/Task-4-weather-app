document.addEventListener("DOMContentLoaded", () => {

    const service = new WeatherService(CONFIG.API_KEY);
    const ui = new WeatherUI();

    const searchBtn = document.getElementById("searchBtn");
    const searchInput = document.getElementById("searchInput");
    const unitToggle = document.getElementById("unitToggle");

    searchBtn.addEventListener("click", getWeather);

    searchInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            getWeather();
        }
    });

    async function getWeather() {
        const city = searchInput.value.trim();

        if (!city) {
            alert("Enter city name");
            return;
        }

        ui.showLoading();

        try {
            const current = await service.getCurrentWeather(city);
            const forecast = await service.getForecast(city);

            ui.displayCurrentWeather(current);
            ui.displayForecast(forecast);

            localStorage.setItem("lastCity", city);

        } catch (error) {
            ui.showError("City not found or API error");
        }
    }

    // Load last city
    const lastCity = localStorage.getItem("lastCity");
    if (lastCity) {
        searchInput.value = lastCity;
        getWeather();
    }

    // Toggle unit
    unitToggle.addEventListener("click", () => {
        ui.toggleUnit();
        getWeather();
    });

});