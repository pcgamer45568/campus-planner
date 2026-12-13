import { useCallback, useState } from 'react';
import { FlatList, View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { subjectsRepo } from '../../db/subjectsRepo';
import { Subject } from '../../types';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';

export default function Subjects() {
  const db = useSQLiteContext();
  const router = useRouter();
  const [subjects, setSubjects] = useState<Subject[]>([]);

  const load = useCallback(() => {
    subjectsRepo.getAll(db).then(setSubjects);
  }, [db]);
  useFocusEffect(load);

  const confirmDelete = (s: Subject) =>
    Alert.alert('Eliminar materia', `Se eliminará "${s.name}" y su horario. Las tareas quedarán sin materia.`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: async () => { await subjectsRepo.remove(db, s.id); load(); } },
    ]);

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#F3F4F6' }}>
      <FlatList
        data={subjects}
        keyExtractor={(s) => String(s.id)}
        ListEmptyComponent={<EmptyState message="Aún no hay materias" />}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push({ pathname: '/subject-form', params: { id: String(item.id) } })}
            onLongPress={() => confirmDelete(item)}
          >
            <View style={[styles.bar, { backgroundColor: item.color }]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>{item.teacher || 'Sin profesor'}{item.room ? ` · ${item.room}` : ''}</Text>
            </View>
          </Pressable>
        )}
      />
      <Text style={{ color: '#6B7280', fontSize: 12, textAlign: 'center' }}>Mantén presionada una materia para eliminarla</Text>
      <Button title="+ Nueva materia" onPress={() => router.push('/subject-form')} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: 12, backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, alignItems: 'center' },
  bar: { width: 6, alignSelf: 'stretch', borderRadius: 3 },
  name: { fontWeight: '700', fontSize: 16 },
  meta: { color: '#6B7280', marginTop: 2 },
});
