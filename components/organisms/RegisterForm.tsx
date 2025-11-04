import React, { useState } from 'react';
import { View, StyleSheet, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { FormField } from '../molecules/FormField';
import { Button } from '../atoms/Button';
import { CustomText } from '../atoms/CustomText';
import { Colors } from '../../constants/Colors';
import type { RegisterData } from '../../types/api.types';

interface RegisterFormProps {
  onRegister: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  onNavigateToLogin: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = React.memo(({
  onRegister,
  onNavigateToLogin,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    age: '',
    gender: '' as 'male' | 'female' | 'other' | '',
    location: '',
    bio: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const updateField = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: undefined });
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name) newErrors.name = 'Name is required';
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.password_confirmation) {
      newErrors.password_confirmation = 'Please confirm your password';
    } else if (formData.password !== formData.password_confirmation) {
      newErrors.password_confirmation = 'Passwords do not match';
    }

    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else {
      const ageNum = parseInt(formData.age);
      if (isNaN(ageNum) || ageNum < 18 || ageNum > 100) {
        newErrors.age = 'Age must be between 18 and 100';
      }
    }

    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    setLoading(true);
    const registerData: RegisterData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      password_confirmation: formData.password_confirmation,
      age: parseInt(formData.age),
      gender: formData.gender as 'male' | 'female' | 'other',
      location: formData.location || undefined,
      bio: formData.bio || undefined,
    };

    const result = await onRegister(registerData);
    setLoading(false);

    if (!result.success) {
      Alert.alert('Registration Failed', result.error || 'Please try again');
    }
  };

  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <FormField
          label="Name"
          placeholder="Enter your name"
          value={formData.name}
          onChangeText={(text) => updateField('name', text)}
          error={errors.name}
          required
        />

        <FormField
          label="Email"
          placeholder="Enter your email"
          value={formData.email}
          onChangeText={(text) => updateField('email', text)}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          required
        />

        <FormField
          label="Password"
          placeholder="Minimum 8 characters"
          value={formData.password}
          onChangeText={(text) => updateField('password', text)}
          error={errors.password}
          secureTextEntry
          autoCapitalize="none"
          required
        />

        <FormField
          label="Confirm Password"
          placeholder="Re-enter your password"
          value={formData.password_confirmation}
          onChangeText={(text) => updateField('password_confirmation', text)}
          error={errors.password_confirmation}
          secureTextEntry
          autoCapitalize="none"
          required
        />

        <FormField
          label="Age"
          placeholder="Enter your age"
          value={formData.age}
          onChangeText={(text) => updateField('age', text)}
          error={errors.age}
          keyboardType="number-pad"
          required
        />

        <View style={styles.genderContainer}>
          <CustomText variant="label" color={Colors.text} style={styles.genderLabel}>
            Gender <CustomText color={Colors.error}>*</CustomText>
          </CustomText>
          <View style={styles.genderButtons}>
            {(['male', 'female', 'other'] as const).map((gender) => (
              <TouchableOpacity
                key={gender}
                style={[
                  styles.genderButton,
                  formData.gender === gender && styles.genderButtonActive,
                ]}
                onPress={() => {
                  updateField('gender', gender);
                }}
              >
                <CustomText
                  variant="body"
                  color={formData.gender === gender ? Colors.white : Colors.text}
                >
                  {gender.charAt(0).toUpperCase() + gender.slice(1)}
                </CustomText>
              </TouchableOpacity>
            ))}
          </View>
          {errors.gender && (
            <CustomText variant="caption" color={Colors.error} style={styles.errorText}>
              {errors.gender}
            </CustomText>
          )}
        </View>

        <FormField
          label="Location"
          placeholder="City, Country (optional)"
          value={formData.location}
          onChangeText={(text) => updateField('location', text)}
        />

        <FormField
          label="Bio"
          placeholder="Tell us about yourself (optional)"
          value={formData.bio}
          onChangeText={(text) => updateField('bio', text)}
          multiline
          numberOfLines={3}
          style={styles.bioInput}
        />

        <Button
          title="Create Account"
          onPress={handleRegister}
          loading={loading}
          disabled={loading}
          style={styles.registerButton}
        />

        <View style={styles.loginContainer}>
          <CustomText variant="body" color={Colors.textSecondary}>
            Already have an account?{' '}
          </CustomText>
          <Button
            title="Login"
            onPress={onNavigateToLogin}
            variant="outline"
            size="small"
          />
        </View>
      </View>
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    width: '100%',
    paddingBottom: 40,
  },
  genderContainer: {
    marginBottom: 16,
  },
  genderLabel: {
    marginBottom: 8,
  },
  genderButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  genderButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    alignItems: 'center',
  },
  genderButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  bioInput: {
    height: 80,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  registerButton: {
    marginTop: 8,
    marginBottom: 24,
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  errorText: {
    marginTop: 4,
    marginLeft: 4,
  },
});

