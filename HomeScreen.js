import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Image, SafeAreaView, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const PURPLE = '#7C3AED';
const PURPLE_LIGHT = '#EDE9FE';
const GOLD = '#F59E0B';
const GOLD_LIGHT = '#FEF3C7';
const DARK = '#1F1240';
const GRAY = '#6B7280';

const TASKS = [
  {
    id: '1',
    company: 'EcoShop',
    companyColor: '#059669',
    title: 'UI Redesign',
    category: 'Design',
    progress: 30,
    deadline: '3 days left',
    points: 80,
    difficulty: 'Medium',
    description: 'Redesign the EcoShop mobile app UI with a fresh, eco-friendly aesthetic. Deliverables include new color system, component library, and prototype.',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
  },
  {
    id: '2',
    company: 'Café Social',
    companyColor: '#92400E',
    title: 'Social Media Strategy',
    category: 'Marketing',
    progress: 30,
    deadline: '5 days left',
    points: 60,
    difficulty: 'Easy',
    description: 'Create a 30-day social media content calendar for a local café, including post copy, hashtag strategy, and engagement plan.',
    tags: ['Marketing', 'Content', 'Strategy'],
  },
  {
    id: '3',
    company: 'TechFlow',
    companyColor: '#1D4ED8',
    title: 'API Integration',
    category: 'Development',
    progress: 0,
    deadline: '7 days left',
    points: 100,
    difficulty: 'Hard',
    description: 'Build a REST API integration between TechFlow\'s internal dashboard and third-party analytics tools.',
    tags: ['Node.js', 'REST API', 'Analytics'],
  },
  {
    id: '4',
    company: 'GreenBrand',
    companyColor: '#16A34A',
    title: 'Brand Identity Pack',
    category: 'Design',
    progress: 75,
    deadline: '1 day left',
    points: 90,
    difficulty: 'Hard',
    description: 'Create a full brand identity system including logo variants, typography guide, color palette, and brand usage guidelines.',
    tags: ['Branding', 'Illustrator', 'Typography'],
  },
];

const COMPLETED = [
  { id: '4', title: 'Task #4 - Completed', company: 'Example Completed', evaluation: 50, date: 'Mar 28' },
  { id: '5', title: 'Task #2 - Completed', company: 'Social Campaign', evaluation: 88, date: 'Mar 20' },
];

