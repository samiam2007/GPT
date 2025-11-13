import { useState } from 'react'
import { Link, AlertCircle } from 'lucide-react'
import { ListingData } from '../types'
import { parseMLSUrl, mockListingData } from '../utils/mlsParser'

interface Props {
  onDataLoaded: (data: ListingData) => void
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
}

export default function MLSUrlInput({ onDataLoaded, isLoading, setIsLoading }: Props) {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // In a production app, this would make an API call to fetch MLS data
      // For now, we'll use a parser that extracts what it can and uses mock data
      const data = await parseMLSUrl(url)
      onDataLoaded(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch listing data')
    } finally {
      setIsLoading(false)
    }
  }

  const handleUseSample = () => {
    onDataLoaded(mockListingData)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-blue-100 p-3 rounded-full">
            <Link className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="mls-url" className="block text-sm font-medium text-gray-700 mb-2">
              Enter MLS Listing URL
            </label>
            <input
              id="mls-url"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.realtor.com/realestateandhomes-detail/..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              disabled={isLoading}
            />
            <p className="mt-2 text-xs text-gray-500">
              Supported: Realtor.com, Zillow, Redfin, and other MLS platforms
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-4 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={!url || isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          >
            {isLoading ? 'Loading...' : 'Generate Flyer'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <button
            onClick={handleUseSample}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition duration-200"
          >
            Try with Sample Listing
          </button>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">How it works:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
            <li>Paste any MLS listing URL</li>
            <li>We'll extract all property details and photos</li>
            <li>Customize your flyer design</li>
            <li>Download as PDF or high-res image</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
