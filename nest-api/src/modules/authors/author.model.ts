import { AuthorId } from './author.entity';
import { BookModel } from '../books/book.model';

export type AuthorModel = {
  id: AuthorId;
  firstName: string;
  lastName: string;
  booksCount: number;
  books: BookModel[];
};

export type CreateAuthorModel = {
  firstName: string;
  lastName: string;
};

export type UpdateAuthorModel = {
  firstName?: string;
  lastName?: string;
};
