import { useEffect } from 'react'
import { Form, Input, InputNumber, Button, Card } from 'antd'
import { SaveOutlined } from '@ant-design/icons'
import type { BookModel, UpdateBookModel } from '../BookModel'

interface BookInfoProps {
  book: BookModel
  onSave: (values: UpdateBookModel) => void
}

export const BookInfo = ({ book, onSave }: BookInfoProps) => {
  const [form] = Form.useForm<UpdateBookModel>()

  useEffect(() => {
    form.setFieldsValue({
      title: book.title,
      yearPublished: book.yearPublished,
    })
  }, [book, form])

  return (
    <Card title="Book Information">
      <Form form={form} layout="vertical" onFinish={onSave}>
        <Form.Item
          name="title"
          label="Title"
          rules={[{ required: true, message: 'Please enter a title' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="yearPublished"
          label="Year Published"
          rules={[{ required: true, message: 'Please enter a year' }]}
        >
          <InputNumber style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
            Save
          </Button>
        </Form.Item>
      </Form>
    </Card>
  )
}
