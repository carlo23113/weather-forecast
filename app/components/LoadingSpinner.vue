<template>
  <div class="flex flex-col items-center justify-center min-h-[400px] animate-scale-in">
    <div class="relative mb-8">
      <!-- Outer rotating ring -->
      <div class="w-24 h-24 border-4 border-white/20 border-t-white/80 border-r-white/60 rounded-full animate-spin"></div>
      <!-- Middle ring -->
      <div class="absolute inset-2 w-20 h-20 border-4 border-white/10 border-b-white/70 border-l-white/50 rounded-full animate-spin" style="animation-direction: reverse; animation-duration: 1.5s;"></div>
      <!-- Center icon with glow -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 shadow-glass">
        <Cloud :size="32" class="text-white animate-pulse-slow" />
      </div>
    </div>

    <!-- Loading text with animated dots -->
    <div class="text-center">
      <p class="text-white text-xl font-semibold mb-2">
        {{ message }}
      </p>
      <div class="flex gap-1.5 justify-center mt-4">
        <div class="w-2 h-2 bg-white/80 rounded-full animate-bounce" style="animation-delay: 0s;"></div>
        <div class="w-2 h-2 bg-white/80 rounded-full animate-bounce" style="animation-delay: 0.2s;"></div>
        <div class="w-2 h-2 bg-white/80 rounded-full animate-bounce" style="animation-delay: 0.4s;"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Cloud } from 'lucide-vue-next'

withDefaults(
  defineProps<{
    message?: string
  }>(),
  {
    message: 'Loading weather data...'
  }
)
</script>
