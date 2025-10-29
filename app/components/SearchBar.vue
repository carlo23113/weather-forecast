<template>
  <div class="w-full max-w-2xl mx-auto mb-8 animate-slide-up">
    <div class="relative group">
      <div class="absolute -inset-0.5 bg-white/30 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
      <div class="relative">
        <input
          v-model="searchQuery"
          @keyup.enter="handleSearch"
          @focus="isFocused = true"
          @blur="isFocused = false"
          type="text"
          placeholder="Search for a city..."
          class="w-full px-6 py-5 pr-16 text-lg rounded-3xl bg-white/25 backdrop-blur-xl border-2 border-white/40 text-white placeholder-white/60 focus:outline-none focus:border-white/60 focus:bg-white/30 shadow-glass transition-all duration-300 hover:shadow-glass-lg"
        />
        <button
          @click="handleSearch"
          class="absolute right-2 top-1/2 -translate-y-1/2 p-3.5 bg-white/30 hover:bg-white/40 rounded-2xl transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          :disabled="!searchQuery.trim()"
        >
          <Search :size="22" class="text-white" :class="{ 'animate-pulse': isFocused }" />
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <div v-if="error" class="mt-4 p-4 bg-red-500/25 backdrop-blur-xl border-2 border-red-400/40 rounded-2xl text-white shadow-glass">
        <div class="flex items-center gap-3">
          <div class="p-1 bg-red-400/30 rounded-lg">
            <AlertCircle :size="20" />
          </div>
          <span class="font-medium">{{ error }}</span>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { Search, AlertCircle } from 'lucide-vue-next'

const searchQuery = ref('')
const error = ref('')
const isFocused = ref(false)

const emit = defineEmits<{
  search: [city: string]
}>()

const handleSearch = () => {
  error.value = ''
  const city = searchQuery.value.trim()

  if (!city) {
    error.value = 'Please enter a city name'
    return
  }

  emit('search', city)
}

defineExpose({
  setError: (message: string) => {
    error.value = message
  },
  clearError: () => {
    error.value = ''
  }
})
</script>
