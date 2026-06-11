import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { colors, radii, typography } from '../../../shared/styles/theme';
import type { ScheduleGroup } from '../types/scheduleTypes';

type GroupCardProps = {
  group: ScheduleGroup;
};

export function GroupCard({ group }: GroupCardProps) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85}>
      <View style={[styles.badge, { backgroundColor: group.accent }]}>
        <Text style={styles.badgeText}>{group.name.slice(0, 1)}</Text>
      </View>
      <Text style={styles.name}>{group.name}</Text>
      <Text style={styles.meta}>멤버 {group.members}명</Text>
      <Text style={styles.meta}>예정 일정 {group.schedules}개</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    minHeight: 138,
    padding: 18,
  },
  badge: {
    alignItems: 'center',
    borderRadius: radii.md,
    height: 42,
    justifyContent: 'center',
    marginBottom: 14,
    width: 42,
  },
  badgeText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: typography.black,
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: typography.black,
    marginBottom: 8,
  },
  meta: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: typography.bold,
    lineHeight: 21,
  },
});
