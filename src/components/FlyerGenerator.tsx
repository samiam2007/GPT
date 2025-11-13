import { useState, useRef } from 'react'
import { ArrowLeft, Download, Share2 } from 'lucide-react'
import { ListingData } from '../types'
import FlyerPreview from './FlyerPreview'
import PhotoSelector from './PhotoSelector'
import { exportToPDF, exportToImage } from '../utils/export'

interface Props {
  listingData: ListingData
  onBack: () => void
}

export default function FlyerGenerator({ listingData, onBack }: Props) {
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>(
    listingData.photos.slice(0, 5)
  )
  const [selectedTemplate, setSelectedTemplate] = useState<'modern' | 'classic' | 'luxury'>('modern')
  const [isExporting, setIsExporting] = useState(false)
  const flyerRef = useRef<HTMLDivElement>(null)

  const handleExportPDF = async () => {
    if (!flyerRef.current) return
    setIsExporting(true)
    try {
      await exportToPDF(flyerRef.current, listingData.address)
    } catch (error) {
      console.error('Export failed:', error)
      alert('Failed to export PDF. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  const handleExportImage = async () => {
    if (!flyerRef.current) return
    setIsExporting(true)
    try {
      await exportToImage(flyerRef.current, listingData.address)
    } catch (error) {
      console.error('Export failed:', error)
      alert('Failed to export image. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: Customization Panel */}
        <div className="space-y-6">
          {/* Template Selector */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Choose Template</h2>
            <div className="grid grid-cols-3 gap-3">
              {(['modern', 'classic', 'luxury'] as const).map((template) => (
                <button
                  key={template}
                  onClick={() => setSelectedTemplate(template)}
                  className={`p-4 border-2 rounded-lg transition capitalize ${
                    selectedTemplate === template
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {template}
                </button>
              ))}
            </div>
          </div>

          {/* Photo Selector */}
          <PhotoSelector
            photos={listingData.photos}
            selectedPhotos={selectedPhotos}
            onSelectionChange={setSelectedPhotos}
          />

          {/* Export Buttons */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Export Flyer</h2>
            <div className="space-y-3">
              <button
                onClick={handleExportPDF}
                disabled={isExporting}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition"
              >
                <Download className="w-5 h-5" />
                {isExporting ? 'Exporting...' : 'Download as PDF'}
              </button>
              <button
                onClick={handleExportImage}
                disabled={isExporting}
                className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition"
              >
                <Download className="w-5 h-5" />
                {isExporting ? 'Exporting...' : 'Download as Image'}
              </button>
              <button
                disabled={isExporting}
                className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-lg transition"
              >
                <Share2 className="w-5 h-5" />
                Share Flyer
              </button>
            </div>
          </div>
        </div>

        {/* Right: Flyer Preview */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
            <h2 className="text-xl font-semibold mb-4">Preview</h2>
            <div className="overflow-auto">
              <FlyerPreview
                ref={flyerRef}
                listingData={listingData}
                selectedPhotos={selectedPhotos}
                template={selectedTemplate}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
