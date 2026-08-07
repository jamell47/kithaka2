import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../src/theme';
import { SectionTitle, Card } from '../../src/components';
import { gallery } from '../../src/data';

export default function GalleryScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.primary, '#1e40af']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.secondary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gallery</Text>
      </LinearGradient>

      <View style={styles.body}>
        <View style={styles.grid}>
          {gallery.map((img, i) => (
            <TouchableOpacity key={i} activeOpacity={0.85} onPress={() => setSelected(i.toString())}>
              <Image source={img} style={styles.gridImg} />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <Modal visible={!!selected} transparent animationType="fade" onRequestClose={() => setSelected(null)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setSelected(null)}>
          {selected !== null && <Image source={gallery[parseInt(selected)]} style={styles.modalImg} />}
        </TouchableOpacity>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: 48, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl },
  backBtn: { marginBottom: spacing.md },
  headerTitle: { ...typography.h2, color: colors.secondary },
  body: { padding: spacing.lg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  gridImg: { width: '48%', height: 160, borderRadius: radius.md, resizeMode: 'cover' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', alignItems: 'center', justifyContent: 'center' },
  modalImg: { width: '90%', height: '60%', resizeMode: 'contain', borderRadius: radius.md },
});
