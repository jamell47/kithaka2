import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../src/theme';
import { SectionTitle, Card } from '../../src/components';
import { announcements } from '../../src/data';

export default function AnnouncementsScreen() {
  const router = useRouter();

  const categoryColors: any = {
    Governance: colors.primary,
    Infrastructure: colors.accent,
    Health: colors.success,
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.primary, '#1e40af']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.secondary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Announcements</Text>
      </LinearGradient>

      <View style={styles.body}>
        {announcements.map((a) => (
          <Card key={a.id} style={styles.card}>
            <View style={styles.categoryRow}>
              <View style={[styles.categoryBadge, { backgroundColor: categoryColors[a.category] + '15' }]}>
                <View style={[styles.categoryDot, { backgroundColor: categoryColors[a.category] }]} />
                <Text style={[styles.categoryText, { color: categoryColors[a.category] }]}>{a.category}</Text>
              </View>
              <Text style={styles.dateText}>{a.date}</Text>
            </View>
            <Text style={styles.title}>{a.title}</Text>
            <Text style={styles.desc}>{a.description}</Text>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: 48, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl },
  backBtn: { marginBottom: spacing.md },
  headerTitle: { ...typography.h2, color: colors.secondary },
  body: { padding: spacing.lg, paddingBottom: 100 },
  card: { padding: spacing.md, marginBottom: spacing.md },
  categoryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  categoryBadge: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.sm },
  categoryDot: { width: 8, height: 8, borderRadius: 4 },
  categoryText: { ...typography.caption, fontWeight: '600' },
  dateText: { ...typography.caption, color: colors.muted },
  title: { ...typography.h3, color: colors.text, marginBottom: spacing.xs },
  desc: { ...typography.body, color: colors.text, lineHeight: 24 },
});
