import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const PURPLE = '#7C3AED';
const GOLD = '#F59E0B';
const DARK = '#1F1240';
const GRAY = '#6B7280';

export default function TaskDetailScreen({ route, navigation }) {
  const { task } = route.params;
  const [applied, setApplied] = useState(false);

  const handleApply = () => {
    setApplied(true);
    Alert.alert('🎉 Applied!', `You've successfully applied to "${task.title}". Good luck!`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <LinearGradient colors={[PURPLE, '#5B21B6']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Task Details</Text>
        <TouchableOpacity style={styles.shareBtn}>
          <Ionicons name="share-outline" size={22} color="#FFF" />
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Company Card */}
        <View style={styles.companyCard}>
          <View style={[styles.companyLogo, { backgroundColor: task.companyColor + '20' }]}>
            <Text style={[styles.companyInitial, { color: task.companyColor }]}>
              {task.company[0]}
            </Text>
          </View>
          <View style={styles.companyInfo}>
            <Text style={styles.companyName}>{task.company}</Text>
            <Text style={styles.companyType}>Fictional company</Text>
          </View>
          <View style={styles.verifiedBadge}>
            <Ionicons name="shield-checkmark" size={14} color={PURPLE} />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        </View>

        {/* Title + Tags */}
        <View style={styles.section}>
          <Text style={styles.taskTitle}>{task.title}</Text>
          <View style={styles.tagRow}>
            {task.tags.map(tag => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Ionicons name="star" size={20} color={GOLD} />
            <Text style={styles.statValue}>{task.points} pts</Text>
            <Text style={styles.statLabel}>Reward</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Ionicons name="time-outline" size={20} color={PURPLE} />
            <Text style={styles.statValue}>{task.deadline}</Text>
            <Text style={styles.statLabel}>Deadline</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Ionicons name="bar-chart-outline" size={20} color="#059669" />
            <Text style={styles.statValue}>{task.difficulty}</Text>
            <Text style={styles.statLabel}>Level</Text>
          </View>
        </View>

        {/* Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Completion Progress</Text>
          <View style={styles.progressRow}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${task.progress}%` }]} />
            </View>
            <Text style={styles.progressPct}>{task.progress}%</Text>
          </View>
          <Text style={styles.progressSub}>
            {task.progress === 0 ? 'Be the first to complete this task!' : `${100 - task.progress}% remaining`}
          </Text>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About This Task</Text>
          <Text style={styles.description}>{task.description}</Text>
        </View>

        {/* What You'll Learn */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What You'll Gain</Text>
          {[
            'Real-world experience on your portfolio',
            'Evaluation score from the company',
            `${task.points} skill points added to your profile`,
            'Potential future collaboration',
          ].map((item, i) => (
            <View key={i} style={styles.gainItem}>
              <View style={styles.gainDot} />
              <Text style={styles.gainText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* CTA Button */}
      <View style={styles.cta}>
        <TouchableOpacity
          style={[styles.applyBtn, applied && styles.applyBtnDone]}
          onPress={!applied ? handleApply : undefined}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={applied ? ['#059669', '#047857'] : [PURPLE, '#5B21B6']}
            style={styles.applyGrad}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          >
            <Ionicons name={applied ? 'checkmark-circle' : 'rocket-outline'} size={20} color="#FFF" />
            <Text style={styles.applyText}>{applied ? 'Applied Successfully' : 'Apply for This Task'}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16,
  },
  backBtn: { padding: 4 },
  shareBtn: { padding: 4 },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  scroll: { flex: 1 },
  companyCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFF', margin: 16, borderRadius: 16, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  companyLogo: {
    width: 52, height: 52, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  companyInitial: { fontSize: 22, fontWeight: '900' },
  companyInfo: { flex: 1 },
  companyName: { fontSize: 16, fontWeight: '800', color: DARK },
  companyType: { fontSize: 12, color: GRAY, marginTop: 2 },
  verifiedBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#EDE9FE', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20,
  },
  verifiedText: { fontSize: 11, fontWeight: '700', color: PURPLE },
  section: { paddingHorizontal: 16, marginBottom: 20 },
  taskTitle: { fontSize: 24, fontWeight: '900', color: DARK, marginBottom: 12, letterSpacing: -0.5 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { backgroundColor: '#EDE9FE', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  tagText: { color: PURPLE, fontSize: 12, fontWeight: '700' },
  statsGrid: {
    flexDirection: 'row', backgroundColor: '#FFF', marginHorizontal: 16,
    borderRadius: 16, padding: 16, marginBottom: 20,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  statItem: { flex: 1, alignItems: 'center', gap: 4 },
  statDivider: { width: 1, backgroundColor: '#F3F4F6' },
  statValue: { fontSize: 13, fontWeight: '800', color: DARK, textAlign: 'center' },
  statLabel: { fontSize: 11, color: GRAY },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: DARK, marginBottom: 12 },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  progressBar: { flex: 1, height: 10, backgroundColor: '#F3F4F6', borderRadius: 99 },
  progressFill: { height: 10, backgroundColor: PURPLE, borderRadius: 99 },
  progressPct: { fontSize: 14, fontWeight: '800', color: PURPLE, minWidth: 36, textAlign: 'right' },
  progressSub: { fontSize: 12, color: GRAY },
  description: { fontSize: 14, color: GRAY, lineHeight: 22 },
  gainItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 10 },
  gainDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: GOLD, marginTop: 6 },
  gainText: { flex: 1, fontSize: 14, color: '#374151', lineHeight: 20 },
  cta: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: '#FFF', padding: 16,
    borderTopWidth: 1, borderTopColor: '#F3F4F6',
  },
  applyBtn: { borderRadius: 14, overflow: 'hidden' },
  applyBtnDone: {},
  applyGrad: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, paddingVertical: 16,
  },
  applyText: { color: '#FFF', fontSize: 16, fontWeight: '800' },
});
