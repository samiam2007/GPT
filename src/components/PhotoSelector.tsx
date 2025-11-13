import { Image, Check } from 'lucide-react'

interface Props {
  photos: string[]
  selectedPhotos: string[]
  onSelectionChange: (photos: string[]) => void
}

export default function PhotoSelector({ photos, selectedPhotos, onSelectionChange }: Props) {
  const togglePhoto = (photo: string) => {
    if (selectedPhotos.includes(photo)) {
      onSelectionChange(selectedPhotos.filter(p => p !== photo))
    } else {
      if (selectedPhotos.length < 6) {
        onSelectionChange([...selectedPhotos, photo])
      } else {
        alert('Maximum 6 photos allowed')
      }
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Select Photos</h2>
        <span className="text-sm text-gray-500">
          {selectedPhotos.length}/6 selected
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {photos.map((photo, index) => {
          const isSelected = selectedPhotos.includes(photo)
          return (
            <button
              key={index}
              onClick={() => togglePhoto(photo)}
              className={`relative aspect-video rounded-lg overflow-hidden border-2 transition ${
                isSelected ? 'border-blue-600 ring-2 ring-blue-200' : 'border-gray-200'
              }`}
            >
              <img
                src={photo}
                alt={`Property photo ${index + 1}`}
                className="w-full h-full object-cover"
              />
              {isSelected && (
                <div className="absolute inset-0 bg-blue-600 bg-opacity-20 flex items-center justify-center">
                  <div className="bg-blue-600 rounded-full p-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
              )}
              <div className="absolute bottom-1 right-1 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                {selectedPhotos.indexOf(photo) + 1 || ''}
              </div>
            </button>
          )
        })}
      </div>

      {photos.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <Image className="w-12 h-12 mb-2" />
          <p>No photos available</p>
        </div>
      )}
    </div>
  )
}
