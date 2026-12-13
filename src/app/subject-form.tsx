import { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { subjectsRepo } from '../db/subjectsRepo';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { ChipGroup } from '../components/ChipGroup';

const COLORS = ['#4F46E5', '#DC2626', '#10B981', '#F59E0B', '#0EA5E9', '#EC4899', '#8B5CF6'];

export default function SubjectForm() {
  const db = useSQLiteContext();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const editing = !!id;

  const [name, setName] = useState('');
  const [teacher, setTeacher] = useState('');
  const [room, setRoom] = useState('');
  const [color, setColor] = useState(COLORS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!id) return;
    subjectsRepo.getById(db, Number(id)).then((s) => {
      if (!s) return;
      setName(s.name);
      setTeacher(s.teacher ?? '');
      setRoom(s.room ?? '');
      setColor(s.color);
    });
  }, [id, db]);

  const save = async () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = 'Mínimo 2 caracteres';
    setErrors(e);
    if (Object.keys(e).length) return;

    const data = { name: name.trim(), teacher: teacher.trim() || null, room: room.trim() || null, color };
    if (editing) await subjectsRepo.update(db, Number(id), data);
    else await subjectsRepo.create(db, data);
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: editing ? 'Editar materia' : 'Nueva materia' }} />
      <Input label="Nombre" value={name} onChangeText={setName} error={errors.name} />
      <Input label="Profesor (opcional)" value={teacher} onChangeText={setTeacher} />
      <Input label="Salón (opcional)" value={room} onChangeText={setRoom} />
      <ChipGroup<string>
        label="Color"
        options={COLORS.map((c) => ({ label: '   ', value: c, color: c }))}
        value={color}
        onChange={setColor}
      />
      <Button title={editing ? 'Guardar cambios' : 'Crear materia'} onPress={save} />
      <Button title="Cancelar" variant="ghost" onPress={() => router.back()} />
    </ScrollView>
  );
}
