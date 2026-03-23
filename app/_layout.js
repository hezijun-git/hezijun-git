import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { MemoProvider } from '../src/context/MemoContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <MemoProvider>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: '#f7f1e8',
            },
            headerShadowVisible: false,
            headerTintColor: '#2c241d',
            headerTitleStyle: {
              fontWeight: '700',
            },
            contentStyle: {
              backgroundColor: '#fffaf2',
            },
          }}
        />
      </MemoProvider>
    </SafeAreaProvider>
  );
}
