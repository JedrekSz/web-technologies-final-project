import { useState } from 'react'
import type { BookModel, UpdateBookModel } from '../BookModel'
import { Button, Col, Row, Modal, Typography, Tag } from 'antd'
import {
  CheckOutlined,
  CloseOutlined,
  DeleteOutlined,
  EditOutlined,
  WarningOutlined,
} from '@ant-design/icons'
import { Link } from '@tanstack/react-router'

const { Text } = Typography

interface BookListItemProps {
  book: BookModel
  onDelete: (id: string) => void
  onUpdate: (id: string, input: UpdateBookModel) => void
}

export function BookListItem({ book, onDelete, onUpdate }: BookListItemProps) {
  const [title, setTitle] = useState(book.title)
  const [isEditing, setIsEditing] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  const onCancelEdit = () => {
    setIsEditing(false)
    setTitle(book.title)
  }

  const onValidateEdit = () => {
    onUpdate(book.id, { title })
    setIsEditing(false)
  }

  return (
    <>
      <Row
        style={{
          width: '100%',
          height: '50px',
          borderRadius: '10px',
          backgroundColor: '#EEEEEE',
          margin: '1rem 0',
          padding: '.25rem',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <Col span={10} style={{ margin: 'auto 0' }}>
          {isEditing ? (
            <input value={title} onChange={e => setTitle(e.target.value)} />
          ) : (
            <Link
              to={`/books/$bookId`}
              params={{ bookId: book.id }}
              style={{
                margin: 'auto 0',
                textAlign: 'left',
              }}
            >
              <span style={{ fontWeight: 'bold' }}>{book.title}</span> -{' '}
              {book.yearPublished}
            </Link>
          )}
        </Col>
        <Col span={7} style={{ margin: 'auto 0' }}>
          by <span style={{ fontWeight: 'bold' }}>{book.author.firstName}</span>{' '}
          <span style={{ fontWeight: 'bold' }}>{book.author.lastName}</span>
        </Col>
        <Col span={4} style={{ margin: 'auto 0' }}>
          <Tag color="blue">
            {book.clientsCount} purchase{book.clientsCount !== 1 ? 's' : ''}
          </Tag>
        </Col>
        <Col
          span={3}
          style={{
            alignItems: 'right',
            display: 'flex',
            gap: '.25rem',
            margin: 'auto 0',
          }}
        >
          {isEditing ? (
            <>
              <Button type="primary" onClick={onValidateEdit}>
                <CheckOutlined />
              </Button>
              <Button onClick={onCancelEdit}>
                <CloseOutlined />
              </Button>
            </>
          ) : (
            <Button type="primary" onClick={() => setIsEditing(true)}>
              <EditOutlined />
            </Button>
          )}
          <Button type="primary" danger onClick={() => setDeleteOpen(true)}>
            <DeleteOutlined />
          </Button>
        </Col>
      </Row>

      <Modal
        open={deleteOpen}
        title={
          <span>
            <WarningOutlined style={{ color: '#faad14', marginRight: 8 }} />
            Delete Book
          </span>
        }
        okText="Delete"
        okButtonProps={{ danger: true }}
        onOk={() => {
          onDelete(book.id)
          setDeleteOpen(false)
        }}
        onCancel={() => setDeleteOpen(false)}
        centered
      >
        <p>
          Are you sure you want to delete <Text strong>{book.title}</Text>? This
          action cannot be undone.
        </p>
      </Modal>
    </>
  )
}
