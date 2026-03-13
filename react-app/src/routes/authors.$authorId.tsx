import { createFileRoute } from '@tanstack/react-router'
import AuthorDetailPage from '../authors/pages/AuthorDetailPage.tsx'

export const Route = createFileRoute('/authors/$authorId')({
  component: AuthorDetailPage,
})
