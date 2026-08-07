import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../src/theme';
import { Card, PrimaryButton, useToast } from '../../src/components';
import { services } from '../../src/data';

export default function ServiceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const service = services.find((s) => s.id === id) || services[0];
  const toast = useToast();

  const handleApply = () => toast('Presentation Mode: Backend integration is currently under development.');

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.primary, '#1e40af']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.secondary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{service.title}</Text>
      </LinearGradient>

      <View style={styles.body}>
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Description</Text>
          <Text style={styles.cardBody}>{service.description}</Text>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Requirements</Text>
          <Text style={styles.cardBody}>{service.requirements}</Text>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Office Hours</Text>
          <Text style={styles.cardBody}>{service.hours}</Text>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Contact Officer</Text>
          <View style={styles.officerRow}>
            <Ionicons name="person" size={20} color={colors.primary} />
            <Text style={styles.cardBody}>{service.officer}</Text>
          </View>
        </Card>

        <PrimaryButton title="Apply" onPress={handleApply} />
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
  cardTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.sm },
  cardBody: { ...typography.body, color: colors.text, lineHeight: 24 },
  officerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
