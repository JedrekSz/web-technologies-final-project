import { BookModel } from '../books/book.model';

export interface ClientModel {
  id: number;
  firstName: string;
  lastName: string;
  booksBought: number;
  purchases?: BookModel[]; // optional full book objects if needed
}

export interface CreateClientModel {
  firstName: string;
  lastName: string;
}

export interface UpdateClientModel {
  firstName?: string;
  lastName?: string;
}

export interface FilterClientsModel {
  name?: string;
  skip?: number;
  take?: number;
}
