import { useEffect, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Table, Button, Typography, Space, Tag } from 'antd'
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { useAuthorProvider } from '../providers/useAuthorProvider'
import type { AuthorModel, CreateAuthorModel } from '../AuthorModel'
import { DeleteAuthorModal } from '../components/DeleteAuthorModal'
import { CreateAuthorModal } from '../components/CreateAuthorModal.tsx'

const { Title } = Typography

const AuthorsPage = () => {
  const navigate = useNavigate()
  const { authors, loadAuthors, createAuthor, deleteAuthor } =
    useAuthorProvider()

  const [createOpen, setCreateOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<AuthorModel | null>(null)

  useEffect(() => {
    loadAuthors()
  }, [])

  const handleCreate = (values: CreateAuthorModel) => {
    createAuthor(values)
    setCreateOpen(false)
  }

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return
    deleteAuthor(deleteTarget.id)
    setDeleteTarget(null)
  }

  const columns: ColumnsType<AuthorModel> = [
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
      title: 'Books Written',
      key: 'booksCount',
      render: (_, record) => (
        <Tag color="blue">
          {record.booksCount} book{record.booksCount !== 1 ? 's' : ''}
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
                to: '/authors/$authorId',
                params: { authorId: record.id },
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
          Authors
        </Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setCreateOpen(true)}
        >
          New Author
        </Button>
      </div>

      <Table
        rowKey="id"
        dataSource={authors}
        columns={columns}
        onRow={record => ({
          onClick: () =>
            navigate({
              to: '/authors/$authorId',
              params: { authorId: record.id },
            }),
          style: { cursor: 'pointer' },
        })}
        pagination={{ pageSize: 10 }}
      />

      <CreateAuthorModal
        open={createOpen}
        onSubmit={handleCreate}
        onCancel={() => setCreateOpen(false)}
      />

      <DeleteAuthorModal
        open={!!deleteTarget}
        authorName={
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

export default AuthorsPage
