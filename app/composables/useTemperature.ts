export const useTemperature = () => {
  const isCelsius = ref(true)

  const convertTemp = (temp: number): number => {
    if (isCelsius.value) {
      return Math.round(temp)
    }
    return Math.round((temp * 9/5) + 32)
  }

  const getUnit = (): string => {
    return isCelsius.value ? '°C' : '°F'
  }

  const toggleUnit = () => {
    isCelsius.value = !isCelsius.value
  }

  return {
    isCelsius,
    convertTemp,
    getUnit,
    toggleUnit
  }
}
