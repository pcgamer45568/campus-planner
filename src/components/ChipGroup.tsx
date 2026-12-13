import { View, Text, Pressable, StyleSheet } from 'react-native';

export type ChipOption<T> = { label: string; value: T; color?: string };

type Props<T> = {
  label?: string;
  options: ChipOption<T>[];
  value: T;
  onChange: (v: T) => void;
  error?: string;
};

export function ChipGroup<T extends string | number | null>({ label, options, value, onChange, error }: Props<T>) {
  return (
    <View style={{ marginBottom: 14 }}>
      {!!label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.row}>
        {options.map((o) => {
          const active = o.value === value;
          const bg = o.color ?? '#4F46E5';
          return (
            <Pressable
              key={String(o.value)}
              onPress={() => onChange(o.value)}
              style={[styles.chip, active ? { backgroundColor: bg, borderColor: bg } : { borderColor: '#D1D5DB' }]}
            >
              <Text style={{ color: active ? '#fff' : '#374151', fontWeight: '600' }}>{o.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontWeight: '600', marginBottom: 6, color: '#111827' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, backgroundColor: '#fff' },
  error: { color: '#DC2626', marginTop: 4, fontSize: 12 },
});
