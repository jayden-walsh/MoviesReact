export interface Catlogs {
  id: number
  title: string
}

export interface User {
  name: string
}

export interface Review {
  id: number
  trailId: number
  description: string
  rating: number
  isPublished: boolean
  createdBy: string
  createdDate: string // ISO 8601
  user: User
}

export interface Movies{
  id: number
  title: string
  description: string
  length: number // km
  elevationGain: number // m
  location: string
  imageUrl: string
  createdDate: string // ISO 8601
  catlogs: Catlogs
  reviews?: Review[]
}