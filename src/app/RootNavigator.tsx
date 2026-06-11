import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { CalendarScreen } from '../features/schedule/screens/CalendarScreen';
import { CreateScheduleScreen } from '../features/schedule/screens/CreateScheduleScreen';
import { GroupsScreen } from '../features/schedule/screens/GroupsScreen';
import { colors, radii, spacing, typography } from '../shared/styles/theme';
import type { ScheduleTabKey } from './navigationTypes';

const tabs: Array<{ key: ScheduleTabKey; label: string }> = [
  { key: 'calendar', label: '캘린더' },
  { key: 'groups', label: '그룹' },
  { key: 'create', label: '일정 추가' },
];

export function RootNavigator() {
  const [activeTab, setActiveTab] = useState<ScheduleTabKey>('calendar');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.app}>
        <View style={styles.header}>
          <View>
            <Text style={styles.kicker}>Shared Schedule</Text>
            <Text style={styles.title}>우리 일정</Text>
          </View>
          <TouchableOpacity style={styles.inviteButton} activeOpacity={0.8}>
            <Text style={styles.inviteButtonText}>초대</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tabs}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;

            return (
              <TouchableOpacity
                key={tab.key}
                style={[styles.tab, isActive && styles.activeTab]}
                activeOpacity={0.8}
                onPress={() => setActiveTab(tab.key)}
              >
                <Text style={[styles.tabText, isActive && styles.activeTabText]}>{tab.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          {activeTab === 'calendar' && <CalendarScreen />}
          {activeTab === 'groups' && <GroupsScreen />}
          {activeTab === 'create' && <CreateScheduleScreen />}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  app: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: 18,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  kicker: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: typography.bold,
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: typography.extraBold,
    lineHeight: 42,
  },
  inviteButton: {
    alignItems: 'center',
    backgroundColor: colors.text,
    borderRadius: radii.md,
    height: 42,
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  inviteButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: typography.extraBold,
  },
  tabs: {
    backgroundColor: colors.tabBackground,
    borderRadius: radii.md,
    flexDirection: 'row',
    gap: 4,
    marginBottom: 22,
    padding: 4,
  },
  tab: {
    alignItems: 'center',
    borderRadius: radii.sm,
    flex: 1,
    height: 42,
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: colors.white,
  },
  tabText: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: typography.extraBold,
  },
  activeTabText: {
    color: colors.text,
  },
  content: {
    paddingBottom: 34,
  },
});
