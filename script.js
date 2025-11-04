const API_KEY = '65d842f02d2f3ffbe9e852b268e4ec32'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-button');
const weatherCardContainer = document.getElementById('weather-card');

function displayWeather(data) {
    const { name, main, weather, wind } = data;
    const weatherCondition = weather[0];

    // Convert wind speed from m/s to km/h
    const windSpeedKmh = Math.round(wind.speed * 3.6);

    // Capitalize the first letter of the description
    const conditionText = weatherCondition.description.charAt(0).toUpperCase() + weatherCondition.description.slice(1);

    // New HTML structure for the card
    const weatherCardHTML = `
        <div class="weather-card">
            <div class="card-header">
                ${name.toUpperCase()}
            </div>
            <div class="main-info">
                <div class="temperature">${Math.round(main.temp)}°</div>
                <div class="weather-icon">
                    <img src="https://openweathermap.org/img/wn/${weatherCondition.icon}@4x.png" alt="${conditionText}">
                </div>
            </div>
            <div class="weather-condition">${conditionText}</div>
            <div class="details-grid">
                <div class="detail-box">
                    <div class="label">HUMIDITY</div>
                    <div class="value">${main.humidity}%</div>
                </div>
                <div class="detail-box">
                    <div class="label">WIND</div>
                    <div class="value">${windSpeedKmh} km/h</div>
                </div>
            </div>
        </div>
    `;

    weatherCardContainer.innerHTML = weatherCardHTML;
}

function displayMessage(msg, type = '') {
    const messageHTML = `
        <div class="weather-card">
            <p class="message ${type}-message">${msg}</p>
        </div>
    `;
    weatherCardContainer.innerHTML = messageHTML;
}

async function fetchWeatherData(city) {
    if (!city) {
        displayMessage('Please enter a city name.');
        return;
    }

    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        // Show loading message inside the card structure
        displayMessage('Fetching weather data...', 'loading');
        const response = await fetch(url);
        const data = await response.json();

        if (response.ok) {
            displayWeather(data);
        } else {
            if (response.status === 404) {
                displayMessage('City not found. Please check the spelling.', 'error');
            } else {
                displayMessage(`Error: ${data.message || 'Unable to fetch weather data.'}`, 'error');
            }
        }
    } catch (error) {
        console.error('Network error or problem fetching data:', error);
        displayMessage('Failed to connect. Please check your network.', 'error');
    }
}

searchButton.addEventListener('click', () => {
    fetchWeatherData(cityInput.value.trim());
});

cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        fetchWeatherData(cityInput.value.trim());
    }
});
    