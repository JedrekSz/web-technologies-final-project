import { useState } from 'react'
import type {
  ClientModel,
  CreateClientModel,
  UpdateClientModel,
} from '../ClientModel'
import axios from 'axios'

export const useClientProvider = () => {
  const [clients, setClients] = useState<ClientModel[]>([])
  const [client, setClient] = useState<ClientModel | null>(null)

  const loadClients = () => {
    axios
      .get('http://localhost:3000/clients')
      .then(data => {
        setClients(data.data[0])
      })
      .catch(err => console.error(err))
  }

  const loadClient = (id: number) => {
    axios
      .get(`http://localhost:3000/clients/${id}`)
      .then(data => {
        setClient(data.data)
      })
      .catch(err => console.error(err))
  }

  const createClient = (input: CreateClientModel) => {
    axios
      .post('http://localhost:3000/clients', input)
      .then(() => {
        loadClients()
      })
      .catch(err => console.error(err))
  }

  const updateClient = (id: number, input: UpdateClientModel) => {
    axios
      .patch(`http://localhost:3000/clients/${id}`, input)
      .then(() => {
        loadClient(id)
      })
      .catch(err => console.error(err))
  }

  const deleteClient = (id: number) => {
    axios
      .delete(`http://localhost:3000/clients/${id}`)
      .then(() => {
        loadClients()
      })
      .catch(err => console.error(err))
  }

  return {
    clients,
    client,
    loadClients,
    loadClient,
    createClient,
    updateClient,
    deleteClient,
  }
}
