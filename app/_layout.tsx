// app/_layout.tsx
import { Stack } from 'expo-router';
import 'react-native-reanimated';
import '../global.css';

import * as eva from '@eva-design/eva';
import { ApplicationProvider } from '@ui-kitten/components';

export default function RootLayout() {
  return (
    <ApplicationProvider {...eva} theme={eva.light}>
      {/* Stack raíz: expo-router detecta automáticamente app/index.tsx */}
      <Stack screenOptions={{ headerShown: false }} />
    </ApplicationProvider>
  );
}
