import { Text, TouchableOpacity, View } from 'react-native';

import type { ScheduleGroup } from '../types/scheduleTypes';

type GroupCardProps = {
  group: ScheduleGroup;
};

const badgeClassByColor: Record<string, string> = {
  '#27AE60': 'bg-[#27AE60]',
  '#2F80ED': 'bg-[#2F80ED]',
  '#EB5757': 'bg-[#EB5757]',
};

export function GroupCard({ group }: GroupCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      className="min-h-[138px] w-full rounded-lg bg-white p-[18px]"
    >
      <View
        className={`mb-3.5 h-[42px] w-[42px] items-center justify-center rounded-lg ${
          badgeClassByColor[group.accent]
        }`}
      >
        <Text className="text-lg font-black text-white">{group.name.slice(0, 1)}</Text>
      </View>
      <Text className="mb-2 text-lg font-black text-app-text">{group.name}</Text>
      <Text className="text-sm font-bold leading-[21px] text-app-muted">
        멤버 {group.members}명
      </Text>
      <Text className="text-sm font-bold leading-[21px] text-app-muted">
        예정 일정 {group.schedules}개
      </Text>
    </TouchableOpacity>
  );
}
