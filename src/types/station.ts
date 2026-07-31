export type ServiceId = 'swap' | 'charge' | 'ride' | 'club'

export type PointStatus = 'open' | 'busy' | 'closed'

export interface Station {
  id: string
  name: string
  address: string
  distance: string
  distanceM: number
  available: number
  total: number
  batteryLevel: number
  waitTime: string
  hours: string
  rating: number
  reviews: number
  x: number
  y: number
  tags: string[]
}

export interface MapPoint {
  id: string
  name: string
  sub: string
  x: number
  y: number
  status: PointStatus
  count?: number
  avail?: number
  total?: number
  longRent?: boolean
}

export interface OrderItem {
  id: string
  station: string
  date: string
  cost: string
  status: string
}

export interface UserBattery {
  id: string
  sn: string
  model: string
  type: 'owned' | 'rented'
  purchaseDate?: string
  price?: string
  rentStart?: string
  monthlyFee?: string
  status: string
  level: number
  location: string
  cycleCount: number
  health: number
  lastSwap: string
  warrantyExpire?: string
  nextBillDate?: string
}

export interface UserVehicle {
  id: string
  plate: string
  model: string
  color: string
  type: 'owned' | 'rented'
  purchaseDate?: string
  price?: string
  rentStart?: string
  monthlyFee?: string
  status: string
  mileage: number
  range: number
  lastLocation: string
  lastOnline: string
  warrantyExpire?: string
  insurance?: string
  nextBillDate?: string
  vin: string
}

export type SheetSnap = 'peek' | 'half' | 'full'
