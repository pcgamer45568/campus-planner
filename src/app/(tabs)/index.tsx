import { useCallback, useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { tasksRepo } from '../../db/tasksRepo';
import { Task } from '../../types';
import { StatCard } from '../../components/StatCard';
import { TaskItem } from '../../components/TaskItem';
import { EmptyState } from '../../components/EmptyState';
import { Button } from '../../components/Button';

export default function Dashboard() {
  const db = useSQLiteContext();
  const router = useRouter();
  const [stats, setStats] = useState({ pending: 0, overdue: 0, today: 0 });
  const [upcoming, setUpcoming] = useState<Task[]>([]);

  const load = useCallback(() => {
    (async () => {
      setStats(await tasksRepo.stats(db));
      setUpcoming(await tasksRepo.getUpcoming(db, 5));
    })();
  }, [db]);
  useFocusEffect(load);

  return (
    <ScrollView style={{ backgroundColor: '#F3F4F6' }} contentContainerStyle={{ padding: 16 }}>
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
        <StatCard label="Pendientes" value={stats.pending} color="#4F46E5" />
        <StatCard label="Para hoy" value={stats.today} color="#F59E0B" />
        <StatCard label="Vencidas" value={stats.overdue} color="#DC2626" />
      </View>

      <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 10 }}>Próximas entregas</Text>
      {upcoming.length === 0 ? (
        <EmptyState message="No tienes tareas pendientes" />
      ) : (
        upcoming.map((t) => (
          <TaskItem
            key={t.id}
            task={t}
            onToggle={async () => { await tasksRepo.toggle(db, t.id); load(); }}
            onPress={() => router.push({ pathname: '/task-form', params: { id: String(t.id) } })}
          />
        ))
      )}
      <Button title="+ Nueva tarea" onPress={() => router.push('/task-form')} />
    </ScrollView>
  );
}
