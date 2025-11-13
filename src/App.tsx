import { useState } from 'react'
import MLSUrlInput from './components/MLSUrlInput'
import FlyerGenerator from './components/FlyerGenerator'
import { ListingData } from './types'

function App() {
  const [listingData, setListingData] = useState<ListingData | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            MLS Flyer Generator
          </h1>
          <p className="text-gray-600">
            Create professional real estate flyers in seconds
          </p>
        </header>

        {!listingData ? (
          <MLSUrlInput
            onDataLoaded={setListingData}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
        ) : (
          <FlyerGenerator
            listingData={listingData}
            onBack={() => setListingData(null)}
          />
        )}
      </div>
    </div>
  )
}

export default App
