import React, { useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import * as SplashScreen from 'expo-splash-screen';
import { CustomText } from '../components/atoms/CustomText';
import { Spinner } from '../components/atoms/Spinner';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '../constants/Colors';

// Keep the native splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function SplashScreenPage() {
  const router = useRouter();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  useEffect(() => {
    async function prepare() {
      try {
        // Start animations
        opacity.value = withTiming(1, { duration: 500, easing: Easing.out(Easing.ease) });
        scale.value = withSequence(
          withTiming(1.1, { duration: 300, easing: Easing.out(Easing.ease) }),
          withTiming(1, { duration: 200, easing: Easing.inOut(Easing.ease) })
        );

        // Check authentication WITHOUT using Recoil to avoid provider timing
        const token = await AsyncStorage.getItem('authToken');
        const isAuthenticated = !!token;
        
        // Wait minimum 2 seconds for branding
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Hide splash screen
        await SplashScreen.hideAsync();
        
        // Navigate based on auth status
        if (isAuthenticated) {
          router.replace('/(tabs)');
        } else {
          router.replace('/(auth)/login');
        }
      } catch (error) {
        console.error('Splash screen error:', error);
        await SplashScreen.hideAsync();
        router.replace('/(auth)/login');
      }
    }

    prepare();
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, animatedStyle]}>
        <Image
          source={require('../assets/tinder-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <CustomText variant="h1" color={Colors.primary} style={styles.appName}>
          Tinder
        </CustomText>
        <Spinner size="small" color={Colors.primary} style={styles.loader} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  appName: {
    letterSpacing: 2,
    marginTop: 10,
  },
  loader: {
    marginTop: 30,
  },
});
