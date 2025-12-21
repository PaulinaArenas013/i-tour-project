import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import AsyncStorage from "@react-native-async-storage/async-storage";

const httpLink = createHttpLink({
  uri: process.env.EXPO_PUBLIC_API_URL_DEV || "http://192.168.1.65:4000/graphql",
});

const authLink = setContext(async (_, { headers }) => {
  const token = await AsyncStorage.getItem("userToken");

  return {
    headers: {
      ...headers,

      // ✅ API KEY (esto es lo que te falta)
      "x-api-key": process.env.EXPO_PUBLIC_API_KEY || "",

      // ✅ JWT si existe
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  };
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export default apolloClient;
