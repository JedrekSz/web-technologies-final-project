import { useEffect } from 'react'
import { Form, Input, Button, Card } from 'antd'
import { SaveOutlined } from '@ant-design/icons'
import type { AuthorModel, UpdateAuthorModel } from '../AuthorModel'

interface AuthorInfoProps {
  author: AuthorModel
  onSave: (values: UpdateAuthorModel) => void
}

export const AuthorInfo = ({ author, onSave }: AuthorInfoProps) => {
  const [form] = Form.useForm<UpdateAuthorModel>()

  useEffect(() => {
    form.setFieldsValue({
      firstName: author.firstName,
      lastName: author.lastName,
    })
  }, [author, form])

  return (
    <Card title="Author Information">
      <Form form={form} layout="vertical" onFinish={onSave}>
        <Form.Item
          name="firstName"
          label="First Name"
          rules={[{ required: true, message: 'Please enter a first name' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="lastName"
          label="Last Name"
          rules={[{ required: true, message: 'Please enter a last name' }]}
        >
          <Input />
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
