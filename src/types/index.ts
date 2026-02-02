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

export type SubFilterSort =
  | 'price_asc'
  | 'price_desc'
  | 'duration_asc'
  | 'duration_desc'
  | 'departure_asc'
  | 'departure_desc'

export type DurationFilter = 'all' | 'under2' | '2to4' | 'over4'
export type TimeOfDayFilter = 'all' | 'morning' | 'afternoon' | 'evening' | 'night'
