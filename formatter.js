/**
 * Weather Formatter Module
 * Handles formatting and display of weather data
 */

/**
 * Converts WMO weather codes to human-readable descriptions with emoji
 * Reference: https://open-meteo.com/en/docs
 * @param {number} code - WMO weather code
 * @returns {string} Formatted weather description with emoji
 */
function getWeatherDescription(code) {
  const weatherCodes = {
    0: '☀️  Clear',
    1: '🌤️  Mostly Clear',
    2: '⛅ Partly Cloudy',
    3: '☁️  Overcast',
    45: '🌫️  Foggy',
    48: '🌫️  Frost',
    51: '🌧️  Drizzle',
    53: '🌧️  Drizzle',
    55: '🌧️  Heavy Drizzle',
    61: '🌧️  Rain',
    63: '🌧️  Rain',
    65: '🌧️  Heavy Rain',
    71: '🌨️  Snow',
    73: '🌨️  Snow',
    75: '🌨️  Heavy Snow',
    77: '🌨️  Snow Grains',
    80: '🌧️  Showers',
    81: '🌧️  Heavy Showers',
    82: '🌧️  Violent Showers',
    85: '🌨️  Snow Showers',
    86: '🌨️  Heavy Snow Showers',
    95: '⛈️  Thunderstorm',
    96: '⛈️  Thunderstorm with Hail',
    99: '⛈️  Thunderstorm with Hail'
  };

  return weatherCodes[code] || '❓ Unknown';
}

/**
 * Formats location data into a display-friendly string
 * @param {Object} location - Location object from geocoding API
 * @returns {string} Formatted location string (e.g., "London, United Kingdom")
 */
function formatLocation(location) {
  const { name, admin1, country } = location;

  if (!country) {
    return name;
  }

  const parts = [name];
  if (admin1) {
    parts.push(admin1);
  }
  parts.push(country);

  return parts.join(', ');
}

/**
 * Pads a string to a fixed width for console output alignment
 * @param {string} text - Text to pad
 * @param {number} width - Target width (default: 40)
 * @returns {string} Padded string with closing box character
 */
function padLine(text, width = 40) {
  return `║ ${text.padEnd(width - 3)} ║`;
}

/**
 * Displays weather data in a formatted box
 * @param {Object} location - Location data from geocoding API
 * @param {Object} weather - Current weather data from weather API
 */
function displayWeather(location, weather) {
  const locationStr = formatLocation(location);
  const weatherDesc = getWeatherDescription(weather.weather_code);
  const temp = weather.temperature_2m;
  const feelsLike = weather.apparent_temperature;
  const humidity = weather.relative_humidity_2m;
  const windSpeed = weather.wind_speed_10m;

  // Top border
  console.log('\n╔═══════════════════════════════════════════╗');
  
  // Location header
  console.log(padLine(`Weather for ${locationStr}`, 43));
  
  // Middle border
  console.log('╠═══════════════════════════════════════════╣');
  
  // Weather details
  console.log(padLine(`Condition: ${weatherDesc}`, 43));
  console.log(padLine(`Temperature: ${temp}°C`, 43));
  console.log(padLine(`Feels Like: ${feelsLike}°C`, 43));
  console.log(padLine(`Humidity: ${humidity}%`, 43));
  console.log(padLine(`Wind Speed: ${windSpeed} km/h`, 43));
  
  // Bottom border
  console.log('╚═══════════════════════════════════════════╝\n');
}

/**
 * Displays error message in a formatted box
 * @param {string} message - Error message to display
 */
function displayError(message) {
  console.error('\n╔═══════════════════════════════════════════╗');
  console.error(padLine(`❌ Error: ${message}`, 43));
  console.error('╚═══════════════════════════════════════════╝\n');
}

/**
 * Displays usage instructions
 */
function displayUsage() {
  console.log('\n╔═══════════════════════════════════════════╗');
  console.log(padLine('Weather CLI - Get weather for any city', 43));
  console.log('╠═══════════════════════════════════════════╣');
  console.log(padLine('Usage: node index.js <city>', 43));
  console.log(padLine('', 43));
  console.log(padLine('Examples:', 43));
  console.log(padLine('  node index.js London', 43));
  console.log(padLine('  node index.js "New York"', 43));
  console.log(padLine('  node index.js Tokyo', 43));
  console.log('╚═══════════════════════════════════════════╝\n');
}

module.exports = {
  getWeatherDescription,
  formatLocation,
  padLine,
  displayWeather,
  displayError,
  displayUsage
};
