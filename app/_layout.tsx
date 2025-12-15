import { ApolloProvider } from "@apollo/client/react";
import * as eva from "@eva-design/eva";
import { ApplicationProvider } from "@ui-kitten/components";
import { Stack } from "expo-router";
import client from "@/providers/apolloClient";

export default function RootLayout() {
  return (
    <ApolloProvider client={client}>
      <ApplicationProvider {...eva} theme={eva.light}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name='(root)' />
        </Stack>
      </ApplicationProvider>
    </ApolloProvider>
  );
}