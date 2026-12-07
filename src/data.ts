export type ParcelStatus = 'Pending' | 'In Transit' | 'Out for Delivery' | 'Delivered' | 'Delayed'

export type Parcel = {
  id: string
  trackingNumber: string
  recipient: string
  destination: string
  status: ParcelStatus
  estimatedDelivery: string
  lastUpdate: string
}

export const parcels: Parcel[] = [
  {
    id: '1',
    trackingNumber: 'TRK-1042-KE',
    recipient: 'Amina Mwangi',
    destination: 'Nairobi, KE',
    status: 'In Transit',
    estimatedDelivery: '2026-12-08',
    lastUpdate: 'Departed sorting facility, Mombasa',
  },
  {
    id: '2',
    trackingNumber: 'TRK-2087-KE',
    recipient: 'Daniel Otieno',
    destination: 'Kisumu, KE',
    status: 'Delivered',
    estimatedDelivery: '2026-12-05',
    lastUpdate: 'Delivered and signed by recipient',
  },
  {
    id: '3',
    trackingNumber: 'TRK-3315-KE',
    recipient: 'Grace Wanjiru',
    destination: 'Nakuru, KE',
    status: 'Pending',
    estimatedDelivery: '2026-12-10',
    lastUpdate: 'Order received, awaiting pickup',
  },
]
