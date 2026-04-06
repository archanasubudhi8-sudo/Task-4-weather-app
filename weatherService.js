class WeatherService {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = CONFIG.BASE_URL;
    }

    async getCurrentWeather(city) {
        try {
            const response = await fetch(
                `${this.baseUrl}/weather?q=${city}&units=metric&appid=${this.apiKey}`
            );

            if (!response.ok) throw new Error("City not found");

            return await response.json();

        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async getForecast(city) {
        try {
            const response = await fetch(
                `${this.baseUrl}/forecast?q=${city}&units=metric&appid=${this.apiKey}`
            );

            if (!response.ok) throw new Error("Forecast error");

            return await response.json();

        } catch (error) {
            console.error(error);
            throw error;
        }
    }
}