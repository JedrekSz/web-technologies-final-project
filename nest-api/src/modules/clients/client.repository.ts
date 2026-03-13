import { Injectable } from '@nestjs/common';
import { Repository, DataSource } from 'typeorm';
import { ClientEntity } from './client.entity';
import {
  ClientModel,
  CreateClientModel,
  FilterClientsModel,
  UpdateClientModel,
} from './client.model';

@Injectable()
export class ClientRepository {
  private repo: Repository<ClientEntity>;

  constructor(private dataSource: DataSource) {
    this.repo = this.dataSource.getRepository(ClientEntity);
  }

  /** Get all clients with optional filter/pagination */
  public async getAllClients(
    input?: FilterClientsModel,
  ): Promise<[ClientModel[], number]> {
    const qb = this.repo
      .createQueryBuilder('client')
      .leftJoinAndSelect('client.purchases', 'purchase')
      .leftJoinAndSelect('purchase.clients', 'purchaseClients'); // 👈 load clients on each book

    if (input?.name) {
      qb.andWhere(
        'client.firstName ILIKE :name OR client.lastName ILIKE :name',
        { name: `%${input.name}%` },
      );
    }

    if (input?.skip !== undefined) qb.skip(input.skip);
    if (input?.take !== undefined) qb.take(input.take);

    qb.orderBy('client.id', 'ASC');

    const [clients, total] = await qb.getManyAndCount();

    const mapped: ClientModel[] = clients.map((c) => ({
      id: c.id,
      firstName: c.firstName,
      lastName: c.lastName,
      booksBought: c.purchases.length,
      purchases: c.purchases.map((book) => ({
        // 👈 map BookEntity → BookModel
        id: book.id,
        title: book.title,
        yearPublished: book.yearPublished,
        author: book.author,
        clients: (book.clients ?? []).map((bc) => ({
          id: bc.id,
          firstName: bc.firstName,
          lastName: bc.lastName,
        })),
        clientsCount: book.clients?.length ?? 0,
      })),
    }));

    return [mapped, total];
  }

  /** Get single client by ID */
  public async getClientById(id: number): Promise<ClientModel | undefined> {
    const client = await this.repo.findOne({
      where: { id },
      relations: {
        purchases: {
          clients: true, // 👈 load clients on each book
          author: true,
        },
      },
    });

    if (!client) return undefined;

    return {
      id: client.id,
      firstName: client.firstName,
      lastName: client.lastName,
      booksBought: client.purchases.length,
      purchases: client.purchases.map((book) => ({
        // 👈 map BookEntity → BookModel
        id: book.id,
        title: book.title,
        yearPublished: book.yearPublished,
        author: book.author,
        clients: (book.clients ?? []).map((bc) => ({
          id: bc.id,
          firstName: bc.firstName,
          lastName: bc.lastName,
        })),
        clientsCount: book.clients?.length ?? 0,
      })),
    };
  }

  /** Create a new client */
  public async createClient(client: CreateClientModel): Promise<ClientModel> {
    const entity = this.repo.create(client);
    const saved = await this.repo.save(entity);
    return {
      id: saved.id,
      firstName: saved.firstName,
      lastName: saved.lastName,
      booksBought: 0,
      purchases: [],
    };
  }

  /** Update an existing client */
  public async updateClient(
    id: number,
    client: UpdateClientModel,
  ): Promise<ClientModel | undefined> {
    await this.repo.update(id, client);
    return this.getClientById(id);
  }

  /** Delete a client */
  public async deleteClient(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
