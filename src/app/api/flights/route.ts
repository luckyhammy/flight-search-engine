import { NextRequest, NextResponse } from 'next/server'
import Amadeus from 'amadeus'

const amadeus = new Amadeus({
  clientId: process.env.AMADEUS_API_KEY ?? '',
  clientSecret: process.env.AMADEUS_API_SECRET ?? '',
})

export interface FlightOffer {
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

function parseAmadeusOffer(offer: Record<string, unknown>, index: number): FlightOffer {
  const itineraries = (offer.itineraries as Array<Record<string, unknown>>) ?? []
  const itinerary = itineraries[0]
  if (!itinerary) throw new Error('No itinerary')
  const segments = (itinerary.segments as Array<Record<string, unknown>>) ?? []
  const segment = segments[0]
  if (!segment) throw new Error('No segment')
  const priceObj = (offer.price as Record<string, string>) ?? {}
  const price = parseFloat(priceObj.total ?? '0') || 0
  const depAt = ((segment.departure as Record<string, string>)?.at ?? '').split('T')[1]?.substring(0, 5) ?? '--:--'
  const arrAt = ((segment.arrival as Record<string, string>)?.at ?? '').split('T')[1]?.substring(0, 5) ?? '--:--'
  const carrierCode = (segment.carrierCode as string) ?? ''
  const number = (segment.number as string) ?? ''
  const durationStr = (itinerary.duration as string) ?? 'PT0H0M'
  const duration = durationStr
    .replace(/PT(\d+)H(\d+)M?/, (_, h: string, m: string) => `${h}h ${m || '0'}m`)
    .replace(/PT(\d+)H/, (_, h: string) => `${h}h 0m`)
    .replace(/PT(\d+)M/, (_, m: string) => `0h ${m}m`)

  return {
    id: (offer.id as string) || `flight-${index}`,
    airline: carrierCode,
    flightNumber: `${carrierCode}${number}`,
    departureTime: depAt,
    arrivalTime: arrAt,
    duration,
    stops: Math.max(0, segments.length - 1),
    price,
    currency: priceObj.currency ?? 'USD',
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const origin = searchParams.get('origin')?.toUpperCase()
  const destination = searchParams.get('destination')?.toUpperCase()
  const departureDate = searchParams.get('departureDate')
  const returnDate = searchParams.get('returnDate') || undefined
  const adults = searchParams.get('adults') || '1'

  if (!origin || !destination || !departureDate) {
    return NextResponse.json(
      { error: 'Missing required params: origin, destination, departureDate' },
      { status: 400 }
    )
  }

  try {
    const response = await amadeus.shopping.flightOffersSearch.get({
      originLocationCode: origin,
      destinationLocationCode: destination,
      departureDate,
      ...(returnDate && { returnDate }),
      adults,
      currencyCode: 'USD',
    })

    const raw = (response as { data?: unknown }).data ?? response
    const data = Array.isArray(raw) ? raw : []
    const flights: FlightOffer[] = []
    for (let index = 0; index < data.length; index++) {
      try {
        flights.push(parseAmadeusOffer(data[index] as Record<string, unknown>, index))
      } catch (e) {
        console.warn('Skip invalid offer', index, e)
      }
    }

    return NextResponse.json(flights)
  } catch (error: unknown) {
    console.error('Amadeus API error:', error)
    let reason = 'Unknown error'
    let status = 502
    if (error && typeof error === 'object') {
      const err = error as Record<string, unknown>
      const code = (err.code as string) ?? ''
      const response = err.response as Record<string, unknown> | undefined
      const body = response?.body as Record<string, unknown> | undefined
      const rawMsg = (body?.detail ?? body?.message ?? err.message) as string | undefined
      const msg = rawMsg ? String(rawMsg) : ''
      if (code === 'INVALID_FORMAT' || msg.toLowerCase().includes('invalid format') || msg.toLowerCase().includes('format'))
        reason = 'Invalid request format. Use 3-letter IATA codes for origin/destination (e.g. JFK, LAX), date as YYYY-MM-DD, and valid passenger count.'
      else if (code === 'LOCATION_NOT_FOUND' || msg.toLowerCase().includes('location') || msg.toLowerCase().includes('origin') || msg.toLowerCase().includes('destination'))
        reason = 'Invalid origin or destination. Use 3-letter IATA airport codes (e.g. JFK, LAX).'
      else if (code === 'AUTHENTICATION_FAILED' || code === 'UNAUTHORIZED' || msg.toLowerCase().includes('auth'))
        reason = 'Amadeus authentication failed. Check API key and secret in .env.local.'
      else if (msg) reason = msg
      else if (code) reason = `Amadeus error: ${code}`
    } else if (error instanceof Error) reason = error.message
    return NextResponse.json(
      { error: 'Flight search failed', details: reason },
      { status }
    )
  }
}
