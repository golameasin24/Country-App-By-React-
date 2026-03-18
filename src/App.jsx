import { Suspense, useEffect, useState } from 'react'
import Countries from './Components/Countries'
import Ui from './Components/ui'

function App() {
  const [country, setCountry] = useState(null)
  const [modal, setModal] = useState([])
  const [info, setInfo] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  const toggleModal = () => setIsModalOpen(!isModalOpen)

  useEffect(() => {
    const loadCountryData = async () => {
      const url = 'https://openapi.programming-hero.com/api/all'
      const res = await fetch(url)
      const data = await res.json()
      setCountry(data)
    }
    loadCountryData()
  }, [])

  useEffect(() => {
    const fetchInfo = async () => {
      // প্রথমে modal থেকে এমন country বাছাই করো যেগুলো info তে নেই
      const newCountries = modal.filter(
        (i) =>
          i.name?.common &&
          !info.some((item) => item.name.common === i.name.common),
      )

      // map দিয়ে প্রতিটির জন্য fetch call
      const promises = newCountries.map(async (i) => {
        const res = await fetch(
          `https://openapi.programming-hero.com/api/name/${i.name.common}`,
        )
        const data = await res.json()
        return data.countries[0] // শুধু প্রথম country
      })

      // সব fetch শেষ হলে setInfo আপডেট করো
      const results = await Promise.all(promises)
      setInfo((prev) => [...prev, ...results])
    }

    if (modal.length > 0) fetchInfo()
  }, [modal])

  const handleModalCountry = (infomation) => {
    setModal([...modal, infomation])
  }

  return (
    <div className="relative">
      <h1 className="text-4xl font-bold text-center">Country App</h1>

      {isModalOpen &&
        info.map((deal, index) => (
          <div
            key={index}
            className="bg-white w-[90%] sm:w-[400px] md:w-[500px] mx-auto fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-lg rounded-md p-4"
          >
            <div className="flex justify-end">
              <button
                onClick={() => setIsModalOpen(!isModalOpen)}
                className="bg-red-600 text-white px-2 py-1 rounded-md"
              >
                X
              </button>
            </div>

            <div className="mt-2">
              <img
                className="w-full h-[200px] object-cover rounded"
                src={deal.flags.flags.png}
                alt=""
              />
            </div>

            <h1 className="text-center mt-4 text-lg sm:text-xl font-bold">
              {deal.name.common}
            </h1>
          </div>
        ))}

      {country ? (
        <Countries
          onClick={toggleModal}
          promiseData={country}
          handleModalCountry={handleModalCountry}
        />
      ) : (
        <Ui />
      )}
    </div>
  )
}

export default App
