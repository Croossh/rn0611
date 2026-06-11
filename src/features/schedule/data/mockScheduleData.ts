import type { Schedule, ScheduleGroup } from '../types/scheduleTypes';

export const upcomingSchedules: Schedule[] = [
  {
    id: 1,
    title: '서비스 기획 회의',
    group: '프로젝트 A',
    date: '오늘',
    time: '14:00',
    color: '#2F80ED',
  },
  {
    id: 2,
    title: '저녁 약속',
    group: '친구들',
    date: '내일',
    time: '19:30',
    color: '#27AE60',
  },
  {
    id: 3,
    title: '주간 스터디',
    group: 'React Native',
    date: '토요일',
    time: '10:00',
    color: '#F2994A',
  },
];

export const scheduleGroups: ScheduleGroup[] = [
  { id: 1, name: '프로젝트 A', members: 5, schedules: 8, accent: '#2F80ED' },
  { id: 2, name: '친구들', members: 7, schedules: 4, accent: '#27AE60' },
  { id: 3, name: '가족', members: 4, schedules: 6, accent: '#EB5757' },
];
