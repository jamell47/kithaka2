import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ToastProvider } from '../src/components';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ToastProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(home)" />
          <Stack.Screen name="project-details" />
          <Stack.Screen name="service-details" />
          <Stack.Screen name="gallery" />
          <Stack.Screen name="events" />
          <Stack.Screen name="announcements" />
          <Stack.Screen name="emergency" />
          <Stack.Screen name="about" />
          <Stack.Screen name="contact" />
          <Stack.Screen name="settings" />
        </Stack>
      </ToastProvider>
    </GestureHandlerRootView>
  );
}
