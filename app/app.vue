<template>
  <div
    class="min-h-screen transition-all duration-1000 relative overflow-hidden"
    :class="backgroundColor"
  >
    <!-- Animated Background Elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        class="absolute top-20 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-float"
      ></div>
      <div
        class="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float"
        style="animation-delay: 2s"
      ></div>
      <div
        class="absolute top-1/2 left-1/2 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse-slow"
      ></div>
    </div>

    <div class="container mx-auto px-4 py-8 md:py-12 relative z-10">
      <!-- Header -->
      <header class="text-center mb-12 animate-slide-down">
        <div class="inline-block mb-4">
          <div
            class="p-4 bg-white/20 backdrop-blur-xl rounded-3xl border-2 border-white/30 shadow-glass-lg"
          >
            <CloudSun :size="56" class="text-white animate-float" />
          </div>
        </div>
        <h1 class="text-5xl md:text-6xl font-bold text-white mb-3">
          Weather Forecast
        </h1>
        <p class="text-white/90 text-lg md:text-xl font-medium"
          >Your beautiful weather companion</p
        >
      </header>

      <!-- Geolocation Button -->
      <div class="flex justify-center mb-6 animate-fade-in">
        <button
          @click="getUserLocation"
          :disabled="loadingLocation"
          class="group relative flex items-center gap-3 px-8 py-4 bg-white/25 hover:bg-white/35 backdrop-blur-xl rounded-2xl text-white border-2 border-white/40 hover:border-white/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-glass-lg hover:shadow-neon hover:scale-105 active:scale-95 font-semibold"
        >
          <div
            class="absolute -inset-0.5 bg-white/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300"
          ></div>
          <MapPinned
            :size="22"
            class="relative z-10"
            :class="{ 'animate-pulse': loadingLocation }"
          />
          <span v-if="!loadingLocation" class="relative z-10"
            >Use My Location</span
          >
          <span v-else class="relative z-10 flex items-center gap-2">
            Getting location...
            <div
              class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
            ></div>
          </span>
        </button>
      </div>

      <!-- Search Bar -->
      <SearchBar ref="searchBarRef" @search="handleSearch" />

      <!-- Loading State -->
      <LoadingSpinner v-if="loading" />

      <!-- Weather Display -->
      <div v-else-if="currentWeather && forecast">
        <WeatherCard :weather="currentWeather" />
        <ForecastCard :forecast="forecast" />
      </div>

      <!-- Initial State -->
      <div v-else class="text-center text-white py-20 animate-scale-in">
        <div
          class="inline-block p-6 bg-white/20 backdrop-blur-xl rounded-full border-2 border-white/30 shadow-glass-lg mb-8"
        >
          <CloudSun :size="80" class="text-white/70 animate-float" />
        </div>
        <h2 class="text-3xl md:text-4xl font-bold mb-4 text-white">
          Search for a city or use your location
        </h2>
        <p class="text-white/80 text-lg"
          >to see beautiful weather information</p
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CloudSun, MapPinned } from "lucide-vue-next";
import type { WeatherData, ForecastData } from "~/composables/useWeather";

const {
  getCurrentWeather,
  getCurrentWeatherByCoords,
  getForecast,
  getForecastByCoords
} = useWeather();

const currentWeather = ref<WeatherData | null>(null);
const forecast = ref<ForecastData | null>(null);
const loading = ref(false);
const loadingLocation = ref(false);
const searchBarRef = ref<any>(null);

const handleSearch = async (city: string) => {
  loading.value = true;
  searchBarRef.value?.clearError();

  try {
    const [weatherData, forecastData] = await Promise.all([
      getCurrentWeather(city),
      getForecast(city)
    ]);

    currentWeather.value = weatherData;
    forecast.value = forecastData;
  } catch (error: any) {
    console.error("Error fetching weather:", error);
    searchBarRef.value?.setError("City not found. Please try again.");
    currentWeather.value = null;
    forecast.value = null;
  } finally {
    loading.value = false;
  }
};

const getUserLocation = () => {
  if (!navigator.geolocation) {
    searchBarRef.value?.setError(
      "Geolocation is not supported by your browser"
    );
    return;
  }

  loadingLocation.value = true;
  loading.value = true;
  searchBarRef.value?.clearError();

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        const { latitude, longitude } = position.coords;
        const [weatherData, forecastData] = await Promise.all([
          getCurrentWeatherByCoords(latitude, longitude),
          getForecastByCoords(latitude, longitude)
        ]);

        currentWeather.value = weatherData;
        forecast.value = forecastData;
      } catch (error) {
        console.error("Error fetching weather:", error);
        searchBarRef.value?.setError(
          "Failed to fetch weather data. Please try again."
        );
      } finally {
        loadingLocation.value = false;
        loading.value = false;
      }
    },
    (error) => {
      console.error("Geolocation error:", error);
      searchBarRef.value?.setError(
        "Unable to get your location. Please enable location services."
      );
      loadingLocation.value = false;
      loading.value = false;
    }
  );
};

// Set dynamic background based on time of day
const backgroundColor = computed(() => {
  const hour = new Date().getHours();

  if (hour >= 6 && hour < 12) {
    // Morning
    return "bg-sky-500";
  } else if (hour >= 12 && hour < 18) {
    // Afternoon
    return "bg-blue-600";
  } else if (hour >= 18 && hour < 21) {
    // Evening
    return "bg-indigo-700";
  } else {
    // Night
    return "bg-indigo-900";
  }
});
</script>

<style>
html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", Arial, sans-serif;
}
</style>
