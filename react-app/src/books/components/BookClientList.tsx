import { Table, Card } from 'antd'
import { useNavigate } from '@tanstack/react-router'
import type { ColumnsType } from 'antd/es/table'
import type { BookClientModel } from '../BookModel'

interface BookClientListProps {
  clients: BookClientModel[]
}

export const BookClientList = ({ clients }: BookClientListProps) => {
  const navigate = useNavigate()

  const columns: ColumnsType<BookClientModel> = [
    {
      title: 'First Name',
      dataIndex: 'firstName',
      key: 'firstName',
    },
    {
      title: 'Last Name',
      dataIndex: 'lastName',
      key: 'lastName',
    },
  ]

  return (
    <Card
      title={`Clients Who Bought This (${clients.length})`}
      style={{ marginTop: 24 }}
    >
      <Table
        rowKey="id"
        dataSource={clients}
        columns={columns}
        onRow={record => ({
          onClick: () =>
            navigate({
              to: '/clients/$clientId',
              params: { clientId: String(record.id) },
            }),
          style: { cursor: 'pointer' },
        })}
        pagination={false}
      />
    </Card>
  )
}
