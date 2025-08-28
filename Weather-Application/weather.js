const getWeather = async () => {
  const city = document.getElementById('inputValue').value;
  const nameval = document.getElementById('name');
  const temp = document.getElementById('temp');
  const desc = document.getElementById('desc');
  const body = document.body;

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=ba875c124d57fb68422e028797169959`);
    const data = await res.json();

    if (res.ok) {
      let temperature = data.main.temp;

      nameval.innerText = `📍 ${data.name}`;
      temp.innerText = `🌡  ${temperature}°C`;
      desc.innerText = `☁   ${data.weather[0].main}`;

      nameval.classList.remove('hidden');
      temp.classList.remove('hidden');
      desc.classList.remove('hidden');

      if (temperature > 30) {
        body.style.backgroundImage = "url('https://images.wallpaperscraft.com/image/single/sun_heat_fire_2758_1280x1024.jpg')";
      } else if (temperature >= 20 && temperature <= 30) {
        body.style.backgroundImage = "url('https://media.istockphoto.com/id/2184817501/photo/aerial-view-from-airplane-window-at-high-altitude-of-distant-city-covered-with-white-puffy.jpg?s=612x612&w=0&k=20&c=AKANl1pTJTdUOrmO1TjLXw1zQVDejo8-h40RVD2GXco=')";
      } else {
        body.style.backgroundImage = "url('https://thumbs.dreamstime.com/b/hand-blue-umbrella-under-heavy-rain-against-nature-background-rainy-weather-concept-hand-blue-umbrella-under-heavy-rain-153356243.jpg')";
      }

      body.style.backgroundSize = "cover";
      body.style.backgroundRepeat = "no-repeat";
      body.style.backgroundPosition = "center";
    } else {
      alert("City not found.");
    }
  } catch (error) {
    alert("Error fetching weather data.");
  }
};

document.getElementById('button').addEventListener('click', getWeather);

document.getElementById('modeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});
