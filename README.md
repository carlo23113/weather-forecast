# 🌤️ Weather Forecast App

A beautiful and modern weather application built with **Nuxt 3** and **Tailwind CSS**, featuring real-time weather data from the OpenWeather API.

![Weather App](https://img.shields.io/badge/Nuxt-3-00DC82?style=flat&logo=nuxt.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)

## ✨ Features

- 🔍 **Search Functionality** - Search for weather in any city worldwide
- 📍 **Geolocation** - Automatically detect and display weather for your current location
- 🌡️ **Unit Conversion** - Toggle between Celsius and Fahrenheit
- 📅 **5-Day Forecast** - View detailed weather predictions for the next 5 days
- 🌤️ **Current Weather** - Real-time weather conditions with detailed metrics
- 🎨 **Beautiful UI** - Modern, responsive design with glassmorphism effects
- 🌈 **Dynamic Backgrounds** - Background changes based on time of day
- ⚡ **Fast & Responsive** - Built with Nuxt 3 for optimal performance
- 🎭 **Smooth Animations** - Elegant fade-in and slide-up animations

## 🚀 Tech Stack

- **Framework:** [Nuxt 3](https://nuxt.com/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **API:** [OpenWeather API](https://openweathermap.org/api)
- **Icons:** [Lucide Vue Next](https://lucide.dev/)
- **Language:** TypeScript
- **Utilities:** [@vueuse/core](https://vueuse.org/)

## 📋 Prerequisites

Before you begin, ensure you have:
- **Node.js** (v18 or higher)
- **npm** or **pnpm** or **yarn**
- **OpenWeather API Key** (free tier available)

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd weather-forecast
```

2. **Install dependencies**
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. **Get your OpenWeather API Key**
   - Visit [OpenWeather API](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate your API key

4. **Configure environment variables**
   - Open the `.env` file in the root directory
   - Replace `your_api_key_here` with your actual API key:
```env
NUXT_PUBLIC_OPENWEATHER_API_KEY=your_actual_api_key_here
```

## 🏃 Running the App

### Development Server

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

### Production Build

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
weather-forecast/
├── app/
│   └── app.vue                 # Main application component
├── components/
│   ├── SearchBar.vue          # Search input component
│   ├── WeatherCard.vue        # Current weather display
│   ├── ForecastCard.vue       # 5-day forecast display
│   └── LoadingSpinner.vue     # Loading state component
├── composables/
│   ├── useWeather.ts          # Weather API integration
│   └── useTemperature.ts      # Temperature conversion logic
├── public/                     # Static assets
├── .env                        # Environment variables
├── nuxt.config.ts             # Nuxt configuration
└── tailwind.config.js         # Tailwind CSS configuration
```

## 🎨 Features in Detail

### Current Weather Display
- City name and country
- Current temperature
- Weather condition with emoji
- Feels like temperature
- Min/Max temperatures
- Humidity percentage
- Wind speed
- Atmospheric pressure
- Sunrise and sunset times

### 5-Day Forecast
- Daily temperature ranges
- Weather conditions
- Humidity levels
- Visual weather icons

### Unit Conversion
- Seamless toggle between Celsius and Fahrenheit
- Persists across all temperature displays

### Geolocation
- One-click location detection
- Automatic weather fetching for your area
- Handles permission requests gracefully

## 🎯 Usage

1. **Search by City:**
   - Type a city name in the search bar
   - Press Enter or click the search button

2. **Use Your Location:**
   - Click the "Use My Location" button
   - Allow location permissions when prompted

3. **Change Temperature Units:**
   - Click the °C/°F button in the weather card
   - All temperatures will update instantly

## 🌐 API Reference

This app uses the OpenWeather API with the following endpoints:
- **Current Weather:** `api.openweathermap.org/data/2.5/weather`
- **5-Day Forecast:** `api.openweathermap.org/data/2.5/forecast`

## 🎨 Customization

### Tailwind Configuration
Modify [tailwind.config.js](tailwind.config.js) to customize:
- Color schemes
- Animations
- Breakpoints
- Custom utilities

### Background Colors
Edit the `updateBackground()` function in [app/app.vue](app/app.vue) to change time-based gradients.

## 🐛 Troubleshooting

**Issue:** API key not working
- Ensure your API key is correctly set in `.env`
- Check if your key is activated (may take a few minutes)
- Verify you're using the correct environment variable name

**Issue:** Geolocation not working
- Check browser permissions
- Ensure you're using HTTPS (required for geolocation)
- Try using a different browser

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Weather data provided by [OpenWeather](https://openweathermap.org/)
- Icons by [Lucide](https://lucide.dev/)
- Built with [Nuxt 3](https://nuxt.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

Made with ❤️ using Nuxt 3 and Tailwind CSS
