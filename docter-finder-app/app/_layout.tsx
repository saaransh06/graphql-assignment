// app/_layout.tsx

import { Stack } from "expo-router";
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';

const client = new ApolloClient({
  uri: 'http://192.168.1.42:4000/graphql', 
  cache: new InMemoryCache()
});

export default function RootLayout() {
  return (
    
    <ApolloProvider client={client}>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Home" }} />
      </Stack>
    </ApolloProvider>
  );
}