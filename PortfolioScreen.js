import React from 'react';
import {
  View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const PURPLE = '#7C3AED';
const GOLD = '#F59E0B';
const DARK = '#1F1240';
const GRAY = '#6B7280';

const PORTFOLIO_ITEMS = [
  { id: '1', title: 'EcoShop UI Redesign', company: 'EcoShop', category: 'Design', score: 92, date: 'Mar 28, 2025', color: '#059669', tags: ['Figma', 'UI/UX'] },
  { id: '2', title: 'Café Social Media Plan', company: 'Café Social', category: 'Marketing', score: 88, date: 'Mar 15, 2025', color: '#92400E', tags: ['Content', 'Strategy'] },
  { id: '3', title: 'TechFlow API Docs', company: 'TechFlow', category: 'Development', score: 76, date: 'Feb 28, 2025', color: '#1D4ED8', tags: ['Node.js', 'API'] },
  { id: '4', title: 'GreenBrand Logo Pack', company: 'GreenBrand', category: 'Design', score: 95, date: 'Feb 10, 2025', color: '#16A34A', tags: ['Illustrator', 'Branding'] },
];

const SKILLS = [
  { name: 'UI Design', level: 85 },
  { name: 'Marketing', level: 72 },
  { name: 'Development', level: 58 },
  { name: 'Content Writing', level: 65 },
];

export default function PortfolioScreen() {
  const avgScore = Math.round(PORTFOLIO_ITEMS.reduce((s, i) => s + i.score, 0) / PORTFOLIO_ITEMS.length);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Banner */}
        <LinearGradient colors={[GOLD, '#D97706']} style={styles.banner}>
          <Text style={styles.bannerTitle}>My Portfolio</Text>
          <Text style={styles.bannerSub}>Your verified skill showcase</Text>
          <View style={styles.bannerStats}>
            <View style={styles.bStat}>
              <Text style={styles.bStatVal}>{PORTFOLIO_ITEMS.length}</Text>
              <Text style={styles.bStatLabel}>Projects</Text>
            </View>
            <View style={styles.bStatDivider} />
            <View style={styles.bStat}>
              <Text style={styles.bStatVal}>{avgScore}</Text>
              <Text style={styles.bStatLabel}>Avg Score</Text>
            </View>
            <View style={styles.bStatDivider} />
            <View style={styles.bStat}>
              <Text style={styles.bStatVal}>840</Text>
              <Text style={styles.bStatLabel}>Total Pts</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Skill Levels */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skill Levels</Text>
          {SKILLS.map((skill) => (
            <View key={skill.name} style={styles.skillRow}>
              <View style={styles.skillInfo}>
                <Text style={styles.skillName}>{skill.name}</Text>
                <Text style={styles.skillPct}>{skill.level}%</Text>
              </View>
              <View style={styles.skillBar}>
                <View style={[styles.skillFill, { width: `${skill.level}%` }]} />
              </View>
            </View>
          ))}
        </View>

        {/* Projects */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Completed Projects</Text>
          {PORTFOLIO_ITEMS.map((item) => (
            <View key={item.id} style={styles.projectCard}>
              <View style={styles.projectHeader}>
                <View style={[styles.projectLogo, { backgroundColor: item.color + '20' }]}>
                  <Text style={[styles.projectLogoText, { color: item.color }]}>{item.company[0]}</Text>
                </View>
                <View style={styles.projectInfo}>
                  <Text style={styles.projectTitle}>{item.title}</Text>
                  <Text style={styles.projectCompany}>{item.company} · {item.date}</Text>
                </View>
                <View style={[styles.scoreBadge, { backgroundColor: item.score >= 90 ? '#D1FAE5' : item.score >= 75 ? '#FEF3C7' : '#FEE2E2' }]}>
                  <Text style={[styles.scoreText, { color: item.score >= 90 ? '#065F46' : item.score >= 75 ? '#92400E' : '#991B1B' }]}>
                    {item.score}
                  </Text>
                </View>
              </View>
              <View style={styles.tagRow}>
                {item.tags.map(tag => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
                <View style={[styles.tag, styles.catTag]}>
                  <Text style={[styles.tagText, { color: PURPLE }]}>{item.category}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Share Portfolio */}
        <View style={styles.shareSection}>
          <TouchableOpacity style={styles.shareBtn} activeOpacity={0.85}>
            <LinearGradient colors={[PURPLE, '#5B21B6']} style={styles.shareGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
              <Ionicons name="share-social-outline" size={20} color="#FFF" />
              <Text style={styles.shareText}>Share My Portfolio</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F9FAFB' },
  banner: { padding: 24, paddingTop: 28 },
  bannerTitle: { color: '#FFF', fontSize: 26, fontWeight: '900', letterSpacing: -0.5 },
  bannerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 2, marginBottom: 20 },
  bannerStats: {
    flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16, padding: 16, alignItems: 'center',
  },
  bStat: { flex: 1, alignItems: 'center' },
  bStatVal: { color: '#FFF', fontSize: 22, fontWeight: '900' },
  bStatLabel: { color: 'rgba(255,255,255,0.75)', fontSize: 11, marginTop: 2 },
  bStatDivider: { width: 1, height: 36, backgroundColor: 'rgba(255,255,255,0.3)' },
  section: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '900', color: '#1F1240', marginBottom: 16, letterSpacing: -0.3 },
  skillRow: { marginBottom: 14 },
  skillInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  skillName: { fontSize: 14, fontWeight: '700', color: '#374151' },
  skillPct: { fontSize: 13, fontWeight: '800', color: PURPLE },
  skillBar: { height: 8, backgroundColor: '#F3F4F6', borderRadius: 99 },
  skillFill: { height: 8, backgroundColor: PURPLE, borderRadius: 99 },
  projectCard: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  projectHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  projectLogo: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  projectLogoText: { fontSize: 18, fontWeight: '900' },
  projectInfo: { flex: 1 },
  projectTitle: { fontSize: 14, fontWeight: '800', color: '#1F1240' },
  projectCompany: { fontSize: 12, color: GRAY, marginTop: 2 },
  scoreBadge: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  scoreText: { fontSize: 16, fontWeight: '900' },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tag: { backgroundColor: '#F3F4F6', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  catTag: { backgroundColor: '#EDE9FE' },
  tagText: { color: GRAY, fontSize: 11, fontWeight: '700' },
  shareSection: { paddingHorizontal: 20 },
  shareBtn: { borderRadius: 14, overflow: 'hidden' },
  shareGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 16 },
  shareText: { color: '#FFF', fontSize: 16, fontWeight: '800' },
});
