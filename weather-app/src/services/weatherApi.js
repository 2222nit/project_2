const API_KEY = "YOUR_API_KEY"

export const getWeather = async (city) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=a550cf51f6f5bc75026bac52337c4c0d&units=metric`
  )

  if (!response.ok) {
    throw new Error("City not found")
  }

  return response.json()
}