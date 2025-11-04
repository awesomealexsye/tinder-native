import React from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, SafeAreaView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LoginForm } from '../../components/organisms/LoginForm';
import { CustomText } from '../../components/atoms/CustomText';
import { useAuth } from '../../hooks/useAuth';
import { Colors } from '../../constants/Colors';

export default function LoginScreen() {
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (email: string, password: string) => {
    const result = await login({ email, password });
    
    if (result.success) {
      router.replace('/(tabs)');
    }
    
    return result;
  };

  const handleNavigateToRegister = () => {
    router.push('/(auth)/register');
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
              Tinder
            </CustomText>
            <CustomText variant="body" color={Colors.textSecondary} style={styles.subtitle}>
              Welcome back! Login to continue
            </CustomText>
          </View>

          <View style={styles.formContainer}>
            <LoginForm
              onLogin={handleLogin}
              onNavigateToRegister={handleNavigateToRegister}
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
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 16,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
  },
});

