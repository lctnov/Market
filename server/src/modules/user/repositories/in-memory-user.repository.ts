// src/modules/user/repositories/in-memory-user.repository.ts
import { User } from '../entities/user.entity';
import { CreateUserInput } from '../dto/create-user.input';
import { IUserRepository } from './user.repository.interface';

export class InMemoryUserRepository implements IUserRepository {
  private users: User[] = [
    new User('1', 'Alice', 'alice@example.com', new Date().toISOString()),
    new User('2', 'Bob', 'bob@example.com', new Date().toISOString()),
  ];

  async findAll(): Promise<User[]> {
    return this.users || [];
  }

  async findById(id: string): Promise<User | null> {
    return this.users.find(u => u.id === id) || null;
  }

  async create(input: CreateUserInput): Promise<User> {
    const newUser = new User(
      String(this.users.length + 1),
      input.name,
      input.email,
      new Date().toISOString()
    );
    this.users.push(newUser);
    return newUser;
  }
}