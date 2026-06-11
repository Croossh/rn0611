export type Schedule = {
  id: number;
  title: string;
  group: string;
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
