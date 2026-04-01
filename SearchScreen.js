import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PURPLE = '#7C3AED';
const GOLD = '#F59E0B';
const DARK = '#1F1240';
const GRAY = '#6B7280';

const CATEGORIES = ['All', 'Design', 'Development', 'Marketing', 'Writing', 'Data'];

const ALL_TASKS = [
  { id: '1', company: 'EcoShop', title: 'UI Redesign', category: 'Design', points: 80, difficulty: 'Medium', companyColor: '#059669' },
  { id: '2', company: 'Café Social', title: 'Social Media Strategy', category: 'Marketing', points: 60, difficulty: 'Easy', companyColor: '#92400E' },
  { id: '3', company: 'TechFlow', title: 'API Integration', category: 'Development', points: 100, difficulty: 'Hard', companyColor: '#1D4ED8' },
  { id: '4', company: 'GreenBrand', title: 'Brand Identity Pack', category: 'Design', points: 90, difficulty: 'Hard', companyColor: '#16A34A' },
  { id: '5', company: 'DataMinds', title: 'Data Dashboard', category: 'Data', points: 85, difficulty: 'Medium', companyColor: '#7C3AED' },
  { id: '6', company: 'WordCraft', title: 'Blog Content Series', category: 'Writing', points: 50, difficulty: 'Easy', companyColor: '#DB2777' },
];

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = ALL_TASKS.filter(t => {
    const matchCat = activeCategory === 'All' || t.category === activeCategory;
    const matchQ = t.title.toLowerCase().includes(query.toLowerCase()) ||
                   t.company.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore Tasks</Text>
        <Text style={styles.headerSub}>{filtered.length} tasks available</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={20} color={GRAY} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search tasks or companies..."
          placeholderTextColor="#9CA3AF"
          value={query}
          onChangeText={setQuery}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color={GRAY} />
          </TouchableOpacity>
        )}
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll} contentContainerStyle={styles.catContent}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.catChip, activeCategory === cat && styles.catChipActive]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={[styles.catText, activeCategory === cat && styles.catTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results */}
      <ScrollView style={styles.results} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="search" size={48} color="#E5E7EB" />
            <Text style={styles.emptyText}>No tasks found</Text>
          </View>
        ) : (
          filtered.map(task => (
            <TouchableOpacity
              key={task.id}
              style={styles.card}
              onPress={() => navigation.navigate('TaskDetail', {
                task: { ...task, progress: 0, deadline: '5 days left', description: 'Complete this real-world task to grow your skills and portfolio.', tags: [task.category] }
              })}
              activeOpacity={0.85}
            >
              <View style={styles.cardLeft}>
                <View style={[styles.logo, { backgroundColor: task.companyColor + '20' }]}>
                  <Text style={[styles.logoText, { color: task.companyColor }]}>{task.company[0]}</Text>
                </View>
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{task.title}</Text>
                <Text style={styles.cardCompany}>{task.company}</Text>
                <View style={styles.cardFooter}>
                  <View style={styles.catTag}>
                    <Text style={styles.catTagText}>{task.category}</Text>
                  </View>
                  <View style={styles.pointsRow}>
                    <Ionicons name="star" size={12} color={GOLD} />
                    <Text style={styles.pointsText}>{task.points} pts</Text>
                  </View>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#D1D5DB" />
            </TouchableOpacity>
          ))
        )}
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 26, fontWeight: '900', color: DARK, letterSpacing: -0.5 },
  headerSub: { fontSize: 13, color: GRAY, marginTop: 2 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFF', marginHorizontal: 16, borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 12, marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: DARK },
  catScroll: { flexGrow: 0, marginBottom: 16 },
  catContent: { paddingHorizontal: 16, gap: 8 },
  catChip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#FFF', borderWidth: 1.5, borderColor: '#E5E7EB',
  },
  catChipActive: { backgroundColor: PURPLE, borderColor: PURPLE },
  catText: { fontSize: 13, fontWeight: '700', color: GRAY },
  catTextActive: { color: '#FFF' },
  results: { flex: 1, paddingHorizontal: 16 },
  empty: { alignItems: 'center', paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 16, color: '#9CA3AF', fontWeight: '600' },
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFF', borderRadius: 16, padding: 14, marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  cardLeft: { marginRight: 12 },
  logo: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  logoText: { fontSize: 20, fontWeight: '900' },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 15, fontWeight: '800', color: DARK, marginBottom: 2 },
  cardCompany: { fontSize: 12, color: GRAY, marginBottom: 8 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  catTag: { backgroundColor: '#EDE9FE', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  catTagText: { color: PURPLE, fontSize: 11, fontWeight: '700' },
  pointsRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  pointsText: { fontSize: 12, fontWeight: '700', color: '#92400E' },
});
