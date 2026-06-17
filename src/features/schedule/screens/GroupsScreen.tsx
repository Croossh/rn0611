import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import { ko } from 'date-fns/locale';
import { Users } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';

import { Card } from '../../../shared/components/ui';
import { WorkShiftRow } from '../components/WorkShiftRow';
import { scheduleGroups, workShifts } from '../data/mockScheduleData';
import type { ShiftType, WorkShift } from '../types/scheduleTypes';

const initialDateISO = '2026-06-15';
const weekDays = ['일', '월', '화', '수', '목', '금', '토'];
const tableBorderColor = '#D3DBE8';
const headerHeight = 30;
const dateRowHeight = 28;
const memberRowHeight = 38;

const shiftTextColor: Record<ShiftType, string> = {
  day: '#101828',
  evening: '#1D4F8F',
  night: '#101828',
  off: '#EB5757',
};

const shiftCellTone: Record<ShiftType, string> = {
  day: '#FFF7C2',
  evening: '#EAF3FF',
  night: '#EEF0F3',
  off: '#FFF5F5',
};

type DisplayShift = {
  endTime?: string;
  shiftType: ShiftType;
  startTime?: string;
};

const formatShift = (shift: WorkShift): DisplayShift => ({
  endTime: shift.endTime,
  shiftType: shift.shiftType,
  startTime: shift.startTime,
});

const getPatternShift = (memberName: string, dayIndex: number): DisplayShift => {
  if (dayIndex === 0 || dayIndex === 6) {
    return { shiftType: 'off' };
  }

  if (memberName.startsWith('김')) {
    return dayIndex === 1 || dayIndex === 5
      ? { endTime: '06:00', shiftType: 'night', startTime: '21:00' }
      : { endTime: '17:30', shiftType: 'day', startTime: '08:30' };
  }

  if (memberName.startsWith('이')) {
    return dayIndex === 5
      ? { endTime: '17:00', shiftType: 'day', startTime: '11:00' }
      : { endTime: '18:00', shiftType: 'day', startTime: '09:00' };
  }

  if (memberName.startsWith('최')) {
    return dayIndex === 3
      ? { shiftType: 'off' }
      : { endTime: '18:00', shiftType: 'day', startTime: '09:00' };
  }

  if (memberName.startsWith('정')) {
    return dayIndex === 4
      ? { endTime: '07:00', shiftType: 'night', startTime: '22:00' }
      : { endTime: '18:00', shiftType: 'day', startTime: '09:00' };
  }

  return { endTime: '18:00', shiftType: 'day', startTime: '09:00' };
};

