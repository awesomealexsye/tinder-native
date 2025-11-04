import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { FormField } from '../molecules/FormField';
import { Button } from '../atoms/Button';
import { CustomText } from '../atoms/CustomText';
import { Colors } from '../../constants/Colors';

interface LoginFormProps {
  onLogin: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  onNavigateToRegister: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = React.memo(({
  onLogin,
  onNavigateToRegister,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setLoading(true);
    const result = await onLogin(email, password);
    setLoading(false);

    if (!result.success) {
      Alert.alert('Login Failed', result.error || 'Please check your credentials');
    }
  };

  return (
    <View style={styles.container}>
      <FormField
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setErrors({ ...errors, email: undefined });
        }}
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        required
      />

      <FormField
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setErrors({ ...errors, password: undefined });
        }}
        error={errors.password}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="password"
        required
      />

      <Button
        title="Login"
        onPress={handleLogin}
        loading={loading}
        disabled={loading}
        style={styles.loginButton}
      />

      <View style={styles.registerContainer}>
        <CustomText variant="body" color={Colors.textSecondary}>
          Don't have an account?{' '}
        </CustomText>
        <Button
          title="Sign Up"
          onPress={onNavigateToRegister}
          variant="outline"
          size="small"
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  loginButton: {
    marginTop: 8,
    marginBottom: 24,
  },
  registerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
});

