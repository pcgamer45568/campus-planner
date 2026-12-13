import { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { tasksRepo } from '../db/tasksRepo';
import { subjectsRepo } from '../db/subjectsRepo';
import { Priority, Subject } from '../types';
import { isValidDate } from '../utils/date';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { ChipGroup } from '../components/ChipGroup';

export default function TaskForm() {
  const db = useSQLiteContext();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const editing = !!id;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<Priority>('media');
  const [subjectId, setSubjectId] = useState<number | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    subjectsRepo.getAll(db).then(setSubjects);
    if (!id) return;
    tasksRepo.getById(db, Number(id)).then((t) => {
      if (!t) return;
      setTitle(t.title);
      setDescription(t.description ?? '');
      setDueDate(t.due_date);
      setPriority(t.priority);
      setSubjectId(t.subject_id);
    });
  }, [id, db]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (title.trim().length < 3) e.title = 'Mínimo 3 caracteres';
    if (!isValidDate(dueDate)) e.dueDate = 'Fecha inválida. Usa AAAA-MM-DD';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = async () => {
    if (!validate()) return;
    const data = {
      title: title.trim(),
      description: description.trim() || null,
      due_date: dueDate,
      priority,
      subject_id: subjectId,
    };
    if (editing) await tasksRepo.update(db, Number(id), data);
    else await tasksRepo.create(db, data);
    router.back();
  };

  const remove = async () => {
    await tasksRepo.remove(db, Number(id));
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: editing ? 'Editar tarea' : 'Nueva tarea' }} />
      <Input label="Título" value={title} onChangeText={setTitle} error={errors.title} />
      <Input label="Descripción (opcional)" value={description} onChangeText={setDescription} multiline />
      <Input label="Fecha de entrega" value={dueDate} onChangeText={setDueDate}
        placeholder="2026-12-15" keyboardType="numbers-and-punctuation" error={errors.dueDate} />
      <ChipGroup<Priority>
        label="Prioridad"
        options={[
          { label: 'Alta', value: 'alta', color: '#DC2626' },
          { label: 'Media', value: 'media', color: '#F59E0B' },
          { label: 'Baja', value: 'baja', color: '#10B981' },
        ]}
        value={priority}
        onChange={setPriority}
      />
      <ChipGroup<number | null>
        label="Materia"
        options={[
          { label: 'Ninguna', value: null, color: '#6B7280' },
          ...subjects.map((s) => ({ label: s.name, value: s.id as number | null, color: s.color })),
        ]}
        value={subjectId}
        onChange={setSubjectId}
      />
      <Button title={editing ? 'Guardar cambios' : 'Crear tarea'} onPress={save} />
      {editing && <Button title="Eliminar tarea" variant="danger" onPress={remove} />}
      <Button title="Cancelar" variant="ghost" onPress={() => router.back()} />
    </ScrollView>
  );
}
