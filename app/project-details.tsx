import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors, spacing, typography, radius } from '../../src/theme';
import { Card, PrimaryButton, useToast } from '../../src/components';
import { projects } from '../../src/data';

export default function ProjectDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const project = projects.find((p) => p.id === id) || projects[0];
  const toast = useToast();

  const showToast = () => toast('Presentation Mode: Backend integration is currently under development.');

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.imageWrap}>
        <Image source={project.image} style={styles.image} />
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.secondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>{project.name}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="calendar" size={18} color={colors.primary} />
            <Text style={styles.metaText}>{project.timeline}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="cash" size={18} color={colors.accent} />
            <Text style={styles.metaText}>{project.budget}</Text>
          </View>
        </View>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Description</Text>
          <Text style={styles.cardBody}>{project.description}</Text>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Progress</Text>
          <View style={styles.progressWrap}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${project.completion}%` }]} />
            </View>
            <Text style={styles.progressText}>{project.completion}% Complete</Text>
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Contractor</Text>
          <View style={styles.contractorRow}>
            <Ionicons name="person" size={20} color={colors.primary} />
            <Text style={styles.contractorText}>{project.contractor}</Text>
          </View>
        </Card>

        {project.gallery.length > 0 && (
          <View style={styles.gallerySection}>
            <Text style={styles.sectionTitle}>Gallery</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {project.gallery.map((img, i) => (
                <Image key={i} source={img} style={styles.galleryImg} />
              ))}
            </ScrollView>
          </View>
        )}

        <PrimaryButton title="Contact Contractor" onPress={showToast} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  imageWrap: { position: 'relative' },
  image: { width: '100%', height: 260, resizeMode: 'cover' },
  backBtn: { position: 'absolute', top: 48, left: spacing.lg, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  body: { padding: spacing.lg, paddingBottom: 100 },
  title: { ...typography.h2, color: colors.text, marginBottom: spacing.md },
  metaRow: { flexDirection: 'row', gap: spacing.lg, marginBottom: spacing.lg },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  metaText: { ...typography.caption, color: colors.muted },
  card: { padding: spacing.md, marginBottom: spacing.md },
  cardTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.sm },
  cardBody: { ...typography.body, color: colors.text, lineHeight: 24 },
  progressWrap: { marginTop: spacing.sm },
  progressTrack: { height: 10, borderRadius: 5, backgroundColor: colors.border, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 5, backgroundColor: colors.primary },
  progressText: { ...typography.caption, color: colors.muted, marginTop: spacing.xs },
  contractorRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  contractorText: { ...typography.body, color: colors.text },
  gallerySection: { marginBottom: spacing.lg },
  sectionTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.sm },
  galleryImg: { width: 180, height: 140, borderRadius: radius.md, marginRight: spacing.md, resizeMode: 'cover' },
});