export default function HomeScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('posted');

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <LinearGradient colors={[PURPLE, '#5B21B6']} style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerGreeting}>Good morning 👋</Text>
            <Text style={styles.headerTitle}>SkillBridge</Text>
          </View>
          <TouchableOpacity style={styles.avatar}>
            <Text style={styles.avatarText}>AK</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Tasks Done</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={styles.statValue}>840</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={styles.statValue}>4.8★</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Task Hub Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Task Hub</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {/* Tabs */}
          <View style={styles.tabs}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'posted' && styles.tabActive]}
              onPress={() => setActiveTab('posted')}
            >
              <Text style={[styles.tabText, activeTab === 'posted' && styles.tabTextActive]}>
                Posted Tasks
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'completed' && styles.tabActive]}
              onPress={() => setActiveTab('completed')}
            >
              <Text style={[styles.tabText, activeTab === 'completed' && styles.tabTextActive]}>
                Completed
              </Text>
            </TouchableOpacity>
          </View>

          {/* Posted Tasks */}
          {activeTab === 'posted' && TASKS.map((task) => (
            <TouchableOpacity
              key={task.id}
              style={styles.taskCard}
              onPress={() => navigation.navigate('TaskDetail', { task })}
              activeOpacity={0.85}
            >
              <View style={styles.taskTop}>
                <View style={[styles.companyBadge, { backgroundColor: task.companyColor + '20' }]}>
                  <View style={[styles.companyDot, { backgroundColor: task.companyColor }]} />
                  <Text style={[styles.companyName, { color: task.companyColor }]}>{task.company}</Text>
                </View>
                <View style={[styles.diffBadge,
                  task.difficulty === 'Easy' ? styles.diffEasy :
                  task.difficulty === 'Medium' ? styles.diffMed : styles.diffHard
                ]}>
                  <Text style={styles.diffText}>{task.difficulty}</Text>
                </View>
              </View>

              <Text style={styles.taskTitle}>{task.title}</Text>

              <View style={styles.tagRow}>
                {task.tags.slice(0, 2).map(tag => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.progressRow}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${task.progress}%` }]} />
                </View>
                <Text style={styles.progressPct}>{task.progress}%</Text>
              </View>

              <View style={styles.taskFooter}>
                <View style={styles.footerItem}>
                  <Ionicons name="time-outline" size={14} color={GRAY} />
                  <Text style={styles.footerText}>{task.deadline}</Text>
                </View>
                <View style={styles.pointsBadge}>
                  <Ionicons name="star" size={12} color={GOLD} />
                  <Text style={styles.pointsText}>{task.points} pts</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}

          {/* Completed Tasks */}
          {activeTab === 'completed' && COMPLETED.map((item) => (
            <View key={item.id} style={styles.completedCard}>
              <View style={styles.completedLeft}>
                <View style={styles.completedIcon}>
                  <Ionicons name="checkmark-circle" size={28} color="#10B981" />
                </View>
                <View>
                  <Text style={styles.completedTitle}>{item.title}</Text>
                  <Text style={styles.completedSub}>{item.company}</Text>
                  <Text style={styles.completedDate}>{item.date}</Text>
                </View>
              </View>
              <View style={styles.evalBadge}>
                <Text style={styles.evalLabel}>Score</Text>
                <Text style={styles.evalValue}>{item.evaluation}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* How It Works */}
        <View style={styles.howSection}>
          <Text style={styles.sectionTitle}>How It Works</Text>
          {[
            { icon: 'business-outline', color: PURPLE, title: 'Companies Post Real Tasks', desc: 'Real work from real companies in your field.' },
            { icon: 'shield-checkmark-outline', color: '#059669', title: 'Complete & Get Evaluated', desc: 'Submit your work and receive scored feedback.' },
            { icon: 'folder-open-outline', color: GOLD, title: 'Build a Real Portfolio', desc: 'Every task adds to your verified skill portfolio.' },
          ].map((step, i) => (
            <View key={i} style={styles.stepCard}>
              <View style={[styles.stepIcon, { backgroundColor: step.color + '20' }]}>
                <Ionicons name={step.icon} size={24} color={step.color} />
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDesc}>{step.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerGreeting: { color: 'rgba(255,255,255,0.75)', fontSize: 13, fontWeight: '500' },
  headerTitle: { color: '#FFFFFF', fontSize: 26, fontWeight: '800', letterSpacing: -0.5 },
  avatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: GOLD, alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.4)',
  },
  avatarText: { color: '#FFF', fontWeight: '800', fontSize: 14 },
  statsRow: {
    flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16, padding: 16, alignItems: 'center',
  },
  statCard: { flex: 1, alignItems: 'center' },
  statValue: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  statLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 11, marginTop: 2 },
  statDivider: { width: 1, height: 36, backgroundColor: 'rgba(255,255,255,0.25)' },
  scroll: { flex: 1 },
  section: { padding: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: DARK, letterSpacing: -0.3 },
  seeAll: { color: PURPLE, fontWeight: '700', fontSize: 14 },
  tabs: {
    flexDirection: 'row', backgroundColor: '#F3F4F6',
    borderRadius: 12, padding: 4, marginBottom: 16,
  },
  tab: { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  tabActive: { backgroundColor: '#FFFFFF', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 },
  tabText: { fontSize: 13, fontWeight: '600', color: GRAY },
  tabTextActive: { color: PURPLE },
  taskCard: {
    backgroundColor: '#FFFFFF', borderRadius: 16,
    padding: 16, marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  taskTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  companyBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  companyDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  companyName: { fontSize: 12, fontWeight: '700' },
  diffBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  diffEasy: { backgroundColor: '#D1FAE5' },
  diffMed: { backgroundColor: '#FEF3C7' },
  diffHard: { backgroundColor: '#FEE2E2' },
  diffText: { fontSize: 11, fontWeight: '700', color: '#374151' },
  taskTitle: { fontSize: 17, fontWeight: '800', color: DARK, marginBottom: 10, letterSpacing: -0.2 },
  tagRow: { flexDirection: 'row', gap: 6, marginBottom: 12 },
  tag: { backgroundColor: PURPLE_LIGHT, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  tagText: { color: PURPLE, fontSize: 11, fontWeight: '700' },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  progressBar: { flex: 1, height: 6, backgroundColor: '#F3F4F6', borderRadius: 99 },
  progressFill: { height: 6, backgroundColor: PURPLE, borderRadius: 99 },
  progressPct: { fontSize: 12, fontWeight: '700', color: PURPLE, minWidth: 32, textAlign: 'right' },
  taskFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footerItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  footerText: { fontSize: 12, color: GRAY, fontWeight: '500' },
  pointsBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: GOLD_LIGHT, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20,
  },
  pointsText: { fontSize: 12, fontWeight: '800', color: '#92400E' },
  completedCard: {
    backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 10,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  completedLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  completedIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#D1FAE5', alignItems: 'center', justifyContent: 'center' },
  completedTitle: { fontSize: 14, fontWeight: '700', color: DARK },
  completedSub: { fontSize: 12, color: GRAY, marginTop: 1 },
  completedDate: { fontSize: 11, color: '#9CA3AF', marginTop: 2 },
  evalBadge: {
    backgroundColor: GOLD, borderRadius: 12, padding: 10,
    alignItems: 'center', minWidth: 50,
  },
  evalLabel: { fontSize: 9, fontWeight: '700', color: '#FFF', opacity: 0.85 },
  evalValue: { fontSize: 18, fontWeight: '900', color: '#FFF' },
  howSection: { paddingHorizontal: 20, paddingBottom: 8 },
  stepCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  stepIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  stepContent: { flex: 1 },
  stepTitle: { fontSize: 14, fontWeight: '800', color: DARK, marginBottom: 3 },
  stepDesc: { fontSize: 12, color: GRAY, lineHeight: 17 },
});
