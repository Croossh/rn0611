import { StatusBar } from 'expo-status-bar';
import { Menu, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';

import { workShiftDefinitions } from '../features/schedule/data/mockScheduleData';
import { CalendarScreen } from '../features/schedule/screens/CalendarScreen';
import { CreateScheduleScreen } from '../features/schedule/screens/CreateScheduleScreen';
import { GroupsScreen } from '../features/schedule/screens/GroupsScreen';
import {
  FloatingActionButton,
  IconButton,
  Screen,
  SideSheet,
  TabButton,
} from '../shared/components/ui';
import type { ScheduleTabKey } from './navigationTypes';

const tabs: Array<{ key: ScheduleTabKey; label: string }> = [
  { key: 'calendar', label: '나의근무' },
  { key: 'groups', label: '그룹' },
];

const menuItems = ['프로필', '알림 설정', '초대 코드 관리', '앱 설정'];

const getReadableTime = (startTime: string, endTime: string) =>
  startTime && endTime ? `${startTime} - ${endTime}` : '근무 없음';

export function RootNavigator() {
  const [activeTab, setActiveTab] = useState<ScheduleTabKey>('calendar');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCreatingSchedule, setIsCreatingSchedule] = useState(false);
  const [selectedDateISO, setSelectedDateISO] = useState('2026-06-15');

  if (isCreatingSchedule) {
    return (
      <CreateScheduleScreen
        selectedDateISO={selectedDateISO}
        onBack={() => setIsCreatingSchedule(false)}
      />
    );
  }

  return (
    <SafeAreaView className="min-h-screen w-full flex-1 items-center bg-app-background">
      <StatusBar style="dark" />
      <Screen>
        <View className="mb-5 flex-row items-center justify-between">
          <View className="min-w-0 flex-1 pr-3">
            <Text className="text-xs font-bold text-app-muted">Shared Schedule</Text>
            <Text className="text-[30px] font-extrabold leading-[36px] text-app-text">
              우리 일정
            </Text>
          </View>
          <IconButton
            accessibilityLabel="메뉴 열기"
            variant="ghost"
            onPress={() => setIsMenuOpen(true)}
          >
            <Menu color="#101828" size={26} strokeWidth={2.5} />
          </IconButton>
        </View>

        <View className="mb-3 w-full flex-row rounded-lg bg-app-tab p-1">
          {tabs.map((tab) => (
            <TabButton
              key={tab.key}
              accessibilityLabel={`${tab.label} 탭`}
              active={activeTab === tab.key}
              onPress={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </TabButton>
          ))}
        </View>

        <ScrollView
          className="w-full"
          showsVerticalScrollIndicator={false}
          contentContainerClassName="pb-24"
        >
          {activeTab === 'calendar' && (
            <CalendarScreen
              selectedDateISO={selectedDateISO}
              onSelectedDateChange={setSelectedDateISO}
            />
          )}
          {activeTab === 'groups' && <GroupsScreen />}
        </ScrollView>

        {activeTab === 'calendar' ? (
          <FloatingActionButton
            accessibilityLabel="일정 추가"
            onPress={() => setIsCreatingSchedule(true)}
          >
            <Plus color="#FFFFFF" size={28} strokeWidth={2.5} />
          </FloatingActionButton>
        ) : null}
      </Screen>

      <SideSheet title="메뉴" visible={isMenuOpen} onClose={() => setIsMenuOpen(false)}>
        <View className="gap-5">
          <View>
            <Text className="mb-3 text-sm font-black text-app-primaryDark">근무 정의</Text>
            <View className="gap-2">
              {workShiftDefinitions.map((definition) => (
                <View
                  key={definition.id}
                  className="flex-row items-center rounded-lg border border-app-border bg-white p-3"
                >
                  <View
                    className="h-9 w-9 items-center justify-center rounded-md"
                    style={{ backgroundColor: definition.color }}
                  >
                    <Text className="font-black" style={{ color: definition.textColor }}>
                      {definition.code}
                    </Text>
                  </View>
                  <View className="ml-3">
                    <Text className="text-base font-black text-app-text">{definition.name}</Text>
                    <Text className="text-xs font-bold text-app-muted">
                      {getReadableTime(definition.startTime, definition.endTime)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View>
            <Text className="mb-3 text-sm font-black text-app-primaryDark">설정</Text>
            <View className="gap-2">
              {menuItems.map((item) => (
                <View key={item} className="rounded-lg bg-app-background px-4 py-3">
                  <Text className="text-base font-extrabold text-app-text">{item}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </SideSheet>
    </SafeAreaView>
  );
}
