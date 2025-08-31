import React from 'react'
import { Droplet, Wind } from 'lucide-react'

const Weather = (props) => {
  const city = props.name || "New York";
  const country = props.country || "USA";
  const temperature = props.temperature || 25; // Celsius
  const description = props.description || "Sunny";
  const humidity = props.humidity || 60; // %
  const windSpeed = props.windSpeed || 10; // km/h

  return (
    <div className='bg-gradient-to-br from-blue-50 to-white shadow-lg rounded-xl p-8 flex flex-col justify-center items-center gap-4 max-w-xs w-full mx-2 sm:max-w-sm sm:w-auto '>
      <h2 className='text-lg md:text-2xl font-extrabold text-blue-700'>{city}, <span className="text-blue-500 font-semibold">{country}</span></h2>
      <div className='text-5xl sm:text-6xl font-extrabold text-gray-800 tracking-wide drop-shadow-md'>{temperature}°C</div>
      <div className='capitalize text-lg md:text-xl font-medium text-gray-600'>{description}</div>
      <div className='flex justify-around w-full mt-4 text-sm sm:text-base text-gray-700'>
        <div className='flex items-center gap-2 text-blue-500'>
          <Droplet size={20} />
          <span className='font-semibold'>Humidity:</span> {humidity}%
        </div>
        <div className='flex items-center gap-2 text-blue-500'>
          <Wind size={20} />
          <span className='font-semibold'>Wind:</span> {windSpeed} km/h
        </div>
      </div>
    </div>
  )
}

export default Weather
