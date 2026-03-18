import React, { useState } from 'react'

function Country({ data, handleVisitedCountry, handleModalCountry, onClick }) {
  const [visited, setVisited] = useState(false)

  const handleClick = () => {
    setVisited(!visited)
    handleVisitedCountry(data)
  }

  const handleModal = () => {
    handleModalCountry(data)
    onClick()
  }
  return (
    <>
      <div className="bg-white shadow-md p-2 space-y-3">
        <div>
          <img
            onClick={handleModal}
            className="w-full h-[150px]"
            src={data.flags.flags.png}
            alt=""
          />
        </div>
        <div className="flex gap-2 items-center">
          <p
            className={`text-[20px] font-bold ${visited ? 'text-green-500' : 'text-red-500'}`}
          >
            Country :
          </p>
          <span className="text-gray-500">{data.name.common}</span>
        </div>
        <div>
          <p className="flex  items-center gap-2">
            {' '}
            {data.population.population > 100000000 ? (
              <span className="text-[20px] font-bold text-red-500">
                Populous
              </span>
            ) : (
              <span className="text-[20px] font-bold text-green-500">
                Uninhabited
              </span>
            )}{' '}
            <span className="text-gray-400">
              : deatails {data.population.population}
            </span>
          </p>
          <p className="flex  items-center gap-2">
            {' '}
            {data.area.area >= 50000 ? (
              <span className="text-[20px] font-bold text-red-500">
                Big Country
              </span>
            ) : (
              <span className="text-[20px] font-bold text-green-500">
                Small Country
              </span>
            )}{' '}
            <span className="text-gray-400">
              : deatails {data.area.area} km²
            </span>
          </p>
          <div className="flex flex-col justify-center mt-3 text-[25px]">
            <button
              className={`btn ${visited ? 'bg-green-600 text-white' : 'bg-red-500 text-white'}`}
              onClick={handleClick}
            >
              {visited ? 'Visited' : 'Not Vsited'}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Country
