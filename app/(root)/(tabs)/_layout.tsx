import { Stack } from 'expo-router';
import 'react-native-reanimated';
import '../../../global.css';

export default function Layout() {

  return (
      <Stack>
        <Stack.Screen name="explore" options={{ headerShown: false }}/>
        <Stack.Screen name="favorites" options={{ headerShown: false }} />
        <Stack.Screen name="home" options={{ headerShown: false }} />
        <Stack.Screen name="offers" options={{ headerShown: false }} />
        <Stack.Screen name="profile" options={{ headerShown: false }} />
      </Stack>
  );
}
