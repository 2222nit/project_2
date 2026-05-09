import { useState } from "react"

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(city)
    setCity("")
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3"
    >
      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur-md text-white outline-none"
      />

      <button
        className="px-5 py-2 bg-blue-500 rounded-xl text-white hover:scale-105 transition"
      >
        Search
      </button>
    </form>
  )
}