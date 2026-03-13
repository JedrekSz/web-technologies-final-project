export type BookAuthorModel = {
  id: string
  firstName: string
  lastName: string
}

export type BookClientModel = {
  id: number
  firstName: string
  lastName: string
}

export type BookModel = {
  id: string
  title: string
  yearPublished: number
  clientsCount: number
  author: BookAuthorModel
  clients: BookClientModel[]
}

export type CreateBookModel = {
  authorId: string
  title: string
  yearPublished: number
}

export type UpdateBookModel = Partial<CreateBookModel>
