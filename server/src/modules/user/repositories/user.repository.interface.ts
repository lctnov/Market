import { User } from '../entities/user.entity';
import { CreateUserInput } from '../dto/create-user.input';

export interface IUserRepository {
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  create(input: CreateUserInput): Promise<User>;
}