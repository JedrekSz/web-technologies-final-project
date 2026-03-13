import { useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Button, Typography, Spin } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { Route } from '../../routes/clients.$clientId.tsx'
import { useClientProvider } from '../providers/useClientProvider.tsx'
import ClientInfo from './ClientInfo.tsx'
import ClientBookList from './ClientBookList.tsx'

const { Title } = Typography

class UpdateClientModel {}

const ClientDetail = () => {
  const navigate = useNavigate()
  const { clientId } = Route.useParams()
  const { client, loadClient, updateClient } = useClientProvider()

  useEffect(() => {
    loadClient(Number(clientId))
  }, [clientId])

  const handleSave = (values: UpdateClientModel) => {
    updateClient(Number(clientId), values)
  }

  if (!client) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: 48 }}>
        <Spin size="large" />
      </div>
    )
  }

  return (
    <div style={{ padding: 24 }}>
      <Button
        type="link"
        icon={<ArrowLeftOutlined />}
        style={{ paddingLeft: 0, marginBottom: 16 }}
        onClick={() => navigate({ to: '/clients' })}
      >
        Back to clients
      </Button>

      <Title level={2} style={{ marginBottom: 24 }}>
        {client.firstName} {client.lastName}
      </Title>

      <ClientInfo client={client} onSave={handleSave} />

      <ClientBookList books={client.purchases ?? []} />
    </div>
  )
}

export default ClientDetail
