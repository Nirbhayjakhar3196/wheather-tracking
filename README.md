# Weather CLI

A simple, modular command-line application to fetch and display current weather data for any city worldwide.

## Features

- 🌍 Get weather for any city in the world
- 📊 Display temperature, humidity, wind speed, and weather conditions
- 🎨 Beautiful formatted output with emoji indicators
- 🔓 Uses the free Open-Meteo API (no API key required)
- 📦 Modular architecture with separated concerns

## Project Structure

```
wheather/
├── index.js          # Main CLI entry point
├── weatherApi.js     # API communication module
├── formatter.js      # Display and formatting logic
├── package.json      # Project dependencies
└── README.md         # This file
```

### Module Documentation

**weatherApi.js** - Handles all API interactions
- `fetchWeatherForCity(cityName)` - Main function combining geo and weather data
- `getLocationCoordinates(cityName)` - Geocoding API calls
- `getWeatherData(latitude, longitude)` - Weather API calls

**formatter.js** - Handles all display and formatting
- `displayWeather(location, weather)` - Formats and displays weather box
- `displayError(message)` - Displays error messages
- `displayUsage()` - Shows usage instructions
- `getWeatherDescription(code)` - Converts WMO codes to descriptions
- `formatLocation(location)` - Formats location data

**index.js** - Application entry point
- Validates command-line arguments
- Orchestrates API calls and display
- Handles errors gracefully

## Installation

1. Navigate to the project directory:
```bash
cd wheather
```

2. Install dependencies:
```bash
npm install
```

## Usage

Run the application with a city name:

```bash
node index.js London
node index.js "New York"
node index.js Tokyo
node index.js Paris
```

## Example Output

```
╔═══════════════════════════════════════════╗
║ Weather for London, United Kingdom        ║
╠═══════════════════════════════════════════╣
║ Condition: ☁️  Overcast                   ║
║ Temperature: 12°C                         ║
║ Feels Like: 11°C                          ║
║ Humidity: 75%                             ║
║ Wind Speed: 15 km/h                       ║
╚═══════════════════════════════════════════╝
```

## Error Handling

The application gracefully handles:
- ❌ City not found
- ❌ Network connectivity issues
- ❌ Invalid API responses
- ❌ Missing command-line arguments

## APIs Used

- **Open-Meteo Geocoding API** - Convert city names to coordinates
  - Free, no authentication required
  - Global coverage
  - Rate limited to 1 request per second

- **Open-Meteo Weather API** - Fetch current weather data
  - Free, no authentication required
  - Highly accurate data
  - Multiple weather parameters

**Why Open-Meteo?**
- No API keys required
- No registration needed
- Excellent global coverage
- Reliable and accurate
- Open data sources

## Code Quality

The code is organized with:
- ✅ JSDoc comments for all functions
- ✅ Separated concerns (API, formatting, CLI logic)
- ✅ Error validation and handling
- ✅ Consistent code style
- ✅ Reusable modules

## Future Enhancements

Possible improvements:
- 📅 Add 7-day forecast
- 🌡️ Support for Fahrenheit temperature unit
- 💾 Cache results locally
- 🗺️ Support for coordinates input (latitude, longitude)
- 📍 Detect user's location automatically
- 🎨 Add color output support
- 🔧 Configuration file for preferences

## License

ISC
