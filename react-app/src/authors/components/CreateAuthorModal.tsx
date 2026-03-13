import { Modal, Form, Input } from 'antd'
import type { CreateAuthorModel } from '../AuthorModel'

interface CreateAuthorModalProps {
  open: boolean
  onSubmit: (values: CreateAuthorModel) => void
  onCancel: () => void
}

export const CreateAuthorModal = ({
  open,
  onSubmit,
  onCancel,
}: CreateAuthorModalProps) => {
  const [form] = Form.useForm<CreateAuthorModel>()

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
      title="Create New Author"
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
