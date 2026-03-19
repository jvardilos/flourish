import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { useDrawer } from '@/lib/DrawerContext';

const NAV_ITEMS = [
  { label: 'Home', route: '/drawer' },
  { label: 'Podcasts', route: '/drawer/podcasts' },
];

export default function DrawerContent() {
  const router = useRouter();
  const pathname = usePathname();
  const { closeDrawer } = useDrawer();

  function navigate(route: string) {
    closeDrawer();
    router.push(route as any);
  }

  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <Text style={styles.brandText}>Flourish</Text>
        <Text style={styles.brandTagline}>Still your soul</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.nav}>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.route || (item.route === '/drawer' && pathname === '/drawer/index');
          return (
            <Pressable
              key={item.route}
              style={({ pressed }) => [
                styles.navItem,
                isActive && styles.navItemActive,
                pressed && styles.navItemPressed,
              ]}
              onPress={() => navigate(item.route)}
            >
              <View style={[styles.indicator, isActive && styles.indicatorActive]} />
              <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Be still, and know.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#142119',
    paddingTop: 72,
    paddingBottom: 40,
  },
  brand: {
    paddingHorizontal: 28,
    marginBottom: 32,
  },
  brandText: {
    fontSize: 26,
    fontWeight: '300',
    letterSpacing: 4,
    color: '#EDE8DC',
    textTransform: 'uppercase',
  },
  brandTagline: {
    fontSize: 12,
    letterSpacing: 2,
    color: '#C8A96E',
    marginTop: 4,
    textTransform: 'uppercase',
  },
  divider: {
    height: 1,
    backgroundColor: '#2A4033',
    marginHorizontal: 28,
    marginBottom: 32,
  },
  nav: {
    flex: 1,
    paddingHorizontal: 20,
    gap: 8,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 14,
  },
  navItemActive: {
    backgroundColor: '#1F3328',
  },
  navItemPressed: {
    opacity: 0.7,
  },
  indicator: {
    width: 3,
    height: 18,
    borderRadius: 2,
    backgroundColor: 'transparent',
  },
  indicatorActive: {
    backgroundColor: '#C8A96E',
  },
  navLabel: {
    fontSize: 15,
    fontWeight: '400',
    letterSpacing: 1.5,
    color: '#8A9E8C',
    textTransform: 'uppercase',
  },
  navLabelActive: {
    color: '#EDE8DC',
  },
  footer: {
    paddingHorizontal: 28,
  },
  footerText: {
    fontSize: 11,
    letterSpacing: 1.5,
    color: '#3D5A47',
    textTransform: 'uppercase',
    fontStyle: 'italic',
  },
});
