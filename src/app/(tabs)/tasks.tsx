import { useCallback, useState } from 'react';
import { FlatList, View, Alert } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { tasksRepo } from '../../db/tasksRepo';
import { Task } from '../../types';
import { TaskItem } from '../../components/TaskItem';
import { Button } from '../../components/Button';
import { ChipGroup } from '../../components/ChipGroup';
import { EmptyState } from '../../components/EmptyState';

type Filter = 'todas' | 'pendientes' | 'completadas';

export default function Tasks() {
  const db = useSQLiteContext();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>('pendientes');

  const load = useCallback(() => {
    tasksRepo.getAll(db).then(setTasks);
  }, [db]);
  useFocusEffect(load);

  const confirmDelete = (id: number) =>
    Alert.alert('Eliminar tarea', '¿Seguro que deseas eliminarla?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: async () => { await tasksRepo.remove(db, id); load(); } },
    ]);

  const visible = tasks.filter((t) =>
    filter === 'todas' ? true : filter === 'pendientes' ? !t.completed : !!t.completed
  );

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#F3F4F6' }}>
      <ChipGroup<Filter>
        options={[
          { label: 'Pendientes', value: 'pendientes' },
          { label: 'Completadas', value: 'completadas' },
          { label: 'Todas', value: 'todas' },
        ]}
        value={filter}
        onChange={setFilter}
      />
      <FlatList
        data={visible}
        keyExtractor={(t) => String(t.id)}
        ListEmptyComponent={<EmptyState message="Sin tareas en esta vista" />}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={async () => { await tasksRepo.toggle(db, item.id); load(); }}
            onPress={() => router.push({ pathname: '/task-form', params: { id: String(item.id) } })}
            onDelete={() => confirmDelete(item.id)}
          />
        )}
      />
      <Button title="+ Nueva tarea" onPress={() => router.push('/task-form')} />
    </View>
  );
}
