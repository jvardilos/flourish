import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Header from '@/components/Header';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Header title="Home" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Text style={styles.greeting}>Good morning.</Text>
          <Text style={styles.subGreeting}>Take a moment to be still.</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Today's Pause</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>A Moment of Rest</Text>
            <Text style={styles.cardSubtitle}>5 min · Guided stillness</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Continue Listening</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>The Deeper Story</Text>
            <Text style={styles.cardSubtitle}>Episode 12 · 18 min remaining</Text>
          </View>
        </View>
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
  hero: {
    paddingTop: 40,
    paddingBottom: 32,
  },
  greeting: {
    fontSize: 32,
    fontWeight: '300',
    color: '#EDE8DC',
    letterSpacing: 1,
  },
  subGreeting: {
    fontSize: 15,
    color: '#8A9E8C',
    marginTop: 6,
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: '#2A4033',
    marginBottom: 32,
  },
  section: {
    marginBottom: 28,
  },
  sectionLabel: {
    fontSize: 10,
    letterSpacing: 2.5,
    color: '#C8A96E',
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#213B2B',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2A4D38',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '400',
    color: '#EDE8DC',
    letterSpacing: 0.3,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#8A9E8C',
    marginTop: 6,
    letterSpacing: 0.5,
  },
});
