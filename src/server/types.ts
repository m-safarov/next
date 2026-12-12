type Seat = {
  id: number
  row: number
  seat: number
  type: string
  price: number
}

type Booking = {
  id: string
  code?: string
  customerName?: string
  cancelledAt?: string
  originalTotal?: number
  releasedIds?: number[]
  createdAt: string
  total: number
  tickets: Seat[]
}

type ShowTime = {
  movieId: number
  date: string
  time: string
  cinema: string
  format: string
  hall: string
}

export type Session = ShowTime & {
  id: number
  currency: string
  bookings?: Booking[]
  tickets: (Seat & { isBooked: boolean; customerName?: string })[]
}

export type Movie = {
  id: number
  titleRu?: string
  backdrop?: string
  descriptionRu?: string
  descriptionEn?: string
  name: string
  year: number
  durationMinutes: number
  genre: string
  director: string
  description: string
  image: string
  video: string
  sessions: Session[]
}

export type Order = Booking & ShowTime & {
  name: string
  titleRu?: string
  image: string
  sessionId: number
}

export type BookingResult = {
  status: number
  session?: Session
  total?: number
  bookingId?: string
  code?: string
}
