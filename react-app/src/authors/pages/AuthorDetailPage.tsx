import { useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Button, Typography, Spin } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { Route } from '../../routes/authors.$authorId'
import { useAuthorProvider } from '../providers/useAuthorProvider'
import type { UpdateAuthorModel } from '../AuthorModel'
import { AuthorInfo } from '../components/AuthorInfo'
import { AuthorBookList } from '../components/AuthorBookList'

const { Title } = Typography

const AuthorDetailPage = () => {
  const navigate = useNavigate()
  const { authorId } = Route.useParams()
  const { author, loadAuthor, updateAuthor } = useAuthorProvider()

  useEffect(() => {
    loadAuthor(authorId)
  }, [authorId])

  const handleSave = (values: UpdateAuthorModel) => {
    updateAuthor(authorId, values)
  }

  if (!author) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: 48 }}>
        <Spin size="large" />
      </div>
    )
  }

  return (
    <div style={{ padding: 24 }}>
      <Button
        type="link"
        icon={<ArrowLeftOutlined />}
        style={{ paddingLeft: 0, marginBottom: 16 }}
        onClick={() => navigate({ to: '/authors' })}
      >
        Back to authors
      </Button>

      <Title level={2} style={{ marginBottom: 24 }}>
        {author.firstName} {author.lastName}
      </Title>

      <AuthorInfo author={author} onSave={handleSave} />

      <AuthorBookList books={author.books ?? []} />
    </div>
  )
}

export default AuthorDetailPage
