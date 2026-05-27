// https://restcountries.com/v3.1/all?fields=name,flags,currencies,population,region'
import { useState, useEffect } from 'react'
import React from 'react'
import flag from './assets/flag.png'

const App = () => {

  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,currencies,population,region')
        if (!response.ok) {
          throw new Error('Failed to fetch countries')
        }
        const data = await response.json()
        setCountries(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCountries()
  }, [])

  console.log(countries)

  return (
    <div className=' min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-4'>
      <h1 className='text-4xl font-bold text-gray-800'>Country Explorer</h1>
      <p className='text-gray-600'>Browse through countries to discover their official name, population, flag, and currency </p>
      <input
        type='text'
        placeholder='Search for a country...'
        className='px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
      />
      
      <div className="bg-white rounded-lg shadow-md p-4 w-full max-w-md ">
        <div className="flag">
          <img src={flag} alt="Country Flag" className="w-full h-full object-cover" />
        </div>
        <div className="flex justify-between mb-4">
          <p>Country Name:</p>
          <div className="country flex flex-col items-center justify-center">
            <h2 className="text-3xl font-bold">Ghana</h2>
            <p>Republic of Ghana</p>
          </div>
        </div>
        <div className="population flex justify-between mb-4">
          <p>Population:</p>
          <p>2,883,000</p>
        </div>
        <div className="population flex justify-between mb-4">
          <p>Currency:</p>
          <p>Ghanaian Cedi(GHS)</p>
        </div>
        <div className="population flex justify-between mb-4">
          <p>Region:</p>
          <p>West Africa</p>
        </div>
      </div>
    </div>
  )
}

export default App