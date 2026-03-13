import { Table, Card } from 'antd'
import { useNavigate } from '@tanstack/react-router'
import type { ColumnsType } from 'antd/es/table'
import type { BookModel } from '../../books/BookModel'

interface ClientBookListProps {
  books: BookModel[]
}

const ClientBookList = ({ books }: ClientBookListProps) => {
  const navigate = useNavigate()

  const columns: ColumnsType<BookModel> = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Author',
      key: 'author',
      render: (_, record) =>
        `${record.author.firstName} ${record.author.lastName}`,
    },
    {
      title: 'Year Published',
      dataIndex: 'yearPublished',
      key: 'yearPublished',
    },
  ]

  return (
    <Card title={`Books Purchased (${books.length})`} style={{ marginTop: 24 }}>
      <Table
        rowKey="id"
        dataSource={books}
        columns={columns}
        onRow={record => ({
          onClick: () =>
            navigate({
              to: '/books/$bookId',
              params: { bookId: String(record.id) },
            }),
          style: { cursor: 'pointer' },
        })}
        pagination={false}
      />
    </Card>
  )
}

export default ClientBookList
