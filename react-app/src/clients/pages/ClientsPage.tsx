import { useEffect, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Table, Button, Typography, Space, Tag } from 'antd'
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { useClientProvider } from '../providers/useClientProvider'
import type { ClientModel, CreateClientModel } from '../ClientModel'
import CreateClientModal from '../components/CreateClientModal'
import DeleteClientModal from '../components/DeleteClientModal'

const { Title } = Typography

const ClientsPage = () => {
  const navigate = useNavigate()
  const { clients, loadClients, createClient, deleteClient } =
    useClientProvider()

  const [createOpen, setCreateOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<ClientModel | null>(null)

  useEffect(() => {
    loadClients()
    console.log(clients)
  }, [])

  const handleCreate = (values: CreateClientModel) => {
    createClient(values)
    setCreateOpen(false)
  }

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return
    deleteClient(deleteTarget.id)
    setDeleteTarget(null)
  }

  const columns: ColumnsType<ClientModel> = [
    {
      title: 'First Name',
      dataIndex: 'firstName',
      key: 'firstName',
      sorter: (a, b) => a.firstName.localeCompare(b.firstName),
    },
    {
      title: 'Last Name',
      dataIndex: 'lastName',
      key: 'lastName',
      sorter: (a, b) => a.lastName.localeCompare(b.lastName),
    },
    {
      title: 'Books Purchased',
      key: 'purchases',
      render: (_, record) => (
        <Tag color="blue">
          {record.purchases?.length ?? 0} book
          {record.purchases?.length !== 1 ? 's' : ''}
        </Tag>
      ),
    },
    {
      title: '',
      key: 'actions',
      align: 'right',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            onClick={e => {
              e.stopPropagation()
              navigate({
                to: '/clients/$clientId',
                params: { clientId: String(record.id) },
              })
            }}
          >
            View details
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={e => {
              e.stopPropagation()
              setDeleteTarget(record)
            }}
          />
        </Space>
      ),
    },
  ]

  return (
    <div style={{ padding: 24 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <Title level={2} style={{ margin: 0 }}>
          Clients
        </Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setCreateOpen(true)}
        >
          New Client
        </Button>
      </div>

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
        pagination={{ pageSize: 10 }}
      />

      <CreateClientModal
        open={createOpen}
        onSubmit={handleCreate}
        onCancel={() => setCreateOpen(false)}
      />

      <DeleteClientModal
        open={!!deleteTarget}
        clientName={
          deleteTarget
            ? `${deleteTarget.firstName} ${deleteTarget.lastName}`
            : ''
        }
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}

export default ClientsPage
