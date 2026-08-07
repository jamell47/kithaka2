import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../src/theme';
import { Card } from '../../src/components';
import { emergencyContacts } from '../../src/data';

export default function EmergencyScreen() {
  const router = useRouter();

  const handleCall = (title: string, number: string) => {
    Alert.alert('Emergency Contact', `Calling ${title} at ${number}`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Call', onPress: () => Alert.alert('Presentation Mode', 'Backend integration is currently under development.') },
    ]);
  };

  const iconMap: any = { shield: 'shield', flame: 'flame', medical: 'medical', business: 'business' };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.danger, '#991b1b']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.secondary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Emergency Contacts</Text>
        <Text style={styles.headerSub}>Immediate assistance when you need it</Text>
      </LinearGradient>

      <View style={styles.body}>
        {emergencyContacts.map((contact) => (
          <Card key={contact.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconBox, { backgroundColor: colors.danger + '15' }]}>
                <Ionicons name={iconMap[contact.icon] || 'call'} size={28} color={colors.danger} />
              </View>
              <Text style={styles.title}>{contact.title}</Text>
            </View>
            <Text style={styles.number}>{contact.number}</Text>
            <Text style={styles.address}>{contact.address}</Text>
            <TouchableOpacity style={styles.callBtn} onPress={() => handleCall(contact.title, contact.number)}>
              <Ionicons name="call" size={20} color={colors.secondary} />
              <Text style={styles.callText}>Call Now</Text>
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
  headerSub: { ...typography.caption, color: 'rgba(255,255,255,0.8)', marginTop: spacing.xs },
  body: { padding: spacing.lg, paddingBottom: 100 },
  card: { padding: spacing.md, marginBottom: spacing.md },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md },
  iconBox: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  title: { ...typography.h3, color: colors.text },
  number: { ...typography.h3, color: colors.danger, fontWeight: '700', marginBottom: spacing.xs },
  address: { ...typography.caption, color: colors.muted, marginBottom: spacing.md },
  callBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: colors.danger, paddingVertical: spacing.sm, borderRadius: radius.md },
  callText: { ...typography.caption, color: colors.secondary, fontWeight: '700' },
});
