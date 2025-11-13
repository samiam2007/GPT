import { forwardRef } from 'react'
import { ListingData } from '../types'
import { Home, Bed, Bath, Maximize, Phone, Mail, MapPin } from 'lucide-react'

interface Props {
  listingData: ListingData
  selectedPhotos: string[]
  template: 'modern' | 'classic' | 'luxury'
}

const FlyerPreview = forwardRef<HTMLDivElement, Props>(
  ({ listingData, selectedPhotos, template }, ref) => {
    const formatPrice = (price: number) => {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(price)
    }

    const formatNumber = (num: number) => {
      return new Intl.NumberFormat('en-US').format(num)
    }

    const getTemplateStyles = () => {
      switch (template) {
        case 'luxury':
          return {
            bg: 'bg-gradient-to-br from-slate-900 to-slate-800',
            text: 'text-white',
            accent: 'text-amber-400',
            border: 'border-amber-400',
          }
        case 'classic':
          return {
            bg: 'bg-white',
            text: 'text-gray-900',
            accent: 'text-blue-800',
            border: 'border-blue-800',
          }
        default: // modern
          return {
            bg: 'bg-white',
            text: 'text-gray-900',
            accent: 'text-blue-600',
            border: 'border-blue-600',
          }
      }
    }

    const styles = getTemplateStyles()
    const mainPhoto = selectedPhotos[0] || listingData.photos[0]
    const additionalPhotos = selectedPhotos.slice(1, 5)

    return (
      <div
        ref={ref}
        className={`${styles.bg} ${styles.text} w-full max-w-[800px] mx-auto aspect-[8.5/11] p-8 flyer-preview`}
        style={{ minHeight: '1100px' }}
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className={`inline-block px-4 py-2 ${template === 'luxury' ? 'bg-amber-400 text-slate-900' : 'bg-blue-600 text-white'} rounded-full mb-3`}>
            <span className="font-bold">{listingData.status || 'FOR SALE'}</span>
          </div>
          <h1 className={`text-4xl font-bold ${styles.accent} mb-2`}>
            {formatPrice(listingData.price)}
          </h1>
          <div className="flex items-center justify-center gap-2 text-sm">
            <MapPin className="w-4 h-4" />
            <p>{listingData.address}, {listingData.city}, {listingData.state} {listingData.zipCode}</p>
          </div>
        </div>

        {/* Main Photo */}
        <div className="mb-4 rounded-lg overflow-hidden shadow-xl">
          <img
            src={mainPhoto}
            alt="Main property"
            className="w-full h-64 object-cover"
          />
        </div>

        {/* Additional Photos Grid */}
        {additionalPhotos.length > 0 && (
          <div className={`grid grid-cols-${Math.min(additionalPhotos.length, 4)} gap-2 mb-6`}>
            {additionalPhotos.map((photo, index) => (
              <div key={index} className="rounded overflow-hidden shadow-md">
                <img
                  src={photo}
                  alt={`Property photo ${index + 2}`}
                  className="w-full h-32 object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* Property Stats */}
        <div className={`grid grid-cols-4 gap-4 mb-6 p-4 rounded-lg ${template === 'luxury' ? 'bg-slate-800' : 'bg-gray-50'} border ${styles.border}`}>
          <div className="text-center">
            <Bed className={`w-6 h-6 mx-auto mb-1 ${styles.accent}`} />
            <div className="font-bold text-xl">{listingData.bedrooms}</div>
            <div className="text-xs opacity-75">Bedrooms</div>
          </div>
          <div className="text-center">
            <Bath className={`w-6 h-6 mx-auto mb-1 ${styles.accent}`} />
            <div className="font-bold text-xl">{listingData.bathrooms}</div>
            <div className="text-xs opacity-75">Bathrooms</div>
          </div>
          <div className="text-center">
            <Maximize className={`w-6 h-6 mx-auto mb-1 ${styles.accent}`} />
            <div className="font-bold text-xl">{formatNumber(listingData.squareFeet)}</div>
            <div className="text-xs opacity-75">Sq Ft</div>
          </div>
          <div className="text-center">
            <Home className={`w-6 h-6 mx-auto mb-1 ${styles.accent}`} />
            <div className="font-bold text-xl">{listingData.yearBuilt || 'N/A'}</div>
            <div className="text-xs opacity-75">Built</div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h2 className={`text-xl font-bold ${styles.accent} mb-2`}>Property Description</h2>
          <p className="text-sm leading-relaxed opacity-90">
            {listingData.description}
          </p>
        </div>

        {/* Features */}
        {listingData.features.length > 0 && (
          <div className="mb-6">
            <h2 className={`text-xl font-bold ${styles.accent} mb-2`}>Key Features</h2>
            <div className="grid grid-cols-2 gap-2">
              {listingData.features.slice(0, 8).map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className={`w-1.5 h-1.5 rounded-full ${template === 'luxury' ? 'bg-amber-400' : 'bg-blue-600'}`}></div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Agent Info */}
        <div className={`mt-auto pt-6 border-t-2 ${styles.border}`}>
          <div className="flex items-center gap-4">
            {listingData.agent.photo && (
              <img
                src={listingData.agent.photo}
                alt={listingData.agent.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-current"
              />
            )}
            <div className="flex-1">
              <h3 className={`text-xl font-bold ${styles.accent}`}>{listingData.agent.name}</h3>
              {listingData.agent.brokerage && (
                <p className="text-sm opacity-75">{listingData.agent.brokerage}</p>
              )}
              <div className="flex flex-col gap-1 mt-2 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{listingData.agent.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>{listingData.agent.email}</span>
                </div>
              </div>
            </div>
          </div>
          {listingData.mlsNumber && (
            <div className="text-center mt-4 text-xs opacity-50">
              MLS# {listingData.mlsNumber}
            </div>
          )}
        </div>
      </div>
    )
  }
)

FlyerPreview.displayName = 'FlyerPreview'

export default FlyerPreview
