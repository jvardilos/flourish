import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import Header from '@/components/Header';

const EPISODES = [
  { id: '1', title: 'The Sacred Journey', duration: '22 min', series: 'Wild at Heart' },
  { id: '2', title: 'Finding Your True Self', duration: '18 min', series: 'Ransomed Heart' },
  { id: '3', title: 'Rest for the Weary', duration: '14 min', series: 'Daily Pause' },
  { id: '4', title: 'Entering the Story', duration: '26 min', series: 'Wild at Heart' },
  { id: '5', title: 'The Healing of the Heart', duration: '20 min', series: 'Ransomed Heart' },
];

export default function PodcastsScreen() {
  return (
    <View style={styles.container}>
      <Header title="Podcasts" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.pageTitle}>Listen &amp; Be Still</Text>

        <View style={styles.divider} />

        {EPISODES.map((ep) => (
          <Pressable
            key={ep.id}
            style={({ pressed }) => [styles.episode, pressed && styles.episodePressed]}
          >
            <View style={styles.episodeIcon}>
              <View style={styles.playDot} />
            </View>
            <View style={styles.episodeInfo}>
              <Text style={styles.episodeTitle}>{ep.title}</Text>
              <Text style={styles.episodeMeta}>{ep.series} · {ep.duration}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B2E22',
  },
  scroll: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '300',
    color: '#EDE8DC',
    letterSpacing: 1,
    paddingTop: 32,
    paddingBottom: 24,
  },
  divider: {
    height: 1,
    backgroundColor: '#2A4033',
    marginBottom: 24,
  },
  episode: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#213B2B',
    gap: 16,
  },
  episodePressed: {
    opacity: 0.6,
  },
  episodeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#C8A96E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playDot: {
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: '#C8A96E',
    marginLeft: 2,
    // triangle-like via borderRadius
  },
  episodeInfo: {
    flex: 1,
  },
  episodeTitle: {
    fontSize: 15,
    fontWeight: '400',
    color: '#EDE8DC',
    letterSpacing: 0.3,
  },
  episodeMeta: {
    fontSize: 11,
    color: '#8A9E8C',
    marginTop: 4,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
