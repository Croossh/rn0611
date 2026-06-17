export type Schedule = {
  id: number;
  title: string;
  group: string;
  dateISO: string;
  date: string;
  time: string;
  color: string;
};

export type ScheduleGroup = {
  id: number;
  name: string;
  members: number;
  schedules: number;
  accent: string;
};

export type ShiftType = 'day' | 'evening' | 'night' | 'off';

export type WorkShiftDefinition = {
  id: string;
  name: string;
  code: string;
  startTime: string;
  endTime: string;
  shiftType: ShiftType;
  color: string;
  textColor: string;
};

export type PersonalWorkAssignment = {
  id: number;
  dateISO: string;
  definitionId: string;
  memo?: string;
};

export type WorkShift = {
  id: number;
  groupId: number;
  memberName: string;
  role: string;
  dateISO: string;
  startTime: string;
  endTime: string;
  shiftType: ShiftType;
};
