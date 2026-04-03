async function getWeather() {
  let city = document.getElementById("city").value;
  let apiKey = "d3dba2d863b986f648b5e85dea3591da"; // 👈 apni API key daal

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    let response = await fetch(url);
    let data = await response.json();

    if (data.cod === "404") {
      document.getElementById("result").innerHTML = "❌ City not found";
      return;
    }

    document.getElementById("result").innerHTML = `
      <p>🌍 City: ${data.name}</p>
      <p>🌡️ Temperature: ${data.main.temp} °C</p>
      <p>☁️ Weather: ${data.weather[0].main}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
  } catch (error) {
    document.getElementById("result").innerHTML = "⚠️ Error fetching data";
  }
}