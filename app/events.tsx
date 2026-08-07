import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../src/theme';
import { SectionTitle, Card, useToast } from '../../src/components';
import { events } from '../../src/data';

export default function EventsScreen() {
  const router = useRouter();
  const toast = useToast();

  const handleRSVP = () => toast('Presentation Mode: RSVP feature coming soon.');

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.primary, '#1e40af']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.secondary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Events</Text>
      </LinearGradient>

      <View style={styles.body}>
        {events.map((ev) => (
          <Card key={ev.id} style={styles.card}>
            <View style={styles.eventHeader}>
              <View style={styles.dateBox}>
                <Text style={styles.dateDay}>{new Date(ev.date).getDate()}</Text>
                <Text style={styles.dateMonth}>{new Date(ev.date).toLocaleString('en', { month: 'short' })}</Text>
              </View>
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>{ev.title}</Text>
                <Text style={styles.eventMeta}>{ev.time} • {ev.location}</Text>
                <Text style={styles.eventDesc} numberOfLines={2}>{ev.description}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.rsvpBtn} onPress={handleRSVP}>
              <Text style={styles.rsvpText}>RSVP</Text>
            </TouchableOpacity>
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
  eventHeader: { flexDirection: 'row', gap: spacing.md },
  dateBox: { width: 56, height: 68, borderRadius: radius.md, backgroundColor: colors.primary + '12', alignItems: 'center', justifyContent: 'center' },
  dateDay: { ...typography.h2, color: colors.primary, fontWeight: '700' },
  dateMonth: { ...typography.caption, color: colors.primary, fontWeight: '600', textTransform: 'uppercase' },
  eventInfo: { flex: 1 },
  eventTitle: { ...typography.h3, color: colors.text },
  eventMeta: { ...typography.caption, color: colors.muted, marginTop: 2 },
  eventDesc: { ...typography.caption, color: colors.muted, marginTop: spacing.xs },
  rsvpBtn: { marginTop: spacing.md, backgroundColor: colors.accent, paddingVertical: spacing.sm, borderRadius: radius.md, alignItems: 'center' },
  rsvpText: { ...typography.caption, color: colors.secondary, fontWeight: '700' },
});
