// Weather Dashboard - Main Script
// Using Open-Meteo API (no API key required)

const API_URL = 'https://api.open-meteo.com/v1';
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const geoBtn = document.getElementById('geoBtn');
const refreshBtn = document.getElementById('refreshBtn');
const weatherMain = document.getElementById('weatherMain');
const loading = document.getElementById('loading');
const errorMsg = document.getElementById('errorMsg');
const suggestionsBox = document.getElementById('suggestions');

// Settings Elements
const tempUnitSelect = document.getElementById('tempUnit');
const speedUnitSelect = document.getElementById('speedUnit');
const themeSelect = document.getElementById('theme');

// Current Location
let currentLocation = {
    latitude: -6.2088,  // Jakarta default
    longitude: 106.8456,
    name: 'Jakarta, Indonesia'
};

// Settings
let settings = {
    tempUnit: 'C',
    speedUnit: 'kmh',
    theme: 'auto'
};

// Load settings from localStorage
function loadSettings() {
    const saved = localStorage.getItem('weatherSettings');
    if (saved) {
        settings = JSON.parse(saved);
        tempUnitSelect.value = settings.tempUnit;
        speedUnitSelect.value = settings.speedUnit;
        themeSelect.value = settings.theme;
        applyTheme();
    }
}

// Save settings to localStorage
function saveSettings() {
    localStorage.setItem('weatherSettings', JSON.stringify(settings));
}

// Apply theme
function applyTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = settings.theme === 'dark' || (settings.theme === 'auto' && prefersDark);
    
    document.body.classList.toggle('dark-mode', shouldBeDark);
}

// Weather Icon Mapping
function getWeatherIcon(code) {
    const iconMap = {
        0: 'fas fa-sun',           // Clear sky
        1: 'fas fa-cloud-sun',     // Mainly clear
        2: 'fas fa-cloud',         // Partly cloudy
        3: 'fas fa-cloud',         // Overcast
        45: 'fas fa-smog',         // Foggy
        48: 'fas fa-smog',         // Depositing rime fog
        51: 'fas fa-cloud-rain',   // Light drizzle
        53: 'fas fa-cloud-rain',   // Moderate drizzle
        55: 'fas fa-cloud-rain',   // Dense drizzle
        61: 'fas fa-cloud-rain',   // Slight rain
        63: 'fas fa-cloud-rain',   // Moderate rain
        65: 'fas fa-cloud-rain',   // Heavy rain
        71: 'fas fa-snowflake',    // Slight snow
        73: 'fas fa-snowflake',    // Moderate snow
        75: 'fas fa-snowflake',    // Heavy snow
        77: 'fas fa-snowflake',    // Snow grains
        80: 'fas fa-cloud-rain',   // Slight rain showers
        81: 'fas fa-cloud-rain',   // Moderate rain showers
        82: 'fas fa-cloud-rain',   // Violent rain showers
        85: 'fas fa-snowflake',    // Slight snow showers
        86: 'fas fa-snowflake',    // Heavy snow showers
        95: 'fas fa-bolt',         // Thunderstorm
        96: 'fas fa-bolt',         // Thunderstorm with hail
        99: 'fas fa-bolt'          // Thunderstorm with heavy hail
    };
    return iconMap[code] || 'fas fa-cloud';
}

// Weather Description
function getWeatherDescription(code) {
    const descriptions = {
        0: 'Clear Sky',
        1: 'Mainly Clear',
        2: 'Partly Cloudy',
        3: 'Overcast',
        45: 'Foggy',
        48: 'Depositing Rime Fog',
        51: 'Light Drizzle',
        53: 'Moderate Drizzle',
        55: 'Dense Drizzle',
        61: 'Slight Rain',
        63: 'Moderate Rain',
        65: 'Heavy Rain',
        71: 'Slight Snow',
        73: 'Moderate Snow',
        75: 'Heavy Snow',
        77: 'Snow Grains',
        80: 'Slight Rain Showers',
        81: 'Moderate Rain Showers',
        82: 'Violent Rain Showers',
        85: 'Slight Snow Showers',
        86: 'Heavy Snow Showers',
        95: 'Thunderstorm',
        96: 'Thunderstorm with Hail',
        99: 'Thunderstorm with Heavy Hail'
    };
    return descriptions[code] || 'Unknown';
}

