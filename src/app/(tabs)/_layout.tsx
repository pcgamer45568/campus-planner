import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const icon = (name: keyof typeof Ionicons.glyphMap) =>
  ({ color, size }: { color: string; size: number }) => <Ionicons name={name} size={size} color={color} />;

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#4F46E5' }}>
      <Tabs.Screen name="index" options={{ title: 'Inicio', tabBarIcon: icon('home') }} />
      <Tabs.Screen name="tasks" options={{ title: 'Tareas', tabBarIcon: icon('checkbox') }} />
      <Tabs.Screen name="subjects" options={{ title: 'Materias', tabBarIcon: icon('book') }} />
      <Tabs.Screen name="schedule" options={{ title: 'Horario', tabBarIcon: icon('calendar') }} />
    </Tabs>
  );
}
