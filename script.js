async function getWeather() {

    let city = document.getElementById('city').value;

    try {

        let url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=cf1dc60f3875128a70da4fd750e705ee&units=metric`;

        let response = await fetch(url);

        let data = await response.json();

        if (data.cod != 200) {
            throw new Error();
        }

        document.getElementById('result').innerHTML = `
            <h2>${data.name}</h2>
            <p>🌡️ Temperature: ${data.main.temp}°C</p>
            <p>☁️ Weather: ${data.weather[0].description}</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
        `;

    } catch (error) {

        document.getElementById('result').innerHTML =
        `<p>❌ City not found!</p>`;
    }
}