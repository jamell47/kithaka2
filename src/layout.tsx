import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, spacing, typography } from '../src/theme';

const TABS = [
  { name: 'Home', icon: 'home', route: '/(home)/home' },
  { name: 'Projects', icon: 'construct', route: '/(home)/projects' },
  { name: 'Services', icon: 'grid', route: '/(home)/services' },
  { name: 'Profile', icon: 'person', route: '/(home)/profile' },
];

export function BottomTabs() {
  const router = useRouter();
  const [active, setActive] = useState('Home');

  const navigate = (tab: (typeof TABS)[number]) => {
    setActive(tab.name);
    router.push(tab.route as never);
  };

  return (
    <View style={styles.tabBar}>
      {TABS.map((tab) => {
        const isActive = active === tab.name;
        return (
          <TouchableOpacity
            key={tab.name}
            activeOpacity={0.7}
            onPress={() => navigate(tab)}
            style={styles.tabItem}
          >
            <Ionicons
              name={tab.icon as any}
              size={24}
              color={isActive ? colors.primary : colors.muted}
            />
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>{tab.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: spacing.sm,
    paddingBottom: 20,
  },
  tabItem: { alignItems: 'center', gap: 2 },
  tabLabel: { ...typography.caption, color: colors.muted, fontSize: 12 },
  tabLabelActive: { color: colors.primary, fontWeight: '600' },
});

