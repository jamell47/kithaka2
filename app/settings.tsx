import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, spacing, typography, radius } from '../../src/theme';
import { Card, useToast } from '../../src/components';

export default function SettingsScreen() {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const toast = useToast();

  const settings = [
    { label: 'Dark Mode', value: darkMode, onToggle: setDarkMode, icon: 'moon' },
    { label: 'Notifications', value: notifications, onToggle: setNotifications, icon: 'notifications' },
  ];

  const handlePress = (title: string) => {
    if (title === 'Language') {
      toast('Presentation Mode: Language settings coming soon.');
    } else if (title === 'Privacy Policy') {
      toast('Presentation Mode: Privacy Policy coming soon.');
    } else if (title === 'Terms') {
      toast('Presentation Mode: Terms & Conditions coming soon.');
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <View style={styles.body}>
        <Card style={styles.card}>
          {settings.map((s) => (
            <View key={s.label} style={styles.row}>
              <View style={styles.rowLeft}>
                <Ionicons name={s.icon as any} size={22} color={colors.primary} />
                <Text style={styles.rowLabel}>{s.label}</Text>
              </View>
              <Switch value={s.value} onValueChange={s.onToggle} trackColor={{ false: colors.border, true: colors.primary }} />
            </View>
          ))}
        </Card>

        <Card style={styles.card}>
          {['Language', 'Privacy Policy', 'Terms'].map((item) => (
            <TouchableOpacity key={item} style={styles.row} onPress={() => handlePress(item)}>
              <View style={styles.rowLeft}>
                <Ionicons name="chevron-forward" size={20} color={colors.muted} />
                <Text style={styles.rowLabel}>{item}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.muted} />
            </TouchableOpacity>
          ))}
        </Card>

        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="information-circle" size={22} color={colors.primary} />
              <Text style={styles.rowLabel}>App Version</Text>
            </View>
            <Text style={styles.versionText}>1.0.0</Text>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg, paddingTop: 48, paddingBottom: spacing.md },
  backBtn: { padding: spacing.xs },
  headerTitle: { ...typography.h2, color: colors.text },
  body: { padding: spacing.lg, paddingBottom: 100 },
  card: { padding: spacing.md, marginBottom: spacing.md },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  rowLabel: { ...typography.body, color: colors.text },
  versionText: { ...typography.caption, color: colors.muted },
});
