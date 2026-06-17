import { format, isSameMonth, parseISO, startOfMonth } from 'date-fns';
import { ko } from 'date-fns/locale';
import { useMemo, useState } from 'react';
import { Modal, Pressable, Text, TouchableOpacity, View } from 'react-native';

import { Button, Card } from '../../../shared/components/ui';
import { MonthlyCalendar } from '../components/MonthlyCalendar';
import { personalWorkAssignments, workShiftDefinitions } from '../data/mockScheduleData';
import type { PersonalWorkAssignment, WorkShiftDefinition } from '../types/scheduleTypes';

type CalendarScreenProps = {
  onSelectedDateChange: (dateISO: string) => void;
  selectedDateISO: string;
};

const getReadableTime = (definition: WorkShiftDefinition) =>
  definition.shiftType === 'off' ? '근무 없음' : `${definition.startTime} - ${definition.endTime}`;

export function CalendarScreen({ onSelectedDateChange, selectedDateISO }: CalendarScreenProps) {
  const selectedDate = parseISO(selectedDateISO);
  const [displayedMonth, setDisplayedMonth] = useState(startOfMonth(selectedDate));
  const [assignments, setAssignments] = useState<PersonalWorkAssignment[]>(personalWorkAssignments);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isDefinitionPickerOpen, setIsDefinitionPickerOpen] = useState(false);

  const assignmentsByDate = useMemo(() => {
    const map = new Map<string, PersonalWorkAssignment>();
    assignments.forEach((assignment) => {
      map.set(assignment.dateISO, assignment);
    });
    return map;
  }, [assignments]);

  const definitionsById = useMemo(() => {
    const map = new Map<string, WorkShiftDefinition>();
    workShiftDefinitions.forEach((definition) => {
      map.set(definition.id, definition);
    });
    return map;
  }, []);

  const selectedAssignment = assignmentsByDate.get(selectedDateISO);
  const selectedDefinition = selectedAssignment
    ? definitionsById.get(selectedAssignment.definitionId)
    : undefined;
  const markedDateKeys = new Set(assignments.map((assignment) => assignment.dateISO));

  const selectDate = (date: Date) => {
    onSelectedDateChange(format(date, 'yyyy-MM-dd'));

    if (!isSameMonth(date, displayedMonth)) {
      setDisplayedMonth(startOfMonth(date));
    }

    if (isEditMode) {
      setIsDefinitionPickerOpen(true);
    }
  };

  const applyDefinition = (definition: WorkShiftDefinition) => {
    setAssignments((currentAssignments) => {
      const nextAssignments = currentAssignments.filter(
        (assignment) => assignment.dateISO !== selectedDateISO,
      );
      return [
        ...nextAssignments,
        {
          id: Date.now(),
          dateISO: selectedDateISO,
          definitionId: definition.id,
        },
      ];
    });
    setIsDefinitionPickerOpen(false);
  };

  return (
    <View className="w-full">
      <View className="mb-2 flex-row justify-end">
        <Button
          size="sm"
          variant={isEditMode ? 'primary' : 'surface'}
          onPress={() => setIsEditMode((current) => !current)}
        >
          {isEditMode ? '편집중' : '근무 편집'}
        </Button>
      </View>

      <MonthlyCalendar
        dayHeight={104}
        displayedMonth={displayedMonth}
        markedDateKeys={markedDateKeys}
        selectedDate={selectedDate}
        subtitle={isEditMode ? '날짜를 누르면 근무 선택창이 열립니다' : undefined}
        onDisplayedMonthChange={setDisplayedMonth}
        onSelectDate={selectDate}
        renderDayContent={(day, { dateKey, isCurrentMonth }) => {
          const assignment = assignmentsByDate.get(dateKey);
          const definition = assignment ? definitionsById.get(assignment.definitionId) : undefined;

          return (
            <View className="h-full items-center px-1 py-1.5">
              <Text
                className={`text-[11px] font-black ${
                  isCurrentMonth ? 'text-app-textSecondary' : 'text-app-muted/40'
                }`}
              >
                {format(day, 'd')}
              </Text>

              {definition ? (
                <View
                  className="mt-2 items-center justify-center self-center rounded-md"
                  style={{
                    backgroundColor: definition.color,
                    borderColor: definition.shiftType === 'off' ? '#E5E7EB' : definition.color,
                    borderWidth: definition.shiftType === 'off' ? 1 : 0,
                    height: 32,
                    width: 32,
                  }}
                >
                  <Text className="text-sm font-black" style={{ color: definition.textColor }}>
                    {definition.code}
                  </Text>
                </View>
              ) : (
                <View className="mt-2 self-center" style={{ height: 32, width: 32 }} />
              )}

              {assignment?.memo ? (
                <Text
                  className="mt-1.5 max-w-full rounded-sm bg-[#EAF3FF] px-0.5 text-[7px] font-bold leading-[9px] text-[#2F80ED]"
                  numberOfLines={1}
                >
                  {assignment.memo}
                </Text>
              ) : null}
            </View>
          );
        }}
      />

      <View className="mb-2 flex-row items-end justify-between px-1">
        <View>
          <Text className="text-xs font-extrabold text-app-primaryDark">선택 날짜</Text>
          <Text className="mt-1 text-xl font-black text-app-text">
            {format(selectedDate, 'M월 d일 EEEE', { locale: ko })}
          </Text>
        </View>
        <Text className="text-sm font-extrabold text-app-muted">
          {selectedDefinition ? selectedDefinition.name : '미배치'}
        </Text>
      </View>

      <Card className="mb-6 border border-app-border" padding="sm">
        {selectedDefinition ? (
          <View className="flex-row items-center">
            <View
              className="h-12 w-14 items-center justify-center rounded-md"
              style={{ backgroundColor: selectedDefinition.color }}
            >
              <Text className="text-lg font-black" style={{ color: selectedDefinition.textColor }}>
                {selectedDefinition.code}
              </Text>
            </View>
            <View className="ml-3 min-w-0 flex-1">
              <Text className="text-lg font-black text-app-text">
                {selectedDefinition.name} 근무
              </Text>
              <Text className="mt-1 text-sm font-bold text-app-muted">
                {getReadableTime(selectedDefinition)}
              </Text>
            </View>
          </View>
        ) : (
          <View className="items-center py-4">
            <Text className="text-base font-extrabold text-app-text">배치된 근무가 없습니다</Text>
            <Text className="mt-1 text-sm text-app-muted">
              근무 편집을 켠 뒤 날짜를 눌러 배치하세요.
            </Text>
          </View>
        )}
      </Card>

      <Modal
        animationType="fade"
        transparent
        visible={isDefinitionPickerOpen}
        onRequestClose={() => setIsDefinitionPickerOpen(false)}
      >
        <View className="flex-1 justify-end bg-black/35">
          <Pressable className="flex-1" onPress={() => setIsDefinitionPickerOpen(false)} />
          <View className="rounded-t-2xl bg-white px-4 pb-8 pt-5">
            <Text className="text-xl font-black text-app-text">
              {format(selectedDate, 'M월 d일')} 근무 선택
            </Text>
            <Text className="mt-1 text-sm font-bold text-app-muted">
              선택한 근무가 날짜에 바로 배치됩니다.
            </Text>

            <View className="mt-4 gap-2">
              {workShiftDefinitions.map((definition) => (
                <TouchableOpacity
                  key={definition.id}
                  activeOpacity={0.84}
                  className="flex-row items-center rounded-lg border border-app-border bg-white p-3"
                  onPress={() => applyDefinition(definition)}
                >
                  <View
                    className="h-11 w-11 items-center justify-center rounded-md"
                    style={{ backgroundColor: definition.color }}
                  >
                    <Text className="font-black" style={{ color: definition.textColor }}>
                      {definition.code}
                    </Text>
                  </View>
                  <View className="ml-3 min-w-0 flex-1">
                    <Text className="text-base font-black text-app-text">{definition.name}</Text>
                    <Text className="mt-0.5 text-sm font-bold text-app-muted">
                      {getReadableTime(definition)}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
