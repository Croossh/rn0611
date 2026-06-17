import { Clock3 } from 'lucide-react-native';
import { Text, View } from 'react-native';

import type { WorkShift } from '../types/scheduleTypes';

type WorkShiftRowProps = {
  shift: WorkShift;
};

const shiftStyle = {
  day: {
    badge: 'bg-[#E8F1FF]',
    label: '주간',
    text: 'text-[#2F80ED]',
  },
  evening: {
    badge: 'bg-[#E8F8EF]',
    label: '오후',
    text: 'text-[#219653]',
  },
  night: {
    badge: 'bg-[#FFF1E6]',
    label: '야간',
    text: 'text-[#D97706]',
  },
  off: {
    badge: 'bg-app-tab',
    label: '휴무',
    text: 'text-app-muted',
  },
} as const;

export function WorkShiftRow({ shift }: WorkShiftRowProps) {
  const style = shiftStyle[shift.shiftType];
  const hasWorkTime = shift.shiftType !== 'off';

  return (
    <View className="w-full flex-row items-center border-b border-app-border/60 py-3 last:border-b-0">
      <View className="h-10 w-10 items-center justify-center rounded-full bg-app-background">
        <Text className="text-sm font-black text-app-text">{shift.memberName.slice(0, 1)}</Text>
      </View>
      <View className="ml-3 min-w-0 flex-1">
        <View className="flex-row items-center gap-2">
          <Text className="text-base font-black text-app-text">{shift.memberName}</Text>
          <Text className="text-xs font-bold text-app-muted">{shift.role}</Text>
        </View>
        <View className="mt-1 flex-row items-center">
          {hasWorkTime ? <Clock3 color="#667085" size={13} /> : null}
          <Text className={`text-sm font-bold text-app-muted ${hasWorkTime ? 'ml-1' : ''}`}>
            {hasWorkTime ? `${shift.startTime} - ${shift.endTime}` : '근무 없음'}
          </Text>
        </View>
      </View>
      <View className={`rounded-md px-2.5 py-1.5 ${style.badge}`}>
        <Text className={`text-xs font-extrabold ${style.text}`}>{style.label}</Text>
      </View>
    </View>
  );
}
