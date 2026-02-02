declare module 'amadeus' {
  interface AmadeusConfig {
    clientId: string
    clientSecret: string
  }

  interface AmadeusInstance {
    shopping: {
      flightOffersSearch: {
        get: (params: Record<string, string>) => Promise<{ data?: unknown }>
      }
    }
  }

  const Amadeus: new (config: AmadeusConfig) => AmadeusInstance
  export default Amadeus
}
