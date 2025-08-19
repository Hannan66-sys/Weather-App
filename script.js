async function getWeather() {
  const city = document.getElementById("city").value;
  const apiKey = "9505fd1df737e20152fbd78cdb289b6a"; // Replace with your OpenWeatherMap API key
  const weatherDiv = document.getElementById("weather");

  if (!city) {
    weatherDiv.innerHTML = "<p>❗ Please enter a city name.</p>";
    return;
  }

  weatherDiv.innerHTML = "<p>⏳ Loading...</p>";

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      const icon = data.weather[0].icon;
      weatherDiv.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="icon">
        <p>🌡️ ${data.main.temp}°C</p>
        <p>🌥️ ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind: ${data.wind.speed} m/s</p>
      `;
    } else {
      weatherDiv.innerHTML = "<p>❌ City not found!</p>";
    }
  } catch (error) {
    weatherDiv.innerHTML = "<p>⚠️ Error fetching data.</p>";
  }
}
