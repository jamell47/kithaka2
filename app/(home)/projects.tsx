import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../src/theme';
import { SectionTitle, Card, ImagePlaceholder, PrimaryButton } from '../../src/components';
import { projects } from '../../src/data';

export default function ProjectsScreen() {
  const router = useRouter();

  const getStatusColor = (status: string) => {
    if (status === 'Completed') return colors.success;
    if (status === 'In Progress') return colors.accent;
    return colors.muted;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.primary, '#1e40af']} style={styles.header}>
        <Text style={styles.headerTitle}>Projects</Text>
        <Text style={styles.headerSub}>Ongoing development in Kamenu Ward</Text>
      </LinearGradient>

      <View style={styles.body}>
        {projects.map((project) => (
          <Card key={project.id} style={styles.card}>
            <View style={styles.imageWrap}>
              <Image source={project.image} style={styles.image} />
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(project.status) }]}>
                <Text style={styles.statusText}>{project.status}</Text>
              </View>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.projectName}>{project.name}</Text>
              <Text style={styles.projectBudget}>Budget: {project.budget}</Text>
              <View style={styles.progressWrap}>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${project.completion}%` }]} />
                </View>
                <Text style={styles.progressText}>{project.completion}% Complete</Text>
              </View>
              <PrimaryButton title="View Details" onPress={() => router.push(`/project-details?id=${project.id}`)} />
            </View>
          </Card>
        ))}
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
  card: { marginBottom: spacing.lg, overflow: 'hidden' },
  imageWrap: { position: 'relative' },
  image: { width: '100%', height: 200, resizeMode: 'cover' },
  statusBadge: { position: 'absolute', top: spacing.sm, right: spacing.sm, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.sm },
  statusText: { ...typography.caption, color: colors.secondary, fontWeight: '700' },
  cardBody: { padding: spacing.md },
  projectName: { ...typography.h3, color: colors.text, marginBottom: spacing.xs },
  projectBudget: { ...typography.caption, color: colors.muted, marginBottom: spacing.sm },
  progressWrap: { marginBottom: spacing.md },
  progressTrack: { height: 8, borderRadius: 4, backgroundColor: colors.border, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 4, backgroundColor: colors.primary },
  progressText: { ...typography.caption, color: colors.muted, marginTop: spacing.xs },
});
