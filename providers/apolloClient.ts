import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    uri: 'http://localhost:4000/',
    headers: {
      'x-api-key': process.env.EXPO_PUBLIC_API_KEY || 'IH4V34ALLTH3POW3R4SK3WgurowoB',
    },
  }),
  cache: new InMemoryCache(),
});

export default client;