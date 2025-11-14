import { User } from '../entities/user.entity';
import { CreateUserInput } from '../dto/create-user.input';
import { UserOutput } from '../dto/user.output';
import { IUserRepository } from '../repositories/user.repository.interface';

export class UserService {
  constructor(private readonly userRepo: IUserRepository) {}

  async getAll(): Promise<UserOutput[]> {
    const users = await this.userRepo.findAll();
    console.log('Users from repo:', users);
    return (users || []).map(this.toOutput);
  }

  async getById(id: string): Promise<UserOutput | null> {
    const user = await this.userRepo.findById(id);
    return user ? this.toOutput(user) : null;
  }

  async create(input: CreateUserInput): Promise<UserOutput> {
    const user = await this.userRepo.create(input);
    return this.toOutput(user);
  }

  private toOutput(user: User): UserOutput {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    };
  }
}