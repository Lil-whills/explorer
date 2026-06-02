// https://restcountries.com/v3.1/all?fields=name,flags,currencies,population,region'
import { useState, useEffect } from 'react'
import React from 'react'
import flag from './assets/flag.png'

const App = () => {

  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCountries = countries.filter((country) => {
    return (
      country.name.common.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.name.official.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })
  
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region')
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


  return (
    <div className=' min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-4'>
      <h1 className='text-4xl font-bold text-gray-800'>Country Explorer</h1>
      <p className='text-gray-600'>Browse through countries to discover their official name, population, flag, and currency </p>
      <input
        type='text'
        placeholder='Search for a country...'
        className='px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {loading && <p className='text-gray-600'>Loading countries...</p>}
      {error && <p className='text-red-500'>Error: {error}</p>}

      <div className="maingrid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
      {
        filteredCountries.map((country) => (
          <div key={country.name.common} className='bg-white rounded-lg shadow-md p-4 w-full max-w-md '>
            <div className="image">
              <img src={country.flags.png} alt="Country Flag" className='w-full h-full object-cover' />
            </div>
              <div className="countryname flex justify-between mb-4">
                <p>Country Name:</p>
                <div className="name flex justify-center items-center flex-col">
                  <h2 className='text-3xl font-bold'>{country.name.common}</h2>
                  <p>{country.name.official}</p>
              </div>
              </div>
              <div className=" population flex justify-between mb-4">
                <p>Capital:</p>
                <p>{country.capital}</p> 
              </div>
              <div className="population flex justify-between mb-4">
                <p>population:</p>
                <p>{country.population}</p> 
              </div>
              <div className="region flex justify-between mb-4">
                <p>Region:</p>
                <p>{country.region}</p> 
              </div>
          </div>
        ))
      }
    </div>
    </div>
  )
}

export default App