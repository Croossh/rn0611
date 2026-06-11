import { StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, radii, typography } from '../../../shared/styles/theme';

type LabeledInputProps = {
  label: string;
  placeholder: string;
  multiline?: boolean;
};

export function LabeledInput({ label, placeholder, multiline }: LabeledInputProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.multilineInput]}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        multiline={multiline}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: 16,
  },
  fieldLabel: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: typography.extraBold,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.inputBackground,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14,
  },
  multilineInput: {
    minHeight: 96,
    paddingTop: 13,
    textAlignVertical: 'top',
  },
});
