import React, { useState, createContext, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput, ScrollView, Alert, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown, FadeInUp, SlideInRight, SlideInUp, useSharedValue, useAnimatedStyle, withSpring, withTiming, Easing } from 'react-native-reanimated';
import { colors, spacing, typography, radius } from './theme';

export const ToastContext = createContext<(message: string) => void>(() => {});

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');

  const show = (msg: string) => {
    setMessage(msg);
    setVisible(true);
    setTimeout(() => setVisible(false), 2500);
  };

  return (
    <ToastContext.Provider value={show}>
      {children}
      <Modal visible={visible} transparent animationType="fade">
        <View style={styles.toastOverlay}>
          <Animated.View entering={FadeInDown.duration(300)} style={styles.toastCard}>
            <Ionicons name="alert-circle" size={24} color={colors.accent} />
            <Text style={styles.toastText}>{message}</Text>
          </Animated.View>
        </View>
      </Modal>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);

export const GlassCard = ({ children, style }: { children: React.ReactNode; style?: any }) => (
  <Animated.View entering={FadeIn.duration(600)} style={[styles.glass, style]}>
    {children}
  </Animated.View>
);

export const PrimaryButton = ({ title, onPress, style }: { title: string; onPress: () => void; style?: any }) => {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPressIn={() => (scale.value = withSpring(0.96))}
      onPressOut={() => (scale.value = withSpring(1))}
      onPress={onPress}
      style={style}
    >
      <Animated.View style={[styles.primaryBtn, animatedStyle]}>
        <LinearGradient colors={[colors.primary, '#2563eb']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.primaryBtnGrad}>
          <Text style={styles.primaryBtnText}>{title}</Text>
        </LinearGradient>
      </Animated.View>
    </TouchableOpacity>
  );
};

export const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <Animated.View entering={FadeInUp.duration(500)}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {subtitle ? <Text style={styles.sectionSub}>{subtitle}</Text> : null}
  </Animated.View>
);

export const Card = ({ children, style, onPress }: { children: React.ReactNode; style?: any; onPress?: () => void }) => (
  <TouchableOpacity activeOpacity={onPress ? 0.85 : 1} onPress={onPress}>
    <Animated.View entering={FadeInUp.duration(500)} style={[styles.card, style]}>
      {children}
    </Animated.View>
  </TouchableOpacity>
);

export const ImagePlaceholder = ({ name, style }: { name: string; style?: any }) => (
  <View style={[styles.imagePlaceholder, style]}>
    <Ionicons name={name as any} size={48} color={colors.muted} />
  </View>
);

export const InputField = ({ label, placeholder, value, onChangeText, keyboardType = 'default' }: {
  label: string; placeholder: string; value: string; onChangeText: (t: string) => void; keyboardType?: any;
}) => (
  <View style={styles.inputGroup}>
    <Text style={styles.inputLabel}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor={colors.muted}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
    />
  </View>
);

const styles = StyleSheet.create({
  glass: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  primaryBtn: {
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  primaryBtnGrad: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    color: colors.secondary,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: 4,
  },
  sectionSub: {
    ...typography.caption,
    color: colors.muted,
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
  },
  imagePlaceholder: {
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputGroup: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    ...typography.caption,
    color: colors.muted,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text,
    fontSize: 16,
  },
  toastOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toastCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  toastText: {
    ...typography.body,
    color: colors.text,
    maxWidth: 260,
  },
});
