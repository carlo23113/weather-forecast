<template>
  <div class="w-full max-w-2xl mx-auto mt-8 animate-slide-up">
    <div class="flex items-center gap-3 mb-6">
      <div class="p-2 bg-white/20 rounded-2xl backdrop-blur-sm">
        <Calendar :size="28" class="text-white" />
      </div>
      <h3 class="text-3xl font-bold text-white">5-Day Forecast</h3>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
      <div
        v-for="(day, index) in dailyForecast"
        :key="day.date"
        :style="{ animationDelay: `${index * 100}ms` }"
        class="group relative bg-white/25 backdrop-blur-xl rounded-3xl p-5 border-2 border-white/30 hover:border-white/50 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-glass-lg animate-scale-in overflow-hidden"
      >
        <!-- Hover Effect Overlay -->
        <div class="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>

        <div class="relative z-10">
          <p class="text-white/90 text-sm font-bold uppercase tracking-wider mb-3 text-center">{{ day.dayName }}</p>
          <div class="text-5xl mb-4 text-center transform group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg">
            {{ day.emoji }}
          </div>
          <p class="text-white/80 text-xs capitalize mb-4 text-center font-medium h-8 flex items-center justify-center">
            {{ day.description }}
          </p>
          <div class="flex items-center justify-between text-white mb-3 px-2">
            <div class="text-center">
              <p class="text-xs text-white/60 mb-1">High</p>
              <span class="text-xl font-bold">{{ convertTemp(day.tempMax) }}°</span>
            </div>
            <div class="h-8 w-px bg-white/30"></div>
            <div class="text-center">
              <p class="text-xs text-white/60 mb-1">Low</p>
              <span class="text-lg font-semibold text-white/80">{{ convertTemp(day.tempMin) }}°</span>
            </div>
          </div>
          <div class="flex items-center justify-center gap-2 text-white/70 text-xs bg-white/10 rounded-xl py-2 px-3">
            <Droplets :size="14" class="text-blue-200" />
            <span class="font-medium">{{ day.humidity }}%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Calendar, Droplets } from 'lucide-vue-next'
import type { ForecastData } from '~/composables/useWeather'

const props = defineProps<{
  forecast: ForecastData
}>()

const { convertTemp } = useTemperature()

interface DailyForecast {
  date: string
  dayName: string
  tempMin: number
  tempMax: number
  description: string
  emoji: string
  humidity: number
}

const dailyForecast = computed((): DailyForecast[] => {
  const dailyData: Record<string, any> = {}

  props.forecast.list.forEach(item => {
    const date = new Date(item.dt * 1000).toLocaleDateString('en-US')

    if (!dailyData[date]) {
      dailyData[date] = {
        date,
        temps: [],
        descriptions: [],
        humidities: [],
        weatherMains: []
      }
    }

    dailyData[date].temps.push(item.main.temp)
    dailyData[date].descriptions.push(item.weather[0].description)
    dailyData[date].humidities.push(item.main.humidity)
    dailyData[date].weatherMains.push(item.weather[0].main)
  })

  const result: DailyForecast[] = Object.values(dailyData)
    .slice(0, 5)
    .map((day: any) => ({
      date: day.date,
      dayName: new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }),
      tempMin: Math.min(...day.temps),
      tempMax: Math.max(...day.temps),
      description: day.descriptions[0],
      emoji: getWeatherEmoji(day.weatherMains[0]),
      humidity: Math.round(day.humidities.reduce((a: number, b: number) => a + b, 0) / day.humidities.length)
    }))

  return result
})

const getWeatherEmoji = (condition: string): string => {
  const emojiMap: Record<string, string> = {
    Clear: '☀️',
    Clouds: '☁️',
    Rain: '🌧️',
    Drizzle: '🌦️',
    Thunderstorm: '⛈️',
    Snow: '❄️',
    Mist: '🌫️',
    Smoke: '🌫️',
    Haze: '🌫️',
    Dust: '🌫️',
    Fog: '🌫️',
    Sand: '🌫️',
    Ash: '🌫️',
    Squall: '💨',
    Tornado: '🌪️'
  }
  return emojiMap[condition] || '🌤️'
}
</script>
