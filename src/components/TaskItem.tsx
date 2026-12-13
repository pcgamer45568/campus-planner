import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Task } from '../types';
import { todayStr } from '../utils/date';

type Props = { task: Task; onToggle: () => void; onPress: () => void; onDelete?: () => void };

const PRIORITY_COLOR = { alta: '#DC2626', media: '#F59E0B', baja: '#10B981' } as const;

export function TaskItem({ task, onToggle, onPress, onDelete }: Props) {
  const done = !!task.completed;
  const overdue = !done && task.due_date < todayStr();
  return (
    <Pressable style={styles.card} onPress={onPress} onLongPress={onDelete}>
      <Pressable onPress={onToggle} hitSlop={8} style={[styles.check, done && styles.checked]} />
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, done && styles.done]}>{task.title}</Text>
        <Text style={[styles.meta, overdue && { color: '#DC2626' }]}>
          {task.due_date}{overdue ? ' · vencida' : ''}
        </Text>
        {!!task.subject_name && (
          <View style={styles.subjectRow}>
            <View style={[styles.dot, { backgroundColor: task.subject_color ?? '#4F46E5' }]} />
            <Text style={styles.meta}>{task.subject_name}</Text>
          </View>
        )}
      </View>
      <View style={[styles.badge, { backgroundColor: PRIORITY_COLOR[task.priority] }]}>
        <Text style={styles.badgeText}>{task.priority}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, backgroundColor: '#fff', borderRadius: 12, marginBottom: 10 },
  check: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#4F46E5' },
  checked: { backgroundColor: '#4F46E5' },
  title: { fontWeight: '600', fontSize: 16 },
  done: { textDecorationLine: 'line-through', color: '#9CA3AF' },
  meta: { color: '#6B7280', marginTop: 2, fontSize: 12 },
  subjectRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
});
