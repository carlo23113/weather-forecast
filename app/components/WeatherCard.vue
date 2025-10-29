<template>
  <div class="w-full max-w-2xl mx-auto animate-scale-in">
    <!-- Main Weather Card -->
    <div class="bg-white/25 backdrop-blur-xl rounded-[2rem] p-8 md:p-10 border-2 border-white/40 shadow-glass-lg hover:shadow-neon transition-all duration-500 hover:border-white/50">
      <!-- Location & Date -->
      <div class="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div class="animate-slide-down">
          <h2 class="text-3xl md:text-4xl font-bold text-white flex items-center gap-3 mb-2">
            <div class="p-2 bg-white/20 rounded-2xl backdrop-blur-sm">
              <MapPin :size="28" class="animate-pulse-slow" />
            </div>
            {{ weather.name }}, {{ weather.sys.country }}
          </h2>
          <p class="text-white/80 text-base ml-14">{{ formattedDate }}</p>
        </div>
        <button
          @click="toggleUnit"
          class="px-6 py-3 bg-white/25 hover:bg-white/35 rounded-2xl text-white font-semibold transition-all duration-300 border-2 border-white/30 hover:border-white/40 hover:scale-105 active:scale-95 shadow-lg"
        >
          {{ isCelsius ? '°C' : '°F' }}
        </button>
      </div>

      <!-- Temperature & Weather -->
      <div class="flex items-center justify-between mb-10 flex-wrap gap-6">
        <div class="flex-1 min-w-[200px]">
          <div class="text-7xl md:text-8xl font-bold text-white mb-3 animate-fade-in">
            {{ convertTemp(weather.main.temp) }}{{ getUnit() }}
          </div>
          <p class="text-2xl md:text-3xl text-white/95 capitalize font-medium mb-2">
            {{ weather.weather[0].description }}
          </p>
          <div class="flex items-center gap-2 text-white/75 text-lg">
            <Thermometer :size="18" />
            <span>Feels like {{ convertTemp(weather.main.feels_like) }}{{ getUnit() }}</span>
          </div>
        </div>
        <div class="text-8xl md:text-9xl animate-float filter drop-shadow-2xl">
          {{ getWeatherEmoji(weather.weather[0].main) }}
        </div>
      </div>

      <!-- Weather Details Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div class="group bg-white/20 rounded-2xl p-5 backdrop-blur-lg border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-glass cursor-pointer">
          <div class="flex items-center gap-2 text-white/70 mb-3">
            <div class="p-1.5 bg-white/20 rounded-lg group-hover:bg-white/30 transition-colors">
              <Thermometer :size="18" />
            </div>
            <span class="text-xs font-medium uppercase tracking-wide">Min / Max</span>
          </div>
          <p class="text-white text-xl font-bold">
            {{ convertTemp(weather.main.temp_min) }}° / {{ convertTemp(weather.main.temp_max) }}°
          </p>
        </div>

        <div class="group bg-white/20 rounded-2xl p-5 backdrop-blur-lg border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-glass cursor-pointer">
          <div class="flex items-center gap-2 text-white/70 mb-3">
            <div class="p-1.5 bg-white/20 rounded-lg group-hover:bg-white/30 transition-colors">
              <Droplets :size="18" />
            </div>
            <span class="text-xs font-medium uppercase tracking-wide">Humidity</span>
          </div>
          <p class="text-white text-xl font-bold">{{ weather.main.humidity }}%</p>
        </div>

        <div class="group bg-white/20 rounded-2xl p-5 backdrop-blur-lg border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-glass cursor-pointer">
          <div class="flex items-center gap-2 text-white/70 mb-3">
            <div class="p-1.5 bg-white/20 rounded-lg group-hover:bg-white/30 transition-colors">
              <Wind :size="18" />
            </div>
            <span class="text-xs font-medium uppercase tracking-wide">Wind Speed</span>
          </div>
          <p class="text-white text-xl font-bold">{{ weather.wind.speed }} m/s</p>
        </div>

        <div class="group bg-white/20 rounded-2xl p-5 backdrop-blur-lg border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-glass cursor-pointer">
          <div class="flex items-center gap-2 text-white/70 mb-3">
            <div class="p-1.5 bg-white/20 rounded-lg group-hover:bg-white/30 transition-colors">
              <Gauge :size="18" />
            </div>
            <span class="text-xs font-medium uppercase tracking-wide">Pressure</span>
          </div>
          <p class="text-white text-xl font-bold">{{ weather.main.pressure }} hPa</p>
        </div>
      </div>

      <!-- Sun Times -->
      <div class="flex items-center justify-around bg-white/15 rounded-2xl p-6 backdrop-blur-lg border border-white/20 hover:border-white/30 transition-all duration-300 shadow-lg">
        <div class="flex items-center gap-4 group cursor-pointer">
          <div class="p-3 bg-yellow-400/30 rounded-2xl group-hover:scale-110 transition-transform duration-300">
            <Sunrise :size="28" class="text-yellow-200 drop-shadow-lg" />
          </div>
          <div>
            <p class="text-white/60 text-xs uppercase tracking-wide font-medium mb-1">Sunrise</p>
            <p class="text-white font-bold text-lg">{{ formatTime(weather.sys.sunrise) }}</p>
          </div>
        </div>
        <div class="h-16 w-px bg-white/30"></div>
        <div class="flex items-center gap-4 group cursor-pointer">
          <div class="p-3 bg-orange-400/30 rounded-2xl group-hover:scale-110 transition-transform duration-300">
            <Sunset :size="28" class="text-orange-200 drop-shadow-lg" />
          </div>
          <div>
            <p class="text-white/60 text-xs uppercase tracking-wide font-medium mb-1">Sunset</p>
            <p class="text-white font-bold text-lg">{{ formatTime(weather.sys.sunset) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { MapPin, Thermometer, Droplets, Wind, Gauge, Sunrise, Sunset } from 'lucide-vue-next'
import type { WeatherData } from '~/composables/useWeather'

const props = defineProps<{
  weather: WeatherData
}>()

const { isCelsius, convertTemp, getUnit, toggleUnit } = useTemperature()

const formattedDate = computed(() => {
  const date = new Date()
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

const formatTime = (timestamp: number): string => {
  const date = new Date(timestamp * 1000)
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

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
