import { Stack } from "expo-router";
import "react-native-reanimated";
import "../../global.css";

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="sign-in" options={{ headerShown: false }} />
      <Stack.Screen name="sign-up" options={{ headerShown: false }} />
        <Stack.Screen name="sign-up-form" options={{ headerShown: false }} />
      <Stack.Screen name="welcome-page" options={{ headerShown: false }} />
      <Stack.Screen name="onboarding-one" options={{ headerShown: false }} />
      <Stack.Screen name="onboarding-two" options={{ headerShown: false }} />
      <Stack.Screen name="onboarding-three" options={{ headerShown: false }} />
    </Stack>
  );
}
