import { useEffect } from 'react'
import { Modal, Form, Select } from 'antd'
import { useClientProvider } from '../../clients/providers/useClientProvider'

interface RecordSaleModalProps {
  open: boolean
  onSubmit: (clientId: number) => void
  onCancel: () => void
}

export const RecordSaleModal = ({
  open,
  onSubmit,
  onCancel,
}: RecordSaleModalProps) => {
  const [form] = Form.useForm<{ clientId: number }>()
  const { clients, loadClients } = useClientProvider()

  useEffect(() => {
    if (open) loadClients()
  }, [open])

  const handleOk = async () => {
    const values = await form.validateFields()
    onSubmit(values.clientId)
    form.resetFields()
  }

  const handleCancel = () => {
    form.resetFields()
    onCancel()
  }

  return (
    <Modal
      open={open}
      title="Record a Sale"
      okText="Save"
      onOk={handleOk}
      onCancel={handleCancel}
      centered
      destroyOnClose
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item
          name="clientId"
          label="Client"
          rules={[{ required: true, message: 'Please select a client' }]}
        >
          <Select
            placeholder="Select a client"
            options={clients.map(c => ({
              value: c.id,
              label: `${c.firstName} ${c.lastName}`,
            }))}
            showSearch
            filterOption={(input, option) =>
              String(option?.label ?? '')
                .toLowerCase()
                .includes(input.toLowerCase())
            }
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}
