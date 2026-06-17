import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';
import { ko } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { Button, Card, IconButton } from '../../../shared/components/ui';

const weekDays = ['일', '월', '화', '수', '목', '금', '토'];

type DayRenderMeta = {
  dateKey: string;
  isCurrentMonth: boolean;
  isSelected: boolean;
};

type MonthlyCalendarProps = {
  dayHeight?: number;
  displayedMonth: Date;
  markedDateKeys?: Set<string>;
  onDisplayedMonthChange: (month: Date) => void;
  onSelectDate: (date: Date) => void;
  renderDayContent?: (day: Date, meta: DayRenderMeta) => ReactNode;
  selectedDate: Date;
  subtitle?: string;
};

export function MonthlyCalendar({
  dayHeight = 104,
  displayedMonth,
  markedDateKeys = new Set(),
  onDisplayedMonthChange,
  onSelectDate,
  renderDayContent,
  selectedDate,
  subtitle,
}: MonthlyCalendarProps) {
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(displayedMonth);
    const monthEnd = endOfMonth(displayedMonth);

    return eachDayOfInterval({
      start: startOfWeek(monthStart, { weekStartsOn: 0 }),
      end: endOfWeek(monthEnd, { weekStartsOn: 0 }),
    });
  }, [displayedMonth]);

  const moveToToday = () => {
    const today = new Date();
    onDisplayedMonthChange(startOfMonth(today));
    onSelectDate(today);
  };

  return (
    <Card className="mb-4 border border-app-border shadow-sm" padding="sm">
      <View className="mb-3 flex-row items-center justify-between px-0.5">
        <Text className="text-[32px] font-black leading-[38px] text-app-text">
          {format(displayedMonth, 'yyyy. MM', { locale: ko })}
        </Text>
        <View className="flex-row items-center">
          <IconButton
            accessibilityLabel="이전 달"
            variant="ghost"
            onPress={() => onDisplayedMonthChange(subMonths(displayedMonth, 1))}
          >
            <ChevronLeft color="#344054" size={24} />
          </IconButton>
          <Button className="mx-0.5" size="sm" variant="surface" onPress={moveToToday}>
            오늘
          </Button>
          <IconButton
            accessibilityLabel="다음 달"
            variant="ghost"
            onPress={() => onDisplayedMonthChange(addMonths(displayedMonth, 1))}
          >
            <ChevronRight color="#344054" size={24} />
          </IconButton>
        </View>
      </View>

      {subtitle ? (
        <Text className="mb-2 px-0.5 text-xs font-bold text-app-muted">{subtitle}</Text>
      ) : null}

      <View className="mb-1 flex-row border-b border-app-border pb-1">
        {weekDays.map((day, index) => (
          <View key={day} className="h-7 flex-1 items-center justify-center">
            <Text
              className={`text-xs font-black ${
                index === 0 ? 'text-[#EB5757]' : index === 6 ? 'text-[#2F80ED]' : 'text-app-muted'
              }`}
            >
              {day}
            </Text>
          </View>
        ))}
      </View>

      <View className="flex-row flex-wrap">
        {calendarDays.map((day) => {
          const dateKey = format(day, 'yyyy-MM-dd');
          const isSelected = isSameDay(day, selectedDate);
          const isCurrentMonth = isSameMonth(day, displayedMonth);
          const isMarked = markedDateKeys.has(dateKey);

          return (
            <View
              key={dateKey}
              className="w-[14.2857%] border-b border-r border-app-border p-[2px]"
              style={{ height: dayHeight }}
            >
              <TouchableOpacity
                accessibilityLabel={`${format(day, 'yyyy년 M월 d일')} 선택`}
                activeOpacity={0.8}
                className={`h-full rounded-md ${isSelected ? 'bg-[#EAF3FF]' : ''}`}
                onPress={() => onSelectDate(day)}
                style={{
                  borderColor: isSelected ? '#2F80ED' : 'transparent',
                  borderWidth: isSelected ? 2 : 0,
                }}
              >
                {renderDayContent ? (
                  renderDayContent(day, { dateKey, isCurrentMonth, isSelected })
                ) : (
                  <View className="h-full items-center justify-center">
                    <Text
                      className={`text-sm font-extrabold ${
                        isSelected
                          ? 'text-app-primary'
                          : isCurrentMonth
                            ? 'text-app-text'
                            : 'text-app-muted/40'
                      }`}
                    >
                      {format(day, 'd')}
                    </Text>
                    {isMarked ? (
                      <View className="mt-1 h-1.5 w-1.5 rounded-full bg-app-primary" />
                    ) : (
                      <View className="mt-1 h-1.5 w-1.5" />
                    )}
                  </View>
                )}
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </Card>
  );
}
