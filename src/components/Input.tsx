import { View, Text, TextInput, TextInputProps, StyleSheet } from 'react-native';

type Props = TextInputProps & { label: string; error?: string };

export function Input({ label, error, style, ...rest }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, !!error && styles.inputError, rest.multiline && { minHeight: 80, textAlignVertical: 'top' }, style]}
        placeholderTextColor="#9CA3AF"
        {...rest}
      />
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 14 },
  label: { fontWeight: '600', marginBottom: 6, color: '#111827' },
  input: { borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 10, padding: 12, backgroundColor: '#fff' },
  inputError: { borderColor: '#DC2626' },
  error: { color: '#DC2626', marginTop: 4, fontSize: 12 },
});
