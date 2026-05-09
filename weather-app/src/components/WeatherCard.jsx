import { motion } from "framer-motion"

export default function WeatherCard({ weather }) {
  return (
    <motion.div
      whileHover={{
        rotateX: 5,
        rotateY: 5,
        scale: 1.03,
      }}
      transition={{ duration: 0.3 }}
      className="mt-8 p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 text-white shadow-2xl"
    >
      <h2 className="text-4xl font-bold">
        {weather.name}
      </h2>

      <h1 className="text-6xl mt-4">
        {Math.round(weather.main.temp)}°C
      </h1>

      <div className="mt-6 space-y-2">
        <p>Humidity: {weather.main.humidity}%</p>
        <p>Wind Speed: {weather.wind.speed} km/h</p>
        <p>Condition: {weather.weather[0].main}</p>
      </div>
    </motion.div>
  )
}