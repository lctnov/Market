import express, { Application } from 'express';
import cors from 'cors';
import { createApolloServer } from './server';
import { config } from './config';
import { errorHandler } from './middleware/errorHandler';

async function startServer() {
  const app: Application = express();

  app.use(cors());
  app.use(express.json());

  const apolloServer = createApolloServer();
  await apolloServer.start();

  apolloServer.applyMiddleware({
    app: app as any,
    path: config.graphqlPath,
  });

  app.use(errorHandler);

  const server = app.listen(config.port, () => {
    console.log(`Server ready at http://localhost:${config.port}${config.graphqlPath}`);
  });

  process.on('SIGTERM', () => server.close());
}

startServer().catch(console.error);