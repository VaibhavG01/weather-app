import React, { useState } from 'react'
import { Search } from 'lucide-react'
import Weather from './components/Weather'
import axios from 'axios'

const App = () => {
  const [city, setCity] = useState("")
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!city) return
    setLoading(true)
    setError("")
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=ad9615f7dfd295d2b200b4eb2b761d55&units=metric`
      )
      setWeatherData(response.data)
      setCity("")
    } catch (err) {
      setWeatherData(null)
      setError("City not found. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className='flex flex-col justify-center items-center m-5 p-3 gap-10 min-h-screen text-center'
      style={{
        backgroundImage: "url('https://www.transparenttextures.com/patterns/marble.png')",
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto',
        backgroundPosition: 'center',
        backgroundColor: 'rgba(249, 250, 251, 0.6)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        borderRadius: '20px'
      }}
    >
      <h1 className='text-2xl font-bold text-gray-900'>Accurate Weather Forecasts at Your Fingertips</h1>
      <h4 className='text-lg text-gray-700'>Live Smarter with Weather</h4>

      <form className="flex items-center w-full max-w-sm mx-auto" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border border-gray-300 rounded-l-lg p-2 flex-grow focus:outline-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white rounded-r-lg p-2 flex items-center disabled:bg-blue-300"
          disabled={!city || loading}
        >
          <Search size={20} />
          <span className="ml-2">{loading ? "Searching..." : "Search"}</span>
        </button>
      </form>

      {error && <div className="text-red-600 font-semibold">{error}</div>}

      {weatherData && !loading && (
        <Weather
          name={weatherData.name}
          country={weatherData.sys?.country}
          temperature={weatherData.main?.temp}
          description={weatherData.weather[0]?.description}
          humidity={weatherData.main?.humidity}
          windSpeed={weatherData.wind?.speed}
          glassmorphism // pass a prop to apply glass style inside Weather
        />
      )}
    </div>
  )
}

export default App
