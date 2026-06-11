import { StyleSheet, Text, View } from 'react-native';

import { colors, typography } from '../../../shared/styles/theme';
import { GroupCard } from '../components/GroupCard';
import { scheduleGroups } from '../data/mockScheduleData';

export function GroupsScreen() {
  return (
    <View>
      <Text style={styles.sectionTitle}>내 그룹</Text>
      <View style={styles.groupList}>
        {scheduleGroups.map((group) => (
          <GroupCard key={group.id} group={group} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: typography.black,
    marginBottom: 14,
  },
  groupList: {
    gap: 12,
  },
});
