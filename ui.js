class WeatherUI {
    constructor() {
        this.currentWeatherEl = document.getElementById("currentWeather");
        this.forecastEl = document.getElementById("forecast");
        this.currentUnit = "celsius";
    }

    displayCurrentWeather(data) {
        const temp = this.convertTemp(data.main.temp);

        this.currentWeatherEl.innerHTML = `
            <div class="weather-card">
                <h2>${data.name}, ${data.sys.country}</h2>
                <h3>${temp}°${this.currentUnit === "celsius" ? "C" : "F"}</h3>
                <p>${data.weather[0].description}</p>
                <p>Humidity: ${data.main.humidity}%</p>
                <p>Wind: ${data.wind.speed} m/s</p>
            </div>
        `;
    }

    displayForecast(data) {
        let html = `<div class="forecast-container">`;

        data.list.slice(0, 5).forEach(item => {
            const temp = this.convertTemp(item.main.temp);

            html += `
                <div class="forecast-day">
                    <p>${new Date(item.dt_txt).toLocaleDateString()}</p>
                    <p>${temp}°</p>
                    <p>${item.weather[0].main}</p>
                </div>
            `;
        });

        html += `</div>`;
        this.forecastEl.innerHTML = html;
    }

    convertTemp(temp) {
        if (this.currentUnit === "celsius") return Math.round(temp);
        return Math.round((temp * 9/5) + 32);
    }

    toggleUnit() {
        this.currentUnit =
            this.currentUnit === "celsius" ? "fahrenheit" : "celsius";
    }

    showLoading() {
        this.currentWeatherEl.innerHTML = "Loading...";
        this.forecastEl.innerHTML = "";
    }

    showError(msg) {
        this.currentWeatherEl.innerHTML = `<p style="color:red;">${msg}</p>`;
        this.forecastEl.innerHTML = "";
    }
}