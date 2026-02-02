export interface SearchData {
  origin: string
  destination: string
  departureDate: Date
  returnDate?: Date
  passengers: number
}

export interface Flight {
  id: string
  airline: string
  flightNumber: string
  departureTime: string
  arrivalTime: string
  duration: string
  stops: number
  price: number
  currency: string
}

export interface Filters {
  stops: number[]
  priceRange: [number, number]
  airlines: string[]
}
