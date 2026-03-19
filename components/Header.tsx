import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useDrawer } from '@/lib/DrawerContext';

interface HeaderProps {
  title?: string;
}

export default function Header({ title = 'Flourish' }: HeaderProps) {
  const { toggleDrawer } = useDrawer();

  return (
    <View style={styles.container}>
      <Pressable onPress={toggleDrawer} style={styles.hamburger} hitSlop={12}>
        <View style={styles.line} />
        <View style={[styles.line, styles.lineMiddle]} />
        <View style={styles.line} />
      </Pressable>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
    backgroundColor: '#1B2E22',
  },
  hamburger: {
    width: 28,
    height: 20,
    justifyContent: 'space-between',
  },
  line: {
    width: 28,
    height: 2,
    backgroundColor: '#EDE8DC',
    borderRadius: 2,
  },
  lineMiddle: {
    width: 20,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '400',
    letterSpacing: 3,
    color: '#EDE8DC',
    textTransform: 'uppercase',
  },
  spacer: {
    width: 28,
  },
});
