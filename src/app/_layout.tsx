import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { migrateDb } from '../db/database';

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="campus.db" onInit={migrateDb}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="task-form" options={{ presentation: 'modal' }} />
        <Stack.Screen name="subject-form" options={{ presentation: 'modal' }} />
        <Stack.Screen name="schedule-form" options={{ presentation: 'modal' }} />
      </Stack>
    </SQLiteProvider>
  );
}