// Convert Temperature
function convertTemp(celsius) {
    if (settings.tempUnit === 'F') {
        return Math.round((celsius * 9/5) + 32);
    }
    return Math.round(celsius);
}

// Convert Wind Speed
function convertSpeed(kmh) {
    const conversions = {
        'kmh': (v) => Math.round(v),
        'ms': (v) => Math.round(v / 3.6),
        'mph': (v) => Math.round(v / 1.609),
        'kn': (v) => Math.round(v / 1.852)
    };
    return conversions[settings.speedUnit](kmh);
}

// Get Speed Unit
function getSpeedUnit() {
    const units = {
        'kmh': 'km/h',
        'ms': 'm/s',
        'mph': 'mph',
        'kn': 'kn'
    };
    return units[settings.speedUnit];
}

// Show Error
function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.remove('hidden');
    setTimeout(() => errorMsg.classList.add('hidden'), 5000);
}

// Show Loading
function showLoading() {
    loading.classList.remove('hidden');
    weatherMain.classList.add('hidden');
}

// Hide Loading
function hideLoading() {
    loading.classList.add('hidden');
}

// Show Content
function showContent() {
    weatherMain.classList.remove('hidden');
    document.getElementById('forecastSection').classList.remove('hidden');
    document.getElementById('dailySection').classList.remove('hidden');
    document.getElementById('additionalInfo').classList.remove('hidden');
}

