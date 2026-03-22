import { View, Text, ScrollView, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import Header from '@/components/Header';
import { fetchHome } from '@/lib/api';

export default function HomeScreen() {
  const { data, isError, refetch, isFetching } = useQuery({
    queryKey: ['home'],
    queryFn: fetchHome,
    enabled: false, // don't fetch on mount — wait for button press
  });

  return (
    <View style={styles.container}>
      <Header title="Home" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Text style={styles.greeting}>{data?.greeting ?? 'Good morning.'}</Text>
          <Text style={styles.subGreeting}>{data?.sub_greeting ?? 'Take a moment to be still.'}</Text>
        </View>

        <View style={styles.divider} />

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => refetch()}
        >
          {isFetching ? (
            <ActivityIndicator color="#142119" />
          ) : (
            <Text style={styles.buttonText}>Load from API</Text>
          )}
        </Pressable>

        {isError && (
          <Text style={styles.error}>Could not reach API. Is the Go server running?</Text>
        )}

        {data && (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>Today's Pause</Text>
              <View style={styles.card}>
                <Text style={styles.cardTitle}>{data.todays_pause.title}</Text>
                <Text style={styles.cardSubtitle}>
                  {data.todays_pause.duration} · {data.todays_pause.type}
                </Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionLabel}>Continue Listening</Text>
              <View style={styles.card}>
                <Text style={styles.cardTitle}>{data.continue_listening.title}</Text>
                <Text style={styles.cardSubtitle}>
                  Episode {data.continue_listening.episode_number} · {data.continue_listening.minutes_remaining} min remaining
                </Text>
              </View>
            </View>
          </>
        )}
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
  button: {
    backgroundColor: '#C8A96E',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 32,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: '#142119',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  error: {
    color: '#E07070',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 24,
    letterSpacing: 0.3,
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
