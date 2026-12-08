// Part A – Data. The only way the screens get weather: useCityWeather → useQuery.
import { useQuery } from '@tanstack/react-query';

import { getCurrentWeather, searchCity, type City, type CurrentWeather } from './weather';

// What the weather screen reads: data.city.name, data.temperature, data.humidity, data.weatherCode.
export type CityWeather = CurrentWeather & {
  city: City;
};

const FIVE_MINUTES = 5 * 60 * 1000;

export function useCityWeather(name: string) {
  const trimmed = name.trim();

  return useQuery<CityWeather, Error>({
    // "Almaty" and "almaty" share one cache entry.
    queryKey: ['weather', trimmed.toLowerCase()],
    queryFn: async () => {
      const city = await searchCity(trimmed);
      const weather = await getCurrentWeather(city.latitude, city.longitude);
      return { city, ...weather };
    },
    // Searched again within 5 minutes → shown at once, no second request.
    staleTime: FIVE_MINUTES,
    // A city that does not exist will not exist three seconds later either.
    retry: (count, error) => error.message !== 'City not found' && count < 2,
    // Offline the request fails (→ "Could not load the weather" + Retry) instead of pausing.
    networkMode: 'always',
    enabled: trimmed.length > 0,
  });
}
