import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, TextInput, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerLayout } from 'react-native-gesture-handler';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../src/theme';
import { GlassCard, PrimaryButton, Card, ImagePlaceholder, SectionTitle } from '../../src/components';
import { candidate, events, news, announcements } from '../../src/data';

const DRAWER_WIDTH = Dimensions.get('window').width * 0.75;

const DrawerMenu = ({ onClose }: { onClose: () => void }) => {
  const router = useRouter();
  const items = [
    { name: 'Dashboard', icon: 'home', route: '/(home)/home' },
    { name: 'Projects', icon: 'construct', route: '/(home)/projects' },
    { name: 'Services', icon: 'grid', route: '/(home)/services' },
    { name: 'Announcements', icon: 'megaphone', route: 'announcements' },
    { name: 'Events', icon: 'calendar', route: 'events' },
    { name: 'Gallery', icon: 'images', route: 'gallery' },
    { name: 'Emergency', icon: 'warning', route: 'emergency' },
    { name: 'About MCA', icon: 'person', route: 'about' },
    { name: 'Contact', icon: 'mail', route: 'contact' },
    { name: 'Settings', icon: 'settings', route: 'settings' },
  ];

  const navigate = (route: string) => { onClose(); router.push(route as any); };

  return (
    <View style={styles.drawerContainer}>
      <LinearGradient colors={[colors.primary, '#172554']} style={styles.drawerHeader}>
        <Image source={candidate.photo} style={styles.drawerPhoto} />
        <Text style={styles.drawerName}>{candidate.name}</Text>
        <Text style={styles.drawerPos}>{candidate.position}</Text>
      </LinearGradient>
      <ScrollView style={styles.drawerList}>
        {items.map((item) => (
          <TouchableOpacity key={item.name} style={styles.drawerItem} onPress={() => navigate(item.route)}>
            <Ionicons name={item.icon as any} size={22} color={colors.primary} />
            <Text style={styles.drawerLabel}>{item.name}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={styles.drawerItem} onPress={() => { onClose(); router.replace('/'); }}>
          <Ionicons name="log-out" size={22} color={colors.danger} />
          <Text style={[styles.drawerLabel, { color: colors.danger }]}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default function HomeScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawer = useRef<DrawerLayout>(null);

  const quickActions = [
    { title: 'Report Issue', icon: 'bug', color: colors.danger, route: 'contact' },
    { title: 'Projects', icon: 'construct', color: colors.primary, route: '/(home)/projects' },
    { title: 'Events', icon: 'calendar', color: colors.accent, route: 'events' },
    { title: 'Emergency', icon: 'warning', color: colors.success, route: 'emergency' },
  ];

  const navigate = (route: string) => router.push(route as any);

  return (
    <DrawerLayout
      ref={drawer}
      drawerWidth={DRAWER_WIDTH}
      drawerPosition="left"
      drawerType="front"
      onDrawerOpen={() => setDrawerOpen(true)}
      onDrawerClose={() => setDrawerOpen(false)}
      renderNavigationView={() => <DrawerMenu onClose={() => drawer.current?.closeDrawer()} />}
    >
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[colors.primary, '#1e40af']} style={styles.header}>
          <View style={styles.headerTop}>
            <Image source={candidate.photo} style={styles.headerPhoto} />
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('announcements')}>
                <Ionicons name="notifications" size={22} color={colors.secondary} />
                <View style={styles.badge} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn} onPress={() => drawer.current?.openDrawer()}>
                <Ionicons name="menu" size={24} color={colors.secondary} />
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.greeting}>Welcome to Kamenu Ward</Text>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={18} color={colors.muted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search..."
              placeholderTextColor={colors.muted}
              value={search}
              onChangeText={setSearch}
            />
          </View>
        </LinearGradient>

        <View style={styles.body}>
          <SectionTitle title="Quick Actions" subtitle="Access services instantly" />
          <View style={styles.quickGrid}>
            {quickActions.map((action, i) => (
              <TouchableOpacity key={i} activeOpacity={0.85} onPress={() => navigate(action.route)}>
                <Card style={styles.quickCard}>
                  <View style={[styles.quickIcon, { backgroundColor: action.color + '15' }]}>
                    <Ionicons name={action.icon as any} size={26} color={action.color} />
                  </View>
                  <Text style={styles.quickLabel}>{action.title}</Text>
                </Card>
              </TouchableOpacity>
            ))}
          </View>

          <SectionTitle title="Upcoming Events" subtitle="Stay informed" />
          {events.slice(0, 2).map((ev) => (
            <Card key={ev.id} style={styles.eventCard} onPress={() => router.push('events')}>
              <View style={styles.eventHeader}>
                <View style={styles.dateBox}>
                  <Text style={styles.dateDay}>{new Date(ev.date).getDate()}</Text>
                  <Text style={styles.dateMonth}>{new Date(ev.date).toLocaleString('en', { month: 'short' })}</Text>
                </View>
                <View style={styles.eventInfo}>
                  <Text style={styles.eventTitle}>{ev.title}</Text>
                  <Text style={styles.eventMeta}>{ev.time} • {ev.location}</Text>
                </View>
              </View>
            </Card>
          ))}

          <SectionTitle title="Recent News" subtitle="Latest updates" />
          {news.slice(0, 3).map((item) => (
            <Card key={item.id} style={styles.newsCard}>
              <View style={styles.newsCategory}>
                <View style={styles.categoryDot} />
                <Text style={styles.categoryText}>{item.category}</Text>
              </View>
              <Text style={styles.newsTitle}>{item.title}</Text>
              <Text style={styles.newsDesc} numberOfLines={2}>{item.description}</Text>
              <Text style={styles.newsDate}>{item.date}</Text>
            </Card>
          ))}
        </View>
      </ScrollView>
    </DrawerLayout>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: 48, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  headerPhoto: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)' },
  headerRight: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  iconBtn: { padding: spacing.xs },
  badge: { position: 'absolute', top: 4, right: 4, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.danger },
  greeting: { ...typography.h2, color: colors.secondary, marginBottom: spacing.md },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: radius.md, paddingHorizontal: spacing.md, gap: spacing.sm },
  searchInput: { flex: 1, color: colors.secondary, paddingVertical: spacing.sm },
  body: { padding: spacing.lg, paddingBottom: 100 },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.lg },
  quickCard: { width: '47%', padding: spacing.md, alignItems: 'center', gap: spacing.sm },
  quickIcon: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { ...typography.caption, color: colors.text, fontWeight: '600', textAlign: 'center' },
  eventCard: { padding: spacing.md, marginBottom: spacing.sm },
  eventHeader: { flexDirection: 'row', gap: spacing.md },
  dateBox: { width: 50, height: 60, borderRadius: radius.md, backgroundColor: colors.primary + '12', alignItems: 'center', justifyContent: 'center' },
  dateDay: { ...typography.h2, color: colors.primary, fontWeight: '700' },
  dateMonth: { ...typography.caption, color: colors.primary, fontWeight: '600', textTransform: 'uppercase' },
  eventInfo: { flex: 1 },
  eventTitle: { ...typography.h3, color: colors.text },
  eventMeta: { ...typography.caption, color: colors.muted, marginTop: 2 },
  newsCard: { padding: spacing.md, marginBottom: spacing.sm },
  newsCategory: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: spacing.xs },
  categoryDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent },
  categoryText: { ...typography.caption, color: colors.accent, fontWeight: '600' },
  newsTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.xs },
  newsDesc: { ...typography.caption, color: colors.muted, marginBottom: spacing.xs },
  newsDate: { ...typography.caption, color: colors.muted },
  drawerContainer: { flex: 1, backgroundColor: colors.background },
  drawerHeader: { paddingTop: 60, paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, alignItems: 'center' },
  drawerPhoto: { width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)', marginBottom: spacing.md },
  drawerName: { ...typography.h3, color: colors.secondary },
  drawerPos: { ...typography.caption, color: 'rgba(255,255,255,0.8)' },
  drawerList: { flex: 1, padding: spacing.lg },
  drawerItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  drawerLabel: { ...typography.body, color: colors.text },
});
