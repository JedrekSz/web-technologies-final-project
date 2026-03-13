import { useState } from 'react'
import type {
  AuthorModel,
  CreateAuthorModel,
  UpdateAuthorModel,
} from '../AuthorModel'
import axios from 'axios'

export const useAuthorProvider = () => {
  const [authors, setAuthors] = useState<AuthorModel[]>([])
  const [author, setAuthor] = useState<AuthorModel | null>(null)

  const loadAuthors = () => {
    axios
      .get('http://localhost:3000/authors')
      .then(data => setAuthors(data.data))
      .catch(err => console.error(err))
  }

  const loadAuthor = (id: string) => {
    axios
      .get(`http://localhost:3000/authors/${id}`)
      .then(data => setAuthor(data.data))
      .catch(err => console.error(err))
  }

  const createAuthor = (input: CreateAuthorModel) => {
    axios
      .post('http://localhost:3000/authors', input)
      .then(() => loadAuthors())
      .catch(err => console.error(err))
  }

  const updateAuthor = (id: string, input: UpdateAuthorModel) => {
    axios
      .patch(`http://localhost:3000/authors/${id}`, input)
      .then(() => loadAuthor(id))
      .catch(err => console.error(err))
  }

  const deleteAuthor = (id: string) => {
    axios
      .delete(`http://localhost:3000/authors/${id}`)
      .then(() => loadAuthors())
      .catch(err => console.error(err))
  }

  return {
    authors,
    author,
    loadAuthors,
    loadAuthor,
    createAuthor,
    updateAuthor,
    deleteAuthor,
  }
}
