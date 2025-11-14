import { IResolvers } from '@graphql-tools/utils';
import { userResolvers } from './user.resolver';

export const resolvers: IResolvers = {
  Query: {
    getUsers: userResolvers.Query.getUsers,
    getUserById: userResolvers.Query.getUserById,
  },
  Mutation: {
    createUser: userResolvers.Mutation.createUser,
  },
};