import React from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, SafeAreaView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { RegisterForm } from '../../components/organisms/RegisterForm';
import { CustomText } from '../../components/atoms/CustomText';
import { useAuth } from '../../hooks/useAuth';
import { Colors } from '../../constants/Colors';
import type { RegisterData } from '../../types/api.types';

export default function RegisterScreen() {
  const { register } = useAuth();
  const router = useRouter();

  const handleRegister = async (data: RegisterData) => {
    const result = await register(data);
    
    if (result.success) {
      router.replace('/(tabs)');
    }
    
    return result;
  };

  const handleNavigateToLogin = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Image
              source={require('../../assets/tinder-logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
            <CustomText variant="h1" color={Colors.primary} style={styles.title}>
              Create Account
            </CustomText>
            <CustomText variant="body" color={Colors.textSecondary} style={styles.subtitle}>
              Join us to find your match
            </CustomText>
          </View>

          <View style={styles.formContainer}>
            <RegisterForm
              onRegister={handleRegister}
              onNavigateToLogin={handleNavigateToLogin}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logo: {
    width: 60,
    height: 60,
    marginBottom: 12,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
    width: '100%',
  },
});

