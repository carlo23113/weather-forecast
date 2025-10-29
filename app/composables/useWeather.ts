export interface WeatherData {
  name: string
  sys: {
    country: string
    sunrise: number
    sunset: number
  }
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
  }
  weather: Array<{
    id: number
    main: string
    description: string
    icon: string
  }>
  wind: {
    speed: number
    deg: number
  }
  clouds: {
    all: number
  }
  dt: number
  timezone: number
}

export interface ForecastData {
  list: Array<{
    dt: number
    main: {
      temp: number
      temp_min: number
      temp_max: number
      humidity: number
    }
    weather: Array<{
      id: number
      main: string
      description: string
      icon: string
    }>
    wind: {
      speed: number
    }
    dt_txt: string
  }>
  city: {
    name: string
    country: string
    timezone: number
  }
}

export const useWeather = () => {
  const config = useRuntimeConfig()
  const apiKey = config.public.openWeatherApiKey

  const getCurrentWeather = async (city: string): Promise<WeatherData> => {
    const response = await $fetch<WeatherData>(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          q: city,
          appid: apiKey,
          units: 'metric'
        }
      }
    )
    return response
  }

  const getCurrentWeatherByCoords = async (lat: number, lon: number): Promise<WeatherData> => {
    const response = await $fetch<WeatherData>(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          lat,
          lon,
          appid: apiKey,
          units: 'metric'
        }
      }
    )
    return response
  }

  const getForecast = async (city: string): Promise<ForecastData> => {
    const response = await $fetch<ForecastData>(
      `https://api.openweathermap.org/data/2.5/forecast`,
      {
        params: {
          q: city,
          appid: apiKey,
          units: 'metric'
        }
      }
    )
    return response
  }

  const getForecastByCoords = async (lat: number, lon: number): Promise<ForecastData> => {
    const response = await $fetch<ForecastData>(
      `https://api.openweathermap.org/data/2.5/forecast`,
      {
        params: {
          lat,
          lon,
          appid: apiKey,
          units: 'metric'
        }
      }
    )
    return response
  }

  return {
    getCurrentWeather,
    getCurrentWeatherByCoords,
    getForecast,
    getForecastByCoords
  }
}
