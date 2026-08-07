import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, spacing, typography, radius } from '../src/theme';
import Animated, {
  FadeIn,
  FadeInDown,
  SlideInUp,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';

const FEATURES = [
  'Community Services',
  'Development Projects',
  'Citizen Requests',
  'Public Participation',
  'Emergency Contacts',
];

const FloatingShape = ({ delay, top, left, size, color, opacity, right }: any) => {
  const translateY = useSharedValue(0);
  useEffect(() => {
    translateY.value = withRepeat(
      withSequence(
        withTiming(-24, { duration: 2200, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 2200, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }] }));
  return (
    <Animated.View
      style={[
        styles.shape,
        { top, left, right, width: size, height: size, borderRadius: size / 2, backgroundColor: color, opacity },
        animatedStyle,
      ]}
    />
  );
};

export default function LandingScreen() {
  const router = useRouter();
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const buttonStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <View style={styles.container}>
      <LinearGradient colors={[colors.primary, '#1e40af', '#172554']} style={StyleSheet.absoluteFill} />
      <FloatingShape delay={0} top={60} left={20} size={80} color="#ffffff" opacity={0.06} />
      <FloatingShape delay={500} top={140} right={30} size={120} color={colors.accent} opacity={0.15} />
      <FloatingShape delay={1000} top={420} left={50} size={100} color="#ffffff" opacity={0.05} />
      <FloatingShape delay={1500} top={620} right={70} size={60} color={colors.accent} opacity={0.1} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeIn.duration(800)} style={styles.center}>
          <View style={styles.photoRing}>
            <View style={styles.photo}>
              <Image source={require('../assets/images/mca.jpg')} style={styles.photoImg} />
            </View>
          </View>

          <Text style={styles.name}>Gabriel Njuki Kithaka</Text>
          <Text style={styles.tagline}>Building Kamenu Ward Together</Text>
          <Text style={styles.subtitle}>Ward Management System</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(250).duration(700)} style={styles.featuresCard}>
          <Text style={styles.featuresTitle}>What you can do</Text>
          {FEATURES.map((item, i) => (
            <View key={i} style={styles.featureRow}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={styles.featureText}>{item}</Text>
            </View>
          ))}
        </Animated.View>

        <Animated.View entering={SlideInUp.duration(600).delay(400)} style={styles.btnWrap}>
          <TouchableOpacity activeOpacity={0.9} onPress={() => router.replace('/(home)')}>
            <Animated.View style={[buttonStyle]}>
              <LinearGradient
                colors={[colors.accent, '#d97706']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.getStartedBtn}
              >
                <Text style={styles.getStartedText}>Get Started</Text>
                <Ionicons name="arrow-forward" size={22} color={colors.secondary} />
              </LinearGradient>
            </Animated.View>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flexGrow: 1, padding: spacing.lg, paddingBottom: spacing.xl },
  center: { alignItems: 'center', paddingTop: spacing.xl * 2 },
  photoRing: {
    width: 160,
    height: 160,
    borderRadius: 80,
    padding: 6,
    borderWidth: 3,
    borderColor: 'rgba(245,158,11,0.6)',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  photo: { flex: 1, borderRadius: 74, overflow: 'hidden', backgroundColor: '#e5e7eb' },
  photoImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  name: { ...typography.h1, color: colors.secondary, marginTop: spacing.lg, textAlign: 'center' },
  tagline: { ...typography.body, color: 'rgba(255,255,255,0.9)', marginTop: spacing.xs, textAlign: 'center' },
  subtitle: {
    ...typography.caption,
    color: 'rgba(255,255,255,0.7)',
    marginTop: spacing.xs,
    textAlign: 'center',
    letterSpacing: 1,
  },
  shape: { position: 'absolute' },
  featuresCard: {
    marginTop: spacing.xl * 2,
    padding: spacing.lg,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  featuresTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  featureText: { ...typography.body, color: colors.text },
  btnWrap: { alignItems: 'center', marginTop: spacing.xl },
  getStartedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: radius.xl,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  getStartedText: { ...typography.h3, color: colors.secondary, fontWeight: '700' },
});

