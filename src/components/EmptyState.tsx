import { View, Text } from 'react-native';

export function EmptyState({ message }: { message: string }) {
  return (
    <View style={{ alignItems: 'center', marginTop: 40 }}>
      <Text style={{ fontSize: 40 }}>📭</Text>
      <Text style={{ color: '#6B7280', marginTop: 8 }}>{message}</Text>
    </View>
  );
}
