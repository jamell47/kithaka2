import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../src/theme';
import { SectionTitle, Card } from '../../src/components';
import { candidate } from '../../src/data';

export default function AboutScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.primary, '#1e40af']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.secondary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About MCA</Text>
      </LinearGradient>

      <View style={styles.body}>
        <View style={styles.heroWrap}>
          <Image source={candidate.photo} style={styles.heroImg} />
        </View>

        <SectionTitle title="Biography" />
        <Card style={styles.textCard}>
          <Text style={styles.bodyText}>{candidate.bio}</Text>
        </Card>

        <SectionTitle title="Education" />
        {candidate.education.map((edu, i) => (
          <Card key={i} style={styles.textCard}>
            <View style={styles.row}>
              <Ionicons name="school" size={20} color={colors.primary} />
              <Text style={styles.bodyText}>{edu}</Text>
            </View>
          </Card>
        ))}

        <SectionTitle title="Leadership" />
        {candidate.leadership.map((lead, i) => (
          <Card key={i} style={styles.textCard}>
            <View style={styles.row}>
              <Ionicons name="people" size={20} color={colors.accent} />
              <Text style={styles.bodyText}>{lead}</Text>
            </View>
          </Card>
        ))}

        <SectionTitle title="Vision" />
        <Card style={styles.textCard}>
          <Text style={styles.bodyText}>{candidate.vision}</Text>
        </Card>

        <SectionTitle title="Mission" />
        <Card style={styles.textCard}>
          <Text style={styles.bodyText}>{candidate.mission}</Text>
        </Card>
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
  heroWrap: { alignItems: 'center', marginBottom: spacing.lg },
  heroImg: { width: 160, height: 160, borderRadius: 80, resizeMode: 'cover', borderWidth: 3, borderColor: colors.accent },
  textCard: { padding: spacing.md, marginBottom: spacing.sm },
  bodyText: { ...typography.body, color: colors.text, lineHeight: 24 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
