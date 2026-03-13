import { Injectable } from '@nestjs/common';
import {
  ClientModel,
  CreateClientModel,
  UpdateClientModel,
  FilterClientsModel,
} from './client.model';
import { ClientRepository } from './client.repository';

@Injectable()
export class ClientService {
  constructor(private readonly clientRepository: ClientRepository) {}

  /** Get all clients, optionally with filters */
  public async getAllClients(
    input?: FilterClientsModel,
  ): Promise<[ClientModel[], number]> {
    return this.clientRepository.getAllClients(input);
  }

  /** Get a single client by ID */
  public async getClientById(id: number): Promise<ClientModel | undefined> {
    return this.clientRepository.getClientById(id);
  }

  /** Create a new client */
  public async createClient(client: CreateClientModel): Promise<ClientModel> {
    return this.clientRepository.createClient(client);
  }

  /** Update an existing client */
  public async updateClient(
    id: number,
    client: UpdateClientModel,
  ): Promise<ClientModel | undefined> {
    const oldClient = await this.getClientById(id);
    if (!oldClient) {
      return undefined;
    }

    return this.clientRepository.updateClient(id, client);
  }

  /** Delete a client */
  public async deleteClient(id: number): Promise<void> {
    await this.clientRepository.deleteClient(id);
  }
}
