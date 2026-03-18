import React, { useState } from 'react'
import Country from './Country'

function Countries({ promiseData, handleModalCountry, onClick }) {
  const [visitedCountry, setVisitedCountry] = useState([])
  const [quary, setQuary] = useState(' ')
  const [searchTerm, setSearchTerm] = useState('')
  // console.log(visitedCountry);
  const countriesData = promiseData
  const countries = countriesData.countries

  const handleVisitedCountry = (country) => {
    const newVisitedCountry = [...visitedCountry, country]
    setVisitedCountry(newVisitedCountry)
  }

  const filterCountries = countries.filter((item) =>
    item.name.common.toLowerCase().includes(searchTerm),
  )
  const handleSearchClick = () => {
    setSearchTerm(quary) // button click এ filter চালু হবে
  }

  return (
    <>
      {' '}
      <div className="flex justify-center my-5 gap-5">
        <input
          value={quary}
          onChange={(e) => setQuary(e.target.value.toLocaleLowerCase())}
          className="border-2 p-2 rounded-md"
          type="search"
          placeholder="Search"
        />
        <button className="btn" onClick={handleSearchClick}>
          Serch
        </button>
      </div>
      <div>
        <h3
          className={`${visitedCountry.length === 0 ? 'text-red-700' : 'text-green-500'} text-2xl font-bold text-center mt-3`}
        >
          {' '}
          Visited : {visitedCountry.length}{' '}
        </h3>
      </div>
      <div>
        {filterCountries.length === 0 && (
          <p className="text-center text-4xl font-bold text-red-500">
            No Country
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 container mx-auto gap-3 mt-10 ">
        {filterCountries.map((data) => (
          <Country
            onClick={onClick}
            handleVisitedCountry={handleVisitedCountry}
            handleModalCountry={handleModalCountry}
            key={data.cca3.cca3}
            data={data}
          />
        ))}
      </div>
    </>
  )
}

export default Countries
