import { useState, useEffect } from 'react'
import { Skeleton, Space, Typography, Button } from 'antd'
import { ShoppingCartOutlined, ArrowLeftOutlined } from '@ant-design/icons'
import { Link } from '@tanstack/react-router'
import { useBookDetailsProvider } from '../providers/useBookDetailsProvider'
import { BookInfo } from './BookInfo'
import { BookClientList } from './BookClientList'
import { RecordSaleModal } from './RecordSaleModal'
import { Route as booksRoute } from '../../routes/books'
import type { UpdateBookModel } from '../BookModel'

interface BookDetailsProps {
  id: string
}

export const BookDetails = ({ id }: BookDetailsProps) => {
  const { isLoading, book, loadBook, updateBook, recordSale } =
    useBookDetailsProvider(id)
  const [saleOpen, setSaleOpen] = useState(false)

  useEffect(() => {
    loadBook()
  }, [id])

  if (isLoading) {
    return <Skeleton active />
  }

  const handleSave = (values: UpdateBookModel) => {
    updateBook(values)
  }

  const handleRecordSale = (clientId: number) => {
    recordSale(clientId)
    setSaleOpen(false)
  }

  return (
    <Space direction="vertical" style={{ textAlign: 'left', width: '95%' }}>
      <Link to={booksRoute.to}>
        <ArrowLeftOutlined />
      </Link>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography.Title level={1} style={{ margin: 0 }}>
          {book?.title}
        </Typography.Title>
        <Button
          type="primary"
          icon={<ShoppingCartOutlined />}
          onClick={() => setSaleOpen(true)}
        >
          Record Sale
        </Button>
      </div>

      {book && (
        <>
          <BookInfo book={book} onSave={handleSave} />
          <BookClientList clients={book.clients ?? []} />
        </>
      )}

      <RecordSaleModal
        open={saleOpen}
        onSubmit={handleRecordSale}
        onCancel={() => setSaleOpen(false)}
      />
    </Space>
  )
}
