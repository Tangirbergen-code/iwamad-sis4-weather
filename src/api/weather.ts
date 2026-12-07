// Part A – Data. Two requests per search, both to Open-Meteo (no API key).

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export type City = {
  name: string; // spelt the way Open-Meteo gives it, e.g. "Almaty"
  country: string;
  latitude: number;
  longitude: number;
};

export type CurrentWeather = {
  temperature: number; // °C
  humidity: number; // %
  weatherCode: number; // Open-Meteo weather_code, turned into a word by describeWeather
};

type GeocodingResponse = {
  // An unknown city has no `results` field at all.
  results?: {
    name: string;
    country?: string;
    latitude: number;
    longitude: number;
  }[];
};

export async function searchCity(name: string): Promise<City> {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(name.trim())}&count=1&language=en&format=json`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Geocoding request failed (${response.status})`);
  }
  const data: GeocodingResponse = await response.json();
  const first = data.results?.[0];
  if (!first) {
    throw new Error('City not found');
  }
  return {
    name: first.name,
    country: first.country ?? '',
    latitude: first.latitude,
    longitude: first.longitude,
  };
}
