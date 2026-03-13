import type { BookModel } from '../books/BookModel.tsx'

export interface ClientModel {
  id: number
  firstName: string
  lastName: string
  booksBought: number
  purchases: BookModel[]
}

export type CreateClientModel = {
  firstName: string
  lastName: string
}

export type UpdateClientModel = {
  firstName?: string
  lastName?: string
}
