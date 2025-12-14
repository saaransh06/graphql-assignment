// index.js

const express = require('express');
const http = require('http');
const cors = require('cors');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@as-integrations/express5');

const typeDefs = require('./src/schema');
const resolvers = require('./src/resolvers');
const pool = require('./src/db');

const PORT = 4000;

async function startApolloServer() {
    const app = express();
    const httpServer = http.createServer(app);

    const server = new ApolloServer({
        typeDefs,
        resolvers
    });

    await server.start();

    app.use(
        '/graphql',
        cors(),
        express.json(),
        expressMiddleware(server, {
            context: async () => ({
                pool: pool,
            }),
        }),
    );

    await new Promise((resolve) => httpServer.listen(PORT , resolve));

    console.log(`Server ready at http://localhost:${PORT}/graphql`);
    console.log(`GraphiQL/Explorer available at the same URL.`);
}

startApolloServer().catch(err => {
    console.error('Failed to start server:', err);
});