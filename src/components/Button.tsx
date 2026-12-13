import { Pressable, Text, StyleSheet } from 'react-native';

type Props = { title: string; onPress: () => void; variant?: 'primary' | 'danger' | 'ghost' };

export function Button({ title, onPress, variant = 'primary' }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.btn, styles[variant], pressed && { opacity: 0.8 }]}>
      <Text style={[styles.text, variant === 'ghost' && { color: '#4F46E5' }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 8 },
  primary: { backgroundColor: '#4F46E5' },
  danger: { backgroundColor: '#DC2626' },
  ghost: { backgroundColor: 'transparent' },
  text: { color: '#fff', fontWeight: '700' },
});
