import { Table, Card, Statistic } from 'antd'
import { useNavigate } from '@tanstack/react-router'
import type { ColumnsType } from 'antd/es/table'
import type { BookModel } from '../../books/BookModel'

interface AuthorBookListProps {
  books: BookModel[]
}

export const AuthorBookList = ({ books }: AuthorBookListProps) => {
  const navigate = useNavigate()

  const avgSales =
    books.length === 0
      ? 0
      : Math.round(
          books.reduce((sum, b) => sum + (b.clientsCount ?? 0), 0) /
            books.length,
        )

  const columns: ColumnsType<BookModel> = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Year Published',
      dataIndex: 'yearPublished',
      key: 'yearPublished',
    },
    {
      title: 'Sales',
      key: 'clientsCount',
      render: (_, record) => record.clientsCount ?? 0,
    },
  ]

  return (
    <Card
      title={`Books (${books.length})`}
      style={{ marginTop: 24 }}
      extra={
        <Statistic
          title="Avg Sales per Book"
          value={avgSales}
          style={{ textAlign: 'right' }}
        />
      }
    >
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
