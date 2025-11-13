export interface AgentInfo {
  name: string
  phone: string
  email: string
  photo?: string
  brokerage?: string
  license?: string
}

export interface ListingData {
  address: string
  city: string
  state: string
  zipCode: string
  price: number
  bedrooms: number
  bathrooms: number
  squareFeet: number
  lotSize?: string
  yearBuilt?: number
  description: string
  features: string[]
  photos: string[]
  agent: AgentInfo
  mlsNumber?: string
  propertyType?: string
  status?: string
}

export interface FlyerTemplate {
  id: string
  name: string
  thumbnail: string
}
