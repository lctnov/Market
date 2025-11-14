import { ApolloServer } from 'apollo-server-express';
import { ApolloServerPluginLandingPageGraphQLPlayground } from 'apollo-server-core';
import { typeDefs, resolvers } from './graphql/schema';
import { IResolvers } from '@graphql-tools/utils';

export const createApolloServer = () => {
  return new ApolloServer({
    typeDefs,
    resolvers: resolvers as IResolvers,
    introspection: true,
    plugins: [
      ApolloServerPluginLandingPageGraphQLPlayground({
		settings: {
          'schema.polling.enable': false,
          'editor.theme': 'dark',
          'request.credentials': 'include',
          'editor.autocomplete': false,
        } as any,
	  }),
    ],
    context: ({ req }) => ({ req }),
  });
};