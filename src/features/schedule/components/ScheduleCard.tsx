import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { colors, radii, typography } from '../../../shared/styles/theme';
import type { Schedule } from '../types/scheduleTypes';

type ScheduleCardProps = {
  schedule: Schedule;
};

export function ScheduleCard({ schedule }: ScheduleCardProps) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85}>
      <View style={[styles.marker, { backgroundColor: schedule.color }]} />
      <View style={styles.body}>
        <Text style={styles.title}>{schedule.title}</Text>
        <Text style={styles.meta}>{schedule.group}</Text>
      </View>
      <View style={styles.time}>
        <Text style={styles.date}>{schedule.date}</Text>
        <Text style={styles.hour}>{schedule.time}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    flexDirection: 'row',
    minHeight: 78,
    padding: 14,
  },
  marker: {
    borderRadius: 4,
    height: 50,
    marginRight: 14,
    width: 6,
  },
  body: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: typography.black,
  },
  meta: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: typography.bold,
    marginTop: 5,
  },
  time: {
    alignItems: 'flex-end',
    marginLeft: 12,
  },
  date: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: typography.extraBold,
  },
  hour: {
    color: colors.text,
    fontSize: 16,
    fontWeight: typography.black,
    marginTop: 4,
  },
});
