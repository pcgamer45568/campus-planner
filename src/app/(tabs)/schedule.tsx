import { useCallback, useState } from 'react';
import { FlatList, View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { scheduleRepo } from '../../db/scheduleRepo';
import { ScheduleItem } from '../../types';
import { WEEKDAYS } from '../../utils/date';
import { ChipGroup } from '../../components/ChipGroup';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';

const todayWeekday = () => { const d = new Date().getDay(); return d === 0 ? 7 : d; };

export default function Schedule() {
  const db = useSQLiteContext();
  const router = useRouter();
  const [day, setDay] = useState<number>(todayWeekday());
  const [items, setItems] = useState<ScheduleItem[]>([]);

  const load = useCallback(() => {
    scheduleRepo.getByDay(db, day).then(setItems);
  }, [db, day]);
  useFocusEffect(load);

  const confirmDelete = (id: number) =>
    Alert.alert('Eliminar clase', '¿Quitar esta clase del horario?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: async () => { await scheduleRepo.remove(db, id); load(); } },
    ]);

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#F3F4F6' }}>
      <ChipGroup<number> options={WEEKDAYS} value={day} onChange={setDay} />
      <FlatList
        data={items}
        keyExtractor={(i) => String(i.id)}
        ListEmptyComponent={<EmptyState message="Sin clases este día" />}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push({ pathname: '/schedule-form', params: { id: String(item.id) } })}
            onLongPress={() => confirmDelete(item.id)}
          >
            <View style={[styles.bar, { backgroundColor: item.subject_color }]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.subject_name}</Text>
              <Text style={styles.meta}>{item.start_time} – {item.end_time}{item.room ? ` · ${item.room}` : ''}</Text>
            </View>
          </Pressable>
        )}
      />
      <Button title="+ Agregar clase" onPress={() => router.push('/schedule-form')} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: 12, backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, alignItems: 'center' },
  bar: { width: 6, alignSelf: 'stretch', borderRadius: 3 },
  name: { fontWeight: '700', fontSize: 16 },
  meta: { color: '#6B7280', marginTop: 2 },
});
