import { useEffect, useState } from 'react';
import { ScrollView, Text } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { scheduleRepo } from '../db/scheduleRepo';
import { subjectsRepo } from '../db/subjectsRepo';
import { Subject } from '../types';
import { WEEKDAYS, isValidTime } from '../utils/date';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { ChipGroup } from '../components/ChipGroup';

export default function ScheduleForm() {
  const db = useSQLiteContext();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const editing = !!id;

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [subjectId, setSubjectId] = useState<number | null>(null);
  const [weekday, setWeekday] = useState<number>(1);
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    subjectsRepo.getAll(db).then(setSubjects);
    if (!id) return;
    scheduleRepo.getById(db, Number(id)).then((c) => {
      if (!c) return;
      setSubjectId(c.subject_id);
      setWeekday(c.weekday);
      setStart(c.start_time);
      setEnd(c.end_time);
    });
  }, [id, db]);

  const save = async () => {
    const e: Record<string, string> = {};
    if (subjectId === null) e.subject = 'Selecciona una materia';
    if (!isValidTime(start)) e.start = 'Formato HH:MM (24 h)';
    if (!isValidTime(end)) e.end = 'Formato HH:MM (24 h)';
    if (!e.start && !e.end && end <= start) e.end = 'Debe ser posterior a la hora de inicio';
    setErrors(e);
    if (Object.keys(e).length) return;

    const data = { subject_id: subjectId as number, weekday, start_time: start, end_time: end };
    if (editing) await scheduleRepo.update(db, Number(id), data);
    else await scheduleRepo.create(db, data);
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: editing ? 'Editar clase' : 'Nueva clase' }} />
      {subjects.length === 0 ? (
        <Text style={{ marginBottom: 14 }}>Primero crea una materia en la pestaña "Materias".</Text>
      ) : (
        <ChipGroup<number | null>
          label="Materia"
          options={subjects.map((s) => ({ label: s.name, value: s.id as number | null, color: s.color }))}
          value={subjectId}
          onChange={setSubjectId}
          error={errors.subject}
        />
      )}
      <ChipGroup<number> label="Día" options={WEEKDAYS} value={weekday} onChange={setWeekday} />
      <Input label="Hora de inicio" value={start} onChangeText={setStart} placeholder="08:00" error={errors.start} />
      <Input label="Hora de fin" value={end} onChangeText={setEnd} placeholder="09:30" error={errors.end} />
      <Button title={editing ? 'Guardar cambios' : 'Agregar clase'} onPress={save} />
      <Button title="Cancelar" variant="ghost" onPress={() => router.back()} />
    </ScrollView>
  );
}
