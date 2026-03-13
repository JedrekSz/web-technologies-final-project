import { Modal, Typography } from 'antd'
import { WarningOutlined } from '@ant-design/icons'

const { Text } = Typography

interface DeleteClientModalProps {
  open: boolean
  clientName: string
  onConfirm: () => void
  onCancel: () => void
}

const DeleteClientModal = ({
  open,
  clientName,
  onConfirm,
  onCancel,
}: DeleteClientModalProps) => {
  return (
    <Modal
      open={open}
      title={
        <span>
          <WarningOutlined style={{ color: '#faad14', marginRight: 8 }} />
          Delete Client
        </span>
      }
      okText="Delete"
      okButtonProps={{ danger: true }}
      onOk={onConfirm}
      onCancel={onCancel}
      centered
    >
      <p>
        Are you sure you want to delete <Text strong>{clientName}</Text>? This
        action cannot be undone.
      </p>
    </Modal>
  )
}

export default DeleteClientModal
