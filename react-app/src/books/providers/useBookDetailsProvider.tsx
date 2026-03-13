import { useState } from 'react'
import type { BookModel, UpdateBookModel } from '../BookModel'
import axios from 'axios'

export const useBookDetailsProvider = (id: string) => {
  const [isLoading, setIsLoading] = useState(false)
  const [book, setBook] = useState<BookModel | null>(null)

  const loadBook = () => {
    setIsLoading(true)
    axios
      .get(`http://localhost:3000/books/${id}`)
      .then(data => setBook(data.data))
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false))
  }

  const updateBook = (input: UpdateBookModel) => {
    axios
      .patch(`http://localhost:3000/books/${id}`, input)
      .then(() => loadBook())
      .catch(err => console.error(err))
  }

  const recordSale = (clientId: number) => {
    axios
      .post(`http://localhost:3000/books/${id}/sales`, { clientId })
      .then(() => loadBook())
      .catch(err => console.error(err))
  }

  return { isLoading, book, loadBook, updateBook, recordSale }
}
