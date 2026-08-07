import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../src/theme';
import { InputField, PrimaryButton, useToast } from '../../src/components';

export default function ContactScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const toast = useToast();

  const handleSubmit = () => {
    if (!name || !phone || !message) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    toast('Presentation Mode: No Backend Connected');
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.primary, '#1e40af']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.secondary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contact Us</Text>
        <Text style={styles.headerSub}>We would love to hear from you</Text>
      </LinearGradient>

      <View style={styles.body}>
        <View style={styles.form}>
          <InputField label="Name" placeholder="Your full name" value={name} onChangeText={setName} />
          <InputField label="Phone" placeholder="Your phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <InputField label="Message" placeholder="How can we help?" value={message} onChangeText={setMessage} />

          <PrimaryButton title="Submit" onPress={handleSubmit} />
        </View>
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
  form: { backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.md, borderWidth: 1, borderColor: colors.border },
});
