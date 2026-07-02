  import React from 'react';
  import {
    View,
    Text,
    FlatList,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    TextInput,
    Alert,
    SafeAreaView,
    StatusBar,
  } from 'react-native';
  import { useAppDispatch, useAppSelector } from '../store/hooks';
  import { logout } from '../store/slices/authSlice';
  import { setSearch, setGenre, selectFilteredMovies, GENRES } from '../store/slices/moviesSlice';
  import type { Movie } from '../store/slices/moviesSlice';

  export default function HomeScreen() {
    const dispatch = useAppDispatch();
    const userEmail = useAppSelector((s) => s.auth.userEmail);
    const search = useAppSelector((s) => s.movies.search);
    const selectedGenre = useAppSelector((s) => s.movies.selectedGenre);
    const filtered = useAppSelector(selectFilteredMovies);

    const handleLogout = () => {
      Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => dispatch(logout()) },
      ]);
    };

    const renderMovie = ({ item }: { item: Movie }) => (
      <TouchableOpacity style={styles.card} activeOpacity={0.8}>
        <View style={styles.cardLeft}>
          <View style={styles.emojiBox}>
            <Text style={styles.emoji}>{item.emoji}</Text> 
          </View>
        </View>
        <View style={styles.cardBody}>
          <View style={styles.cardHeader}>
            <Text style={styles.movieTitle} numberOfLines={1}>{item.title}</Text>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>⭐ {item.rating}</Text>
            </View>
          </View>
          <View style={styles.metaRow}>
            <View style={styles.genreBadge}>
              <Text style={styles.genreText}>{item.genre}</Text>
            </View>
            <Text style={styles.year}>{item.year}</Text>
          </View>
          <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
        </View>
      </TouchableOpacity>
    );

    const ListHeader = (
      <>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View>
            <Text style={styles.greeting}>Hello 👋</Text>
            <Text style={styles.emailText} numberOfLines={1}>{userEmail}</Text>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        {/* Title */}
        <View style={styles.titleRow}>
          <Text style={styles.pageTitle}>🎬 Movies</Text>
          <Text style={styles.count}>{filtered.length} titles</Text>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search movies..."
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={(t) => dispatch(setSearch(t))}
            returnKeyType="search"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => dispatch(setSearch(''))}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Genre Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.genreList}
          style={styles.genreScroll}
        >
          {GENRES.map((genre) => (
            <TouchableOpacity
              key={genre}
              style={[styles.genreChip, selectedGenre === genre && styles.genreChipActive]}
              onPress={() => dispatch(setGenre(genre))}
            >
              <Text style={[styles.genreChipText, selectedGenre === genre && styles.genreChipTextActive]}>
                {genre}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </>
    );

    return (
      <SafeAreaView style={styles.root}>
        <StatusBar barStyle="light-content" backgroundColor="#111827" />

        <FlatList
          data={filtered}
          keyExtractor={(m) => String(m.id)}
          renderItem={renderMovie}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={ListHeader}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>🎭</Text>
              <Text style={styles.emptyText}>No movies found</Text>
            </View>
          }
        />
      </SafeAreaView>
    );
  }

  const ACCENT = '#E50914';
  const DARK = '#111827';
  const CARD_BG = '#1F2937';

  const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: DARK },
    topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
    greeting: { color: '#9CA3AF', fontSize: 13 },
    emailText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600', maxWidth: 220 },
    logoutBtn: { backgroundColor: '#374151', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
    logoutText: { color: '#F9FAFB', fontSize: 13, fontWeight: '600' },
    titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
    pageTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '800' },
    count: { color: '#6B7280', fontSize: 13 },
    searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1F2937', marginHorizontal: 20, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 12, borderWidth: 1, borderColor: '#374151' },
    searchIcon: { fontSize: 16, marginRight: 8 },
    searchInput: { flex: 1, color: '#FFFFFF', fontSize: 15 },
    clearIcon: { color: '#6B7280', fontSize: 14, paddingLeft: 8 },
    genreScroll: { flexGrow: 0, marginBottom: 12 },
    genreList: { paddingHorizontal: 20, alignItems: 'center' },
    genreChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#1F2937', borderWidth: 1, borderColor: '#374151', marginRight: 8 },
    genreChipActive: { backgroundColor: ACCENT, borderColor: ACCENT },
    genreChipText: { color: '#9CA3AF', fontSize: 13, fontWeight: '500' },
    genreChipTextActive: { color: '#FFFFFF', fontWeight: '700' },
    list: { paddingHorizontal: 20, paddingBottom: 32 },
    card: { flexDirection: 'row', backgroundColor: CARD_BG, borderRadius: 16, marginBottom: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#374151' },
    cardLeft: { padding: 16, justifyContent: 'center', alignItems: 'center' },
    emojiBox: { width: 56, height: 56, borderRadius: 14, backgroundColor: '#374151', alignItems: 'center', justifyContent: 'center' },
    emoji: { fontSize: 28 },
    cardBody: { flex: 1, padding: 14, paddingLeft: 4 },
    cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
    movieTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', flex: 1, marginRight: 8 },
    ratingBadge: { backgroundColor: '#374151', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
    ratingText: { color: '#FCD34D', fontSize: 12, fontWeight: '600' },
    metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
    genreBadge: { backgroundColor: '#1D4ED8', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
    genreText: { color: '#BFDBFE', fontSize: 11, fontWeight: '600' },
    year: { color: '#6B7280', fontSize: 13 },
    description: { color: '#9CA3AF', fontSize: 13, lineHeight: 18 },
    empty: { alignItems: 'center', paddingVertical: 60 },
    emptyEmoji: { fontSize: 48, marginBottom: 12 },
    emptyText: { color: '#6B7280', fontSize: 16 },
  });
