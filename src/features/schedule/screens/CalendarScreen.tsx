import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, typography } from '../../../shared/styles/theme';
import { ScheduleCard } from '../components/ScheduleCard';
import { upcomingSchedules } from '../data/mockScheduleData';

export function CalendarScreen() {
  return (
    <View>
      <View style={styles.summaryPanel}>
        <Text style={styles.panelLabel}>이번 주 일정</Text>
        <Text style={styles.panelValue}>12개</Text>
        <Text style={styles.panelDescription}>공유 그룹 3곳에서 예정된 일정을 모았어요.</Text>
      </View>

      <Text style={styles.sectionTitle}>다가오는 일정</Text>
      <View style={styles.scheduleList}>
        {upcomingSchedules.map((schedule) => (
          <ScheduleCard key={schedule.id} schedule={schedule} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  summaryPanel: {
    backgroundColor: colors.highlight,
    borderRadius: radii.md,
    marginBottom: 26,
    padding: 20,
  },
  panelLabel: {
    color: colors.primaryDark,
    fontSize: 14,
    fontWeight: typography.extraBold,
  },
  panelValue: {
    color: colors.text,
    fontSize: 38,
    fontWeight: typography.black,
    marginTop: 6,
  },
  panelDescription: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 4,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: typography.black,
    marginBottom: 14,
  },
  scheduleList: {
    gap: 12,
  },
});
