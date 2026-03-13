import type { BookModel } from '../books/BookModel.tsx'

export type AuthorModel = {
  id: string
  firstName: string
  lastName: string
  booksCount: number
  books: BookModel[]
}

export type CreateAuthorModel = {
  firstName: string
  lastName: string
}

export type UpdateAuthorModel = {
  firstName?: string
  lastName?: string
}
