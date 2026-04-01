import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const PURPLE = '#7C3AED';
const GOLD = '#F59E0B';
const DARK = '#1F1240';
const GRAY = '#6B7280';

const MENU_ITEMS = [
  { icon: 'notifications-outline', label: 'Notifications', hasArrow: true, hasToggle: false },
  { icon: 'lock-closed-outline', label: 'Privacy & Security', hasArrow: true, hasToggle: false },
  { icon: 'card-outline', label: 'Payment Methods', hasArrow: true, hasToggle: false },
  { icon: 'language-outline', label: 'Language', hasArrow: true, value: 'English', hasToggle: false },
  { icon: 'moon-outline', label: 'Dark Mode', hasArrow: false, hasToggle: true },
  { icon: 'help-circle-outline', label: 'Help & Support', hasArrow: true, hasToggle: false },
  { icon: 'information-circle-outline', label: 'About SkillBridge', hasArrow: true, hasToggle: false },
];

export default function ProfileScreen() {
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <LinearGradient colors={[PURPLE, '#5B21B6']} style={styles.header}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>AK</Text>
            </View>
            <TouchableOpacity style={styles.editAvatar}>
              <Ionicons name="camera" size={14} color="#FFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.name}>Ahmed Karim</Text>
          <Text style={styles.email}>ahmed.karim@email.com</Text>
          <View style={styles.levelBadge}>
            <Ionicons name="star" size={14} color={GOLD} />
            <Text style={styles.levelText}>Level 5 · Rising Star</Text>
          </View>
        </LinearGradient>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          {[
            { icon: 'checkmark-circle', color: '#059669', value: '12', label: 'Completed' },
            { icon: 'trophy', color: GOLD, value: '840', label: 'Points' },
            { icon: 'star', color: PURPLE, value: '4.8', label: 'Rating' },
            { icon: 'flame', color: '#EF4444', value: '7', label: 'Day Streak' },
          ].map((s, i) => (
            <View key={i} style={styles.quickStat}>
              <Ionicons name={s.icon} size={22} color={s.color} />
              <Text style={styles.quickStatVal}>{s.value}</Text>
              <Text style={styles.quickStatLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Bio */}
        <View style={styles.bioCard}>
          <View style={styles.bioHeader}>
            <Text style={styles.bioTitle}>About Me</Text>
            <TouchableOpacity>
              <Text style={styles.editBtn}>Edit</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.bioText}>
            Design student passionate about creating intuitive user experiences. Looking to build a real-world portfolio through hands-on tasks.
          </Text>
          <View style={styles.skillTags}>
            {['Figma', 'UI/UX', 'React Native', 'Marketing'].map(skill => (
              <View key={skill} style={styles.skillTag}>
                <Text style={styles.skillTagText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.menuItem, i < MENU_ITEMS.length - 1 && styles.menuBorder]}
              activeOpacity={item.hasToggle ? 1 : 0.7}
            >
              <View style={styles.menuLeft}>
                <View style={styles.menuIconWrap}>
                  <Ionicons name={item.icon} size={20} color={PURPLE} />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <View style={styles.menuRight}>
                {item.value && <Text style={styles.menuValue}>{item.value}</Text>}
                {item.hasArrow && <Ionicons name="chevron-forward" size={18} color="#D1D5DB" />}
                {item.hasToggle && (
                  <Switch
                    value={darkMode}
                    onValueChange={setDarkMode}
                    trackColor={{ false: '#E5E7EB', true: PURPLE }}
                    thumbColor="#FFF"
                  />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.85}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>SkillBridge v1.0.0</Text>
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { alignItems: 'center', paddingTop: 28, paddingBottom: 28 },
  avatarWrap: { position: 'relative', marginBottom: 12 },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: GOLD, alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: 'rgba(255,255,255,0.4)',
  },
  avatarText: { color: '#FFF', fontSize: 28, fontWeight: '900' },
  editAvatar: {
    position: 'absolute', bottom: 0, right: 0,
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: PURPLE, alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#FFF',
  },
  name: { color: '#FFF', fontSize: 22, fontWeight: '900', letterSpacing: -0.3 },
  email: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 2, marginBottom: 10 },
  levelBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20,
  },
  levelText: { color: '#FFF', fontSize: 13, fontWeight: '700' },
  quickStats: {
    flexDirection: 'row', backgroundColor: '#FFF', margin: 16, borderRadius: 16, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  quickStat: { flex: 1, alignItems: 'center', gap: 4 },
  quickStatVal: { fontSize: 18, fontWeight: '900', color: DARK },
  quickStatLabel: { fontSize: 10, color: GRAY, fontWeight: '600' },
  bioCard: {
    backgroundColor: '#FFF', marginHorizontal: 16, borderRadius: 16, padding: 16, marginBottom: 16,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  bioHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  bioTitle: { fontSize: 15, fontWeight: '800', color: DARK },
  editBtn: { color: PURPLE, fontWeight: '700', fontSize: 13 },
  bioText: { fontSize: 13, color: GRAY, lineHeight: 20, marginBottom: 12 },
  skillTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  skillTag: { backgroundColor: '#EDE9FE', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  skillTagText: { color: PURPLE, fontSize: 12, fontWeight: '700' },
  menuCard: {
    backgroundColor: '#FFF', marginHorizontal: 16, borderRadius: 16, marginBottom: 16,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2, overflow: 'hidden',
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuIconWrap: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#EDE9FE', alignItems: 'center', justifyContent: 'center' },
  menuLabel: { fontSize: 14, fontWeight: '600', color: DARK },
  menuRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  menuValue: { fontSize: 13, color: GRAY, fontWeight: '500' },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: '#FFF', marginHorizontal: 16, borderRadius: 16, padding: 16,
    borderWidth: 1.5, borderColor: '#FEE2E2', marginBottom: 12,
  },
  logoutText: { color: '#EF4444', fontWeight: '800', fontSize: 15 },
  version: { textAlign: 'center', color: '#9CA3AF', fontSize: 12, marginBottom: 8 },
});
