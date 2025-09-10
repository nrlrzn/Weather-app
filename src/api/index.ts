//http://api.weatherapi.com/v1/current.json?key=5a0622b5b8674e09b5833727250309&q=taal
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL as string;
const API_KEY = import.meta.env.VITE_API_KEY as string;

export const fetchWeather = async (query: string) => {
  try {
    const data = await axios
      .get(`${BASE_URL}/current.json?key=${API_KEY}&q=${query}`)
      .then((response) => {
        return response.data;
      });
    return data;
  } catch (error) {
    console.error('Error fetching weather data:', error);
  }
};