// Search Cities
async function searchCities(query) {
    if (query.length < 2) {
        suggestionsBox.innerHTML = '';
        return;
    }

    try {
        const response = await fetch(
            `${GEOCODING_URL}/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
        );
        const data = await response.json();
        
        suggestionsBox.innerHTML = '';
        
        if (data.results && data.results.length > 0) {
            data.results.forEach(city => {
                const suggestion = document.createElement('div');
                suggestion.className = 'suggestion-item';
                suggestion.innerHTML = `
                    <strong>${city.name}</strong>
                    ${city.admin1 ? `, ${city.admin1}` : ''}
                    ${city.country ? `, ${city.country}` : ''}
                `;
                suggestion.onclick = () => selectCity(city);
                suggestionsBox.appendChild(suggestion);
            });
        }
    } catch (error) {
        console.error('Search error:', error);
    }
}

// Select City
function selectCity(city) {
    currentLocation = {
        latitude: city.latitude,
        longitude: city.longitude,
        name: `${city.name}${city.admin1 ? ', ' + city.admin1 : ''}${city.country ? ', ' + city.country : ''}`
    };
    suggestionsBox.innerHTML = '';
    searchInput.value = '';
    fetchWeatherData();
}

// Fetch Weather Data
async function fetchWeatherData() {
    showLoading();
    errorMsg.classList.add('hidden');

    try {
        const response = await fetch(
            `${API_URL}/forecast?` +
            `latitude=${currentLocation.latitude}&` +
            `longitude=${currentLocation.longitude}&` +
            `current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,pressure_msl,visibility&` +
            `hourly=temperature_2m,weather_code,precipitation_probability&` +
            `daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,windgusts_10m&` +
            `temperature_unit=${settings.tempUnit}&` +
            `wind_speed_unit=kmh&` +
            `timezone=auto`
        );

        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();
        displayWeatherData(data);
        updateLastUpdateTime();
        hideLoading();
        showContent();
    } catch (error) {
        showError('Error fetching weather data. Please try again.');
        hideLoading();
        console.error('Error:', error);
    }
}

// Display Weather Data
function displayWeatherData(data) {
    const current = data.current;
    const hourly = data.hourly;
    const daily = data.daily;
    const timezone = data.timezone;

    // Update location info
    document.getElementById('cityName').textContent = currentLocation.name;
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('coordinates').textContent = 
        `${currentLocation.latitude.toFixed(2)}°, ${currentLocation.longitude.toFixed(2)}°`;

    // Update current weather
    const temp = convertTemp(current.temperature_2m);
    document.getElementById('temperature').textContent = temp;
    document.getElementById('feelsLike').textContent = 
        `Feels like ${convertTemp(current.apparent_temperature)}°${settings.tempUnit}`;

    // Weather icon and description
    document.getElementById('weatherIcon').className = getWeatherIcon(current.weather_code);
    document.getElementById('weatherDesc').textContent = getWeatherDescription(current.weather_code);

    // Update min/max temps (today's forecast)
    const todayIndex = 0;
    document.getElementById('maxTemp').textContent = convertTemp(daily.temperature_2m_max[todayIndex]);
    document.getElementById('minTemp').textContent = convertTemp(daily.temperature_2m_min[todayIndex]);

    // Update details
    document.getElementById('humidity').textContent = `${current.relative_humidity_2m}%`;
    document.getElementById('windSpeed').textContent = `${convertSpeed(current.wind_speed_10m)} ${getSpeedUnit()}`;
    document.getElementById('pressure').textContent = `${Math.round(current.pressure_msl)} hPa`;
    document.getElementById('visibility').textContent = `${Math.round(current.visibility / 1000)} km`;
    document.getElementById('precipitation').textContent = `${current.precipitation} mm`;
    
    // UV Index (estimate based on weather code - rough approximation)
    const isNight = new Date().getHours() < 6 || new Date().getHours() > 18;
    let uvIndex = isNight ? 0 : Math.max(0, 5 - Math.ceil(current.weather_code / 20));
    document.getElementById('uvIndex').textContent = uvIndex;

    // Update sunrise/sunset
    const sunrise = new Date(daily.sunrise[todayIndex]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const sunset = new Date(daily.sunset[todayIndex]).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('sunrise').textContent = sunrise;
    document.getElementById('sunset').textContent = sunset;

    // Wind details
    document.getElementById('windDir').textContent = getWindDirection(current.wind_direction_10m);
    document.getElementById('windGust').textContent = `${convertSpeed(current.wind_gusts_10m)} ${getSpeedUnit()}`;

    // Dewpoint (estimate)
    const dewpoint = calculateDewpoint(current.temperature_2m, current.relative_humidity_2m);
    document.getElementById('dewpoint').textContent = `${convertTemp(dewpoint)}°${settings.tempUnit}`;

    // Hourly Forecast
    displayHourlyForecast(hourly, current.weather_code);

    // Daily Forecast
    displayDailyForecast(daily);
}

// Display Hourly Forecast
function displayHourlyForecast(hourly, currentWeatherCode) {
    const hourlyContainer = document.getElementById('hourlyForecast');
    hourlyContainer.innerHTML = '';

    const now = new Date();
    const currentHour = now.getHours();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    for (let i = 0; i < 24; i++) {
        const hour = (currentHour + i) % 24;
        const timeStr = `${String(hour).padStart(2, '0')}:00`;

        const card = document.createElement('div');
        card.className = 'hourly-card';
        card.innerHTML = `
            <div class="hour-time">${timeStr}</div>
            <div class="hour-icon"><i class="${getWeatherIcon(hourly.weather_code[i])}"></i></div>
            <div class="hour-temp">${convertTemp(hourly.temperature_2m[i])}°</div>
            <div class="hour-condition">${hourly.precipitation_probability[i]}% rain</div>
        `;
        hourlyContainer.appendChild(card);
    }
}

// Display Daily Forecast
function displayDailyForecast(daily) {
    const dailyContainer = document.getElementById('dailyForecast');
    dailyContainer.innerHTML = '';

    for (let i = 0; i < 7; i++) {
        const date = new Date(daily.time[i]);
        const dayStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

        const card = document.createElement('div');
        card.className = 'daily-card';
        card.innerHTML = `
            <div class="daily-date">${dayStr}</div>
            <div class="daily-icon"><i class="${getWeatherIcon(daily.weather_code[i])}"></i></div>
            <div class="daily-temps">
                <span class="daily-high">${convertTemp(daily.temperature_2m_max[i])}°</span>
                <span class="daily-low">${convertTemp(daily.temperature_2m_min[i])}°</span>
            </div>
            <div class="daily-desc">${getWeatherDescription(daily.weather_code[i])}</div>
            <div style="margin-top: 8px; font-size: 0.85em; color: var(--text-light);">
                💧 ${daily.precipitation_sum[i]} mm
            </div>
        `;
        dailyContainer.appendChild(card);
    }
}

// Get Wind Direction
function getWindDirection(degrees) {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
}

// Calculate Dewpoint (approximate)
function calculateDewpoint(temp, humidity) {
    // Using Magnus formula approximation
    const a = 17.27;
    const b = 237.7;
    const alpha = ((a * temp) / (b + temp)) + Math.log(humidity / 100);
    const dp = (b * alpha) / (a - alpha);
    return dp;
}

// Update Last Update Time
function updateLastUpdateTime() {
    const now = new Date();
    document.getElementById('lastUpdate').textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

// Event Listeners
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        // Try parsing as coordinates first
        const coords = query.split(',');
        if (coords.length === 2) {
            const lat = parseFloat(coords[0]);
            const lon = parseFloat(coords[1]);
            if (!isNaN(lat) && !isNaN(lon)) {
                currentLocation = { latitude: lat, longitude: lon, name: `${lat.toFixed(2)}°, ${lon.toFixed(2)}°` };
                fetchWeatherData();
                return;
            }
        }
        // Otherwise search for city
        searchCities(query);
    }
});

searchInput.addEventListener('input', (e) => {
    searchCities(e.target.value);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

geoBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
        showLoading();
        navigator.geolocation.getCurrentPosition(
            (position) => {
                currentLocation = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    name: 'Current Location'
                };
                fetchWeatherData();
            },
            (error) => {
                hideLoading();
                showError('Unable to get your location. Please allow location access.');
                console.error('Geolocation error:', error);
            }
        );
    } else {
        showError('Geolocation is not supported by your browser.');
    }
});

refreshBtn.addEventListener('click', () => {
    fetchWeatherData();
});

// Settings Event Listeners
tempUnitSelect.addEventListener('change', (e) => {
    settings.tempUnit = e.target.value;
    saveSettings();
    if (weatherMain.classList.contains('hidden') === false) {
        fetchWeatherData();
    }
});

speedUnitSelect.addEventListener('change', (e) => {
    settings.speedUnit = e.target.value;
    saveSettings();
    if (weatherMain.classList.contains('hidden') === false) {
        fetchWeatherData();
    }
});

themeSelect.addEventListener('change', (e) => {
    settings.theme = e.target.value;
    saveSettings();
    applyTheme();
});

// Quick City Buttons
document.querySelectorAll('.city-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const lat = parseFloat(btn.dataset.lat);
        const lon = parseFloat(btn.dataset.lon);
        currentLocation = {
            latitude: lat,
            longitude: lon,
            name: btn.textContent
        };
        fetchWeatherData();
    });
});

// Initialize
loadSettings();
applyTheme();
fetchWeatherData();

// Auto-refresh every 30 minutes
setInterval(() => {
    fetchWeatherData();
}, 30 * 60 * 1000);

console.log('Weather Dashboard initialized successfully!');
