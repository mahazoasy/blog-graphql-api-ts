import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './typeDefs.js';
import resolvers from './resolvers/index.js';
import { verifyToken } from './auth.js';
import { userLoader } from './dataloaders/userLoader.js';
import * as db from './db.js';
import type { AppContext } from './types/context.js';

async function startServer() {
  const server = new ApolloServer<AppContext>({
    typeDefs,
    resolvers,
  });

  const { url } = await startStandaloneServer(server, {
    context: async ({ req }) => {
      const token = req.headers.authorization?.split(' ')[1];
      let user = null;
      if (token) {
        const decoded = verifyToken(token);
        if (decoded) {
          user = { id: decoded.id, email: decoded.email };
        }
      }
      return {
        db,
        user,
        loaders: {
          userLoader: userLoader(),
        },
      };
    },
  });

  console.log(`🚀 Serveur TypeScript prêt à ${url}`);
}

startServer();