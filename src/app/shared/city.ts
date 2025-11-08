export interface City {
  city: string
  country: string
  lat: number
  lon: number
  current: Current
  hourly: Hourly[]
  forecast: Forecast[]
}

export interface Current {
  temperature: number
  feels_like: number
  humidity: number
  wind_speed: number
  condition: string
  icon: string
}

export interface Hourly {
  time: string
  temp: number
  condition: string
}

export interface Forecast {
  date: string
  min_temp: number
  max_temp: number
  condition: string
}