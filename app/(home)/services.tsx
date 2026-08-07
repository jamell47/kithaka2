import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../src/theme';
import { SectionTitle, Card } from '../../src/components';
import { services } from '../../src/data';

export default function ServicesScreen() {
  const router = useRouter();

  const iconMap: any = {
    water: 'water', road: 'map', school: 'school', medical: 'medical',
    leaf: 'leaf', people: 'people', briefcase: 'briefcase', shield: 'shield',
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.primary, '#1e40af']} style={styles.header}>
        <Text style={styles.headerTitle}>Services</Text>
        <Text style={styles.headerSub}>Ward services at your fingertips</Text>
      </LinearGradient>

      <View style={styles.body}>
        <View style={styles.grid}>
          {services.map((service, i) => (
            <TouchableOpacity key={service.id} activeOpacity={0.85} onPress={() => router.push(`/service-details?id=${service.id}`)}>
              <Card style={styles.gridCard}>
                <View style={[styles.iconBox, { backgroundColor: colors.primary + '12' }]}>
                  <Ionicons name={iconMap[service.icon] || 'ellipse'} size={28} color={colors.primary} />
                </View>
                <Text style={styles.gridLabel}>{service.title}</Text>
              </Card>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: 48, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl },
  headerTitle: { ...typography.h1, color: colors.secondary },
  headerSub: { ...typography.caption, color: 'rgba(255,255,255,0.8)', marginTop: spacing.xs },
  body: { padding: spacing.lg, paddingBottom: 100 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  gridCard: { width: '47%', padding: spacing.md, alignItems: 'center', gap: spacing.sm },
  iconBox: { width: 60, height: 60, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  gridLabel: { ...typography.caption, color: colors.text, fontWeight: '600', textAlign: 'center' },
});
