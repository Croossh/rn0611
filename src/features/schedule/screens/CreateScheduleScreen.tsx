import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { colors, radii, typography } from '../../../shared/styles/theme';
import { LabeledInput } from '../components/LabeledInput';

export function CreateScheduleScreen() {
  return (
    <View>
      <Text style={styles.sectionTitle}>새 일정</Text>
      <View style={styles.form}>
        <LabeledInput label="일정 이름" placeholder="예: 주간 회의" />
        <LabeledInput label="그룹" placeholder="공유할 그룹 선택" />
        <LabeledInput label="날짜" placeholder="2026.06.11" />
        <LabeledInput label="시간" placeholder="14:00" />
        <LabeledInput label="메모" placeholder="준비물이나 장소를 적어두세요" multiline />

        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.86}>
          <Text style={styles.primaryButtonText}>일정 저장</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: typography.black,
    marginBottom: 14,
  },
  form: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: 18,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    height: 52,
    justifyContent: 'center',
    marginTop: 4,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: typography.black,
  },
});
