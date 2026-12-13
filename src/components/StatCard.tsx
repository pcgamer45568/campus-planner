import { View, Text, StyleSheet } from 'react-native';

type Props = { label: string; value: number; color: string };

export function StatCard({ label, value, color }: Props) {
  return (
    <View style={[styles.card, { borderTopColor: color }]}>
      <Text style={[styles.value, { color }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 14, alignItems: 'center', borderTopWidth: 4 },
  value: { fontSize: 28, fontWeight: '800' },
  label: { color: '#6B7280', fontSize: 12, marginTop: 2 },
});
