import { Slot } from 'expo-router';
import { View, Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { DrawerProvider, useDrawer } from '@/lib/DrawerContext';
import DrawerContent from '@/components/DrawerContent';

const SIDEBAR_WIDTH = 280;

function DrawerLayout() {
  const { isOpen, closeDrawer } = useDrawer();

  const sidebarStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: withTiming(isOpen ? 0 : -SIDEBAR_WIDTH, {
          duration: 280,
          easing: Easing.out(Easing.cubic),
        }),
      },
    ],
  }));

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: withTiming(isOpen ? 1 : 0, { duration: 280 }),
    pointerEvents: isOpen ? 'auto' : 'none',
  }));

  return (
    <View style={styles.root}>
      {/* Main content */}
      <View style={styles.content}>
        <Slot />
      </View>

      {/* Dim overlay */}
      <Animated.View style={[styles.overlay, overlayStyle]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={closeDrawer} />
      </Animated.View>

      {/* Sidebar */}
      <Animated.View style={[styles.sidebar, sidebarStyle]}>
        <DrawerContent />
      </Animated.View>
    </View>
  );
}

export default function DrawerRootLayout() {
  return (
    <DrawerProvider>
      <DrawerLayout />
    </DrawerProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1B2E22',
  },
  content: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
    zIndex: 10,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: SIDEBAR_WIDTH,
    zIndex: 20,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 16,
  },
});
