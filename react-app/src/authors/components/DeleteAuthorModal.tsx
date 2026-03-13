import { Modal, Typography } from 'antd'
import { WarningOutlined } from '@ant-design/icons'

const { Text } = Typography

interface DeleteAuthorModalProps {
  open: boolean
  authorName: string
  onConfirm: () => void
  onCancel: () => void
}

export const DeleteAuthorModal = ({
  open,
  authorName,
  onConfirm,
  onCancel,
}: DeleteAuthorModalProps) => {
  return (
    <Modal
      open={open}
      title={
        <span>
          <WarningOutlined style={{ color: '#faad14', marginRight: 8 }} />
          Delete Author
        </span>
      }
      okText="Delete"
      okButtonProps={{ danger: true }}
      onOk={onConfirm}
      onCancel={onCancel}
      centered
    >
      <p>
        Are you sure you want to delete <Text strong>{authorName}</Text>? This
        action cannot be undone.
      </p>
    </Modal>
  )
}
