import { useState } from "react"
import SearchBar from "./components/SearchBar"
import WeatherCard from "./components/WeatherCard"
import { getWeather } from "./services/weatherApi"

export default function App() {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSearch = async (city) => {
    try {
      setLoading(true)
      setError("")

      const data = await getWeather(city)

      setWeather(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen bg-linear-to-br from-black via-blue-900 to-gray-900 flex flex-col items-center justify-center px-4"
    >
      <h1 className="text-5xl font-bold text-white mb-8">
        Weather App
      </h1>

      <SearchBar onSearch={handleSearch} />

      {loading && (
        <p className="text-white mt-6">Loading...</p>
      )}

      {error && (
        <p className="text-red-400 mt-6">{error}</p>
      )}

      {weather && <WeatherCard weather={weather} />}
    </div>
  )
}