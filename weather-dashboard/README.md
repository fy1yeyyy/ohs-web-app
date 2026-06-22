# Weather Dashboard

A modern, responsive weather dashboard built with HTML, CSS, and JavaScript that fetches real-time weather data from the **Open-Meteo API** (no API key required).

## Features

### ✨ Core Features
- 🌍 **Real-time Weather Data** - Current conditions, hourly forecast (24h), and 7-day forecast
- 📍 **Location Search** - Search any city worldwide with auto-suggestions
- 🎯 **Geolocation** - Detect and display weather for your current location
- 🎨 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🌓 **Dark/Light/Auto Theme** - Choose your preferred theme
- ⚙️ **Customizable Units** - Temperature (°C/°F), Wind Speed (km/h, m/s, mph, knots)

### 📊 Weather Information Displayed
- Current temperature and "feels like" temperature
- Min/Max temperatures for today
- Humidity and wind speed/direction
- Atmospheric pressure
- Visibility
- Precipitation and UV index
- Sunrise and sunset times
- Dewpoint

### 🎯 Quick Features
- ⭐ **Quick Access Cities** - Pre-saved major cities (Jakarta, Singapore, Bangkok, etc.)
- 🔄 **Auto-Refresh** - Updates every 30 minutes automatically
- 💾 **Settings Persistence** - Your preferences are saved to localStorage
- 📱 **Mobile-Friendly** - Optimized for all screen sizes
- ♿ **Accessible** - ARIA labels and semantic HTML

## API Used

**Open-Meteo API**
- Free, no API key required
- No rate limiting for reasonable use
- Global coverage
- Comprehensive weather data
- Website: https://open-meteo.com/

## Getting Started

### Installation

1. Clone or download the repository:
```bash
git clone <repository-url>
cd weather-dashboard
```

2. Open `index.html` in a web browser:
```bash
# Using live server (VS Code extension)
open index.html

# Or simply double-click the file in your file explorer
```

3. The dashboard will load with default location (Jakarta, Indonesia)

### Usage

#### Search for Weather
1. Type a city name in the search box
2. Select from suggestions or press Enter
3. Weather data will load automatically

#### Use Geolocation
1. Click the "Current Location" button
2. Allow location access in your browser
3. Weather for your current location will display

#### Quick Access Cities
- Click any pre-saved city button to instantly load weather
- Cities include: Jakarta, Singapore, Bangkok, Hanoi, New York, London, Tokyo, Sydney

#### Change Settings
- **Temperature Unit**: Switch between Celsius and Fahrenheit
- **Wind Speed Unit**: Choose from km/h, m/s, mph, or knots
- **Theme**: Select Light, Dark, or Auto (system preference)

#### Refresh Data
- Click the "Refresh Now" button to manually update weather data
- Dashboard auto-refreshes every 30 minutes

## Project Structure

```
weather-dashboard/
├── index.html          # Main HTML file
├── styles.css          # Styling and responsive design
├── script.js           # JavaScript logic and API calls
└── README.md           # This file
```

## File Descriptions

### index.html
- Semantic HTML5 structure
- Search functionality
- Weather display sections
- Quick access buttons
- Settings controls
- Accessibility features

### styles.css
- Modern, gradient-based design
- Dark mode support
- Fully responsive (mobile-first approach)
- Smooth animations and transitions
- CSS Grid and Flexbox layouts

### script.js
- Open-Meteo API integration
- Geolocation support
- City search and suggestions
- Weather data parsing and conversion
- Temperature and speed unit conversions
- Theme management
- Settings persistence with localStorage

## Key Functions

### Weather Fetching
- `fetchWeatherData()` - Main function to fetch weather from API
- `displayWeatherData()` - Processes and displays weather data

### Search and Location
- `searchCities()` - Search for cities with suggestions
- `selectCity()` - Select a city from suggestions
- Geolocation integration for current position

### Data Conversion
- `convertTemp()` - Convert temperature units
- `convertSpeed()` - Convert wind speed units
- `getWindDirection()` - Convert degrees to compass directions
- `calculateDewpoint()` - Calculate dew point

### Display Functions
- `displayHourlyForecast()` - Show 24-hour forecast
- `displayDailyForecast()` - Show 7-day forecast
- `getWeatherIcon()` - Map weather codes to icons
- `getWeatherDescription()` - Map weather codes to descriptions

### Settings Management
- `loadSettings()` - Load from localStorage
- `saveSettings()` - Save to localStorage
- `applyTheme()` - Apply selected theme

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## Technical Details

### API Endpoints Used
1. **Forecast Endpoint**: `https://api.open-meteo.com/v1/forecast`
   - Current weather conditions
   - Hourly forecast
   - Daily forecast

2. **Geocoding Endpoint**: `https://geocoding-api.open-meteo.com/v1/search`
   - City name search
   - Coordinates lookup

### Data Points Retrieved
- Temperature (current, min, max)
- Weather code (mapped to descriptions and icons)
- Relative humidity
- Wind speed and direction
- Atmospheric pressure
- Visibility
- Precipitation
- Sunrise/Sunset times
- Weather forecast (hourly and daily)

### Performance Optimizations
- Efficient DOM manipulation
- Event debouncing for search
- Lazy loading of forecast cards
- Scrollable horizontal hourly forecast
- Minimal API calls

## Customization

### Change Default Location
Edit `script.js`:
```javascript
let currentLocation = {
    latitude: 40.7128,      // New York
    longitude: -74.0060,
    name: 'New York, USA'
};
```

### Add More Quick Cities
Edit `index.html`:
```html
<button class="city-btn" data-lat="35.6762" data-lon="139.6503">
    Tokyo, Japan
</button>
```

### Change Color Scheme
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #00a8e8;
    /* ... other colors ... */
}
```

### Modify Refresh Interval
Edit `script.js`:
```javascript
// Change 30 * 60 * 1000 to desired interval in milliseconds
setInterval(() => {
    fetchWeatherData();
}, 30 * 60 * 1000);  // Currently 30 minutes
```

## Troubleshooting

### Weather data not loading
1. Check your internet connection
2. Ensure coordinates are valid
3. Check browser console for errors (F12)
4. Try searching for a different city

### Geolocation not working
1. Allow location access when prompted
2. Check browser settings for location permissions
3. Some browsers require HTTPS for geolocation
4. Try searching for a city manually instead

### Theme not applying
1. Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
2. Check localStorage isn't full
3. Ensure JavaScript is enabled

### Units not converting
1. Select unit from dropdown again
2. Refresh the page
3. Clear localStorage: `localStorage.clear()`

## Future Enhancements

- 📈 Weather graphs and charts
- 🗺️ Interactive weather map
- 🔔 Weather alerts and notifications
- 📊 Historical weather data
- 🌡️ Air quality index (AQI)
- ☔ Precipitation radar
- 🌊 Ocean/wave forecasts
- 📱 Progressive Web App (PWA) support
- 🗣️ Multiple language support
- 🎬 Animated weather backgrounds

## License

MIT License - Feel free to use, modify, and distribute.

## Credits

- **Open-Meteo**: Weather data provider
- **Font Awesome**: Icons
- **Weather codes**: WMO Weather interpretation codes

## Support

For issues, suggestions, or improvements, please open an issue in the repository.

---

**Enjoy your weather dashboard! ☀️⛅🌧️**