export function GroupsScreen() {
  const [selectedGroupId, setSelectedGroupId] = useState(scheduleGroups[0].id);
  const [selectedDateISO, setSelectedDateISO] = useState(initialDateISO);
  const selectedDate = parseISO(selectedDateISO);
  const [displayedMonth, setDisplayedMonth] = useState(startOfMonth(selectedDate));
  const { width: screenWidth } = useWindowDimensions();

  const selectedGroup = scheduleGroups.find((group) => group.id === selectedGroupId)!;
  const groupShifts = workShifts.filter((shift) => shift.groupId === selectedGroupId);
  const selectedDateShifts = groupShifts.filter((shift) =>
    isSameDay(parseISO(shift.dateISO), selectedDate),
  );
  const memberNames = useMemo(
    () => Array.from(new Set(groupShifts.map((shift) => shift.memberName))),
    [groupShifts],
  );
  const calendarWeeks = useMemo(() => {
    const monthStart = startOfMonth(displayedMonth);
    const monthEnd = endOfMonth(displayedMonth);
    const days = eachDayOfInterval({
      start: startOfWeek(monthStart, { weekStartsOn: 0 }),
      end: endOfWeek(monthEnd, { weekStartsOn: 0 }),
    });

    return Array.from({ length: Math.ceil(days.length / 7) }, (_, index) =>
      days.slice(index * 7, index * 7 + 7),
    );
  }, [displayedMonth]);

  const shiftByMemberAndDate = useMemo(() => {
    const map = new Map<string, WorkShift>();
    groupShifts.forEach((shift) => {
      map.set(`${shift.memberName}-${shift.dateISO}`, shift);
    });
    return map;
  }, [groupShifts]);

  const tableWidth = Math.min(Math.max(screenWidth - 18, 320), 426);
  const nameColumnWidth = Math.max(40, Math.min(48, tableWidth * 0.12));
  const dayColumnWidth = (tableWidth - nameColumnWidth) / 7;

  const selectDate = (date: Date) => {
    setSelectedDateISO(format(date, 'yyyy-MM-dd'));

    if (!isSameMonth(date, displayedMonth)) {
      setDisplayedMonth(startOfMonth(date));
    }
  };

  const selectGroup = (groupId: number) => {
    setSelectedGroupId(groupId);
    setSelectedDateISO(initialDateISO);
    setDisplayedMonth(startOfMonth(parseISO(initialDateISO)));
  };

  return (
    <View className="w-full">
      <View className="mb-3 flex-row items-end justify-between px-1">
        <View>
          <Text className="text-xs font-extrabold text-app-primaryDark">근무 그룹</Text>
          <Text className="mt-1 text-xl font-black text-app-text">{selectedGroup.name}</Text>
        </View>
        <View className="flex-row items-center rounded-full bg-white px-2.5 py-1.5">
          <Users color="#667085" size={15} />
          <Text className="ml-1 text-xs font-extrabold text-app-muted">
            {selectedGroup.members}명
          </Text>
        </View>
      </View>

      <View className="mb-3 flex-row gap-1.5 px-1">
        {scheduleGroups.map((group) => {
          const isSelected = group.id === selectedGroupId;

          return (
            <TouchableOpacity
              key={group.id}
              accessibilityLabel={`${group.name} 선택`}
              activeOpacity={0.82}
              className={`min-w-0 flex-1 rounded-lg border px-1.5 py-2 ${
                isSelected ? 'border-app-primary bg-app-primary' : 'border-app-border bg-white'
              }`}
              onPress={() => selectGroup(group.id)}
            >
              <Text
                className={`text-center text-[11px] font-extrabold ${
                  isSelected ? 'text-white' : 'text-app-text'
                }`}
                numberOfLines={1}
              >
                {group.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Card
        className="mb-4 items-center overflow-hidden border border-app-border shadow-sm"
        padding="none"
      >
        <View className="w-full flex-row items-end justify-between px-3 pb-2.5 pt-3.5">
          <Text className="text-[28px] font-black leading-[34px] text-app-text">
            {format(displayedMonth, 'yyyy. MM', { locale: ko })}
          </Text>
          <Text className="pb-1 text-[11px] font-extrabold text-app-muted">주차별 근무표</Text>
        </View>

        <View
          className="mb-3 overflow-hidden rounded-lg"
          style={{
            borderColor: tableBorderColor,
            borderWidth: 1,
            width: tableWidth,
          }}
        >
          <View className="flex-row bg-[#F2F5F9]">
            <View
              className="items-center justify-center"
              style={{
                borderBottomColor: tableBorderColor,
                borderBottomWidth: 1,
                borderRightColor: tableBorderColor,
                borderRightWidth: 1,
                height: headerHeight,
                width: nameColumnWidth,
              }}
            />
            {weekDays.map((day, index) => (
              <View
                key={day}
                className="items-center justify-center"
                style={{
                  borderBottomColor: tableBorderColor,
                  borderBottomWidth: 1,
                  borderRightColor:
                    index === weekDays.length - 1 ? 'transparent' : tableBorderColor,
                  borderRightWidth: index === weekDays.length - 1 ? 0 : 1,
                  height: headerHeight,
                  width: dayColumnWidth,
                }}
              >
                <Text
                  className={`text-[11px] font-black ${
                    index === 0
                      ? 'text-[#EB5757]'
                      : index === 6
                        ? 'text-[#2F80ED]'
                        : 'text-app-text'
                  }`}
                >
                  {day}
                </Text>
              </View>
            ))}
          </View>

          {calendarWeeks.map((week, weekIndex) => (
            <View key={format(week[0], 'yyyy-MM-dd')}>
              <View className="flex-row bg-white">
                <View
                  style={{
                    borderBottomColor: tableBorderColor,
                    borderBottomWidth: 1,
                    borderRightColor: tableBorderColor,
                    borderRightWidth: 1,
                    height: dateRowHeight,
                    width: nameColumnWidth,
                  }}
                />
                {week.map((day, dayIndex) => {
                  const isSelected = isSameDay(day, selectedDate);
                  const isCurrentMonth = isSameMonth(day, displayedMonth);

                  return (
                    <TouchableOpacity
                      key={format(day, 'yyyy-MM-dd')}
                      activeOpacity={0.82}
                      className={`items-end justify-center px-1 ${
                        isSelected ? 'bg-[#EAF3FF]' : 'bg-white'
                      }`}
                      onPress={() => selectDate(day)}
                      style={{
                        borderBottomColor: tableBorderColor,
                        borderBottomWidth: 1,
                        borderRightColor: dayIndex === 6 ? 'transparent' : tableBorderColor,
                        borderRightWidth: dayIndex === 6 ? 0 : 1,
                        height: dateRowHeight,
                        width: dayColumnWidth,
                      }}
                    >
                      <Text
                        className={`text-[10px] font-black ${
                          isCurrentMonth ? 'text-app-text' : 'text-app-muted/40'
                        }`}
                      >
                        {format(day, 'd')}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {memberNames.map((name, memberIndex) => (
                <View key={`${format(week[0], 'yyyy-MM-dd')}-${name}`} className="flex-row">
                  <View
                    className="justify-center bg-[#FBFCFE] px-1"
                    style={{
                      borderBottomColor:
                        weekIndex === calendarWeeks.length - 1 &&
                        memberIndex === memberNames.length - 1
                          ? 'transparent'
                          : tableBorderColor,
                      borderBottomWidth:
                        weekIndex === calendarWeeks.length - 1 &&
                        memberIndex === memberNames.length - 1
                          ? 0
                          : 1,
                      borderRightColor: tableBorderColor,
                      borderRightWidth: 1,
                      height: memberRowHeight,
                      width: nameColumnWidth,
                    }}
                  >
                    <Text
                      className="text-[9px] font-black leading-[11px] text-app-text"
                      numberOfLines={1}
                    >
                      {name.slice(0, 3)}
                    </Text>
                  </View>

                  {week.map((day, dayIndex) => {
                    const dateKey = format(day, 'yyyy-MM-dd');
                    const realShift = shiftByMemberAndDate.get(`${name}-${dateKey}`);
                    const displayShift = realShift
                      ? formatShift(realShift)
                      : getPatternShift(name, day.getDay());
                    const isSelected = isSameDay(day, selectedDate);
                    const isCurrentMonth = isSameMonth(day, displayedMonth);
                    const isLastRow =
                      weekIndex === calendarWeeks.length - 1 &&
                      memberIndex === memberNames.length - 1;

                    return (
                      <TouchableOpacity
                        key={`${name}-${dateKey}`}
                        activeOpacity={0.82}
                        className="items-center justify-center px-0.5"
                        onPress={() => selectDate(day)}
                        style={{
                          backgroundColor: isSelected
                            ? '#EAF3FF'
                            : isCurrentMonth
                              ? shiftCellTone[displayShift.shiftType]
                              : '#F8FAFC',
                          borderBottomColor: isLastRow ? 'transparent' : tableBorderColor,
                          borderBottomWidth: isLastRow ? 0 : 1,
                          borderRightColor: dayIndex === 6 ? 'transparent' : tableBorderColor,
                          borderRightWidth: dayIndex === 6 ? 0 : 1,
                          height: memberRowHeight,
                          width: dayColumnWidth,
                        }}
                      >
                        {displayShift.shiftType === 'off' ? (
                          <Text
                            className="text-[10px] font-black"
                            style={{ color: shiftTextColor.off }}
                          >
                            휴무
                          </Text>
                        ) : (
                          <View className="items-center justify-center">
                            <Text
                              className="text-[9px] font-black leading-[10px]"
                              style={{ color: shiftTextColor[displayShift.shiftType] }}
                            >
                              {displayShift.startTime}
                            </Text>
                            <Text
                              className="text-[9px] font-black leading-[10px]"
                              style={{ color: shiftTextColor[displayShift.shiftType] }}
                            >
                              {displayShift.endTime}
                            </Text>
                          </View>
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ))}
            </View>
          ))}
        </View>
      </Card>

      <View className="mb-2 flex-row items-end justify-between px-1">
        <View>
          <Text className="text-xs font-extrabold text-app-primaryDark">선택 날짜 근무</Text>
          <Text className="mt-1 text-xl font-black text-app-text">
            {format(selectedDate, 'M월 d일 EEEE', { locale: ko })}
          </Text>
        </View>
        <Text className="text-sm font-extrabold text-app-muted">{selectedDateShifts.length}명</Text>
      </View>

      {selectedDateShifts.length > 0 ? (
        <Card className="mb-6 border border-app-border" padding="sm">
          {selectedDateShifts.map((shift) => (
            <WorkShiftRow key={shift.id} shift={shift} />
          ))}
        </Card>
      ) : (
        <Card className="mb-6 items-center py-8" padding="sm" variant="muted">
          <Text className="text-base font-extrabold text-app-text">등록된 근무가 없습니다</Text>
          <Text className="mt-1 text-sm text-app-muted">다른 날짜나 그룹을 선택해보세요.</Text>
        </Card>
      )}
    </View>
  );
}
