const express = require('express');
const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index', { weather: null, error: null });
});

app.post('/', async (req, res) => {
  const city = req.body.city;
  const apiKey = process.env.API_KEY;
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  try {
    const response = await axios.get(apiUrl);
    const weatherData = response.data;
    const now = Math.floor(Date.now() / 1000);
    const sunrise = weatherData.sys.sunrise;
    const sunset = weatherData.sys.sunset;
    const isDay = now >= sunrise && now <= sunset;

    res.render('index', {
      weather: {
        city: weatherData.name,
        temp: weatherData.main.temp,
        description: weatherData.weather[0].description,
        icon: weatherData.weather[0].icon,
        isDay: isDay
      },
      error: null
    });
  } catch (err) {
    let errorMessage = 'Error fetching weather data';
    if (err.response && err.response.status === 404) {
      errorMessage = 'City not found. Please try again.';
    } else if (err.response && err.response.status === 401) {
      errorMessage = 'Invalid API key. Please configure the application.';
    }
    res.render('index', { weather: null, error: errorMessage });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});