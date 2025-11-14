import { gqlMarket } from '../gqlMarket';

export const userTypeDefs = gqlMarket`
  type User {
    id: ID!
    name: String!
    email: String!
    createdAt: String!
  }

  input CreateUserInput {
    name: String!
    email: String!
  }

  type Query 
    getUsers: [User!]!
    getUserById(id: ID!): User
  }

  type Mutation {
    createUser(input: CreateUserInput!): User!
  }
`;