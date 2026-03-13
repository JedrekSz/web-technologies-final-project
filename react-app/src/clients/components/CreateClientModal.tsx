import { Modal, Form, Input } from 'antd'
import type { CreateClientModel } from '../ClientModel'

interface CreateClientModalProps {
  open: boolean
  onSubmit: (values: CreateClientModel) => void
  onCancel: () => void
}

const CreateClientModal = ({
  open,
  onSubmit,
  onCancel,
}: CreateClientModalProps) => {
  const [form] = Form.useForm<CreateClientModel>()

  const handleOk = async () => {
    const values = await form.validateFields()
    onSubmit(values)
    form.resetFields()
  }

  const handleCancel = () => {
    form.resetFields()
    onCancel()
  }

  return (
    <Modal
      open={open}
      title="Create New Client"
      okText="Create"
      onOk={handleOk}
      onCancel={handleCancel}
      centered
      destroyOnClose
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item
          name="firstName"
          label="First Name"
          rules={[{ required: true, message: 'Please enter a first name' }]}
        >
          <Input placeholder="John" />
        </Form.Item>
        <Form.Item
          name="lastName"
          label="Last Name"
          rules={[{ required: true, message: 'Please enter a last name' }]}
        >
          <Input placeholder="Doe" />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default CreateClientModal
