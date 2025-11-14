import { UserService } from '../services/user.service';
import { InMemoryUserRepository } from '../repositories/in-memory-user.repository';
import { CreateUserInput } from '../dto/create-user.input';

const userRepo = new InMemoryUserRepository();
const userService = new UserService(userRepo);

export const userResolvers = {
  Query: {
	getUsers: async () => {
		const result = await userService.getAll();
		console.log('getUsers resolver result:', result);
		return result;
	},
	getUserById: async (_: any, { id }: { id: string }) =>
		await userService.getById(id),
	},
  Mutation: {
    createUser: async (_: any, { input }: { input: CreateUserInput }) =>
      await userService.create(input),
  },
};