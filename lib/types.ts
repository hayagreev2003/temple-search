export interface Temple {
  id: string
  name: string
  location: string
  state: string
  district: string
  openingTimings: string
  googleMapsLink: string
  rating: number
  popularity: "High" | "Medium" | "Low"
}
