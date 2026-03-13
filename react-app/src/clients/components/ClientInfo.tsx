import { useEffect } from 'react'
import { Form, Input, Button, Card } from 'antd'
import { SaveOutlined } from '@ant-design/icons'
import type { ClientModel, UpdateClientModel } from '../ClientModel'

interface ClientInfoProps {
  client: ClientModel
  onSave: (values: UpdateClientModel) => void
}

const ClientInfo = ({ client, onSave }: ClientInfoProps) => {
  const [form] = Form.useForm<UpdateClientModel>()

  useEffect(() => {
    form.setFieldsValue({
      firstName: client.firstName,
      lastName: client.lastName,
    })
  }, [client, form])

  return (
    <Card title="Client Information">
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

export default ClientInfo
