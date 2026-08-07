import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../src/theme';
import { SectionTitle, Card, PrimaryButton } from '../../src/components';
import { candidate } from '../../src/data';

export default function ProfileScreen() {
  const router = useRouter();
  const openLink = (url: string) => Linking.openURL(url).catch(() => Alert.alert('Error', 'Unable to open link'));

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.primary, '#1e40af']} style={styles.header}>
        <View style={styles.photoWrap}>
          <Image source={candidate.photo} style={styles.photo} />
        </View>
        <Text style={styles.name}>{candidate.name}</Text>
        <Text style={styles.position}>{candidate.position}</Text>
      </LinearGradient>

      <View style={styles.body}>
        <SectionTitle title="Biography" />
        <Card style={styles.textCard}>
          <Text style={styles.bodyText}>{candidate.bio}</Text>
        </Card>

        <SectionTitle title="Achievements" />
        {candidate.achievements.map((a, i) => (
          <View key={i} style={styles.achievementRow}>
            <Ionicons name="trophy" size={20} color={colors.accent} />
            <Text style={styles.achievementText}>{a}</Text>
          </View>
        ))}

        <SectionTitle title="Social Links" />
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn} onPress={() => openLink(`tel:${candidate.social.call}`)}>
            <Ionicons name="call" size={22} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn} onPress={() => openLink(`mailto:${candidate.social.email}`)}>
            <Ionicons name="mail" size={22} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn} onPress={() => Alert.alert('Location', candidate.social.location)}>
            <Ionicons name="location" size={22} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.actions}>
          <PrimaryButton title="About MCA" onPress={() => router.push('/about')} style={{ flex: 1, marginRight: spacing.sm }} />
          <PrimaryButton title="Vision" onPress={() => router.push('/about')} style={{ flex: 1, marginLeft: spacing.sm }} />
          <PrimaryButton title="Manifesto" onPress={() => router.push('/about')} style={{ flex: 1, marginRight: spacing.sm }} />
          <PrimaryButton title="Contact" onPress={() => router.push('/contact')} style={{ flex: 1, marginLeft: spacing.sm }} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: 48, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, alignItems: 'center', borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl },
  photoWrap: { width: 120, height: 120, borderRadius: 60, padding: 4, borderWidth: 3, borderColor: 'rgba(245,158,11,0.6)', marginBottom: spacing.md },
  photo: { width: '100%', height: '100%', borderRadius: 56, resizeMode: 'cover' },
  name: { ...typography.h2, color: colors.secondary, textAlign: 'center' },
  position: { ...typography.caption, color: 'rgba(255,255,255,0.8)', marginTop: spacing.xs, textAlign: 'center' },
  body: { padding: spacing.lg, paddingBottom: 100 },
  textCard: { padding: spacing.md, marginBottom: spacing.lg },
  bodyText: { ...typography.body, color: colors.text, lineHeight: 24 },
  achievementRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm, paddingVertical: spacing.sm },
  achievementText: { ...typography.body, color: colors.text, flex: 1 },
  socialRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg },
  socialBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
