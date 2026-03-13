import { createFileRoute } from '@tanstack/react-router'
import ClientDetails from '../clients/components/ClientDetails.tsx'

export const Route = createFileRoute('/clients/$clientId')({
  component: ClientDetailsPage,
})

function ClientDetailsPage() {
  return <ClientDetails />
}
