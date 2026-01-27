import { ApolloProvider } from "@apollo/client/react";
import * as eva from "@eva-design/eva";
import { ApplicationProvider, IconRegistry } from "@ui-kitten/components";
import { Stack } from "expo-router";
import client from "@/providers/apolloClient";
import { EvaIconsPack } from "@ui-kitten/eva-icons";

export default function RootLayout() {
  return (
    <ApolloProvider client={client}>
      <IconRegistry icons={EvaIconsPack} />
      <ApplicationProvider {...eva} theme={eva.light}>
        <Stack screenOptions={{ headerShown: false }}></Stack>
      </ApplicationProvider>
    </ApolloProvider>
  );
}
