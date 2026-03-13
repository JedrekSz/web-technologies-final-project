import { Injectable } from '@nestjs/common';
import {
  AuthorModel,
  CreateAuthorModel,
  UpdateAuthorModel,
} from './author.model';
import { AuthorEntity, AuthorId } from './author.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class AuthorRepository {
  constructor(
    @InjectRepository(AuthorEntity)
    private readonly authorRepository: Repository<AuthorEntity>,
  ) {}

  public async getAllAuthors(): Promise<AuthorModel[]> {
    const authors = await this.authorRepository.find({
      relations: ['books'], // 👈
    });

    return authors.map((a) => ({
      ...a,
      booksCount: a.books?.length ?? 0,
      books: [],
    }));
  }

  public async createAuthor(author: CreateAuthorModel): Promise<AuthorModel> {
    const saved = await this.authorRepository.save(
      this.authorRepository.create(author),
    );
    return {
      ...saved,
      booksCount: 0,
      books: [],
    };
  }

  public async deleteAuthor(id: string): Promise<void> {
    await this.authorRepository.delete(id);
  }

  public async getAuthorById(id: string): Promise<AuthorModel | undefined> {
    const author = await this.authorRepository.findOne({
      where: { id: id as AuthorId },
      relations: { books: { clients: true } }, // 👈 load clients for clientsCount
    });

    if (!author) return undefined;

    return {
      ...author,
      booksCount: author.books?.length ?? 0,
      books: author.books.map((book) => ({
        ...book,
        author: author,
        clients: book.clients ?? [],
        clientsCount: book.clients?.length ?? 0,
      })),
    };
  }

  async updateAuthor(id: string, input: UpdateAuthorModel): Promise<void> {
    await this.authorRepository.update(id, input);
  }
}
