/**
 * Weather API Module
 * Handles all API calls to Open-Meteo service for weather data
 */

const axios = require('axios');

// Configuration for Open-Meteo APIs
const GEO_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Fetches geographic coordinates for a given city name
 * @param {string} cityName - Name of the city to search for
 * @returns {Promise<Object>} Location object with latitude, longitude, name, country, etc.
 * @throws {Error} If city is not found or API request fails
 */
async function getLocationCoordinates(cityName) {
  try {
    const response = await axios.get(GEO_API_URL, {
      params: {
        name: cityName,
        count: 1,
        language: 'en',
        format: 'json'
      }
    });

    if (!response.data.results || response.data.results.length === 0) {
      throw new Error(`City "${cityName}" not found. Please check the spelling and try again.`);
    }

    return response.data.results[0];
  } catch (error) {
    if (error.message.includes('not found')) {
      throw error;
    }
    throw new Error(`Geocoding API error: ${error.message}`);
  }
}

/**
 * Fetches current weather data for a given latitude and longitude
 * @param {number} latitude - Geographic latitude
 * @param {number} longitude - Geographic longitude
 * @returns {Promise<Object>} Current weather object with temperature, humidity, wind speed, etc.
 * @throws {Error} If API request fails
 */
async function getWeatherData(latitude, longitude) {
  try {
    const response = await axios.get(WEATHER_API_URL, {
      params: {
        latitude,
        longitude,
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
        temperature_unit: 'celsius',
        timezone: 'auto'
      }
    });

    const current = response.data.current;

    // Validate that we received valid data
    if (!current || current.temperature_2m === null || current.temperature_2m === undefined) {
      throw new Error('Invalid weather data received from API');
    }

    return current;
  } catch (error) {
    if (error.response) {
      throw new Error(`Weather API error: ${error.response.statusText}`);
    }
    if (error.request) {
      throw new Error('No response from server. Check your internet connection.');
    }
    throw error;
  }
}

/**
 * Main function to fetch complete weather information for a city
 * Combines geolocation and weather data retrieval
 * @param {string} cityName - Name of the city
 * @returns {Promise<Object>} Object containing location and weather data
 */
async function fetchWeatherForCity(cityName) {
  try {
    const location = await getLocationCoordinates(cityName);
    const weather = await getWeatherData(location.latitude, location.longitude);

    return {
      location,
      weather
    };
  } catch (error) {
    throw error;
  }
}

module.exports = {
  fetchWeatherForCity,
  getLocationCoordinates,
  getWeatherData
};
