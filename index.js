#!/usr/bin/env node

/**
 * Weather CLI Application
 * 
 * A command-line tool to fetch and display current weather information for any city.
 * Uses the free Open-Meteo API (no authentication required).
 * 
 * Usage:
 *   node index.js <city>
 * 
 * Examples:
 *   node index.js London
 *   node index.js "New York"
 *   node index.js Tokyo
 */

const weatherApi = require('./weatherApi');
const formatter = require('./formatter');

/**
 * Main application entry point
 * Validates arguments, fetches weather data, and displays results
 */
async function main() {
  // Extract city name from command-line arguments
  const city = process.argv[2];

  // Validate that a city name was provided
  if (!city) {
    formatter.displayUsage();
    process.exit(1);
  }

  try {
    // Fetch weather data for the specified city
    const { location, weather } = await weatherApi.fetchWeatherForCity(city);

    // Display the weather information in a formatted box
    formatter.displayWeather(location, weather);
  } catch (error) {
    // Handle errors gracefully with formatted error message
    formatter.displayError(error.message);
    process.exit(1);
  }
}

// Run the application
main();
