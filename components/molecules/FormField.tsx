import React from 'react';
import { View, StyleSheet, TextInputProps } from 'react-native';
import { Input } from '../atoms/Input';
import { CustomText } from '../atoms/CustomText';
import { Colors } from '../../constants/Colors';

interface FormFieldProps extends TextInputProps {
  label: string;
  error?: string;
  required?: boolean;
}

export const FormField: React.FC<FormFieldProps> = React.memo(({
  label,
  error,
  required = false,
  ...inputProps
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <CustomText variant="label" color={Colors.text}>
          {label}
          {required && <CustomText color={Colors.error}> *</CustomText>}
        </CustomText>
      </View>
      <Input error={!!error} {...inputProps} />
      {error && (
        <CustomText variant="caption" color={Colors.error} style={styles.errorText}>
          {error}
        </CustomText>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  labelContainer: {
    marginBottom: 6,
  },
  errorText: {
    marginTop: 4,
    marginLeft: 4,
  },
});

