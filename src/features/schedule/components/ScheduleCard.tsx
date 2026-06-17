import { Text, TouchableOpacity, View } from 'react-native';

import type { Schedule } from '../types/scheduleTypes';

type ScheduleCardProps = {
  schedule: Schedule;
};

const markerClassByColor: Record<string, string> = {
  '#FFD91A': 'bg-[#FFD91A]',
  '#27AE60': 'bg-[#27AE60]',
  '#2F80ED': 'bg-[#2F80ED]',
  '#2F3033': 'bg-[#2F3033]',
  '#EB5757': 'bg-[#EB5757]',
  '#F2994A': 'bg-[#F2994A]',
};

export function ScheduleCard({ schedule }: ScheduleCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      className="min-h-[78px] w-full flex-row items-center rounded-lg bg-white p-3.5"
    >
      <View
        className={`mr-3.5 h-[50px] w-1.5 rounded ${
          markerClassByColor[schedule.color] ?? 'bg-app-primary'
        }`}
      />
      <View className="min-w-0 flex-1">
        <Text className="text-[17px] font-black text-app-text" numberOfLines={1}>
          {schedule.title}
        </Text>
        <Text className="mt-1 text-sm font-bold text-app-muted" numberOfLines={1}>
          {schedule.group}
        </Text>
      </View>
      <View className="ml-3 items-end">
        <Text className="text-[13px] font-extrabold text-app-textSecondary">{schedule.date}</Text>
        <Text className="mt-1 text-base font-black text-app-text">{schedule.time}</Text>
      </View>
    </TouchableOpacity>
  );
}
