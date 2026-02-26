// User
export interface IUser {
  id: number
  name: string
  email: string
  password: string
  role: UserRole
  phone: string
  userPicture?: string | null
  books?: IBook[]
  kosList?: IKos[]
  reviews?: IReview[]
}

export interface ITenant {
  kosName: string
  tenant: {
    id: number
    name: string
    email: string
    phone: string
  }
  status: BookStatus
}


export enum UserRole {
  owner = "owner",
  society = "society",
}

// Kos
export interface IKos {
  id: number
  userId: number
  name: string
  address: string
  description?: string | null
  pricePerMonth: number
  gender: KosGender
  book?: IBook[]
  user?: IUser
  kosfacility?: IKosFacility[] // typo diperbaiki di sini
  kosimage?: IKosImage[]
  reviews?: IReview[]
}

export enum KosGender {
  male = "male",
  female = "female",
  all = "all",
}

// Book (Booking)
export interface IBook {
  id: number
  kosId: number
  userId: number
  startDate: string
  endDate: string
  status: BookStatus
  kos?: IKos
  user?: IUser
}

export interface ITenantBooking {
  tenant: IUser
  latestBooking?: IBook | null
}

export interface ITenant {
  kosName: string
  tenant: {
    id: number
    name: string
    email: string
    phone: string
  }
}


export enum BookStatus {
  pending = "pending",
  accept = "accept",
  reject = "reject",
}

// Kos Facility
export interface IKosFacility {
  id: number
  kosId: number
  facility: string
  kos?: IKos
}

// Kos Image
export interface IKosImage {
  id: number
  kosId: number
  file: string
  kos?: IKos
}

// Review
export interface IReview {
  id: number
  kosId: number
  userId: number
  comment: string
  rating: number
  reply?: string | null
  createdAt: string
  updatedAt: string
  kos?: IKos
  user?: IUser
}